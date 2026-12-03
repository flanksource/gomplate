// Package gendocs renders Markdown reference pages for the expression languages
// gomplate evaluates, for a host program to publish in its own documentation.
//
// A page is gomplate's own prose (CEL.md, GO_TEMPLATE.md), with every section
// documenting a function the catalogue does not hold removed, followed by an
// index of the catalogue's functions with their signatures and descriptions. A
// host adds its own material around gomplate's: an intro before it and appended
// sections after it.
//
// The catalogue is passed in, not extracted here: the catalog package builds
// one for a host and renders its pages with this package, so the pages, the
// editor's completion and the anchors its hover links to come from one source.
//
//	page, err := gendocs.CEL(spec.CEL, gendocs.Options{
//		Host:   "Acme",
//		Intro:  "Acme evaluates CEL in rule conditions.",
//		Append: []gendocs.Appendix{{Title: "Acme functions", Markdown: "### acme.lookup\n\n…"}},
//	})
//	// page.Markdown is the page; page.Anchors["acme.lookup"] is "acmelookup".
package gendocs

import (
	"fmt"
	"io/fs"
	"strings"

	gomplate "github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/genmonarch"
)

// Options shapes one generated page.
type Options struct {
	// Host names the program in the generated text ("Every function … in
	// <Host>", "Not available in <Host>"). Required.
	Host string
	// Title defaults to gomplate's page title plus " Reference".
	Title string
	// Description is written to the frontmatter when Frontmatter is set.
	Description string
	// Frontmatter writes title and description as YAML frontmatter (for static
	// site generators) instead of an H1 heading.
	Frontmatter bool
	// Notice is written as an HTML comment under the title, e.g. how the page
	// was generated.
	Notice string
	// Intro is Markdown placed before gomplate's prose.
	Intro string
	// Append is the host's own Markdown, placed after gomplate's prose and
	// before the function index. It is never filtered, and a function
	// documented under an H3 heading here is linked like gomplate's own.
	Append []Appendix
}

// Appendix is one host section, rendered as an H2.
type Appendix struct {
	Title    string
	Markdown string
}

// Page is one rendered reference page.
type Page struct {
	Markdown string
	// Anchors maps each function and macro name to its heading anchor on the
	// page: the section documenting it, else its table in the function index.
	Anchors map[string]string
	// Docs maps each function to the description its index row shows: its
	// declared one, else the first paragraph of the section documenting it.
	Docs map[string]string
}

// CEL renders the CEL reference: CEL.md and the CEL collections page, then the
// index of every function and macro in spec.
func CEL(spec genmonarch.CELSpec, opts Options) (Page, error) {
	return render(opts, source{
		file:          "CEL.md",
		appendices:    []string{"docs/content/cel-collections.md"},
		fenceLanguage: "cel",
	}, celIndex(spec))
}

// GoTemplate renders the Go template reference: GO_TEMPLATE.md, then the index
// of every template function in spec, with Go signatures.
func GoTemplate(spec genmonarch.GoTemplateSpec, opts Options) (Page, error) {
	return render(opts, source{file: "GO_TEMPLATE.md", fenceLanguage: "gomplate"}, goTemplateIndex(spec))
}

// source is where a page's prose comes from in gomplate.ReferenceDocs.
type source struct {
	file string
	// appendices are Hugo pages appended as H2 sections titled from their frontmatter.
	appendices []string
	// fenceLanguage tags untagged code fences, so a highlighter knows the language.
	fenceLanguage string
}

func render(opts Options, src source, idx index) (Page, error) {
	if strings.TrimSpace(opts.Host) == "" {
		return Page{}, fmt.Errorf("gendocs: Options.Host is required; it names the program in the generated text")
	}
	raw, err := readSource(src)
	if err != nil {
		return Page{}, err
	}
	title, body, err := splitTitle(raw)
	if err != nil {
		return Page{}, fmt.Errorf("%s: %w", src.file, err)
	}
	if opts.Title != "" {
		title = opts.Title
	} else {
		title += " Reference"
	}
	// Only gomplate's prose is filtered: the host's intro and appendices document
	// what it chose to, registered or not. All of it is one page for anchors.
	kept, dropped := idx.filter(parseBlocks(tagFences(rewriteLinks(body), src.fenceLanguage)))
	intro := strings.TrimSpace(opts.Intro)
	var appended strings.Builder
	for _, appendix := range opts.Append {
		fmt.Fprintf(&appended, "\n\n---\n\n## %s\n\n%s", appendix.Title, strings.TrimSpace(appendix.Markdown))
	}
	page := append(append(parseBlocks(intro), kept...), parseBlocks(appended.String())...)

	s := slugger{}
	var b strings.Builder
	if opts.Frontmatter {
		fmt.Fprintf(&b, "---\ntitle: %q\n", title)
		if opts.Description != "" {
			fmt.Fprintf(&b, "description: %q\n", opts.Description)
		}
		b.WriteString("---\n\n")
	} else {
		b.WriteString(heading(s, 1, title))
	}
	if opts.Notice != "" {
		fmt.Fprintf(&b, "<!-- %s -->\n\n", strings.ReplaceAll(opts.Notice, "--", "-"))
	}
	if intro != "" {
		b.WriteString(intro + "\n\n")
	}
	b.WriteString(strings.TrimSpace(joinBlocks(kept)))
	b.WriteString(appended.String())
	b.WriteString("\n\n---\n\n")
	index, anchors, docs := idx.render(opts.Host, s, page, dropped)
	b.WriteString(index)
	return Page{Markdown: b.String(), Anchors: anchors, Docs: docs}, nil
}

// readSource reads a page's Markdown from gomplate.ReferenceDocs and appends
// each Hugo appendix as an H2 section.
func readSource(src source) (string, error) {
	raw, err := fs.ReadFile(gomplate.ReferenceDocs, src.file)
	if err != nil {
		return "", fmt.Errorf("gendocs: reading %s: %w", src.file, err)
	}
	out := strings.TrimRight(string(raw), "\n")
	for _, name := range src.appendices {
		page, err := fs.ReadFile(gomplate.ReferenceDocs, name)
		if err != nil {
			return "", fmt.Errorf("gendocs: reading %s: %w", name, err)
		}
		title, body, err := splitFrontmatter(string(page))
		if err != nil {
			return "", fmt.Errorf("gendocs: %s: %w", name, err)
		}
		out += "\n\n---\n\n## " + title + "\n\n" + strings.TrimSpace(body)
	}
	return out + "\n", nil
}
