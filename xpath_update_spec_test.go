package gomplate

import (
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

var _ = Describe("xpathUpdate", func() {
	DescribeTable("updates the selected nodes",
		func(selector, document, value, expected string) {
			Expect(RunExpression(map[string]any{"selector": selector, "document": document, "value": value}, Template{
				Expression: "xpathUpdate(selector, document, value)",
				Strict:     true,
			})).To(Equal(expected))
		},
		Entry("updates every match and escapes the value", "//id", "<root><id>one</id><id>two</id><other/></root>", "x<&",
			"<root><id>x&lt;&amp;</id><id>x&lt;&amp;</id><other/></root>"),
		Entry("updates an attribute in the selected namespace", "//item/@p:id",
			`<root xmlns:p="urn:prefix"><item id="plain" p:id="old"/></root>`, `a&"b`,
			`<root xmlns:p="urn:prefix"><item id="plain" p:id="a&amp;&#34;b"/></root>`),
		Entry("updates CDATA as literal text and keeps the prolog", "//id/text()",
			`<?xml version="1.0"?><!--keep--><root><id><![CDATA[old]]></id></root>`, "]]>",
			`<?xml version="1.0"?><!--keep--><root><id>]]&gt;</id></root>`),
		Entry("preserves a declaration-free prolog and epilog", "//id",
			`<!--before--><root><id>old</id></root><!--after-->`, "new",
			`<!--before--><root><id>new</id></root><!--after-->`),
		Entry("clears selected content", "//id", "<root><id>old</id><other/></root>", "", "<root><id/><other/></root>"),
	)

	DescribeTable("fails with a diagnostic for invalid updates",
		func(selector, document, value, message string) {
			_, err := RunExpression(map[string]any{"selector": selector, "document": document, "value": value}, Template{
				Expression: "xpathUpdate(selector, document, value)",
				Strict:     true,
			})
			Expect(err).To(MatchError(ContainSubstring(message)))
		},
		Entry("malformed XML", "//id", "<root><id>", "new", "parsing XML"),
		Entry("multiple document elements", "//id", "<root><id/></root><other/>", "new", "parsing XML"),
		Entry("text outside the document element", "//id", "<root><id/></root>extra", "new", "parsing XML"),
		Entry("malformed XPath", "//id[", "<root><id/></root>", "new", "compiling XPath"),
		Entry("scalar expressions", "count(//id)", "<root><id/></root>", "new", "must select nodes"),
		Entry("no matching target", "//id", "<root/>", "new", "matched no nodes"),
		Entry("unsupported node type", "//comment()", "<root><!--old--></root>", "new", "unsupported node type"),
		Entry("invalid replacement characters", "//id", "<root><id/></root>", "a\x00b", "invalid XML characters"),
	)

	It("is available in Go templates", func() {
		Expect(RunTemplate(nil, Template{
			Template: `{{ xpathUpdate "//id" "<root><id>old</id></root>" "new" }}`,
		})).To(Equal("<root><id>new</id></root>"))
	})
})
