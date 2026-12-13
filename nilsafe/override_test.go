package nilsafe

import (
	"testing"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/functions"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

func TestProgramBindings(t *testing.T) {
	RegisterFailHandler(Fail)
	RunSpecs(t, "Program bindings")
}

var _ = DescribeTable("program overloads", func(lib cel.EnvOption) {
	env, err := cel.NewEnv(lib, cel.Function("f",
		cel.Overload("f_int", []*cel.Type{cel.IntType}, cel.IntType,
			cel.UnaryBinding(func(ref.Val) ref.Val { return types.Int(1) }))))
	Expect(err).NotTo(HaveOccurred())
	ast, issues := env.Compile("f(f(0))")
	Expect(issues.Err()).NotTo(HaveOccurred())
	calls := 0
	program, err := env.Program(ast, cel.Functions(&functions.Overload{
		Operator: "f_int",
		Unary: func(ref.Val) ref.Val {
			calls++
			return types.Int(2)
		},
	}))
	Expect(err).NotTo(HaveOccurred())
	got, _, err := program.Eval(cel.NoVars())
	Expect(err).NotTo(HaveOccurred())
	Expect(got).To(Equal(types.Int(2)))
	Expect(calls).To(Equal(2))
},
	Entry("uses the override once per call", Library()),
	Entry("uses the override once per call with zero values", Library(WithZeroValues())),
)
