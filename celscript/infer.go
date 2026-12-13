package celscript

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/ast"
	"cel.dev/cel-go/common/types"
)

// Script variables change as a script runs, so they are first checked as dyn. inferTypes then
// gives a variable a type when every value assigned to it has one fully concrete type, so that
// using it with the wrong type is a compile error. A type computed while every variable was dyn
// has no dyn in it to refine, so it cannot change once other variables are typed, which makes a
// second check with these types sound.
func inferTypes(checked *cel.Ast) map[string]*types.Type {
	tree := checked.NativeRep()
	assigned := map[string][]*types.Type{}
	untyped := map[string]bool{}
	assign := func(name string, t *types.Type) {
		if t == nil {
			untyped[name] = true
			return
		}
		assigned[name] = append(assigned[name], t)
	}
	ast.PreOrderVisit(tree.Expr(), ast.NewExprVisitor(func(e ast.Expr) {
		if e.Kind() != ast.CallKind {
			return
		}
		call := e.AsCall()
		args := call.Args()
		switch call.FunctionName() {
		case setFunc:
			assign(literalName(args[0]), tree.GetType(args[1].ID()))
		case setPathFunc, updatePathFunc:
			untyped[literalName(args[0])] = true
		case forFunc:
			key, value := literalName(args[0]), literalName(args[1])
			keyType, valueType := loopTypes(tree.GetType(args[2].ID()), value != "")
			assign(key, keyType)
			if value != "" {
				assign(value, valueType)
			}
		}
	}))
	out := map[string]*types.Type{}
	for name, ts := range assigned {
		if untyped[name] || !concrete(ts[0]) {
			continue
		}
		same := true
		for _, t := range ts[1:] {
			same = same && t.IsExactType(ts[0])
		}
		if same {
			out[name] = ts[0]
		}
	}
	return out
}

// loopTypes returns the types of a for loop's variables over a range of type rng, or nil when
// the range is not a typed list or map.
func loopTypes(rng *types.Type, twoVars bool) (key, value *types.Type) {
	switch {
	case rng == nil:
		return nil, nil
	case rng.Kind() == types.ListKind:
		if twoVars {
			return types.IntType, rng.Parameters()[0]
		}
		return rng.Parameters()[0], nil
	case rng.Kind() == types.MapKind:
		return rng.Parameters()[0], rng.Parameters()[1]
	}
	return nil, nil
}

// concrete reports whether t, and every type inside it, is known. Null is not: nil-safe
// evaluation lets a null stand in for a zero value of any type.
func concrete(t *types.Type) bool {
	switch t.Kind() {
	case types.DynKind, types.AnyKind, types.TypeParamKind, types.ErrorKind, types.NullTypeKind:
		return false
	}
	for _, p := range t.Parameters() {
		if !concrete(p) {
			return false
		}
	}
	return true
}

func literalName(e ast.Expr) string {
	if e.Kind() != ast.LiteralKind {
		return ""
	}
	name, _ := e.AsLiteral().(types.String)
	return string(name)
}
