// Package catalog describes the expression surface of a program that embeds
// gomplate -- gomplate's core, the extensions it registers and its own
// functions -- from one description of the program, and derives everything an
// author sees from it:
//
//   - the completion, hover and highlighting catalogue (genmonarch.Spec) an
//     editor or playground loads, complete and with a link to each function's
//     documentation;
//   - the Markdown reference pages (gendocs) those links point into;
//   - the Monaco language definitions (genmonarch) a static site highlights with.
//
// Build reads no Go source, so a production binary can serve its catalogue.
//
//	template, err := catalog.TemplateFunctions(acmeFuncs, acmeDocs)
//	if err != nil {
//		return err
//	}
//	c, err := catalog.Build(catalog.Host{
//		Name:     "Acme",
//		CEL:      acmeDeclarations,           // cel.Function(..., cel.FunctionDocs(...))
//		Template: template,
//		Docs: catalog.Docs{
//			CEL:        catalog.Page{URL: "/docs/cel/", Options: gendocs.Options{Intro: "…"}},
//			GoTemplate: catalog.Page{URL: "/docs/templates/"},
//		},
//	})
//	if err != nil {
//		return err
//	}
//	// serve c.Spec as JSON; write c.CELPage.Markdown and c.Languages() at build time.
package catalog

import (
	"fmt"
	"io/fs"
	"sort"
	"strings"

	"cel.dev/cel-go/cel"

	gomplate "github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/gendocs"
	"github.com/flanksource/gomplate/v4/genmonarch"
	"github.com/flanksource/gomplate/v4/internal/templatefuncs"
	"github.com/flanksource/gomplate/v4/web/packages/lang"
)

// Host describes the program whose expressions are catalogued.
type Host struct {
	// Name names the program in the generated text. Required.
	Name string
	// CEL are the program's own CEL declarations, layered over gomplate's core
	// and registered extensions. Document them with cel-go's cel.FunctionDocs
	// and cel.OverloadExamples; the catalogue reads both.
	CEL []cel.EnvOption
	// CELDocs describes host CEL functions by name, for declarations made
	// without cel.FunctionDocs (cel-go has no doc-only declaration to add one
	// later). When set, every host function must be described here or by its
	// declaration, and every entry must name a host function: an undescribed or
	// stale entry is an error, as in TemplateFunctions.
	CELDocs map[string]string
	// Template are the program's own Go-template functions. They are declared
	// rather than reflected from source, because a binary has no source; see
	// TemplateFunctions to derive them from a FuncMap.
	Template []genmonarch.Function
	// Docs places and frames the reference pages.
	Docs Docs
}

// Docs configures the two reference pages.
type Docs struct {
	CEL, GoTemplate Page
}

// Page is where a reference page is published and what the program adds to
// it. Options.Host is set from Host.Name.
type Page struct {
	// URL is where the rendered page is served, e.g. "/docs/reference/cel/".
	// Each function's DocsURL is URL#anchor; empty leaves DocsURL unset.
	URL string
	gendocs.Options
}

// Catalog is one program's complete expression surface.
type Catalog struct {
	// Spec is complete (Spec.Complete): an editor replaces its packaged
	// catalogue with it rather than adding to it.
	Spec           genmonarch.Spec
	CELPage        gendocs.Page
	GoTemplatePage gendocs.Page
}

// Build catalogues the program: gomplate's core and the extensions registered
// in this process (gomplate.Register), plus the host's own functions.
func Build(h Host) (*Catalog, error) {
	if strings.TrimSpace(h.Name) == "" {
		return nil, fmt.Errorf("catalog: Host.Name is required")
	}
	celSpec, err := genmonarch.ExtractCEL(h.CEL...)
	if err != nil {
		return nil, fmt.Errorf("catalog: %w", err)
	}
	if h.CELDocs != nil {
		if err := describeHostCEL(celSpec.Functions, h.CELDocs); err != nil {
			return nil, err
		}
	}
	goSpec, err := templateSpec(h.Template)
	if err != nil {
		return nil, err
	}

	c := &Catalog{}
	if c.CELPage, err = gendocs.CEL(celSpec, pageOptions(h, h.Docs.CEL)); err != nil {
		return nil, err
	}
	if c.GoTemplatePage, err = gendocs.GoTemplate(goSpec, pageOptions(h, h.Docs.GoTemplate)); err != nil {
		return nil, err
	}
	if err := linkFunctions(celSpec.Functions, h.Docs.CEL.URL, c.CELPage.Anchors); err != nil {
		return nil, fmt.Errorf("catalog: CEL: %w", err)
	}
	if err := linkMacros(celSpec.Macros, h.Docs.CEL.URL, c.CELPage.Anchors); err != nil {
		return nil, fmt.Errorf("catalog: CEL: %w", err)
	}
	if err := linkFunctions(goSpec.Functions, h.Docs.GoTemplate.URL, c.GoTemplatePage.Anchors); err != nil {
		return nil, fmt.Errorf("catalog: Go template: %w", err)
	}
	describeFromPage(celSpec.Functions, c.CELPage.Docs)
	for i, macro := range celSpec.Macros {
		if macro.Doc == "" {
			celSpec.Macros[i].Doc = c.CELPage.Docs[macro.Name]
		}
	}
	describeFromPage(goSpec.Functions, c.GoTemplatePage.Docs)
	c.Spec = genmonarch.Spec{CEL: celSpec, GoTemplate: goSpec, Complete: true}
	return c, nil
}

// describeHostCEL fills each host function's Doc from docs and fails on a host
// function with no description and on a description naming none. Host
// functions are those gomplate's own registry (core and registered
// extensions) does not declare.
func describeHostCEL(functions []genmonarch.Function, docs map[string]string) error {
	own, err := genmonarch.ExtractCEL()
	if err != nil {
		return fmt.Errorf("catalog: %w", err)
	}
	gomplates := map[string]bool{}
	for _, fn := range own.Functions {
		gomplates[fn.Name] = true
	}
	var undescribed, stale []string
	described := map[string]bool{}
	for i := range functions {
		name := functions[i].Name
		if gomplates[name] {
			continue
		}
		if doc, ok := docs[name]; ok {
			functions[i].Doc = doc
			described[name] = true
		}
		if strings.TrimSpace(functions[i].Doc) == "" {
			undescribed = append(undescribed, name)
		}
	}
	for name := range docs {
		if !described[name] {
			stale = append(stale, name)
		}
	}
	if len(undescribed) == 0 && len(stale) == 0 {
		return nil
	}
	sort.Strings(undescribed)
	sort.Strings(stale)
	return fmt.Errorf("catalog: host CEL functions without a description: [%s]; descriptions without a host function: [%s]",
		strings.Join(undescribed, ", "), strings.Join(stale, ", "))
}

// Languages renders the Monaco language definitions (genmonarch's
// languages.json) over this catalogue, so a site highlights the program's
// functions and not an opt-in group it never registers.
func (c *Catalog) Languages() ([]byte, error) {
	docs := map[string]string{}
	for _, name := range []string{"CEL.md", "GO_TEMPLATE.md", "README.md"} {
		raw, err := fs.ReadFile(gomplate.ReferenceDocs, name)
		if err != nil {
			return nil, fmt.Errorf("catalog: reading %s: %w", name, err)
		}
		docs[name] = string(raw)
	}
	bundle, err := genmonarch.BuildFromSpec(c.Spec, docs)
	if err != nil {
		return nil, fmt.Errorf("catalog: %w", err)
	}
	files, err := genmonarch.Render(bundle)
	if err != nil {
		return nil, fmt.Errorf("catalog: %w", err)
	}
	languages, ok := files["languages.json"]
	if !ok {
		return nil, fmt.Errorf("catalog: genmonarch rendered no languages.json")
	}
	return languages, nil
}

func pageOptions(h Host, p Page) gendocs.Options {
	opts := p.Options
	opts.Host = h.Name
	return opts
}

// templateSpec is gomplate's Go-template catalogue as generated at build time
// (with parameter names read from source), narrowed to the core and the
// extensions registered here, plus the host's declared functions.
func templateSpec(host []genmonarch.Function) (genmonarch.GoTemplateSpec, error) {
	packaged, err := lang.Spec()
	if err != nil {
		return genmonarch.GoTemplateSpec{}, fmt.Errorf("catalog: %w", err)
	}
	bindings := templatefuncs.ExtensionBindings()
	spec := packaged.GoTemplate
	spec.Functions = nil
	names := map[string]bool{}
	extensionMetadata := map[string]genmonarch.Function{}
	for _, fn := range packaged.GoTemplate.Functions {
		if fn.Group != "" {
			extensionMetadata[fn.Name] = fn
		} else if _, overridden := bindings[templateBindingName(fn)]; !overridden {
			spec.Functions = append(spec.Functions, fn)
			names[fn.Name] = true
		}
	}
	for name, binding := range bindings {
		functions, err := extensionTemplateFunctions(name, binding, extensionMetadata)
		if err != nil {
			return genmonarch.GoTemplateSpec{}, fmt.Errorf("catalog: extension %q: %w", binding.Group, err)
		}
		for _, fn := range functions {
			names[fn.Name] = true
			spec.Functions = append(spec.Functions, fn)
		}
	}
	for _, fn := range host {
		if names[fn.Name] {
			return genmonarch.GoTemplateSpec{}, fmt.Errorf("catalog: host template function %q is already a gomplate function", fn.Name)
		}
		if fn.Namespace == "" {
			fn.Namespace = namespaceOf(fn.Name)
		}
		names[fn.Name] = true
		spec.Functions = append(spec.Functions, fn)
	}
	sort.Slice(spec.Functions, func(i, j int) bool { return spec.Functions[i].Name < spec.Functions[j].Name })
	spec.Namespaces = namespacesOf(spec.Functions)
	return spec, nil
}

func templateBindingName(fn genmonarch.Function) string {
	if fn.Namespace != "" {
		return fn.Namespace
	}
	return fn.Name
}

func namespaceOf(name string) string {
	if i := strings.Index(name, "."); i > 0 {
		return name[:i]
	}
	return ""
}

func namespacesOf(functions []genmonarch.Function) []string {
	seen := map[string]bool{}
	var out []string
	for _, fn := range functions {
		if fn.Namespace != "" && !seen[fn.Namespace] {
			seen[fn.Namespace] = true
			out = append(out, fn.Namespace)
		}
	}
	sort.Strings(out)
	return out
}

// describeFromPage gives a function its declaration leaves undescribed the
// description its reference page indexes it with, so an editor's hover says
// what the page says.
func describeFromPage(functions []genmonarch.Function, docs map[string]string) {
	for i, fn := range functions {
		if strings.TrimSpace(fn.Doc) == "" {
			functions[i].Doc = docs[fn.Name]
		}
	}
}

// linkFunctions sets each function's DocsURL to its anchor on the page. Every
// function the page indexes has one, so a missing anchor is a bug.
func linkFunctions(functions []genmonarch.Function, url string, anchors map[string]string) error {
	if url == "" {
		return nil
	}
	for i, fn := range functions {
		anchor, ok := anchors[fn.Name]
		if !ok {
			return fmt.Errorf("function %q has no anchor on its reference page", fn.Name)
		}
		functions[i].DocsURL = url + "#" + anchor
	}
	return nil
}

func linkMacros(macros []genmonarch.Macro, url string, anchors map[string]string) error {
	if url == "" {
		return nil
	}
	for i, m := range macros {
		anchor, ok := anchors[m.Name]
		if !ok {
			return fmt.Errorf("macro %q has no anchor on its reference page", m.Name)
		}
		macros[i].DocsURL = url + "#" + anchor
	}
	return nil
}
