package gendocs

import (
	"bytes"

	"github.com/yuin/goldmark"
	"github.com/yuin/goldmark/ast"
	"github.com/yuin/goldmark/extension"
	"github.com/yuin/goldmark/text"
)

type Section struct {
	ID       string `json:"id"`
	Title    string `json:"title"`
	Level    int    `json:"level"`
	Markdown string `json:"markdown"`
	HTML     string `json:"html"`
}

// Sections keeps the source for copying alongside the rendered catalogue anchors.
func (p Page) Sections() ([]Section, error) {
	md := goldmark.New(goldmark.WithExtensions(extension.Table))
	source := []byte(p.Markdown)
	doc := md.Parser().Parse(text.NewReader(source))
	ids := reserveHeadingSlugs(doc, source, slugger{})
	var breaks []*ast.RawHTML
	err := ast.Walk(doc, func(n ast.Node, entering bool) (ast.WalkStatus, error) {
		if entering {
			switch node := n.(type) {
			case *ast.RawHTML:
				if string(node.Segments.Value(source)) == "<br>" {
					breaks = append(breaks, node)
				}
			}
		}
		return ast.WalkContinue, nil
	})
	if err != nil {
		return nil, err
	}
	// Preserve the index's overload separators without enabling arbitrary HTML.
	for _, node := range breaks {
		br := ast.NewString([]byte("<br>"))
		br.SetCode(true)
		node.Parent().ReplaceChild(node.Parent(), node, br)
	}
	var sections []Section
	var current Section
	var out bytes.Buffer
	start := 0
	flush := func(end int) {
		if end > start {
			current.Markdown = p.Markdown[start:end]
			current.HTML = out.String()
			sections = append(sections, current)
			out.Reset()
		}
		start = end
	}
	for n := doc.FirstChild(); n != nil; n = n.NextSibling() {
		if h, ok := n.(*ast.Heading); ok && h.Lines().Len() > 0 {
			flush(bytes.LastIndexByte(source[:h.Lines().At(0).Start], '\n') + 1)
			title := renderedHeadingText(h, source)
			current = Section{ID: ids[h], Title: title, Level: h.Level}
			h.SetAttributeString("id", []byte(current.ID))
		}
		if err := md.Renderer().Render(&out, source, n); err != nil {
			return nil, err
		}
	}
	flush(len(source))
	return sections, nil
}
