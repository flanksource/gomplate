package celscript

import (
	"maps"
	"strings"

	"cel.dev/cel-go/cel"
	celast "cel.dev/cel-go/common/ast"
)

// FreeRoots calls visit for each reference to a qualified name a.b.c in e that no comprehension
// binds, with the id of the reference's root identifier and the identifiers of the name. The variables of map,
// filter, all, exists, exists_one -- and cel.bind, where an environment enables it -- are never
// free: those macros expand to comprehensions when parsed, and a comprehension binds its
// variables. env supplies the functions that make a member call a namespaced function.
func FreeRoots(env *cel.Env, e celast.Expr, visit func(id int64, names []string)) {
	(&rootWalker{env: env, visit: visit}).walk(e, nil)
}

type rootWalker struct {
	env   *cel.Env
	visit func(id int64, names []string)
}

func (w *rootWalker) walk(e celast.Expr, bound map[string]bool) {
	switch e.Kind() {
	case celast.IdentKind, celast.SelectKind:
		if names, ok := qualifiedNames(e); ok {
			if !bound[names[0]] {
				root := e
				for root.Kind() == celast.SelectKind {
					root = root.AsSelect().Operand()
				}
				w.visit(root.ID(), names)
			}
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

func (w *rootWalker) walkAll(exprs []celast.Expr, bound map[string]bool) {
	for _, e := range exprs {
		w.walk(e, bound)
	}
}

// isNamespacedFunction reports whether a member call is a namespaced function such as
// strings.quote(x), whose target names the namespace rather than a variable.
func (w *rootWalker) isNamespacedFunction(call celast.CallExpr) bool {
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
