// Package enginebench compares CEL Script with other embeddable Go scripting engines on the
// same workloads: a scalar accumulator, a map built in a loop and a list built in a loop.
//
// It is its own module so goja and gopher-lua never become gomplate dependencies.
package enginebench

import (
	"bytes"
	"encoding/json"
	"fmt"
	"text/template"

	"github.com/dop251/goja"
	"github.com/robertkrimen/otto"
	lua "github.com/yuin/gopher-lua"

	"github.com/flanksource/gomplate/v4"
)

// Workload is one computation written for every engine. An empty source means the engine has
// no natural way to express it.
type Workload struct {
	Name      string
	CELScript string
	CELMacros string
	Template  string
	JS        string
	Lua       string
}

var Workloads = []Workload{
	{
		Name:      "sum",
		CELScript: "let t = 0\nfor i in items {\n  if i.enabled { t += i.count }\n}\nt",
		CELMacros: "items.filter(i, i.enabled).map(i, i.count).sum()",
		Template:  `{{ $t := 0 }}{{ range .items }}{{ if .enabled }}{{ $t = add $t .count }}{{ end }}{{ end }}{{ $t }}`,
		JS:        "var t = 0; for (var n = 0; n < items.length; n++) { var it = items[n]; if (it.enabled) { t += it.count } } t",
		Lua:       "local t = 0 for _, it in ipairs(items) do if it.enabled then t = t + it.count end end return t",
	},
	{
		Name:      "group",
		CELScript: "let by = {}\nfor i in items {\n  by[i.ns] = by[?i.ns].orValue(0) + i.count\n}\nby",
		Template:  `{{ $by := dict }}{{ range .items }}{{ $_ := set $by .ns (add (get $by .ns) .count) }}{{ end }}{{ toJSON $by }}`,
		JS:        "var by = {}; for (var n = 0; n < items.length; n++) { var it = items[n]; by[it.ns] = (by[it.ns] || 0) + it.count } by",
		Lua:       "local by = {} for _, it in ipairs(items) do by[it.ns] = (by[it.ns] or 0) + it.count end return by",
	},
	{
		Name:      "collect",
		CELScript: "let names = []\nfor i in items {\n  if i.enabled { names += [i.name] }\n}\nnames",
		CELMacros: "items.filter(i, i.enabled).map(i, i.name)",
		Template:  `{{ $n := list }}{{ range .items }}{{ if .enabled }}{{ $n = append $n .name }}{{ end }}{{ end }}{{ toJSON $n }}`,
		JS:        "var names = []; for (var n = 0; n < items.length; n++) { var it = items[n]; if (it.enabled) { names.push(it.name) } } names",
		Lua:       "local names = {} for _, it in ipairs(items) do if it.enabled then names[#names + 1] = it.name end end return names",
	},
}

// Items returns n input rows spread over ten namespaces.
func Items(n int) []any {
	items := make([]any, n)
	for i := range items {
		items[i] = map[string]any{
			"name": fmt.Sprintf("item-%d", i), "count": i % 7, "enabled": i%3 != 0, "ns": fmt.Sprintf("ns-%d", i%10),
		}
	}
	return items
}

// Runner evaluates a compiled workload against fresh input and returns its result as JSON.
type Runner func(items []any) (string, error)

// Engine compiles a workload's source for one engine; ok is false when it has none.
type Engine struct {
	Name    string
	Compile func(w Workload) (run Runner, ok bool, err error)
}

var Engines = []Engine{
	{"cel-script", func(w Workload) (Runner, bool, error) { return celRunner(w.CELScript) }},
	{"cel-macros", func(w Workload) (Runner, bool, error) { return celRunner(w.CELMacros) }},
	{"text-template", templateRunner},
	{"otto", ottoRunner},
	{"goja", gojaRunner},
	{"gopher-lua", luaRunner},
}

func toJSON(v any) (string, error) {
	b, err := json.Marshal(v)
	return string(b), err
}

func celRunner(src string) (Runner, bool, error) {
	if src == "" {
		return nil, false, nil
	}
	tpl := gomplate.Template{Expression: src}
	return func(items []any) (string, error) {
		out, err := gomplate.RunExpression(map[string]any{"items": items}, tpl)
		if err != nil {
			return "", err
		}
		return toJSON(out)
	}, true, nil
}

var templateFuncs = template.FuncMap{
	"add":    func(a, b any) int { return toInt(a) + toInt(b) },
	"dict":   func() map[string]any { return map[string]any{} },
	"get":    func(m map[string]any, k string) any { return m[k] },
	"set":    func(m map[string]any, k string, v any) string { m[k] = v; return "" },
	"list":   func() []any { return []any{} },
	"append": func(l []any, v any) []any { return append(l, v) },
	"toJSON": func(v any) (string, error) { return toJSON(v) },
}

func toInt(v any) int {
	if i, ok := v.(int); ok {
		return i
	}
	return 0
}

func templateRunner(w Workload) (Runner, bool, error) {
	tpl, err := template.New(w.Name).Funcs(templateFuncs).Parse(w.Template)
	if err != nil {
		return nil, false, err
	}
	return func(items []any) (string, error) {
		var out bytes.Buffer
		if err := tpl.Execute(&out, map[string]any{"items": items}); err != nil {
			return "", err
		}
		return out.String(), nil
	}, true, nil
}

func ottoRunner(w Workload) (Runner, bool, error) {
	vm := otto.New()
	script, err := vm.Compile(w.Name, w.JS)
	if err != nil {
		return nil, false, err
	}
	return func(items []any) (string, error) {
		if err := vm.Set("items", items); err != nil {
			return "", err
		}
		value, err := vm.Run(script)
		if err != nil {
			return "", err
		}
		out, err := value.Export()
		if err != nil {
			return "", err
		}
		return toJSON(out)
	}, true, nil
}

func gojaRunner(w Workload) (Runner, bool, error) {
	program, err := goja.Compile(w.Name, w.JS, false)
	if err != nil {
		return nil, false, err
	}
	vm := goja.New()
	return func(items []any) (string, error) {
		if err := vm.Set("items", items); err != nil {
			return "", err
		}
		value, err := vm.RunProgram(program)
		if err != nil {
			return "", err
		}
		return toJSON(value.Export())
	}, true, nil
}

func luaRunner(w Workload) (Runner, bool, error) {
	state := lua.NewState()
	fn, err := state.LoadString(w.Lua)
	if err != nil {
		return nil, false, err
	}
	return func(items []any) (string, error) {
		state.SetGlobal("items", toLua(state, items))
		state.Push(fn)
		if err := state.PCall(0, 1, nil); err != nil {
			return "", err
		}
		out := fromLua(state.Get(-1))
		state.Pop(1)
		return toJSON(out)
	}, true, nil
}

// toLua converts input rows to Lua tables; gopher-lua has no lazy view of Go values.
func toLua(state *lua.LState, v any) lua.LValue {
	switch t := v.(type) {
	case []any:
		table := state.CreateTable(len(t), 0)
		for _, e := range t {
			table.Append(toLua(state, e))
		}
		return table
	case map[string]any:
		table := state.CreateTable(0, len(t))
		for k, e := range t {
			table.RawSetString(k, toLua(state, e))
		}
		return table
	case string:
		return lua.LString(t)
	case int:
		return lua.LNumber(t)
	case bool:
		return lua.LBool(t)
	default:
		panic(fmt.Sprintf("toLua: unsupported %T", v))
	}
}

func fromLua(v lua.LValue) any {
	switch t := v.(type) {
	case *lua.LTable:
		if n := t.Len(); n > 0 {
			out := make([]any, 0, n)
			for i := 1; i <= n; i++ {
				out = append(out, fromLua(t.RawGetInt(i)))
			}
			return out
		}
		out := map[string]any{}
		t.ForEach(func(k, e lua.LValue) { out[k.String()] = fromLua(e) })
		return out
	case lua.LNumber:
		return float64(t)
	case lua.LString:
		return string(t)
	case lua.LBool:
		return bool(t)
	default:
		return nil
	}
}
