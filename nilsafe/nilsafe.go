package nilsafe

import (
	"slices"
	"strings"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/operators"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/interpreter"
)

type Option func(*config)

type config struct {
	zeroValues bool
}

func WithZeroValues() Option { return func(c *config) { c.zeroValues = true } }

// Library returns a cel.EnvOption that enables nil-safe evaluation.
// Missing variables, null field access, missing map keys, and out-of-bounds
// list indices return null instead of errors. Real errors like division by zero,
// type conversion failures, and regex errors are preserved.
func Library(opts ...Option) cel.EnvOption {
	cfg := &config{}
	for _, o := range opts {
		o(cfg)
	}
	return cel.Lib(&library{cfg: cfg})
}

type library struct {
	cfg *config
}

func (*library) LibraryName() string             { return "cel.lib.ext.nilsafe" }
func (*library) CompileOptions() []cel.EnvOption { return nil }

func (l *library) ProgramOptions() []cel.ProgramOption {
	return []cel.ProgramOption{cel.CustomDecoratorV2(l.makeDecorator())}
}

func (l *library) makeDecorator() interpreter.InterpretableDecoratorV2 {
	return func(i interpreter.InterpretableV2) (interpreter.InterpretableV2, error) {
		if attr, ok := i.(interpreter.InterpretableAttribute); ok {
			if attr.ID() != attr.Attr().ID() {
				return i, nil
			}
			return &nilSafeAttr{InterpretableAttribute: attr}, nil
		}
		if call, ok := i.(interpreter.InterpretableCall); ok {
			fn := call.Function()
			if fn == "coalesce" || fn == "first" || fn == "last" {
				return &argumentCall{call}, nil
			}
			bound := boundCall{InterpretableCall: call, args: call.Args()}
			if l.cfg.zeroValues {
				if fn == operators.Equals {
					return &zeroValueEq{bound}, nil
				}
				if fn == operators.NotEquals {
					return &zeroValueNe{bound}, nil
				}
				return &zeroValueCall{bound}, nil
			}
			if fn == operators.Equals || fn == operators.NotEquals {
				return &argumentCall{call}, nil
			}
			return &nilSafeCall{bound}, nil
		}
		if _, ok := i.(interpreter.InterpretableConst); ok {
			return i, nil
		}
		if ctor, ok := i.(interpreter.InterpretableConstructor); ok {
			return &argumentConstructor{ctor}, nil
		}
		return &argument{i}, nil
	}
}

type nilSafeAttr struct {
	interpreter.InterpretableAttribute
}

func (a *nilSafeAttr) Eval(ctx interpreter.Activation) ref.Val {
	return nilSafeResolution(a.InterpretableAttribute.Eval(ctx))
}

func (a *nilSafeAttr) Exec(frame *interpreter.ExecutionFrame) ref.Val {
	if v, ok := argumentValue(frame, a.ID()); ok {
		return v
	}
	return nilSafeResolution(a.InterpretableAttribute.Exec(frame))
}

func nilSafeResolution(val ref.Val) ref.Val {
	if types.IsError(val) && isResolutionError(val) {
		return types.NullValue
	}
	return val
}

func isResolutionError(val ref.Val) bool {
	e, ok := val.(*types.Err)
	if !ok {
		return false
	}
	msg := e.Unwrap().Error()
	return strings.Contains(msg, "no such attribute") ||
		strings.Contains(msg, "no such key") ||
		strings.Contains(msg, "index out of bounds")
}

type nilSafeCall struct{ boundCall }

func (c *nilSafeCall) Eval(ctx interpreter.Activation) ref.Val {
	return interpreter.EvalActivation(ctx, c.Exec)
}

func (c *nilSafeCall) Exec(frame *interpreter.ExecutionFrame) ref.Val {
	if v, ok := argumentValue(frame, c.ID()); ok {
		return v
	}
	vals := make([]ref.Val, len(c.args))
	for i, arg := range c.args {
		if vals[i] = arg.Exec(frame); vals[i] == types.NullValue {
			return types.NullValue
		}
	}
	return c.callValues(frame, vals)
}

// ValuesExec is implemented by call wrappers that can run on operands their caller has already
// evaluated, applying the same nil handling as Exec without evaluating the operands again.
type ValuesExec interface {
	ExecValues(frame *interpreter.ExecutionFrame, vals []ref.Val) ref.Val
}

func (c *nilSafeCall) ExecValues(frame *interpreter.ExecutionFrame, vals []ref.Val) ref.Val {
	if slices.Contains[[]ref.Val, ref.Val](vals, types.NullValue) {
		return types.NullValue
	}
	return c.callValues(frame, vals)
}
