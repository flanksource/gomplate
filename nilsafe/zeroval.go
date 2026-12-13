package nilsafe

import (
	"slices"

	"cel.dev/cel-go/common/operators"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/common/types/traits"
	"cel.dev/cel-go/interpreter"
)

func zeroValueFor(t ref.Type) ref.Val {
	switch t {
	case types.IntType:
		return types.IntZero
	case types.UintType:
		return types.Uint(0)
	case types.DoubleType:
		return types.Double(0)
	case types.BoolType:
		return types.False
	case types.StringType:
		return types.String("")
	case types.BytesType:
		return types.Bytes{}
	// Deliberately no case for TimestampType or DurationType. A number has a
	// zero and a string has an empty, but an instant has neither -- every moment
	// is a real moment, and time.Unix(0, 0) is 1970 rather than "missing". A
	// missing date substituted for the epoch is the oldest date there is, so
	// `observed < deadline` answered "overdue" about a date nobody recorded:
	// the most wrong answer available, and silently. Null propagates instead.
	default:
		return types.NullValue
	}
}

func inferTypeFromPeers(vals []ref.Val, nullIdx int) ref.Type {
	for i, v := range vals {
		if i != nullIdx && v != types.NullValue {
			return v.Type()
		}
	}
	return types.NullType
}

type zeroValueCall struct{ boundCall }

func (c *zeroValueCall) Eval(ctx interpreter.Activation) ref.Val {
	return interpreter.EvalActivation(ctx, c.Exec)
}

func (c *zeroValueCall) Exec(frame *interpreter.ExecutionFrame) ref.Val {
	if v, ok := argumentValue(frame, c.ID()); ok {
		return v
	}
	vals := make([]ref.Val, len(c.args))
	for i, arg := range c.args {
		vals[i] = arg.Exec(frame)
	}
	return c.ExecValues(frame, vals)
}

func (c *zeroValueCall) ExecValues(frame *interpreter.ExecutionFrame, vals []ref.Val) ref.Val {
	if !slices.Contains[[]ref.Val, ref.Val](vals, types.NullValue) {
		return c.callValues(frame, vals)
	}

	fn := c.Function()
	if !isOperator(fn) {
		return types.NullValue
	}

	for i, v := range vals {
		if v == types.NullValue {
			vals[i] = zeroValueFor(inferTypeFromPeers(vals, i))
			// No zero value stands in for this type, so there is nothing to
			// compute with. Null propagates, which is the library's own contract
			// for a missing thing, rather than an arbitrary sentinel being
			// invented or the operator reporting itself as unsupported.
			if vals[i] == types.NullValue {
				return types.NullValue
			}
		}
	}
	return dispatchOp(fn, vals)
}

type zeroValueEq struct{ boundCall }

func (c *zeroValueEq) Eval(ctx interpreter.Activation) ref.Val {
	return interpreter.EvalActivation(ctx, c.Exec)
}

func (c *zeroValueEq) Exec(frame *interpreter.ExecutionFrame) ref.Val {
	if v, ok := argumentValue(frame, c.ID()); ok {
		return v
	}
	lhs, rhs := c.args[0].Exec(frame), c.args[1].Exec(frame)

	lNull := lhs == types.NullValue
	rNull := rhs == types.NullValue
	if !lNull && !rNull {
		return c.callValues(frame, []ref.Val{lhs, rhs})
	}
	if lNull && rNull {
		return types.True
	}

	if lNull {
		lhs = zeroValueFor(rhs.Type())
	} else {
		rhs = zeroValueFor(lhs.Type())
	}
	return lhs.Equal(rhs)
}

type zeroValueNe struct{ boundCall }

func (c *zeroValueNe) Eval(ctx interpreter.Activation) ref.Val {
	return interpreter.EvalActivation(ctx, c.Exec)
}

func (c *zeroValueNe) Exec(frame *interpreter.ExecutionFrame) ref.Val {
	if v, ok := argumentValue(frame, c.ID()); ok {
		return v
	}
	lhs, rhs := c.args[0].Exec(frame), c.args[1].Exec(frame)

	lNull := lhs == types.NullValue
	rNull := rhs == types.NullValue
	if !lNull && !rNull {
		return c.callValues(frame, []ref.Val{lhs, rhs})
	}
	if lNull && rNull {
		return types.False
	}

	if lNull {
		lhs = zeroValueFor(rhs.Type())
	} else {
		rhs = zeroValueFor(lhs.Type())
	}

	eq := lhs.Equal(rhs)
	if eq == types.True {
		return types.False
	}
	return types.True
}

func isOperator(fn string) bool {
	switch fn {
	case operators.Add, operators.Subtract, operators.Multiply,
		operators.Divide, operators.Modulo, operators.Less,
		operators.LessEquals, operators.Greater, operators.GreaterEquals,
		operators.Negate, operators.LogicalAnd, operators.LogicalOr:
		return true
	}
	return false
}

func dispatchOp(fn string, vals []ref.Val) ref.Val {
	switch fn {
	case operators.Add:
		if a, ok := vals[0].(traits.Adder); ok {
			return a.Add(vals[1])
		}
	case operators.Subtract:
		if a, ok := vals[0].(traits.Subtractor); ok {
			return a.Subtract(vals[1])
		}
	case operators.Multiply:
		if a, ok := vals[0].(traits.Multiplier); ok {
			return a.Multiply(vals[1])
		}
	case operators.Divide:
		if a, ok := vals[0].(traits.Divider); ok {
			return a.Divide(vals[1])
		}
	case operators.Modulo:
		if a, ok := vals[0].(traits.Modder); ok {
			return a.Modulo(vals[1])
		}
	case operators.Less:
		if a, ok := vals[0].(traits.Comparer); ok {
			return types.Bool(a.Compare(vals[1]) == types.IntNegOne)
		}
	case operators.LessEquals:
		if a, ok := vals[0].(traits.Comparer); ok {
			cmp := a.Compare(vals[1])
			return types.Bool(cmp == types.IntNegOne || cmp == types.IntZero)
		}
	case operators.Greater:
		if a, ok := vals[0].(traits.Comparer); ok {
			return types.Bool(a.Compare(vals[1]) == types.IntOne)
		}
	case operators.GreaterEquals:
		if a, ok := vals[0].(traits.Comparer); ok {
			cmp := a.Compare(vals[1])
			return types.Bool(cmp == types.IntOne || cmp == types.IntZero)
		}
	case operators.Negate:
		if a, ok := vals[0].(traits.Negater); ok {
			return a.Negate()
		}
	}
	return types.NewErr("unsupported operator: %s", fn)
}
