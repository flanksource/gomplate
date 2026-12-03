package catalog

import (
	"fmt"
	"reflect"
	"sort"
	"strings"

	"github.com/flanksource/gomplate/v4/genmonarch"
)

// TemplateFunctions declares a program's Go-template functions from the FuncMap
// it renders with, documented by docs (name → Markdown description).
//
// Signatures come from reflection, so they carry types but not parameter
// names: a binary has no source to read them from. No function is called to
// inspect it, so a namespace accessor (`func() any` returning a value with
// methods, the way gomplate registers `strings`) is declared as itself; declare
// its methods as genmonarch.Function entries ("ns.Method") in Host.Template.
//
// Every function must be documented, and every description must name a
// function: the catalogue is what authors read, so an undocumented or stale
// entry is an error rather than a silent gap.
func TemplateFunctions(funcs map[string]any, docs map[string]string) ([]genmonarch.Function, error) {
	out, err := ReflectTemplateFunctions(funcs)
	if err != nil {
		return nil, err
	}

	var undocumented []string
	described := map[string]bool{}
	for i, fn := range out {
		doc, ok := docs[fn.Name]
		if !ok {
			undocumented = append(undocumented, fn.Name)
			continue
		}
		out[i].Doc = doc
		described[fn.Name] = true
	}
	var stale []string
	for name := range docs {
		if !described[name] {
			stale = append(stale, name)
		}
	}
	if len(undocumented) > 0 || len(stale) > 0 {
		sort.Strings(undocumented)
		sort.Strings(stale)
		return nil, fmt.Errorf("catalog: template functions without a description: [%s]; descriptions without a function: [%s]",
			strings.Join(undocumented, ", "), strings.Join(stale, ", "))
	}
	return out, nil
}

// ReflectTemplateFunctions declares each FuncMap entry by its reflected
// signature, sorted by name, without descriptions: for a host whose functions
// are not documented, such as an embedded playground. It never calls a
// function. Prefer TemplateFunctions, which requires a description for each.
func ReflectTemplateFunctions(funcs map[string]any) ([]genmonarch.Function, error) {
	out := make([]genmonarch.Function, 0, len(funcs))
	for name, fn := range funcs {
		t := reflect.TypeOf(fn)
		if t == nil || t.Kind() != reflect.Func {
			return nil, fmt.Errorf("catalog: template function %q is a %T, not a function", name, fn)
		}
		out = append(out, genmonarch.Function{Name: name, Namespace: namespaceOf(name), Signature: signature(t)})
	}
	sort.Slice(out, func(i, j int) bool { return out[i].Name < out[j].Name })
	return out, nil
}

// signature renders a function type the way genmonarch renders gomplate's:
// "(string, ...any) (string, error)".
func signature(t reflect.Type) string {
	var args []string
	for i := 0; i < t.NumIn(); i++ {
		arg := t.In(i).String()
		if t.IsVariadic() && i == t.NumIn()-1 {
			arg = "..." + strings.TrimPrefix(arg, "[]")
		}
		args = append(args, arg)
	}
	var results []string
	for i := 0; i < t.NumOut(); i++ {
		results = append(results, t.Out(i).String())
	}
	sig := "(" + strings.Join(args, ", ") + ")"
	switch len(results) {
	case 0:
	case 1:
		sig += " " + results[0]
	default:
		sig += " (" + strings.Join(results, ", ") + ")"
	}
	return strings.NewReplacer("interface {}", "any", "[]uint8", "[]byte").Replace(sig)
}
