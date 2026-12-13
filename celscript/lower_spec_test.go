package celscript_test

import (
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"

	"github.com/flanksource/gomplate/v4/celscript"
)

var _ = Describe("Transpile lowering", func() {
	DescribeTable("lowers statements to a tree of statement markers",
		func(src string, inputs []string, want string, lowered bool) {
			prog, err := celscript.Transpile(src, inputs)
			Expect(err).NotTo(HaveOccurred())
			Expect(prog.Lowered).To(Equal(lowered))
			Expect(prog.CEL).To(Equal(want))
		},
		Entry("a single expression is kept verbatim", "a +\n  b // sum", []string{"a", "b"}, "a +\n  b // sum", false),
		Entry("let and compound assignment", "let x = a; x += 1; x", []string{"a"},
			`__cs_script__(__cs_block__([__cs_set__("x", (a)), __cs_set__("x", x + (1)), __cs_return__((x))]))`, true),
		Entry("index assignment", "let m = {}; m['k'] = 1; m", nil,
			`__cs_script__(__cs_block__([__cs_set__("m", ({})), __cs_setpath__("m", [('k')], (1)), __cs_return__((m))]))`, true),
		Entry("nested compound path assignment", "let m = {}; m.a[k] += 1; m", []string{"k"},
			`__cs_script__(__cs_block__([__cs_set__("m", ({})), __cs_updatepath__("m", ["a", (k)], __cs_cur__ + (1)), __cs_return__((m))]))`, true),
		Entry("if without else", "let x = 0; if c { x = 1 }; x", []string{"c"},
			`__cs_script__(__cs_block__([__cs_set__("x", (0)), __cs_if__((c), __cs_block__([__cs_set__("x", (1))]), __cs_block__([])), __cs_return__((x))]))`, true),
		Entry("early return", "if c { return 1 }; return 2", []string{"c"},
			`__cs_script__(__cs_block__([__cs_if__((c), __cs_block__([__cs_return__((1))]), __cs_block__([])), __cs_return__((2))]))`, true),
		Entry("loop with continue", "let t = 0; for x in [1,2,3] { if x == 2 { continue }; t += x }; t", nil,
			`__cs_script__(__cs_block__([__cs_set__("t", (0)), __cs_for__("x", "", ([1,2,3]), __cs_block__([`+
				`__cs_if__((x == 2), __cs_block__([__cs_continue__()]), __cs_block__([])), __cs_set__("t", t + (x))])), __cs_return__((t))]))`, true),
		Entry("two-variable loop with break", "let n = 0; for k2, v in xs { if v > 2 { break }; n += k2 }; n", []string{"xs"},
			`__cs_script__(__cs_block__([__cs_set__("n", (0)), __cs_for__("k2", "v", (xs), __cs_block__([`+
				`__cs_if__((v > 2), __cs_block__([__cs_break__()]), __cs_block__([])), __cs_set__("n", n + (k2))])), __cs_return__((n))]))`, true),
	)
})
