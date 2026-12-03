package gendocs

import (
	"fmt"
	"regexp"
	"strings"
)

// block is a run of Markdown under one H2/H3 heading (level 0 is the preamble).
type block struct {
	level   int
	heading string
	lines   []string
}

// parseBlocks splits Markdown at H2/H3 headings, ignoring `#` lines inside
// fenced code (the YAML examples are full of them).
func parseBlocks(body string) []block {
	blocks := []block{{}}
	fenced := false
	for _, line := range strings.Split(body, "\n") {
		if strings.HasPrefix(strings.TrimSpace(line), "```") {
			fenced = !fenced
		}
		if level := headingLevel(line); !fenced && (level == 2 || level == 3) {
			blocks = append(blocks, block{level: level, heading: strings.TrimSpace(line[level+1:])})
		}
		last := &blocks[len(blocks)-1]
		last.lines = append(last.lines, line)
	}
	return blocks
}

func headingLevel(line string) int {
	n := len(line) - len(strings.TrimLeft(line, "#"))
	if n == 0 || n >= len(line) || line[n] != ' ' {
		return 0
	}
	return n
}

func joinBlocks(blocks []block) string {
	var lines []string
	for _, b := range blocks {
		lines = append(lines, b.lines...)
	}
	return strings.Join(lines, "\n")
}

// onlyHeading reports whether a block's own text is its heading and
// separators alone, so its content lived in H3 blocks that were dropped.
func (b block) onlyHeading() bool {
	for _, line := range b.lines[1:] {
		if t := strings.TrimSpace(line); t != "" && t != "---" {
			return false
		}
	}
	return true
}

// summary is the first paragraph of a block's prose, on one line: the text
// after its heading up to a blank line, skipping code fences, tables and
// separators before it. Empty when the block has none.
func (b block) summary() string {
	var paragraph []string
	fenced := false
	for _, line := range b.lines[1:] {
		t := strings.TrimSpace(line)
		if strings.HasPrefix(t, "```") {
			fenced = !fenced
		}
		switch {
		case fenced || strings.HasPrefix(t, "```") || strings.HasPrefix(t, "|") || t == "---":
			if len(paragraph) > 0 {
				return strings.Join(paragraph, " ")
			}
		case t == "":
			if len(paragraph) > 0 {
				return strings.Join(paragraph, " ")
			}
		default:
			paragraph = append(paragraph, t)
		}
	}
	return strings.Join(paragraph, " ")
}

func splitTitle(source string) (title, body string, err error) {
	first, rest, _ := strings.Cut(source, "\n")
	if !strings.HasPrefix(first, "# ") {
		return "", "", fmt.Errorf("expected an H1 title on the first line, got %q", first)
	}
	return strings.TrimPrefix(first, "# "), rest, nil
}

func splitFrontmatter(raw string) (title, body string, err error) {
	rest, ok := strings.CutPrefix(raw, "---\n")
	if !ok {
		return "", "", fmt.Errorf("expected frontmatter")
	}
	front, body, ok := strings.Cut(rest, "\n---\n")
	if !ok {
		return "", "", fmt.Errorf("unterminated frontmatter")
	}
	for _, line := range strings.Split(front, "\n") {
		if value, ok := strings.CutPrefix(line, "title:"); ok {
			return strings.Trim(strings.TrimSpace(value), `"'`), body, nil
		}
	}
	return "", "", fmt.Errorf("frontmatter has no title")
}

// upstream is where a link relative to gomplate's repository resolves once the
// page is published somewhere else.
const upstream = "https://github.com/flanksource/gomplate/blob/main/"

var relativeLink = regexp.MustCompile(`\]\(([^)#][^)]*)\)`)

// rewriteLinks points links relative to gomplate's repository (README.md,
// texttemplate/README.md) at the repository, so they survive the move.
func rewriteLinks(body string) string {
	return relativeLink.ReplaceAllStringFunc(body, func(m string) string {
		target := relativeLink.FindStringSubmatch(m)[1]
		if strings.Contains(target, "://") || strings.HasPrefix(target, "mailto:") || strings.HasPrefix(target, "/") {
			return m
		}
		return "](" + upstream + strings.TrimPrefix(target, "./") + ")"
	})
}

// tagFences gives every untagged opening fence the language; closing fences and
// fences that already name a language (```go, ```yaml) are left alone.
func tagFences(body, language string) string {
	lines := strings.Split(body, "\n")
	fenced := false
	for i, line := range lines {
		if !strings.HasPrefix(line, "```") {
			continue
		}
		if !fenced && line == "```" {
			lines[i] = "```" + language
		}
		fenced = !fenced
	}
	return strings.Join(lines, "\n")
}

// slugger reproduces github-slugger, which GitHub, Starlight and most
// Markdown sites use for heading anchors.
type slugger map[string]int

var slugStrip = regexp.MustCompile(`[^\p{L}\p{N}\- _]`)

func (s slugger) slug(heading string) string {
	base := strings.ReplaceAll(slugStrip.ReplaceAllString(strings.ToLower(heading), ""), " ", "-")
	slug := base
	if n := s[base]; n > 0 {
		slug = fmt.Sprintf("%s-%d", base, n)
	}
	s[base]++
	return slug
}
