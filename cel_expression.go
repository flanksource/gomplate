package gomplate

import (
	"encoding/binary"
	"fmt"
	"maps"
	"slices"
	"strings"
	"sync/atomic"
	"time"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	commonsContext "github.com/flanksource/commons/context"
	"github.com/flanksource/commons/properties"
	"github.com/flanksource/gomplate/v4/celscript"
	"github.com/flanksource/gomplate/v4/celvalues"
	"github.com/patrickmn/go-cache"
	"github.com/samber/oops"
)

var celExpressionCache = cache.New(time.Hour, time.Hour)

func RunExpression(environment map[string]any, template Template) (any, error) {
	return RunExpressionContext(newContext(), environment, template)
}

func RunExpressionContext(ctx commonsContext.Context, environment map[string]any, template Template) (any, error) {
	tracker := celTrackerFromContext(ctx)
	if tracker != nil {
		if err := tracker.begin(); err != nil {
			return nil, err
		}
		defer tracker.abort()
	}

	functions := template.celFunctions()
	impls, err := celFunctionImpls(functions)
	if err != nil {
		return nil, oops.With("template", template.Expression).Wrap(err)
	}
	nativeTypes := currentNativeTypes()
	data := celInput(environment, nativeTypes)
	var cacheKey string
	var program cel.Program
	var ast *cel.Ast
	cacheable := tracker == nil && template.IsCacheable()
	if cacheable {
		cacheKey = template.celCacheKey(environment, nativeTypes.generation, functions)
		cached, found := celExpressionCache.Get(cacheKey)
		if found {
			if cachedProgram, ok := cached.(*cel.Program); ok {
				program = *cachedProgram
			}
		}
	}

	if program == nil {
		program, ast, err = compileCELProgram(data, template, nativeTypes, tracker != nil)
		if err != nil {
			return "", err
		}
		if cacheable {
			celExpressionCache.Set(cacheKey, &program, template.CacheTime)
		}
	}

	var activation any = data
	if impls != nil {
		if activation, err = cel.FunctionVars(data, impls); err != nil {
			return nil, oops.With("template", template.Expression).Wrap(err)
		}
	}
	out, details, err := program.Eval(activation)
	if tracker != nil {
		tracker.complete(ast, details, out)
	}
	if err != nil {
		return nil, oops.With("template", template.Expression).Wrap(err)
	}
	if ctx.Logger != nil && out.Value() != template.Expression && properties.On(false, "gomplate.log") {
		ctx.Logger.V(4).Infof("templated %s => %v", template.ShortString(), out)
	}
	return CELValue(out), nil
}

// celInput presents the environment to CEL without copying it: each value is wrapped in its
// CEL form, and the maps, lists and structs beneath it are converted only as an expression
// reads them. Registered native types are left for the environment's native type provider.
func celInput(environment map[string]any, nativeTypes *nativeTypeSnapshot) map[string]any {
	var data map[string]any
	adapter := celvalues.NewAdapter(types.DefaultTypeAdapter)
	for key, value := range environment {
		if nativeTypes.preserves(value) {
			continue
		}
		if data == nil {
			data = maps.Clone(environment)
		}
		data[key] = adapter.NativeToValue(value)
	}
	if data == nil {
		return environment // every value is a registered native type, or there are none
	}
	return data
}

func compileCELProgram(data map[string]any, template Template, nativeTypes *nativeTypeSnapshot, trackState bool) (cel.Program, *cel.Ast, error) {
	script, err := celscript.Transpile(template.Expression, slices.Collect(maps.Keys(data)))
	if err != nil {
		return nil, nil, oops.With("template", template.Expression).Wrap(err)
	}
	var env *cel.Env
	var ast *cel.Ast
	if script.Lowered {
		if env, err = scriptCelEnv(data, template, nativeTypes, script); err != nil {
			return nil, nil, err
		}
		if env, ast, err = script.Compile(env); err != nil {
			return nil, nil, oops.With("template", template.Expression).Wrap(err)
		}
	} else {
		expression := strings.ReplaceAll(template.Expression, "\n", " ")
		if trackState {
			expression = template.Expression
		}
		if env, ast, err = checkCELExpression(data, template, nativeTypes, expression); err != nil {
			return nil, nil, err
		}
	}

	// OptOptimize folds constants and precompiles regexes while the program is
	// built. That makes this function -- the cache=miss path -- allocate a few
	// percent more, which is the trade being bought: a program is compiled once
	// and then evaluated from celExpressionCache for an hour, so the work moves
	// off the hot path. Do not "fix" a compile-path allocation regression here by
	// dropping it.
	evalOptions := []cel.EvalOption{cel.OptOptimize}
	if trackState {
		evalOptions = append(evalOptions, cel.OptTrackState)
	}
	program, err := env.Program(ast, cel.EvalOptions(evalOptions...))
	if err != nil {
		return nil, nil, err
	}
	return program, ast, nil
}

// checkCELExpression parses expression in the template's environment and type-checks it,
// returning the environment that checked it. Compile is parse then check; splitting them lets a
// non-strict template declare the roots the environment lacks (undeclaredRoots) from the one
// parse, so they read as null instead of failing as undeclared references. Strict templates
// keep the checker's undeclared reference error.
func checkCELExpression(data map[string]any, template Template, nativeTypes *nativeTypeSnapshot, expression string) (*cel.Env, *cel.Ast, error) {
	env, err := extendedCelEnv(data, template, nativeTypes, celDeclarations{})
	if err != nil {
		return nil, nil, err
	}
	parsed, issues := env.Parse(expression)
	if issues != nil && issues.Err() != nil {
		return nil, nil, oops.With("template", template.Expression).Errorf("issues: %s", issues.String())
	}
	if !template.Strict {
		if undeclared := undeclaredRoots(env, parsed, nil); len(undeclared) > 0 {
			if env, err = extendedCelEnv(data, template, nativeTypes, celDeclarations{undeclared: undeclared}); err != nil {
				return nil, nil, err
			}
		}
	}
	checked, issues := env.Check(parsed)
	if issues != nil && issues.Err() != nil {
		return nil, nil, oops.With("template", template.Expression).Errorf("issues: %s", issues.String())
	}
	return env, checked, nil
}

// scriptCelEnv is the environment a lowered script is compiled in. A non-strict template also
// declares the roots its leaf expressions read that neither the environment nor the script
// declares, so they read as null as in a single expression. A script that does not parse gets
// none: script.Compile reports the error at its script position.
func scriptCelEnv(data map[string]any, template Template, nativeTypes *nativeTypeSnapshot, script *celscript.Program) (*cel.Env, error) {
	env, err := extendedCelEnv(data, template, nativeTypes, celDeclarations{script: true})
	if err != nil || template.Strict {
		return env, err
	}
	parsed, issues := env.Parse(script.CEL)
	if issues != nil && issues.Err() != nil {
		return env, nil
	}
	if undeclared := undeclaredRoots(env, parsed, script.Vars()); len(undeclared) > 0 {
		return extendedCelEnv(data, template, nativeTypes, celDeclarations{script: true, undeclared: undeclared})
	}
	return env, nil
}

var (
	extendedCelEnvCache = cache.New(time.Hour, time.Hour)
	// extendedCelEnvBuilds counts the environments built for the cache, for its specs.
	extendedCelEnvBuilds atomic.Int64
)

type celDeclarations struct {
	script     bool
	undeclared []string
}

// extendedCelEnv layers the per-call declarations over the base environment, plus a dyn
// variable for each undeclared root. Declarations alone decide the result, so it is cached by
// them; CelEnvs are opaque and never cached.
func extendedCelEnv(data map[string]any, template Template, nativeTypes *nativeTypeSnapshot, decls celDeclarations) (*cel.Env, error) {
	functions := template.celFunctions()
	base, err := baseCelEnv()
	if err != nil {
		return nil, err
	}
	options := append(celEnvOptions(data, template, nativeTypes, functions), dynVariables(decls.undeclared)...)
	// CEL rebuilds every function binding when a caller adds a function. Keep
	// statement markers out of that dispatcher for plain expressions.
	if decls.script {
		options = append(options, celscript.Library())
	}
	options = append(options, nilSafety(template.Strict)...)
	if len(template.CelEnvs) > 0 {
		return base.Extend(options...)
	}

	key := celEnvCacheKey(data, template.Strict, nativeTypes.generation, functions)
	if decls.script {
		key += "\x00script"
	}
	if len(decls.undeclared) > 0 {
		key += "\x00undeclared:" + strings.Join(decls.undeclared, ",")
	}
	if cached, found := extendedCelEnvCache.Get(key); found {
		return cached.(*cel.Env), nil
	}
	env, err := base.Extend(options...)
	if err != nil {
		return nil, err
	}
	extendedCelEnvBuilds.Add(1)
	extendedCelEnvCache.SetDefault(key, env)
	return env, nil
}

func celEnvCacheKey(data map[string]any, strict bool, nativeTypeGeneration uint64, functions []CelFunction) string {
	names := slices.Sorted(maps.Keys(data))
	return fmt.Sprintf("%t:%d:%s:%s", strict, nativeTypeGeneration, strings.Join(names, ","), celFunctionSignature(functions))
}

func celEnvOptions(data map[string]any, template Template, nativeTypes *nativeTypeSnapshot, functions []CelFunction) []cel.EnvOption {
	envOptions := make([]cel.EnvOption, 0, len(data)+len(functions)+len(template.CelEnvs)+1)
	if nativeTypes.envOption != nil {
		envOptions = append(envOptions, nativeTypes.envOption)
	}
	for key := range data {
		envOptions = append(envOptions, cel.Variable(key, cel.DynType))
	}
	envOptions = append(envOptions, celFunctionDeclarations(functions)...)
	envOptions = append(envOptions, template.CelEnvs...)
	return envOptions
}

func dynVariables(names []string) []cel.EnvOption {
	options := make([]cel.EnvOption, 0, len(names))
	for _, name := range names {
		options = append(options, cel.Variable(name, cel.DynType))
	}
	return options
}

// celCacheKey reserves a zero byte for structured keys. A label in the default profile
// can use its original string directly unless it starts with the reserved byte.
func (t Template) celCacheKey(environment map[string]any, nativeTypeGeneration uint64, functions []CelFunction) string {
	if t.CacheKey != "" && t.CacheKey[0] != 0 && !t.Strict && nativeTypeGeneration == 0 {
		return t.CacheKey
	}

	var buffer [256]byte
	key := append(buffer[:0], 0, 0)
	if t.Strict {
		key[1] = 1
	}
	key = binary.AppendUvarint(key, nativeTypeGeneration)
	if t.CacheKey != "" {
		key = append(key, 0)
		return string(append(key, t.CacheKey...))
	}
	key = t.appendCacheKey(append(key, 1), environment)
	return string(appendCELFunctionSignature(key, functions))
}
