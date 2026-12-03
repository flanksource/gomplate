package catalog

import (
	"encoding/json"
	"os"
	"strings"

	"cel.dev/cel-go/cel"
	gomplate "github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/gendocs"
	"github.com/flanksource/gomplate/v4/genmonarch"
	"github.com/flanksource/gomplate/v4/kubernetes"
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

var acmeLookup = cel.Function("acme.lookup", cel.FunctionDocs("Returns the value stored under a key."),
	cel.Overload("acme_lookup_string", []*cel.Type{cel.StringType}, cel.StringType))

func acmeHost() Host {
	template, err := TemplateFunctions(
		map[string]any{"acme_greet": func(name string) string { return "hi " + name }},
		map[string]string{"acme_greet": "Greets a member by name."},
	)
	Expect(err).NotTo(HaveOccurred())
	return Host{
		Name:     "Acme",
		CEL:      []cel.EnvOption{acmeLookup},
		Template: template,
		Docs: Docs{
			CEL:        Page{URL: "/docs/cel/", Options: gendocs.Options{Frontmatter: true, Intro: "Acme evaluates CEL."}},
			GoTemplate: Page{URL: "/docs/templates/"},
		},
	}
}

func functionNamed(functions []genmonarch.Function, name string) *genmonarch.Function {
	for i := range functions {
		if functions[i].Name == name {
			return &functions[i]
		}
	}
	return nil
}

var _ = Describe("Build", Ordered, func() {
	var c *Catalog

	BeforeAll(func() {
		// A production binary has no source: build from a directory that is not
		// the module, so nothing can be read from disk.
		DeferCleanup(os.Chdir, Must(os.Getwd()))
		Expect(os.Chdir(GinkgoT().TempDir())).To(Succeed())
		var err error
		c, err = Build(acmeHost())
		Expect(err).NotTo(HaveOccurred())
	})

	It("marks the catalogue complete", func() {
		Expect(c.Spec.Complete).To(BeTrue())
	})

	It("holds gomplate's core and the host's functions, not an opt-in group it never registered", func() {
		present := func(functions []genmonarch.Function, names ...string) []bool {
			out := make([]bool, len(names))
			for i, n := range names {
				out[i] = functionNamed(functions, n) != nil
			}
			return out
		}
		Expect(present(c.Spec.CEL.Functions, "k8s.cpuAsMillicores", "acme.lookup", "k8s.isHealthy")).To(Equal([]bool{true, true, false}))
		Expect(present(c.Spec.GoTemplate.Functions, "strings.ToUpper", "acme_greet", "k8s.IsHealthy", "isHealthy")).To(Equal([]bool{true, true, false, false}))
	})

	It("links every function to its anchor on the published page", func() {
		Expect([]string{
			functionNamed(c.Spec.CEL.Functions, "acme.lookup").DocsURL,
			functionNamed(c.Spec.CEL.Functions, "math.Add").DocsURL,
			functionNamed(c.Spec.GoTemplate.Functions, "strings.ToUpper").DocsURL,
			functionNamed(c.Spec.GoTemplate.Functions, "acme_greet").DocsURL,
		}).To(Equal([]string{"/docs/cel/#acme", "/docs/cel/#mathadd", "/docs/templates/#toupper", "/docs/templates/#global-functions"}))
		for _, fn := range append(append([]genmonarch.Function{}, c.Spec.CEL.Functions...), c.Spec.GoTemplate.Functions...) {
			Expect(fn.DocsURL).NotTo(BeEmpty(), fn.Name)
		}
	})

	It("carries the host's descriptions into the catalogue and the pages", func() {
		Expect(functionNamed(c.Spec.CEL.Functions, "acme.lookup").Doc).To(Equal("Returns the value stored under a key."))
		Expect(functionNamed(c.Spec.GoTemplate.Functions, "acme_greet").Doc).To(Equal("Greets a member by name."))
		Expect(c.CELPage.Markdown).To(HavePrefix("---\ntitle: \"CEL Expressions Reference\"\n---\n\nAcme evaluates CEL."))
		Expect(c.CELPage.Markdown).To(ContainSubstring("| `acme.lookup` | `acme.lookup(string) -> string` | Returns the value stored under a key. |"))
		Expect(c.GoTemplatePage.Markdown).To(ContainSubstring("| `acme_greet` | `acme_greet(string) string` | Greets a member by name. |"))
		Expect(c.CELPage.Markdown).To(ContainSubstring("### Not available in Acme"))
	})

	It("describes a function its declaration leaves undescribed by its section on the page", func() {
		Expect([]string{
			functionNamed(c.Spec.GoTemplate.Functions, "strings.ToUpper").Doc,
			functionNamed(c.Spec.CEL.Functions, "keys").Doc,
		}).To(Equal([]string{"Converts to upper-case.", "Returns a list of keys from a map."}))
	})

	It("renders Monaco languages over the catalogue's own word lists", func() {
		raw, err := c.Languages()
		Expect(err).NotTo(HaveOccurred())
		var languages map[string]struct {
			Monarch map[string]any `json:"monarch"`
		}
		Expect(json.Unmarshal(raw, &languages)).To(Succeed())
		Expect(languages["cel"].Monarch["namespaces"]).To(ContainElement("acme"))
		Expect(languages["gomplate"].Monarch["functions"]).To(ContainElement("acme_greet"))
		Expect(languages["gomplate"].Monarch["functions"]).NotTo(ContainElement("isHealthy"))
	})

	It("adds a host-registered extension's template functions, tagged with its group", func() {
		gomplate.Register(gomplate.Extension{
			Name:          "acme-ext",
			TemplateFuncs: map[string]any{"acmeExtra": func(n int) int { return n }},
		})
		rebuilt, err := Build(acmeHost())
		Expect(err).NotTo(HaveOccurred())
		fn := functionNamed(rebuilt.Spec.GoTemplate.Functions, "acmeExtra")
		Expect(fn).NotTo(BeNil())
		Expect([]string{fn.Group, fn.Signature}).To(Equal([]string{"acme-ext", "(int) int"}))
	})

	It("uses the winning extension signature and keeps distinct functions", func() {
		gomplate.Register(
			gomplate.Extension{Name: "acme-first", TemplateFuncs: map[string]any{
				"acmeEcho": func(value string) string { return value },
				"acmeText": func(value string) string { return value },
			}},
			gomplate.Extension{Name: "acme-second", TemplateFuncs: map[string]any{
				"acmeEcho": func(value int) int { return value },
			}},
		)
		DeferCleanup(gomplate.Register, gomplate.Extension{Name: "acme-first"}, gomplate.Extension{Name: "acme-second"})

		functions := Must(Build(acmeHost())).Spec.GoTemplate.Functions
		Expect(functions).To(ContainElements(
			genmonarch.Function{Name: "acmeEcho", Group: "acme-second", Signature: "(int) int", DocsURL: "/docs/templates/#global-functions"},
			genmonarch.Function{Name: "acmeText", Group: "acme-first", Signature: "(string) string", DocsURL: "/docs/templates/#global-functions"},
		))
	})

	It("keeps packaged extension metadata only for installed bindings", func() {
		ext := kubernetes.Extension()
		gomplate.Register(ext)
		DeferCleanup(gomplate.Register, gomplate.Extension{Name: ext.Name})
		functions := Must(Build(acmeHost())).Spec.GoTemplate.Functions
		fn := functionNamed(functions, "k8s.IsHealthy")
		Expect(fn).NotTo(BeNil())
		Expect([]string{fn.Group, fn.Signature}).To(Equal([]string{ext.Name, "(in interface {}) bool"}))

		gomplate.Register(gomplate.Extension{Name: ext.Name, TemplateFuncs: map[string]any{
			"isHealthy": ext.TemplateFuncs["isHealthy"],
		}})
		functions = Must(Build(acmeHost())).Spec.GoTemplate.Functions
		fn = functionNamed(functions, "isHealthy")
		Expect(fn).NotTo(BeNil())
		Expect(fn.Signature).To(Equal("(in interface {}) bool"))
		Expect(functionNamed(functions, "k8s.IsHealthy")).To(BeNil())

		gomplate.Register(gomplate.Extension{Name: ext.Name, TemplateFuncs: map[string]any{
			"k8s":       func() any { panic("cataloguing must not call the replacement") },
			"isHealthy": func(s string) string { return s },
		}})
		functions = Must(Build(acmeHost())).Spec.GoTemplate.Functions
		Expect(functionNamed(functions, "k8s.IsHealthy")).To(BeNil())
		fn = functionNamed(functions, "isHealthy")
		Expect(fn).NotTo(BeNil())
		Expect(fn.Signature).To(Equal("(string) string"))

		gomplate.Register(gomplate.Extension{Name: ext.Name})
		functions = Must(Build(acmeHost())).Spec.GoTemplate.Functions
		Expect(functionNamed(functions, "isHealthy")).To(BeNil())
	})
})

var _ = Describe("gomplate's core", func() {
	// An editor's hover and the reference page's index show this description;
	// a core function without one is documented nowhere a host can publish.
	It("describes every function it registers", func() {
		c, err := Build(Host{Name: "Acme"})
		Expect(err).NotTo(HaveOccurred())
		undescribed := func(functions []genmonarch.Function) []string {
			var out []string
			for _, fn := range functions {
				if fn.Group == "" && strings.TrimSpace(fn.Doc) == "" {
					out = append(out, fn.Name)
				}
			}
			return out
		}
		Expect(undescribed(c.Spec.CEL.Functions)).To(BeEmpty(), "CEL functions without a description in CEL.md or their declaration")
		Expect(undescribed(c.Spec.GoTemplate.Functions)).To(BeEmpty(), "Go template functions without a description in GO_TEMPLATE.md")
	})
})

var _ = Describe("Build validation", func() {
	It("requires a host name", func() {
		_, err := Build(Host{})
		Expect(err).To(MatchError(ContainSubstring("Host.Name is required")))
	})

	It("describes host CEL functions from CELDocs and refuses an undescribed or stale one", func() {
		flag := cel.Function("acme.flag", cel.Overload("acme_flag_string", []*cel.Type{cel.StringType}, cel.BoolType))
		described, err := Build(Host{Name: "Acme", CEL: []cel.EnvOption{acmeLookup, flag}, CELDocs: map[string]string{"acme.flag": "Reports a feature flag."}})
		Expect(err).NotTo(HaveOccurred())
		Expect(functionNamed(described.Spec.CEL.Functions, "acme.flag").Doc).To(Equal("Reports a feature flag."))

		_, err = Build(Host{Name: "Acme", CEL: []cel.EnvOption{acmeLookup, flag}, CELDocs: map[string]string{"acme.gone": "Removed."}})
		Expect(err).To(MatchError(ContainSubstring("without a description: [acme.flag]; descriptions without a host function: [acme.gone]")))
	})

	DescribeTable("rejects a blank explicit CEL description",
		func(description string) {
			_, err := Build(Host{Name: "Acme", CEL: []cel.EnvOption{acmeLookup}, CELDocs: map[string]string{"acme.lookup": description}})
			Expect(err).To(MatchError(ContainSubstring("without a description: [acme.lookup]; descriptions without a host function: []")))
		},
		Entry("empty", ""),
		Entry("whitespace", " \n\t"),
	)

	It("refuses a host template function that shadows a gomplate one", func() {
		_, err := Build(Host{Name: "Acme", Template: []genmonarch.Function{{Name: "strings.ToUpper"}}})
		Expect(err).To(MatchError(ContainSubstring(`"strings.ToUpper" is already a gomplate function`)))
	})
})

var _ = Describe("TemplateFunctions", func() {
	It("declares functions by reflected signature without calling any", func() {
		functions, err := TemplateFunctions(
			map[string]any{
				// A CEL-visible gomplate function is a func() any; calling it to
				// inspect it would run host code (a query, a sleep) at catalogue time.
				"acme_next": func() any { panic("catalogued functions must not be called") },
				"acme_join": func(sep string, parts ...string) (string, error) { return strings.Join(parts, sep), nil },
			},
			map[string]string{"acme_next": "Returns the next sequence value.", "acme_join": "Joins parts."},
		)
		Expect(err).NotTo(HaveOccurred())
		Expect(functions).To(Equal([]genmonarch.Function{
			{Name: "acme_join", Signature: "(string, ...string) (string, error)", Doc: "Joins parts."},
			{Name: "acme_next", Signature: "() any", Doc: "Returns the next sequence value."},
		}))
	})

	It("fails on an undocumented function and on a description naming none", func() {
		_, err := TemplateFunctions(map[string]any{"acme_a": func() string { return "" }}, map[string]string{"acme_b": "gone"})
		Expect(err).To(MatchError(ContainSubstring("without a description: [acme_a]; descriptions without a function: [acme_b]")))
	})

	DescribeTable("rejects a blank explicit template description",
		func(description string) {
			_, err := TemplateFunctions(map[string]any{"greet": func() string { return "hello" }}, map[string]string{"greet": description})
			Expect(err).To(MatchError(ContainSubstring("without a description: [greet]; descriptions without a function: []")))
		},
		Entry("empty", ""),
		Entry("whitespace", " \n\t"),
	)
})

func Must[T any](v T, err error) T {
	Expect(err).NotTo(HaveOccurred())
	return v
}
