package nilsafe

import (
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/interpreter"
)

// ValuesCall is a call that can run on argument values its caller has already evaluated.
type ValuesCall interface {
	CallValues(args []ref.Val) ref.Val
}

type boundCall struct {
	interpreter.InterpretableCall
	args []interpreter.InterpretableV2
}

// Only the planned instruction knows the program's selected overload. While it
// executes, let its operands return the values already checked by nilsafe.
// Keep the values on the execution frame since programs can run concurrently.
type callScope struct {
	interpreter.Activation
	args []interpreter.InterpretableV2
	vals []ref.Val
}

func (c *boundCall) callValues(frame *interpreter.ExecutionFrame, vals []ref.Val) ref.Val {
	if frame.CostTracker() != nil || len(vals) == 0 {
		return c.Exec(frame)
	}
	if vc, ok := c.InterpretableCall.(ValuesCall); ok {
		return vc.CallValues(vals)
	}
	previous := frame.Scope()
	frame.SetScope(&callScope{Activation: previous, args: c.args, vals: vals})
	defer frame.SetScope(previous)
	return c.Exec(frame)
}

func argumentValue(frame *interpreter.ExecutionFrame, id int64) (ref.Val, bool) {
	if scope, ok := frame.Scope().(*callScope); ok {
		for i, arg := range scope.args {
			if arg.ID() == id {
				return scope.vals[i], true
			}
		}
	}
	return nil, false
}

type argument struct{ interpreter.InterpretableV2 }

func (a *argument) Exec(frame *interpreter.ExecutionFrame) ref.Val {
	if v, ok := argumentValue(frame, a.ID()); ok {
		return v
	}
	return a.InterpretableV2.Exec(frame)
}

type argumentConstructor struct {
	interpreter.InterpretableConstructor
}

func (a *argumentConstructor) Exec(frame *interpreter.ExecutionFrame) ref.Val {
	if v, ok := argumentValue(frame, a.ID()); ok {
		return v
	}
	return a.InterpretableConstructor.Exec(frame)
}

type argumentCall struct{ interpreter.InterpretableCall }

func (a *argumentCall) Exec(frame *interpreter.ExecutionFrame) ref.Val {
	if v, ok := argumentValue(frame, a.ID()); ok {
		return v
	}
	return a.InterpretableCall.Exec(frame)
}
