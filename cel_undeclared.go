package gomplate

import (
	"maps"
	"slices"
	"strings"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"github.com/flanksource/gomplate/v4/celscript"
)

// undeclaredRoots returns, sorted, the free top-level identifiers of a parsed expression that
// env cannot resolve as a variable or constant, a function, a type or an enum value. locals are
// further names to treat as declared: the variables of a lowered CEL Script, which its checker
// declares itself.
//
// A non-strict template declares each of them as dyn before it is checked. The activation
// never holds them, so they read as null through the nil-safe library -- exactly as a declared
// root holding null does -- instead of failing the check as an undeclared reference.
//
// The variables of map, filter, all, exists, exists_one -- and cel.bind, where CelEnvs enable
// it -- are never free: those macros expand to comprehensions when parsed, and a comprehension
// binds its variables.
func undeclaredRoots(env *cel.Env, parsed *cel.Ast, locals []string) []string {
	declared := map[string]bool{}
	for _, variable := range env.Variables() {
		declared[variable.Name()] = true
	}
	for _, name := range locals {
		declared[name] = true
	}
	found := map[string]bool{}
	celscript.FreeRoots(env, parsed.NativeRep().Expr(), func(_ int64, names []string) {
		if !rootResolves(env, declared, names) {
			found[strings.TrimPrefix(names[0], ".")] = true
		}
	})
	return slices.Sorted(maps.Keys(found))
}

// rootResolves reports whether the checker would resolve the qualified name, or one of its
// prefixes, without a declaration for its root (a dotted type or enum).
func rootResolves(env *cel.Env, declared map[string]bool, names []string) bool {
	for i := len(names); i > 0; i-- {
		if nameResolves(env, declared, strings.Join(names[:i], ".")) {
			return true
		}
	}
	return false
}

func nameResolves(env *cel.Env, declared map[string]bool, name string) bool {
	provider := env.CELTypeProvider()
	for _, candidate := range env.Container.ResolveCandidateNames(name) {
		if declared[candidate] || env.HasFunction(candidate) {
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
