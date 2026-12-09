package coll

import (
	"fmt"
	"strings"
	"unicode/utf8"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
)

const xmlDeclaration = `<?xml version="1.0"?>`
const xmlBOM = "\ufeff"

// XPathUpdate replaces the value of each selected element, attribute, or text node
// with literal text and returns the serialized XML document.
func XPathUpdate(expression, document, value string) (string, error) {
	if !utf8.ValidString(value) || strings.ContainsFunc(value, func(r rune) bool {
		return r < 0x20 && r != '\t' && r != '\r' && r != '\n' || r == 0xfffe || r == 0xffff
	}) {
		return "", fmt.Errorf("xpathUpdate: replacement contains invalid XML characters")
	}
	document, hasBOM := strings.CutPrefix(document, xmlBOM)
	doc, err := parseXPathUpdateDocument(document)
	if err != nil {
		return "", fmt.Errorf("xpathUpdate: parsing XML: %w", err)
	}
	selector, err := xpath.Compile(expression)
	if err != nil {
		return "", fmt.Errorf("xpathUpdate: compiling XPath %q: %w", expression, err)
	}
	iter, ok := selector.Evaluate(xmlquery.CreateXPathNavigator(doc)).(*xpath.NodeIterator)
	if !ok {
		return "", fmt.Errorf("xpathUpdate: XPath %q must select nodes", expression)
	}
	var targets []*xmlquery.NodeNavigator
	for iter.MoveNext() {
		targets = append(targets, iter.Current().Copy().(*xmlquery.NodeNavigator))
	}
	if len(targets) == 0 {
		return "", fmt.Errorf("xpathUpdate: XPath %q matched no nodes", expression)
	}
	for _, target := range targets {
		if err := setXPathValue(target, value); err != nil {
			return "", fmt.Errorf("xpathUpdate: updating XPath %q: %w", expression, err)
		}
	}
	result := doc.OutputXMLWithOptions(xmlquery.WithEmptyTagSupport())
	if hasBOM {
		result = xmlBOM + result
	}
	return result, nil
}

func parseXPathUpdateDocument(document string) (*xmlquery.Node, error) {
	afterPrefix, declaration := strings.CutPrefix(document, "<?xml")
	hasDeclaration := declaration && len(afterPrefix) > 0 && strings.ContainsRune(" \t\r\n", rune(afterPrefix[0]))
	if !hasDeclaration {
		// Give the parser a declaration before the prolog so it retains leading
		// comments and processing instructions as document children.
		document = xmlDeclaration + document
	}
	doc, err := xmlquery.Parse(strings.NewReader(document))
	if err != nil {
		return nil, err
	}
	elements := 0
	for node := doc.FirstChild.NextSibling; node != nil; node = node.NextSibling {
		switch node.Type {
		case xmlquery.ElementNode:
			elements++
		case xmlquery.TextNode:
			if strings.Trim(node.Data, " \t\r\n") != "" {
				return nil, fmt.Errorf("text outside the document element")
			}
		case xmlquery.CharDataNode, xmlquery.DeclarationNode:
			return nil, fmt.Errorf("unexpected node type %d outside the document element", node.Type)
		}
	}
	if elements != 1 {
		return nil, fmt.Errorf("expected one document element, found %d", elements)
	}
	if !hasDeclaration {
		xmlquery.RemoveFromTree(doc.FirstChild)
		return doc, nil
	}
	for i, attr := range doc.FirstChild.Attr {
		if attr.Name.Local == "encoding" && !strings.EqualFold(attr.Value, "UTF-8") {
			doc.FirstChild.Attr[i].Value = "UTF-8"
		}
	}
	return doc, nil
}

func setXPathValue(target *xmlquery.NodeNavigator, value string) error {
	node := target.Current()
	if target.NodeType() == xpath.AttributeNode {
		prefix, name := target.Prefix(), target.LocalName()
		if prefix == "xmlns" || prefix == "" && name == "xmlns" {
			return fmt.Errorf("cannot update a namespace declaration")
		}
		for i, attr := range node.Attr {
			if attr.Name.Space == prefix && attr.Name.Local == name {
				node.Attr[i].Value = value
				return nil
			}
		}
		return fmt.Errorf("selected attribute %q is missing", name)
	}
	switch node.Type {
	case xmlquery.ElementNode:
		for node.FirstChild != nil {
			xmlquery.RemoveFromTree(node.FirstChild)
		}
		if value != "" {
			xmlquery.AddChild(node, &xmlquery.Node{Type: xmlquery.TextNode, Data: value})
		}
	case xmlquery.TextNode, xmlquery.CharDataNode:
		if node.Parent != nil && node.Parent.Type == xmlquery.DocumentNode {
			return fmt.Errorf("unsupported text node outside the document element")
		}
		node.Type, node.Data = xmlquery.TextNode, value
	default:
		return fmt.Errorf("unsupported node type %d", node.Type)
	}
	return nil
}
