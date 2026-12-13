package celscript_test

import (
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"

	"github.com/flanksource/gomplate/v4/celscript"
)

func exprSrcs(stmts []celscript.Stmt) []string {
	var out []string
	for _, s := range stmts {
		switch s := s.(type) {
		case *celscript.Let:
			out = append(out, "let "+s.Name+"="+s.Value.Src)
		case *celscript.Assign:
			out = append(out, s.Name+s.Op+"="+s.Value.Src)
		case *celscript.PathAssign:
			lhs := s.Name
			for _, step := range s.Path {
				if step.Key != nil {
					lhs += "[" + step.Key.Src + "]"
				} else {
					lhs += "." + step.Field
				}
			}
			out = append(out, lhs+s.Op+"="+s.Value.Src)
		case *celscript.Return:
			out = append(out, "return "+s.Value.Src)
		case *celscript.ExprStmt:
			out = append(out, s.Value.Src)
		case *celscript.If:
			out = append(out, "if "+s.Cond.Src)
		case *celscript.For:
			out = append(out, "for "+s.Key+","+s.Value+" in "+s.Range.Src)
		case *celscript.Break:
			out = append(out, "break")
		case *celscript.Continue:
			out = append(out, "continue")
		}
	}
	return out
}

var _ = Describe("Parse", func() {
	DescribeTable("splits statements at their boundaries",
		func(src string, want []string) {
			stmts, err := celscript.Parse(src)
			Expect(err).NotTo(HaveOccurred())
			Expect(exprSrcs(stmts)).To(Equal(want))
		},
		Entry("plain single-line CEL", `a + b > 2`, []string{"a + b > 2"}),
		Entry("plain multi-line CEL stays one expression", "a\n+ b\n- c", []string{"a\n+ b\n- c"}),
		Entry("map literal as an expression", `{"a": 1}`, []string{`{"a": 1}`}),
		Entry("semicolons", `let x = 1; x = x + 1; x`, []string{"let x=1", "x=x + 1", "x"}),
		Entry("compound and index assignment", "let m = {}\nm[\"a\"] += 2\nm",
			[]string{"let m={}", `m["a"]+=2`, "m"}),
		Entry("nested path assignment", "let m = {}\nm.a[k].b = 1\nm.a[k] *= 2\nm",
			[]string{"let m={}", "m.a[k].b=1", "m.a[k]*=2", "m"}),
		Entry("a field read is not an assignment", "m.a == 1", []string{"m.a == 1"}),
		Entry("strings holding separators", `let s = "a;b{c}=d"; s`, []string{`let s="a;b{c}=d"`, "s"}),
		Entry("raw and triple-quoted strings", "let s = r'\\d+' + '''x\ny'''\ns",
			[]string{"let s=r'\\d+' + '''x\ny'''", "s"}),
		Entry("operator at line end continues", "let x = 1 +\n  2\nx", []string{"let x=1 +\n  2", "x"}),
		Entry("leading method call continues", "let x = items\n  .filter(i, i > 1)\nx",
			[]string{"let x=items\n  .filter(i, i > 1)", "x"}),
		Entry("trailing comments are blanked", "let x = 1 // one\nx // result", []string{"let x=1", "x"}),
		Entry("a bare expression runs until a statement", "let x = 1\nx\n+ 1", []string{"let x=1", "x\n+ 1"}),
		Entry("if / else if / else", "if a { 1 } else if b { 2 } else { 3 }", []string{"if a"}),
		Entry("header map literal in parentheses", `if x == ({}) { 1 } else { 2 }`, []string{"if x == ({})"}),
		Entry("for with two variables", "for k, v in m { break }", []string{"for k,v in m"}),
		Entry("backtick selector holding a separator", "let x = a.`b;c`\nx", []string{"let x=a.`b;c`", "x"}),
		Entry("trailing in continues the expression", "let x = k in\n  xs\nx", []string{"let x=k in\n  xs", "x"}),
		Entry("comment inside brackets", "let x = [1, // one; }\n  2]\nx", []string{"let x=[1,          \n  2]", "x"}),
		Entry("comparison is not assignment", "a == b", []string{"a == b"}),
		Entry("index comparison is not assignment", "a[0] <= b", []string{"a[0] <= b"}),
	)

	It("parses nested blocks", func() {
		stmts, err := celscript.Parse("for x in xs {\n  if x > 1 {\n    continue\n  }\n  t += x\n}\nreturn t")
		Expect(err).NotTo(HaveOccurred())
		Expect(stmts).To(HaveLen(2))
		loop := stmts[0].(*celscript.For)
		Expect(exprSrcs(loop.Body)).To(Equal([]string{"if x > 1", "t+=x"}))
		Expect(exprSrcs(loop.Body[0].(*celscript.If).Then)).To(Equal([]string{"continue"}))
	})

	DescribeTable("rejects malformed scripts with a position",
		func(src, message string, line, column int) {
			_, err := celscript.Parse(src)
			Expect(err).To(HaveOccurred())
			var scriptErr *celscript.Error
			Expect(err).To(BeAssignableToTypeOf(scriptErr))
			scriptErr = err.(*celscript.Error)
			Expect(scriptErr.Message).To(ContainSubstring(message))
			Expect([]int{scriptErr.Line, scriptErr.Column}).To(Equal([]int{line, column}))
		},
		Entry("missing block", "if x 1", "expected {", 1, 7),
		Entry("unclosed block", "if x {\n 1", "missing }", 1, 6),
		Entry("unterminated string", "let s = 'abc\ns", "unterminated string", 1, 9),
		Entry("else without if", "else { 1 }", "else without", 1, 1),
		Entry("let without =", "let x 1", "expected = after let x", 1, 7),
		Entry("for without in", "for x of xs { }", "expected in", 1, 7),
	)
})
