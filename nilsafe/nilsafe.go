package nilsafe

import (
	"slices"
	"strings"
	"sync"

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
//
// Add it last: a wrapped call runs on the arguments the wrapper already evaluated, through the
// bindings of the environment the library is added to. Functions declared in an environment
// extended from it later still work, by evaluating their arguments a second time.
func Library(opts ...Option) cel.EnvOption {
	cfg := &config{}
	for _, o := range opts {
		o(cfg)
	}
	return func(env *cel.Env) (*cel.Env, error) {
		return cel.Lib(&library{cfg: cfg, env: env})(env)
	}
}

type library struct {
	cfg *config
	// env is the environment the library was added to; its functions are read when a program
	// is planned, after every option of that environment has been applied.
	env *cel.Env
	// bindings caches each declaration's bindings; see bindingsOf.
	bindings sync.Map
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
				return i, nil
			}
			impl, err := l.overloadFor(call)
			if err != nil {
				return nil, err
			}
			bound := boundCall{InterpretableCall: call, impl: impl}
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
				return i, nil
			}
			return &nilSafeCall{bound}, nil
		}
		return i, nil
	}
}

type nilSafeAttr struct {
	interpreter.InterpretableAttribute
}

func (a *nilSafeAttr) Eval(ctx interpreter.Activation) ref.Val {
	return nilSafeResolution(a.InterpretableAttribute.Eval(ctx))
}

func (a *nilSafeAttr) Exec(frame *interpreter.ExecutionFrame) ref.Val {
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
	args := c.Args()
	vals := make([]ref.Val, len(args))
	for i, arg := range args {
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
