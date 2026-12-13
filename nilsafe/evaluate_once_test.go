package nilsafe

import (
	"sync/atomic"
	"testing"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
)

// TestArgumentsEvaluatedOnce checks that the nil-safe wrappers evaluate each argument once. They
// look at the argument values for nulls before the call; running the call afterwards evaluated
// the arguments again, so a call nested n deep ran its innermost argument 2^n times.
func TestArgumentsEvaluatedOnce(t *testing.T) {
	tests := []struct {
		name string
		expr string
		want ref.Val
	}{
		{name: "nested unary calls", expr: "string(string(string(string(tick()))))", want: types.String("1")},
		{name: "nested arithmetic", expr: "((tick() + 1) * 2 - 1) % 7", want: types.Int(3)},
		{name: "comparison and equality", expr: "(tick() + 1 > 1) == (tick() < 10)", want: types.True},
		{name: "member call on a call", expr: "string(tick()).size() + 1", want: types.Int(2)},
		{name: "varargs", expr: "triple(tick(), tick(), tick())", want: types.Int(3)},
		{name: "list constructor", expr: "size([tick()])", want: types.Int(1)},
		{name: "logical expression", expr: "!(tick() == 1 && true)", want: types.False},
		{name: "equality argument", expr: "!(tick() == 1)", want: types.False},
	}
	for _, zeroValues := range []bool{true, false} {
		for _, tt := range tests {
			t.Run(tt.name, func(t *testing.T) {
				var calls atomic.Int64
				opts := []cel.EnvOption{
					cel.Function("tick", cel.Overload("tick", nil, cel.IntType,
						cel.FunctionBinding(func(...ref.Val) ref.Val { calls.Add(1); return types.Int(1) }))),
					cel.Function("triple", cel.Overload("triple_int_int_int", []*cel.Type{cel.IntType, cel.IntType, cel.IntType}, cel.IntType,
						cel.FunctionBinding(func(args ...ref.Val) ref.Val {
							return args[0].(types.Int) + args[1].(types.Int) + args[2].(types.Int)
						}))),
				}
				if zeroValues {
					opts = append(opts, Library(WithZeroValues()))
				} else {
					opts = append(opts, Library())
				}
				env, err := cel.NewEnv(opts...)
				if err != nil {
					t.Fatal(err)
				}
				ast, iss := env.Compile(tt.expr)
				if iss.Err() != nil {
					t.Fatal(iss.Err())
				}
				prg, err := env.Program(ast)
				if err != nil {
					t.Fatal(err)
				}
				out, _, err := prg.Eval(map[string]any{})
				if err != nil {
					t.Fatal(err)
				}
				if out.Equal(tt.want) != types.True {
					t.Fatalf("got %v, want %v", out, tt.want)
				}
				ticks := map[string]int64{"comparison and equality": 2, "varargs": 3}[tt.name]
				if ticks == 0 {
					ticks = 1
				}
				if got := calls.Load(); got != ticks {
					t.Fatalf("tick() ran %d times, want %d", got, ticks)
				}
			})
		}
	}
}
