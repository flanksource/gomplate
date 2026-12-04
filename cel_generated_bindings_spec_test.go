package gomplate

import (
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

// The funcs package's CEL bindings wrap Go template functions. A binding must hand the Go
// function Go values (not cel-go's ref.Vals), CEL's int64 where the function takes an int, and
// fail the expression when the function returns an error.
var _ = Describe("funcs CEL bindings", func() {
	DescribeTable("convert arguments to the Go values the wrapped function expects",
		func(expression string, expected any) {
			Expect(RunExpression(nil, Template{Expression: expression})).To(Equal(expected))
		},
		Entry("an int is an int", `math.IsInt(1)`, true),
		Entry("a double is a float", `math.IsFloat(1.5)`, true),
		Entry("a number is a number", `math.IsNum(2)`, true),
		Entry("a CEL bool decides the ternary", `test.Ternary("yes", "no", true)`, "yes"),
		Entry("an int64 count reaches SplitN", `SplitN(",", 2, "a,b,c")`, []string{"a", "b,c"}),
		Entry("an int64 length reaches trunc", `2.trunc("abc")`, "ab"),
		Entry("a map literal marshals as its entries", `toYAML({"a": 1})`, "a: 1\n"),
		Entry("a nested literal marshals to YAML", `toYAML({"a": [{"b": 1}]})`, "a:\n  - b: 1\n"),
		Entry("a nested literal marshals to TOML", `toTOML({"a": {"b": 1}})`, "[a]\n  b = 1\n"),
		Entry("a nested literal marshals to indented JSON", `{"a": [1]}.toJSONPretty(" ")`, "{\n \"a\": [\n  1\n ]\n}"),
		Entry("a map literal binds its keys in f", `f("{{.a}}-{{.b.c}}", {"a": 1, "b": {"c": 2}})`, "1-2"),
	)

	DescribeTable("return the value of a function that can fail, not a [value, error] pair",
		func(expression string, expected any) {
			Expect(RunExpression(nil, Template{Expression: expression})).To(Equal(expected))
		},
		Entry("regexp.ReplaceLiteral", `regexp.ReplaceLiteral("a.", "x", "a.b")`, "xb"),
		Entry("time.Unix", `time.Unix(0) == timestamp("1970-01-01T00:00:00Z")`, true),
		Entry("time.Unix with nonzero seconds", `time.Unix(-1) == timestamp("1969-12-31T23:59:59Z") && time.Unix(1) == timestamp("1970-01-01T00:00:01Z")`, true),
		Entry("Dict preserves a null value", `Dict(["key", null])["key"] == null`, true),
		Entry("random.Item can pick null", `random.Item([null]) == null`, true),
	)

	It("keeps append results independent of the host list's spare capacity", func() {
		items := make([]any, 1, 3)
		items[0] = "original"
		Expect(RunExpression(map[string]any{"items": items}, Template{
			Expression: `[Append("a", items), Append("b", items)]`,
		})).To(Equal([]any{[]any{"original", "a"}, []any{"original", "b"}}))
		Expect(items[:cap(items)]).To(Equal([]any{"original", nil, nil}))
	})

	It("fails the expression when the wrapped function fails", func() {
		_, err := RunExpression(nil, Template{Expression: `regexp.ReplaceLiteral("(", "x", "a")`})
		Expect(err).To(HaveOccurred())
	})
})
