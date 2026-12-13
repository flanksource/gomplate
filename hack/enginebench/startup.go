package enginebench

import (
	"sync"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"

	"github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/celscript"
	"github.com/flanksource/gomplate/v4/celvalues"
)

// StartupEngines build everything on each Compile call, with no program cache. Every engine
// except CEL already creates a new VM per Compile. CEL comes in two variants: compiling against
// an environment shared by the process (what gomplate does for a new expression), and building
// the environment too (a process's first expression).
var StartupEngines = []Engine{
	{"cel-script/shared-env", func(w Workload) (Runner, bool, error) { return celProgram(w.CELScript, false) }},
	{"cel-script/new-env", func(w Workload) (Runner, bool, error) { return celProgram(w.CELScript, true) }},
	{"cel-macros/shared-env", func(w Workload) (Runner, bool, error) { return celProgram(w.CELMacros, false) }},
	{"cel-macros/new-env", func(w Workload) (Runner, bool, error) { return celProgram(w.CELMacros, true) }},
	{"text-template", templateRunner},
	{"otto", ottoRunner},
	{"goja", gojaRunner},
	{"gopher-lua", luaRunner},
}

var celInputs = map[string]any{"items": nil}

var sharedCelEnv = sync.OnceValues(func() (*cel.Env, error) {
	return cel.NewEnv(gomplate.CompileEnvOptions(celInputs, gomplate.Template{})...)
})

// celProgram compiles src the way RunExpression does on a cache miss, and evaluates it with
// gomplate's lazy input adapter.
func celProgram(src string, newEnv bool) (Runner, bool, error) {
	if src == "" {
		return nil, false, nil
	}
	env, err := sharedCelEnv()
	if newEnv {
		env, err = cel.NewEnv(gomplate.CompileEnvOptions(celInputs, gomplate.Template{})...)
	}
	if err != nil {
		return nil, false, err
	}
	script, err := celscript.Transpile(src, []string{"items"})
	if err != nil {
		return nil, false, err
	}
	env, ast, err := script.Compile(env)
	if err != nil {
		return nil, false, err
	}
	program, err := env.Program(ast, cel.EvalOptions(cel.OptOptimize))
	if err != nil {
		return nil, false, err
	}
	adapter := celvalues.NewAdapter(types.DefaultTypeAdapter)
	return func(items []any) (string, error) {
		out, _, err := program.Eval(map[string]any{"items": adapter.NativeToValue(items)})
		if err != nil {
			return "", err
		}
		return toJSON(gomplate.CELValue(out))
	}, true, nil
}
