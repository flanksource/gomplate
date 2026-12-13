package nilsafe

import (
	"slices"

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
	return c.Exec(frame)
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
		if len(vals) == 2 && impl.Binary != nil {
			if v := binaryPrecedence(vals[0], vals[1]); v != nil {
				return v, true
			}
		} else {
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

// binaryPrecedence is cel-go's evalBinary ordering for a strict two-operand call: a left error
// wins, then a left unknown (merged with a right unknown), then a right error or unknown. It
// returns nil when both operands are plain values.
func binaryPrecedence(lhs, rhs ref.Val) ref.Val {
	if types.IsError(lhs) {
		return lhs
	}
	if types.IsUnknown(lhs) {
		if types.IsUnknown(rhs) {
			merged, _ := types.MaybeMergeUnknowns(lhs, rhs.(*types.Unknown))
			return merged
		}
		return lhs
	}
	if types.IsUnknownOrError(rhs) {
		return rhs
	}
	return nil
}

func label(id int64, v ref.Val) ref.Val {
	if err, ok := v.(*types.Err); ok && err.NodeID() == 0 {
		return types.LabelErrNode(id, err)
	}
	return v
}

// overloadFor finds the binding the planner chose for call: by overload id, else by function name.
//
// The by-name binding is only a stand-in for a call the planner left without an overload id. A
// call with an id that the captured declaration lacks belongs to an overload added to a child
// environment, which the planned call dispatches itself, so it has no binding here.
func (l *library) overloadFor(call interpreter.InterpretableCall) (*functions.Overload, error) {
	decl := l.env.Functions()[call.Function()]
	if decl == nil {
		return nil, nil
	}
	bindings, err := l.bindingsOf(decl)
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
	if id := call.OverloadID(); id != "" && !slices.ContainsFunc(decl.OverloadDecls(), func(o *decls.OverloadDecl) bool { return o.ID() == id }) {
		return nil, nil
	}
	return byName, nil
}

// bindingsOf caches each declaration's bindings on the library, so they live only as long as the
// environments that share it.
func (l *library) bindingsOf(decl *decls.FunctionDecl) ([]*functions.Overload, error) {
	if cached, ok := l.bindings.Load(decl); ok {
		return cached.([]*functions.Overload), nil
	}
	bindings, err := decl.Bindings()
	if err != nil {
		return nil, err
	}
	l.bindings.Store(decl, bindings)
	return bindings, nil
}
