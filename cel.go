package gomplate

import (
	gocontext "context"
	"fmt"
	"maps"
	"regexp"
	"slices"
	"sort"
	"sync"
	"sync/atomic"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/commons/context"
	"github.com/flanksource/commons/logger"

	"github.com/flanksource/gomplate/v4/celext"
	"github.com/flanksource/gomplate/v4/celscript"
	"github.com/flanksource/gomplate/v4/celvalues"
	"github.com/flanksource/gomplate/v4/conv"
	"github.com/flanksource/gomplate/v4/funcs"
	"github.com/flanksource/gomplate/v4/nilsafe"
	"github.com/flanksource/gomplate/v4/strings"
)

const celRegexProgramSizeLimit = 10_000

// staticCelEnvOptions returns the environment-independent CEL options: the
// generated functions, the list, URL, regex and quantity functions, the
// cel-go extensions, the standard library, gomplate's own custom functions and
// those of the registered extensions. They change only when Register is called,
// so they are built once into the cached base environment (see baseCelEnv)
// instead of being reconstructed for every expression compile.
//
// Built once into the cached base env (see baseCelEnv), so this is not sized for
// speed. Starting from a nil slice also guarantees the first append copies
// funcs.CelEnvOption rather than aliasing its backing array.
func staticCelEnvOptions() []cel.EnvOption {
	return append(CoreCelEnvOptions(), extensionCelOptions()...)
}

// CoreCelEnvOptions returns gomplate's own CEL options without any registered
// extension, so tooling can tell what an opt-in group adds on top of the core.
func CoreCelEnvOptions() []cel.EnvOption {
	var opts []cel.EnvOption //nolint:prealloc
	opts = append(opts, funcs.CelEnvOption...)
	opts = append(opts, Lists(), URLs(), Regex())
	opts = append(opts, cpuAsMillicoresFunction(), memoryAsBytesFunction())
	// gomplate never estimates cost, and cel-go recompiles every registered cost model on each
	// Env.Extend, so the extensions come from celext with their cost models left out.
	opts = append(opts,
		celext.Strings(celext.StringsWithoutCostModels()),
		celext.Encoders(celext.EncodersWithoutCostModels()),
		celext.Lists(celext.ListsWithoutCostModels()),
		celext.Math(celext.MathWithoutCostModels()),
		celext.Sets(celext.SetsWithoutCostModels()),
	)
	opts = append(opts, cel.StdLib())
	opts = append(opts, cel.OptionalTypes(cel.OptionalTypesVersion(1)))
	opts = append(opts, strings.Library...)
	opts = append(opts, getGoTemplateCelFunction())
	opts = append(opts, getDebugCelFunction())
	opts = append(opts, getFoldCelLibrary())
	opts = append(opts, collectionCelOptions()...)
	opts = append(opts, decimalSumOption())
	opts = append(opts, statisticsCelOptions()...)
	opts = append(opts, celvalues.Library())
	opts = append(opts, celscript.Library())
	opts = append(opts, cel.RegexProgramSizeLimit(celRegexProgramSizeLimit))
	return opts
}

// baseCelEnv builds, once per set of registered extensions, a CEL environment that
// holds only the static, environment-independent options. RunExpressionContext layers
// the per-call variables, registered native types and caller-provided functions on top
// with Env.Extend.
//
// This is the dominant CEL allocation/CPU saving: the function libraries and the
// validation of their declarations are paid once instead of on every compile.
// EagerlyValidateDeclarations forces the base env to validate its declarations up
// front so Extend reuses them and only validates the small per-call delta.
//
// Env.Extend uses copy-on-write and never mutates the receiver, so the cached
// base env is safe to share across goroutines.
//
// The base env is strict. Nil-safety is layered last, per call (see nilSafety).
func baseCelEnv() (*cel.Env, error) { return (*celBaseEnv.Load())() }

var celBaseEnv atomic.Pointer[func() (*cel.Env, error)]

func init() { resetCelBaseEnvs() }

// resetCelBaseEnvs drops the built base environment, so the next expression builds
// it again from the currently registered extensions.
func resetCelBaseEnvs() {
	build := sync.OnceValues(func() (*cel.Env, error) {
		opts := staticCelEnvOptions()
		opts = append(opts, cel.EagerlyValidateDeclarations(true))
		return cel.NewEnv(opts...)
	})
	celBaseEnv.Store(&build)
}

// nilSafety returns the options that make a non-strict template nil-safe. They go last: the
// nil-safe call wrappers run a call on the arguments they already evaluated, through the
// bindings of the environment the library is added to, so every function must be declared by then.
func nilSafety(strict bool) []cel.EnvOption {
	if strict {
		return nil
	}
	return []cel.EnvOption{nilsafe.Library(nilsafe.WithZeroValues())}
}

// GetCelEnv returns the full set of CEL env options: the static options, any
// types registered via RegisterType, and one variable per environment key.
//
// RunExpressionContext no longer uses this on the hot path; it compiles against
// the cached base environment (baseCelEnv) and layers the per-call options with
// Env.Extend. GetCelEnv is retained for external callers and shares the static
// option set via staticCelEnvOptions.
func GetCelEnv(environment map[string]any) []cel.EnvOption {
	opts := staticCelEnvOptions()
	if nativeTypes := currentNativeTypes(); nativeTypes.envOption != nil {
		opts = append(opts, nativeTypes.envOption)
	}

	// Load input as variables
	for k := range environment {
		opts = append(opts, cel.Variable(k, cel.DynType))
	}

	return append(opts, nilSafety(false)...)
}

// CompileEnvOptions returns the options RunExpressionContext will compile the
// template against: the static set plus the per-call variables, registered
// native types, Functions and CelEnvs.
//
// For callers that want to compile an expression themselves before running it,
// to get a source position out of the issues -- which RunExpression's error
// does not carry. Building that environment from GetCelEnv alone reports a
// template's own Functions and CelEnvs as undeclared references.
//
// A non-strict template with an Expression also gets a dyn variable for each
// root of that expression the environment lacks, as RunExpressionContext
// declares them. An expression that does not parse gets none: the caller's own
// compile of it reports the parse error.
func CompileEnvOptions(environment map[string]any, template Template) []cel.EnvOption {
	nativeTypes := currentNativeTypes()
	opts := staticCelEnvOptions()
	opts = append(opts, celEnvOptions(environment, template, nativeTypes, template.celFunctions())...)
	if template.Strict || template.Expression == "" {
		return append(opts, nilSafety(template.Strict)...)
	}
	env, err := extendedCelEnv(environment, template, nativeTypes, nil)
	if err != nil {
		return append(opts, nilSafety(false)...) // the caller's cel.NewEnv over the same options reports this error
	}
	script, err := celscript.Transpile(template.Expression, slices.Collect(maps.Keys(environment)))
	if err != nil {
		return append(opts, nilSafety(false)...)
	}
	expression, locals := template.Expression, []string(nil)
	if script.Lowered {
		expression, locals = script.CEL, script.Vars()
	}
	parsed, issues := env.Parse(expression)
	if issues != nil && issues.Err() != nil {
		return append(opts, nilSafety(false)...)
	}
	opts = append(opts, dynVariables(undeclaredRoots(env, parsed, locals))...)
	return append(opts, nilSafety(false)...)
}

// The following identifiers are reserved to allow easier embedding of CEL into a host language.
//
// Reference: https://github.com/google/cel-spec/blob/master/doc/langdef.md
var celKeywords = map[string]struct{}{
	"true":      {},
	"false":     {},
	"null":      {},
	"in":        {},
	"as":        {},
	"break":     {},
	"const":     {},
	"continue":  {},
	"else":      {},
	"for":       {},
	"function":  {},
	"if":        {},
	"import":    {},
	"let":       {},
	"loop":      {},
	"namespace": {},
	"package":   {},
	"return":    {},
	"var":       {},
	"void":      {},
	"while":     {},
	"type":      {},
}

var celIdentifierRegexp = regexp.MustCompile(`^[A-Za-z_][A-Za-z0-9_]*$`)

// IsCelKeyword returns true if the given key is a reserved word in Cel
func IsCelKeyword(key string) bool {
	_, ok := celKeywords[key]
	return ok
}

// CELKeywords returns the reserved words, sorted. Editor tooling needs the set
// itself, not just membership tests.
func CELKeywords() []string {
	out := make([]string, 0, len(celKeywords))
	for k := range celKeywords {
		out = append(out, k)
	}
	sort.Strings(out)
	return out
}

func IsValidCELIdentifier(s string) bool {
	if len(s) == 0 {
		return false
	}

	return !IsCelKeyword(s) && celIdentifierRegexp.MatchString(s)
}

func getDebugCelFunction() cel.EnvOption {
	log := logger.GetLogger("cel")
	return cel.Function("debug",
		cel.Overload("debug_dyn",
			[]*cel.Type{cel.DynType},
			cel.DynType,
			cel.UnaryBinding(func(val ref.Val) ref.Val {
				log.Debugf("%s", logger.Pretty(val.Value()))
				return val
			}),
		),
		cel.Overload("debug_string_dyn",
			[]*cel.Type{cel.StringType, cel.DynType},
			cel.DynType,
			cel.FunctionBinding(func(args ...ref.Val) ref.Val {
				log.Debugf("%s: %s", args[0].Value().(string), logger.Pretty(args[1].Value()))
				return args[1]
			}),
		),
	)
}

// getGoTemplateCelFunction returns a CEL function that calls gotemplate on a format string
func getGoTemplateCelFunction() cel.EnvOption {
	return cel.Function("f",
		cel.Overload("f_string_any",
			[]*cel.Type{
				cel.StringType, cel.DynType,
			},
			cel.StringType,
			cel.FunctionBinding(func(args ...ref.Val) ref.Val {
				format := conv.ToString(args[0])
				data := CELValue(args[1])

				env := map[string]any{}
				switch v := data.(type) {
				case map[string]any:
					env = v
				case map[string]string:
					for k, v := range v {
						env[k] = v
					}
				default:
					// Otherwise, make data available as 'data' variable
					env["data"] = v
				}

				// Use struct templater as it supports ValueFunctions and multiple delims
				st := StructTemplater{
					Context:        context.NewContext(gocontext.Background()),
					Values:         env,
					ValueFunctions: true,
					DelimSets: []Delims{
						{Left: "$(", Right: ")"},
						{Left: "{{", Right: "}}"},
					},
				}
				result, err := st.Template(format)
				if err != nil {
					return types.WrapErr(fmt.Errorf("gotemplate error: %w", err))
				}

				return types.DefaultTypeAdapter.NativeToValue(result)
			}),
		),
	)
}
