package gendocs

import (
	"strings"

	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

var _ = Describe("Reference HTML", func() {
	It("pairs each heading with its exact Markdown and rendered anchor", func() {
		page := Page{Markdown: "# Guide\n\n## Names\n\n```yaml\n## example\n```\n\n### Names\n\nCafé\n"}
		sections, err := page.Sections()
		Expect(err).NotTo(HaveOccurred())
		Expect(sections).To(HaveLen(3))
		Expect(sections[1].Markdown).To(Equal("## Names\n\n```yaml\n## example\n```\n\n"))
		Expect(sections[2]).To(Equal(Section{
			ID: "names-1", Title: "Names", Level: 3, Markdown: "### Names\n\nCafé\n",
			HTML: "<h3 id=\"names-1\">Names</h3>\n<p>Café</p>\n",
		}))
	})

	It("preserves unique section links, overloads and escaped examples", func() {
		page := Page{Markdown: "## strings\n\n### .Name\n\n### Name\n\n| Signatures |\n|---|\n| a<br>b |\n\n```cel\nx < y\n```\n"}
		sections, err := page.Sections()
		Expect(err).NotTo(HaveOccurred())
		var body strings.Builder
		for _, section := range sections {
			body.WriteString(section.HTML)
		}
		Expect(body.String()).To(And(ContainSubstring(`id="name"`), ContainSubstring(`id="name-1"`),
			ContainSubstring("<table>"), ContainSubstring("a<br>b"), ContainSubstring("x &lt; y")))
	})
})
