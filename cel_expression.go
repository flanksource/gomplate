package gomplate

import (
	"fmt"
	"maps"
	"slices"
	"strconv"
	"strings"
	"sync/atomic"
	"time"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	commonsContext "github.com/flanksource/commons/context"
	"github.com/flanksource/commons/properties"
	"github.com/flanksource/gomplate/v4/celvalues"
	"github.com/patrickmn/go-cache"
	"github.com/samber/oops"
)

var celExpressionCache = cache.New(time.Hour, time.Hour)

// RunExpression evaluates a CEL template and returns native result values.
func RunExpression(environment map[string]any, template Template) (any, error) {
	return RunExpressionContext(newContext(), environment, template)
}

// RunExpressionContext reuses eligible programs and records evaluation state when requested.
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
	cacheKey := template.celCacheKey(environment, nativeTypes.generation, functions)

	var program cel.Program
	var ast *cel.Ast
	if tracker == nil && template.IsCacheable() {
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
		if tracker == nil && template.IsCacheable() {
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

// compileCELProgram applies strictness, native types and optional state tracking to compilation.
func compileCELProgram(data map[string]any, template Template, nativeTypes *nativeTypeSnapshot, trackState bool) (cel.Program, *cel.Ast, error) {
	env, err := extendedCelEnv(data, template, nativeTypes)
	if err != nil {
		return nil, nil, err
	}
	expression := strings.ReplaceAll(template.Expression, "\n", " ")
	if trackState {
		expression = template.Expression
	}
	ast, issues := env.Compile(expression)
	if issues != nil && issues.Err() != nil {
		return nil, nil, oops.With("template", template.Expression).Errorf("issues: %s", issues.String())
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

// celEnvOptions declares input variables and adds caller functions and native types.
func celEnvOptions(data map[string]any, template Template, nativeTypes *nativeTypeSnapshot) []cel.EnvOption {
	envOptions := make([]cel.EnvOption, 0, len(data)+len(template.Functions)+len(template.CelEnvs)+1)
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

// celCacheKey separates strict semantics and native type generations from caller keys.
func (t Template) celCacheKey(environment map[string]any, nativeTypeGeneration uint64) string {
	key := t.cacheKey(environment)
	return strconv.FormatBool(t.Strict) + ":" + strconv.FormatUint(nativeTypeGeneration, 10) + ":" + strconv.Itoa(len(key)) + ":" + key
}
