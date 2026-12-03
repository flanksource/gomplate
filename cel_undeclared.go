package gomplate

import (
	"maps"
	"slices"
	"strings"

	"cel.dev/cel-go/cel"
	celast "cel.dev/cel-go/common/ast"
	"cel.dev/cel-go/common/types"
)

// undeclaredRoots returns, sorted, the free top-level identifiers of a parsed expression that
// env cannot resolve as a variable or constant, a function, a type or an enum value.
//
// A non-strict template declares each of them as dyn before it is checked. The activation
// never holds them, so they read as null through the nil-safe library -- exactly as a declared
// root holding null does -- instead of failing the check as an undeclared reference.
//
// The variables of map, filter, all, exists, exists_one -- and cel.bind, where CelEnvs enable
// it -- are never free: those macros expand to comprehensions when parsed, and a comprehension
// binds its variables.
func undeclaredRoots(env *cel.Env, parsed *cel.Ast) []string {
	w := &freeRootWalker{env: env, declared: map[string]bool{}, found: map[string]bool{}}
	for _, variable := range env.Variables() {
		w.declared[variable.Name()] = true
	}
	w.walk(parsed.NativeRep().Expr(), nil)
	return slices.Sorted(maps.Keys(w.found))
}

type freeRootWalker struct {
	env             *cel.Env
	declared, found map[string]bool
}

func (w *freeRootWalker) walk(e celast.Expr, bound map[string]bool) {
	switch e.Kind() {
	case celast.IdentKind, celast.SelectKind:
		if names, ok := qualifiedNames(e); ok {
			w.reference(names, bound)
		} else {
			w.walk(e.AsSelect().Operand(), bound)
		}
	case celast.CallKind:
		call := e.AsCall()
		if call.IsMemberFunction() && !w.isNamespacedFunction(call) {
			w.walk(call.Target(), bound)
		}
		w.walkAll(call.Args(), bound)
	case celast.ListKind:
		w.walkAll(e.AsList().Elements(), bound)
	case celast.MapKind:
		for _, entry := range e.AsMap().Entries() {
			w.walk(entry.AsMapEntry().Key(), bound)
			w.walk(entry.AsMapEntry().Value(), bound)
		}
	case celast.StructKind:
		for _, field := range e.AsStruct().Fields() {
			w.walk(field.AsStructField().Value(), bound)
		}
	case celast.ComprehensionKind:
		c := e.AsComprehension()
		w.walk(c.IterRange(), bound)
		w.walk(c.AccuInit(), bound)
		inner := maps.Clone(bound)
		if inner == nil {
			inner = map[string]bool{}
		}
		for _, name := range []string{c.IterVar(), c.IterVar2(), c.AccuVar()} {
			if name != "" {
				inner[name] = true
			}
		}
		w.walkAll([]celast.Expr{c.LoopCondition(), c.LoopStep(), c.Result()}, inner)
	}
}

func (w *freeRootWalker) walkAll(exprs []celast.Expr, bound map[string]bool) {
	for _, e := range exprs {
		w.walk(e, bound)
	}
}

// reference records the root of a qualified name a.b.c unless a comprehension binds it or the
// checker would resolve the name, or one of its prefixes, without it (a dotted type or enum).
func (w *freeRootWalker) reference(names []string, bound map[string]bool) {
	if bound[names[0]] {
		return
	}
	for i := len(names); i > 0; i-- {
		if w.resolves(strings.Join(names[:i], ".")) {
			return
		}
	}
	w.found[strings.TrimPrefix(names[0], ".")] = true
}

func (w *freeRootWalker) resolves(name string) bool {
	provider := w.env.CELTypeProvider()
	for _, candidate := range w.env.Container.ResolveCandidateNames(name) {
		if w.declared[candidate] || w.env.HasFunction(candidate) {
			return true
		}
		if _, found := provider.FindIdent(candidate); found {
			return true
		}
		if _, found := provider.FindStructType(candidate); found {
			return true
		}
		if provider.EnumValue(candidate).Type() != types.ErrType {
			return true
		}
	}
	return false
}

// isNamespacedFunction reports whether a member call is a namespaced function such as
// strings.quote(x), whose target names the namespace rather than a variable.
func (w *freeRootWalker) isNamespacedFunction(call celast.CallExpr) bool {
	names, ok := qualifiedNames(call.Target())
	if !ok {
		return false
	}
	qualified := strings.Join(names, ".") + "." + call.FunctionName()
	for _, candidate := range w.env.Container.ResolveCandidateNames(qualified) {
		if w.env.HasFunction(candidate) {
			return true
		}
	}
	return false
}

// qualifiedNames returns the identifiers of a select chain rooted at an identifier, a.b.c as
// [a b c]. A presence test has(a.b) qualifies only its operand, as the checker resolves it.
func qualifiedNames(e celast.Expr) ([]string, bool) {
	switch e.Kind() {
	case celast.IdentKind:
		return []string{e.AsIdent()}, true
	case celast.SelectKind:
		sel := e.AsSelect()
		names, ok := qualifiedNames(sel.Operand())
		if !ok || sel.IsTestOnly() {
			return names, ok
		}
		return append(names, sel.FieldName()), true
	}
	return nil, false
}
