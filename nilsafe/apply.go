package nilsafe

import (
	"sync"

	"cel.dev/cel-go/common/decls"
	"cel.dev/cel-go/common/functions"
	"cel.dev/cel-go/common/operators"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/common/types/traits"
	"cel.dev/cel-go/interpreter"
)

// The nil-safe wrappers evaluate a call's arguments to look for nulls before the call runs.
// Running the wrapped call afterwards would evaluate them all again, doubling the work at every
// level of nesting, so a wrapper runs the call on the values it already has instead.

// ValuesCall is a call that can run on argument values its caller has already evaluated, for
// call wrappers installed by other decorators.
type ValuesCall interface {
	CallValues(args []ref.Val) ref.Val
}

// boundCall is a call together with the binding its environment dispatches it to.
type boundCall struct {
	interpreter.InterpretableCall
	impl *functions.Overload
}

// callValues runs the call on vals, or falls back to running the call, which evaluates its
// arguments again, when the binding cannot be applied to values directly.
func (c *boundCall) callValues(frame *interpreter.ExecutionFrame, vals []ref.Val) ref.Val {
	if frame.CostTracker() == nil {
		if vc, ok := c.InterpretableCall.(ValuesCall); ok {
			return vc.CallValues(vals)
		}
		switch c.Function() {
		case operators.Equals:
			return equalValues(vals[0], vals[1], false)
		case operators.NotEquals:
			return equalValues(vals[0], vals[1], true)
		}
		if out, ok := applyOverload(c.ID(), c.Function(), c.OverloadID(), c.impl, vals); ok {
			return out
		}
	}
	return c.InterpretableCall.Exec(frame)
}

// equalValues is CEL's == (or != when negate) on evaluated operands.
func equalValues(lhs, rhs ref.Val, negate bool) ref.Val {
	if types.IsError(lhs) {
		return lhs
	}
	if types.IsError(rhs) {
		return rhs
	}
	if unknown, _ := types.MaybeMergeUnknowns(rhs, nil); unknown != nil || types.IsUnknown(lhs) {
		merged, _ := types.MaybeMergeUnknowns(lhs, unknown)
		return merged
	}
	eq := types.Equal(lhs, rhs)
	if negate {
		return types.Bool(eq != types.True)
	}
	return eq
}

// applyOverload applies impl to vals the way cel-go's call instructions do: strict functions
// return the first error or the merged unknowns, the first operand must carry the overload's
// trait, and otherwise a receiver operand gets the call. ok is false when impl cannot be applied
// directly: late-bound, async, or without an implementation for this arity.
func applyOverload(id int64, function, overload string, impl *functions.Overload, vals []ref.Val) (out ref.Val, ok bool) {
	if impl == nil || impl.LateBound || impl.Async != nil {
		return nil, false
	}
	strict := !impl.NonStrict
	if strict {
		var unknown *types.Unknown
		for _, v := range vals {
			if types.IsError(v) {
				return v, true
			}
			unknown, _ = types.MaybeMergeUnknowns(v, unknown)
		}
		if unknown != nil {
			return unknown, true
		}
	}
	var call func() ref.Val
	switch {
	case len(vals) == 0:
		if impl.Function == nil {
			return nil, false
		}
		return label(id, impl.Function()), true
	case len(vals) == 1 && impl.Unary != nil:
		call = func() ref.Val { return impl.Unary(vals[0]) }
	case len(vals) == 2 && impl.Binary != nil:
		call = func() ref.Val { return impl.Binary(vals[0], vals[1]) }
	case impl.Function != nil:
		call = func() ref.Val { return impl.Function(vals...) }
	default:
		return nil, false
	}
	first := vals[0]
	switch {
	case impl.OperandTrait == 0 || (!strict && types.IsUnknownOrError(first)) || first.Type().HasTrait(impl.OperandTrait):
		return label(id, call()), true
	case first.Type().HasTrait(traits.ReceiverType):
		return label(id, first.(traits.Receiver).Receive(function, overload, vals[1:])), true
	default:
		return types.NewErrWithNodeID(id, "no such overload: %s", function), true
	}
}

func label(id int64, v ref.Val) ref.Val {
	if err, ok := v.(*types.Err); ok && err.NodeID() == 0 {
		return types.LabelErrNode(id, err)
	}
	return v
}

// overloadFor finds the binding the planner chose for call: by overload id, else by function name.
func overloadFor(fns map[string]*decls.FunctionDecl, call interpreter.InterpretableCall) (*functions.Overload, error) {
	decl := fns[call.Function()]
	if decl == nil {
		return nil, nil
	}
	bindings, err := bindingsOf(decl)
	if err != nil {
		return nil, err
	}
	var byName *functions.Overload
	for _, b := range bindings {
		if call.OverloadID() != "" && b.Operator == call.OverloadID() {
			return b, nil
		}
		if b.Operator == call.Function() {
			byName = b
		}
	}
	return byName, nil
}

// bindingsByDecl caches each declaration's bindings: declarations are immutable and shared by
// every environment extended from the one that declared them.
var bindingsByDecl sync.Map

func bindingsOf(decl *decls.FunctionDecl) ([]*functions.Overload, error) {
	if cached, ok := bindingsByDecl.Load(decl); ok {
		return cached.([]*functions.Overload), nil
	}
	bindings, err := decl.Bindings()
	if err != nil {
		return nil, err
	}
	bindingsByDecl.Store(decl, bindings)
	return bindings, nil
}
