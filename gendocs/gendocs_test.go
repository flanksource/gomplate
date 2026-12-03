package gendocs

import (
	"strings"

	"cel.dev/cel-go/cel"
	"github.com/flanksource/gomplate/v4/genmonarch"
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

const host = "Acme"

// acmeLookup and acmeUndocumented are host functions, declared the way a host
// declares what it evaluates with; only acmeLookup has a section of its own.
var (
	acmeLookup = cel.Function("acme.lookup", cel.FunctionDocs("Returns the value stored under a key."),
		cel.Overload("acme_lookup_string", []*cel.Type{cel.StringType}, cel.StringType))
	acmeUndocumented = cel.Function("acme.flag",
		cel.Overload("acme_flag_string", []*cel.Type{cel.StringType}, cel.BoolType))
)

var _ = Describe("CEL", func() {
	var page string
	var anchors map[string]string

	BeforeEach(func() {
		spec, err := genmonarch.ExtractCEL(acmeLookup, acmeUndocumented)
		Expect(err).NotTo(HaveOccurred())
		rendered, err := CEL(spec, Options{
			Host:        host,
			Frontmatter: true,
			Description: "Acme's CEL functions.",
			Notice:      "generated -- do not edit",
			Intro:       "Acme evaluates CEL in rule conditions.",
			Append:      []Appendix{{Title: "Acme functions", Markdown: "### acme.lookup\n\nLooks a key up.\n\n### acmeOnlyHelper\n\nNot declared to CEL."}},
		})
		Expect(err).NotTo(HaveOccurred())
		page, anchors = rendered.Markdown, rendered.Anchors
	})

	It("anchors a documented function at its section and an undocumented one at its namespace table", func() {
		Expect(page).To(ContainSubstring("\n### acme\n\n| Function |"))
		Expect(map[string]string{"acme.lookup": anchors["acme.lookup"], "acme.flag": anchors["acme.flag"], "all": anchors["all"]}).
			To(Equal(map[string]string{"acme.lookup": "acmelookup", "acme.flag": "acme", "all": "all"}))
	})

	It("opens with frontmatter, the notice and the host intro before gomplate's prose", func() {
		Expect(page).To(HavePrefix("---\ntitle: \"CEL Expressions Reference\"\ndescription: \"Acme's CEL functions.\"\n---\n\n<!-- generated - do not edit -->\n\nAcme evaluates CEL in rule conditions.\n\nCEL expressions use the [Common Expression Language (CEL)]"))
	})

	It("appends the host's sections after gomplate's prose and before the index, unfiltered", func() {
		appended := strings.Index(page, "## Acme functions")
		Expect(appended).To(BeNumerically(">", strings.Index(page, "## CEL Collections")))
		Expect(appended).To(BeNumerically("<", strings.Index(page, "## Function index")))
		Expect(page).To(ContainSubstring("### acmeOnlyHelper"))
	})

	It("indexes a host function with its description and links it to the host's section", func() {
		Expect(page).To(ContainSubstring("| `acme.lookup` | `acme.lookup(string) -> string` | Returns the value stored under a key. | [docs](#acmelookup) |"))
		Expect(page).To(ContainSubstring("| `acme.flag` | `acme.flag(string) -> bool` |  | — |"))
	})

	It("describes a function its declaration leaves undescribed by the first paragraph of its section", func() {
		Expect(page).To(MatchRegexp("\\| `keys` \\| [^|]+ \\| Returns a list of keys from a map. \\| \\[docs\\]\\(#keys\\) \\|"))
	})

	It("keeps the declaration's description over its section's", func() {
		Expect(page).NotTo(ContainSubstring("| Looks a key up. |"))
	})

	It("drops gomplate's sections for opt-in functions the host does not register and names them", func() {
		Expect(page).NotTo(ContainSubstring("### k8s.getHealth"))
		Expect(page).To(ContainSubstring("### Not available in Acme"))
		Expect(page).To(ContainSubstring("fails to compile: `k8s.getHealth`"))
	})

	It("tags gomplate's untagged code fences as cel and points repository links upstream", func() {
		Expect(page).NotTo(MatchRegexp("(?m)^```\n[a-z]"))
		Expect(page).To(ContainSubstring("```cel\n"))
		Expect(page).To(ContainSubstring("](https://github.com/flanksource/gomplate/blob/main/README.md#optional-function-groups)"))
	})
})

var _ = Describe("GoTemplate", func() {
	It("renders an H1 page with gomplate fences and the template function index", func() {
		spec, err := genmonarch.ExtractGoTemplate()
		Expect(err).NotTo(HaveOccurred())
		rendered, err := GoTemplate(spec, Options{Host: host})
		Expect(err).NotTo(HaveOccurred())
		page := rendered.Markdown
		Expect(page).To(HavePrefix("# Go Templates Reference\n\n"))
		Expect(page).To(ContainSubstring("```gomplate\n"))
		Expect(page).To(ContainSubstring("Every function the expression engine registers in Acme"))
		Expect(page).To(ContainSubstring("| `strings.ToUpper` | `strings.ToUpper(s any) string` | Converts to upper-case. | [docs](#toupper) |"))
		Expect(rendered.Anchors["strings.ToUpper"]).To(Equal("toupper"))
		Expect(rendered.Docs["strings.ToUpper"]).To(Equal("Converts to upper-case."))
	})
})

var _ = Describe("Options", func() {
	It("requires a host name for the generated text", func() {
		_, err := CEL(genmonarch.CELSpec{}, Options{})
		Expect(err).To(MatchError(ContainSubstring("Options.Host is required")))
	})

	It("reserves rendered headings before the function appendix", func() {
		rendered, err := CEL(genmonarch.CELSpec{Functions: []genmonarch.Function{
			{Name: "acme.lookup", Namespace: "acme"},
		}}, Options{
			Host: host,
			Intro: "#### acmelookup\n\n" +
				"acmelookup-1\n============\n\n" +
				"~~~~markdown\n### acme.lookup\n~~~~\n\n" +
				"````markdown\n```\n### acme.lookup\n````",
			Append: []Appendix{{Title: "Acme functions", Markdown: "### acme.lookup\n\nLooks a key up."}},
		})
		Expect(err).NotTo(HaveOccurred())
		Expect(rendered.Anchors).To(Equal(map[string]string{"acme.lookup": "acmelookup-2"}))
		Expect(rendered.Markdown).To(ContainSubstring("[docs](#acmelookup-2)"))
	})
})

var _ = Describe("filter", func() {
	registry := index{
		entries: []entry{{name: "math.Add", namespace: "math"}, {name: "keys"}},
		macros:  []genmonarch.Macro{{Name: "greatest", ReceiverStyle: true}},
	}
	body := "Intro.\n\n## math\n\n### math.Add\n\nAdds.\n\n```\n# not a heading\n```\n\n### Bitwise Operations\n\nTopical.\n\n---\n\n## kubernetes\n\n### k8s.getHealth\n\nHealth.\n\n## collections\n\n### .keys\n\nKeys.\n"

	It("drops an unregistered function block and its emptied group, keeping topical headings and fenced '#' lines", func() {
		kept, dropped := registry.filter(parseBlocks(body))
		headings := make([]string, 0, len(kept))
		for _, b := range kept {
			headings = append(headings, b.heading)
		}
		Expect(headings).To(Equal([]string{"", "math", "math.Add", "Bitwise Operations", "collections", ".keys"}))
		Expect(dropped).To(Equal([]string{"k8s.getHealth"}))
	})

	It("keeps a macro-backed namespaced heading such as math.greatest", func() {
		Expect(registry.knows("math.greatest")).To(BeTrue())
	})
})

var _ = Describe("tagFences", func() {
	It("tags untagged opening fences only, leaving closing and language-named fences", func() {
		in := "```\nsize(x)\n```\n\n```go\nfunc f() {}\n```\n\n```\n```"
		Expect(tagFences(in, "cel")).To(Equal("```cel\nsize(x)\n```\n\n```go\nfunc f() {}\n```\n\n```cel\n```"))
	})
})

var _ = Describe("slugger", func() {
	It("matches github-slugger for dotted, piped and repeated headings", func() {
		s := slugger{}
		Expect([]string{
			s.slug("k8s.getHealth"), s.slug("crypto.SHA1 | SHA256"), s.slug("exists_one"), s.slug("slice"), s.slug("slice"),
		}).To(Equal([]string{"k8sgethealth", "cryptosha1--sha256", "exists_one", "slice", "slice-1"}))
	})

	It("skips occupied suffixes and reserves suffixes as bases", func() {
		s := slugger{}
		Expect([]string{s.slug("example"), s.slug("example-1"), s.slug("example"), s.slug("example-2"), s.slug("example")}).
			To(Equal([]string{"example", "example-1", "example-2", "example-2-1", "example-3"}))
	})
})

var _ = Describe("rewriteLinks", func() {
	It("points repository-relative links upstream and keeps anchors, absolute paths and URLs", func() {
		Expect(rewriteLinks("[a](README.md#x) [b](./texttemplate/README.md) [c](#or) [d](https://cel.dev/) [e](/docs/x/)")).
			To(Equal("[a](https://github.com/flanksource/gomplate/blob/main/README.md#x) [b](https://github.com/flanksource/gomplate/blob/main/texttemplate/README.md) [c](#or) [d](https://cel.dev/) [e](/docs/x/)"))
	})
})
