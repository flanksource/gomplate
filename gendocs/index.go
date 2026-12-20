package gendocs

import (
	"fmt"
	"regexp"
	"sort"
	"strings"

	"github.com/flanksource/gomplate/v4/genmonarch"
	"github.com/yuin/goldmark"
	"github.com/yuin/goldmark/ast"
	"github.com/yuin/goldmark/text"
)

// index is every function a language's catalogue exposes.
type index struct {
	entries []entry
	macros  []genmonarch.Macro
}

// entry is one callable name with its rendered signatures.
type entry struct {
	name       string
	namespace  string
	doc        string
	signatures []string
}

func (e entry) leaf() string { return leafOf(e.name) }

func leafOf(name string) string { return name[strings.LastIndex(name, ".")+1:] }

func celIndex(spec genmonarch.CELSpec) index {
	idx := index{macros: spec.Macros}
	for _, f := range spec.Functions {
		e := entry{name: f.Name, namespace: f.Namespace, doc: f.Doc}
		for _, o := range f.Overloads {
			e.signatures = append(e.signatures, celSignature(f.Name, o))
		}
		idx.entries = append(idx.entries, e)
	}
	return idx
}

func celSignature(name string, o genmonarch.Overload) string {
	args, call := o.Args, name
	if o.Member && len(args) > 0 {
		call = args[0] + "." + name
		args = args[1:]
	}
	return celTypeNames.Replace(fmt.Sprintf("%s(%s) -> %s", call, strings.Join(args, ", "), o.Result))
}

// celTypeNames spells the well-known protobuf types the way an author writes them.
var celTypeNames = strings.NewReplacer(
	"google.protobuf.Timestamp", "timestamp",
	"google.protobuf.Duration", "duration",
	"google.protobuf.Any", "dyn",
)

var goTypeNames = strings.NewReplacer("interface {}", "any", "[]uint8", "[]byte")

func goTemplateIndex(spec genmonarch.GoTemplateSpec) index {
	var idx index
	for _, f := range spec.Functions {
		idx.entries = append(idx.entries, entry{name: f.Name, namespace: f.Namespace, doc: f.Doc, signatures: []string{goTypeNames.Replace(f.Name + f.Signature)}})
	}
	return idx
}

var functionHeading = regexp.MustCompile(`^\.?[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*$`)

// headingFunction returns the function name an H3 heading documents, or false
// for a topical heading such as "Bitwise Operations".
func headingFunction(heading string) (string, bool) {
	name := strings.Trim(heading, "` ")
	if !functionHeading.MatchString(name) {
		return "", false
	}
	return strings.TrimPrefix(name, "."), true
}

// knows reports whether the catalogue holds a function an H3 heading names, by
// full name or by leaf (`.keys`; go-template headings drop the namespace).
func (idx index) knows(name string) bool {
	for _, e := range idx.entries {
		if strings.EqualFold(e.name, name) || strings.EqualFold(e.leaf(), name) {
			return true
		}
	}
	// Receiver-style macros are declared by leaf: `math.greatest` is the
	// `greatest` macro on the `math` target.
	for _, m := range idx.macros {
		if m.Name == name || m.Name == leafOf(name) {
			return true
		}
	}
	return false
}

// filter drops gomplate's H3 blocks documenting a function the catalogue does
// not hold (an opt-in group the host never enables), and an H2 left with
// nothing but its heading.
func (idx index) filter(blocks []block) (kept []block, dropped []string) {
	for _, b := range blocks {
		if name, ok := headingFunction(b.heading); ok && b.level == 3 && !idx.knows(name) {
			dropped = append(dropped, name)
			continue
		}
		kept = append(kept, b)
	}
	var out []block
	for i, b := range kept {
		emptyGroup := i+1 == len(kept) || kept[i+1].level == 2
		if b.level == 2 && emptyGroup && b.onlyHeading() {
			continue
		}
		out = append(out, b)
	}
	return out, dropped
}

// render writes the index after the Markdown body and returns each function's
// and macro's anchor: its section in the body, else its table in the index.
func (idx index) render(host, body string, dropped []string) (string, map[string]string, map[string]string) {
	s := slugger{}
	prose := anchorsOf(body, s)
	anchors, docs := map[string]string{}, map[string]string{}
	var b strings.Builder

	b.WriteString(heading(s, 2, "Function index"))
	fmt.Fprintf(&b, "Every function the expression engine registers in %s, with its typed signatures. **Docs** links to the section above; a dash means it is documented nowhere but here.\n\n", host)
	for _, ns := range idx.namespaces() {
		title := ns
		if title == "" {
			title = "Global functions"
		}
		table := slugOf(s, title)
		fmt.Fprintf(&b, "### %s\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n", title)
		for _, e := range idx.entries {
			if e.namespace != ns {
				continue
			}
			section := prose.section(e)
			anchors[e.name] = firstNonEmpty(section.anchor, table)
			docs[e.name] = firstNonEmpty(strings.TrimSpace(e.doc), section.summary)
			fmt.Fprintf(&b, "| `%s` | %s | %s | %s |\n", e.name, signatureCell(e.signatures), cell(docs[e.name]), docsLink(section.anchor))
		}
		b.WriteString("\n")
	}
	if len(idx.macros) > 0 {
		table := slugOf(s, "Macros")
		b.WriteString("### Macros\n\nMacros expand when the expression is parsed, so most take an iteration variable and a body rather than values. A receiver macro is called on its target (`list.all(x, p)`, `math.greatest(a, b)`), a global one bare (`has(x.f)`).\n\n| Macro | Arguments | Call | Description | Docs |\n|---|---|---|---|---|\n")
		for _, m := range idx.macros {
			call, args := "`"+m.Name+"(…)`", fmt.Sprint(m.ArgCount)
			if m.ReceiverStyle {
				call = "`<target>." + m.Name + "(…)`"
			}
			if m.ArgCount == 0 {
				args = "any"
			}
			section := prose.section(entry{name: m.Name})
			description := firstNonEmpty(strings.TrimSpace(m.Doc), section.summary)
			if _, seen := anchors[m.Name]; !seen {
				anchors[m.Name] = firstNonEmpty(section.anchor, table)
				docs[m.Name] = description
			}
			fmt.Fprintf(&b, "| `%s` | %s | %s | %s | %s |\n", m.Name, args, call, cell(description), docsLink(section.anchor))
		}
		b.WriteString("\n")
	}
	if len(dropped) > 0 {
		sort.Strings(dropped)
		b.WriteString(heading(s, 3, "Not available in "+host))
		fmt.Fprintf(&b, "gomplate documents these in opt-in function groups that %s does not register, so an expression calling them fails to compile: %s.\n",
			host, "`"+strings.Join(dropped, "`, `")+"`")
	}
	return b.String(), anchors, docs
}

// heading writes a heading and advances the slugger past it.
func heading(s slugger, level int, title string) string {
	slugOf(s, title)
	return strings.Repeat("#", level) + " " + title + "\n\n"
}

func slugOf(s slugger, title string) string { return s.slug(strings.ReplaceAll(title, "`", "")) }

func docsLink(anchor string) string {
	if anchor == "" {
		return "—"
	}
	return "[docs](#" + anchor + ")"
}

func firstNonEmpty(values ...string) string {
	for _, v := range values {
		if v != "" {
			return v
		}
	}
	return ""
}

func (idx index) namespaces() []string {
	seen := map[string]bool{}
	var out []string
	for _, e := range idx.entries {
		if !seen[e.namespace] {
			seen[e.namespace] = true
			out = append(out, e.namespace)
		}
	}
	sort.Strings(out)
	return out
}

func signatureCell(signatures []string) string {
	sorted := append([]string(nil), signatures...)
	sort.Strings(sorted)
	quoted := make([]string, len(sorted))
	for i, s := range sorted {
		quoted[i] = "`" + cell(s) + "`"
	}
	return strings.Join(quoted, "<br>")
}

func cell(s string) string {
	return strings.ReplaceAll(strings.ReplaceAll(strings.TrimSpace(s), "|", `\|`), "\n", " ")
}

type headingAnchor struct {
	group, function, anchor string
	// summary is the first paragraph of the section's prose.
	summary string
}

type anchorSet []headingAnchor

// reserveHeadingSlugs gives every heading its slug in document order, nested
// headings included, so a slug means the same section to every renderer.
func reserveHeadingSlugs(doc ast.Node, source []byte, s slugger) map[*ast.Heading]string {
	ids := map[*ast.Heading]string{}
	_ = ast.Walk(doc, func(n ast.Node, entering bool) (ast.WalkStatus, error) {
		h, ok := n.(*ast.Heading)
		if !entering || !ok {
			return ast.WalkContinue, nil
		}
		ids[h] = s.slug(renderedHeadingText(h, source))
		return ast.WalkSkipChildren, nil
	})
	return ids
}

// anchorsOf indexes the top-level H3 function sections under their H2 groups.
func anchorsOf(body string, s slugger) anchorSet {
	source := []byte(body)
	doc := goldmark.DefaultParser().Parse(text.NewReader(source))
	ids := reserveHeadingSlugs(doc, source, s)
	var out anchorSet
	group := ""
	for n := doc.FirstChild(); n != nil; n = n.NextSibling() {
		h, ok := n.(*ast.Heading)
		if !ok {
			continue
		}
		title := renderedHeadingText(h, source)
		switch h.Level {
		case 2:
			group = strings.ToLower(title)
		case 3:
			if name, ok := headingFunction(title); ok {
				out = append(out, headingAnchor{group: group, function: strings.ToLower(name), anchor: ids[h], summary: sectionSummary(h, source)})
			}
		}
	}
	return out
}

// sectionSummary is the first paragraph of a section's prose, on one line: the
// first paragraph after its heading and before the next one, skipping code,
// tables and separators. Empty when the section has none.
func sectionSummary(h *ast.Heading, source []byte) string {
	for n := h.NextSibling(); n != nil; n = n.NextSibling() {
		if _, heading := n.(*ast.Heading); heading {
			return ""
		}
		paragraph, ok := n.(*ast.Paragraph)
		if !ok {
			continue
		}
		lines := make([]string, 0, paragraph.Lines().Len())
		for i := range paragraph.Lines().Len() {
			segment := paragraph.Lines().At(i)
			lines = append(lines, strings.TrimSpace(string(segment.Value(source))))
		}
		// The default parser has no table extension: a table reads as a paragraph of rows.
		if summary := strings.Join(lines, " "); !strings.HasPrefix(summary, "|") {
			return summary
		}
	}
	return ""
}

func renderedHeadingText(h *ast.Heading, source []byte) string {
	var title strings.Builder
	_ = ast.Walk(h, func(n ast.Node, entering bool) (ast.WalkStatus, error) {
		if !entering {
			return ast.WalkContinue, nil
		}
		switch inline := n.(type) {
		case *ast.Text:
			title.Write(inline.Value(source))
			if inline.SoftLineBreak() {
				title.WriteByte(' ')
			}
		case *ast.String:
			title.Write(inline.Value)
		case *ast.AutoLink:
			title.Write(inline.Label(source))
		}
		return ast.WalkContinue, nil
	})
	return strings.TrimSpace(title.String())
}

// section finds the section documenting an entry: its full name, else its leaf
// under the H2 group named for its namespace ("coll" → "Collection"), else its
// leaf anywhere for an un-namespaced function. Empty when none does.
func (a anchorSet) section(e entry) headingAnchor {
	name, leaf, ns := strings.ToLower(e.name), strings.ToLower(e.leaf()), strings.ToLower(e.namespace)
	for _, h := range a {
		if h.function == name {
			return h
		}
	}
	for _, h := range a {
		if leafOf(h.function) == leaf && (ns == "" || strings.HasPrefix(h.group, ns) || strings.HasPrefix(ns, h.group)) {
			return h
		}
	}
	return headingAnchor{}
}
