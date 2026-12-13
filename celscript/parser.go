package celscript

import (
	"strings"
	"unicode"
)

// exprMode says where a leaf expression ends at a depth-0 newline.
type exprMode int

const (
	// modeOperator ends at a newline unless the line ends with a binary operator or the next line
	// starts with `.`, `?`, `:`, `&&` or `||` (let and assignment right-hand sides, headers).
	modeOperator exprMode = iota
	// modeHeader is modeOperator that also ends at a depth-0 `{` (if and for headers).
	modeHeader
	// modeGreedy ends only at a newline whose next line starts a statement, so a plain multi-line
	// CEL expression, which can never contain one, always stays a single expression.
	modeGreedy
)

var statementKeywords = map[string]bool{"let": true, "if": true, "for": true, "return": true, "break": true, "continue": true}

type parser struct {
	src []rune
	pos int
	// separated is set when a `;` statement separator was read.
	separated bool
}

// Parse parses a CEL Script into its statements.
func Parse(src string) ([]Stmt, error) {
	stmts, _, err := parse(src)
	return stmts, err
}

// parse is Parse that also reports whether the script used a `;` separator, which a script of a
// single expression cannot pass through to CEL as it is.
func parse(src string) ([]Stmt, bool, error) {
	p := &parser{src: []rune(src)}
	stmts, err := p.parseBlock(false)
	return stmts, p.separated, err
}

func (p *parser) errorf(at int, format string, args ...any) error {
	return newError(p.src, at, format, args...)
}

func (p *parser) eof() bool { return p.pos >= len(p.src) }

func (p *parser) at(i int) rune {
	if i < 0 || i >= len(p.src) {
		return 0
	}
	return p.src[i]
}

func (p *parser) parseBlock(inBraces bool) ([]Stmt, error) {
	open := p.pos - 1
	var stmts []Stmt
	for {
		p.skipSeparators()
		if p.eof() {
			if inBraces {
				return nil, p.errorf(open, "missing } to close this block")
			}
			return stmts, nil
		}
		if p.at(p.pos) == '}' {
			if !inBraces {
				return nil, p.errorf(p.pos, "unexpected }")
			}
			p.pos++
			return stmts, nil
		}
		stmt, err := p.parseStmt()
		if err != nil {
			return nil, err
		}
		stmts = append(stmts, stmt)
		p.skipHorizontal()
		if c := p.at(p.pos); !p.eof() && c != '\n' && c != ';' && c != '}' && !p.atComment(p.pos) {
			return nil, p.errorf(p.pos, "expected a newline or ; after the statement")
		}
	}
}

func (p *parser) parseStmt() (Stmt, error) {
	start := p.pos
	switch p.peekIdent(start) {
	case "let":
		p.pos += 3
		name, err := p.expectIdent("a variable name after let")
		if err != nil {
			return nil, err
		}
		p.skipHorizontal()
		if p.at(p.pos) != '=' || p.at(p.pos+1) == '=' {
			return nil, p.errorf(p.pos, "expected = after let %s", name)
		}
		p.pos++
		value, err := p.readExpr(modeOperator)
		return &Let{Name: name, Value: value, At: start}, err
	case "if":
		return p.parseIf()
	case "for":
		return p.parseFor()
	case "break":
		p.pos += 5
		return &Break{At: start}, nil
	case "continue":
		p.pos += 8
		return &Continue{At: start}, nil
	case "return":
		p.pos += 6
		value, err := p.readExpr(modeGreedy)
		return &Return{Value: value, At: start}, err
	case "else":
		return nil, p.errorf(start, "else without a matching if")
	}
	if a, ok, err := p.detectAssign(start); err != nil {
		return nil, err
	} else if ok {
		p.pos = a.rhsStart
		value, err := p.readExpr(modeOperator)
		if err != nil {
			return nil, err
		}
		if len(a.path) > 0 {
			return &PathAssign{Name: a.name, Path: a.path, Op: a.op, OpAt: a.opAt, Value: value, At: start}, nil
		}
		return &Assign{Name: a.name, Op: a.op, OpAt: a.opAt, Value: value, At: start}, nil
	}
	value, err := p.readExpr(modeGreedy)
	return &ExprStmt{Value: value, At: start}, err
}

func (p *parser) parseIf() (Stmt, error) {
	start := p.pos
	p.pos += 2
	cond, err := p.readExpr(modeHeader)
	if err != nil {
		return nil, err
	}
	then, err := p.parseBraced("if")
	if err != nil {
		return nil, err
	}
	stmt := &If{Cond: cond, Then: then, At: start}
	save := p.pos
	p.skipSpaceAndComments()
	if p.peekIdent(p.pos) != "else" {
		p.pos = save
		return stmt, nil
	}
	p.pos += 4
	p.skipHorizontal()
	if p.peekIdent(p.pos) == "if" {
		nested, err := p.parseIf()
		if err != nil {
			return nil, err
		}
		stmt.Else = []Stmt{nested}
		return stmt, nil
	}
	if stmt.Else, err = p.parseBraced("else"); err != nil {
		return nil, err
	}
	return stmt, nil
}

func (p *parser) parseFor() (Stmt, error) {
	start := p.pos
	p.pos += 3
	key, err := p.expectIdent("a loop variable after for")
	if err != nil {
		return nil, err
	}
	stmt := &For{Key: key, At: start}
	p.skipHorizontal()
	if p.at(p.pos) == ',' {
		p.pos++
		if stmt.Value, err = p.expectIdent("a second loop variable after ,"); err != nil {
			return nil, err
		}
		p.skipHorizontal()
	}
	if p.peekIdent(p.pos) != "in" {
		return nil, p.errorf(p.pos, "expected in after the loop variables")
	}
	p.pos += 2
	if stmt.Range, err = p.readExpr(modeHeader); err != nil {
		return nil, err
	}
	stmt.Body, err = p.parseBraced("for")
	return stmt, err
}

func (p *parser) parseBraced(what string) ([]Stmt, error) {
	p.skipHorizontal()
	if p.at(p.pos) != '{' {
		return nil, p.errorf(p.pos, "expected { after %s (wrap a map literal in the condition in parentheses)", what)
	}
	p.pos++
	return p.parseBlock(true)
}

func (p *parser) expectIdent(what string) (string, error) {
	p.skipHorizontal()
	name := p.peekIdent(p.pos)
	if name == "" {
		return "", p.errorf(p.pos, "expected %s", what)
	}
	p.pos += len([]rune(name))
	return name, nil
}

// assignment is the left-hand side of `name = …` or `name.field[key]… op= …`.
type assignment struct {
	name     string
	path     []PathStep
	op       string
	opAt     int
	rhsStart int
}

// detectAssign reports whether the statement at start is an assignment. Plain CEL has no `=`
// operator, so a depth-0 `=` after a name and a path of fields and indexes can only be one.
func (p *parser) detectAssign(start int) (assignment, bool, error) {
	name := p.peekIdent(start)
	if name == "" || statementKeywords[name] {
		return assignment{}, false, nil
	}
	a := assignment{name: name}
	q := start + len([]rune(name))
	for {
		if field := p.peekIdent(q + 1); p.at(q) == '.' && field != "" {
			a.path = append(a.path, PathStep{Field: field})
			q += 1 + len([]rune(field))
			continue
		}
		if p.at(p.skipHorizontalFrom(q)) != '[' {
			break
		}
		open := p.skipHorizontalFrom(q)
		end, err := p.skipBracket(open)
		if err != nil {
			return assignment{}, false, err
		}
		key := p.leaf(open+1, end-1)
		if strings.TrimSpace(key.Src) == "" {
			return assignment{}, false, p.errorf(open, "missing index in []")
		}
		a.path = append(a.path, PathStep{Key: &key})
		q = end
	}
	q = p.skipHorizontalFrom(q)
	switch c := p.at(q); {
	case c == '=' && p.at(q+1) != '=':
		a.rhsStart = q + 1
	case strings.ContainsRune("+-*/%", c) && c != 0 && p.at(q+1) == '=':
		a.op, a.opAt, a.rhsStart = string(c), q, q+2
	default:
		return assignment{}, false, nil
	}
	return a, true, nil
}

// readExpr reads one leaf expression from the current position.
func (p *parser) readExpr(mode exprMode) (Expr, error) {
	p.skipSpaceAndComments()
	start, depth := p.pos, 0
	lastSig := -1
loop:
	for !p.eof() {
		c := p.src[p.pos]
		switch {
		case isQuote(c):
			end, err := p.skipString(p.pos)
			if err != nil {
				return Expr{}, err
			}
			p.pos, lastSig = end, end-1
			continue
		case p.atComment(p.pos):
			p.skipComment()
			continue
		case c == '{' && depth == 0 && mode == modeHeader:
			break loop
		case c == '(' || c == '[' || c == '{':
			depth++
		case c == ')' || c == ']' || c == '}':
			if depth == 0 {
				if c == '}' {
					break loop
				}
				return Expr{}, p.errorf(p.pos, "unexpected %c", c)
			}
			depth--
		case c == ';' && depth == 0:
			break loop
		case c == '\n' && depth == 0 && p.endsAtNewline(mode, lastSig):
			break loop
		}
		if !unicode.IsSpace(c) {
			lastSig = p.pos
		}
		p.pos++
	}
	if depth > 0 {
		return Expr{}, p.errorf(start, "unclosed bracket in expression")
	}
	expr := p.leaf(start, p.pos)
	if strings.TrimSpace(expr.Src) == "" {
		return Expr{}, p.errorf(start, "expected an expression")
	}
	return expr, nil
}

// leaf copies src[start:end] with comments blanked out (keeping rune offsets) and trailing
// space trimmed, so generated CEL can continue on the same line.
func (p *parser) leaf(start, end int) Expr {
	out := make([]rune, 0, end-start)
	for i := start; i < end; {
		c := p.src[i]
		if isQuote(c) {
			stop, err := p.skipString(i)
			if err != nil {
				stop = end
			}
			triple := p.at(i+1) == c && p.at(i+2) == c
			for _, r := range p.src[i:min(stop, end)] {
				// CEL rejects a newline in a single-quoted string; gomplate has always read it as a space.
				if r == '\n' && !triple {
					r = ' '
				}
				out = append(out, r)
			}
			i = stop
			continue
		}
		if p.atComment(i) {
			for i < end && p.src[i] != '\n' {
				out = append(out, ' ')
				i++
			}
			continue
		}
		out = append(out, c)
		i++
	}
	return Expr{Src: strings.TrimRightFunc(string(out), unicode.IsSpace), Offset: start}
}

// endsAtNewline decides whether the newline at p.pos ends the expression; lastSig is the position
// of the last significant rune before it, or -1.
func (p *parser) endsAtNewline(mode exprMode, lastSig int) bool {
	next := p.nextLineStart(p.pos + 1)
	if mode == modeGreedy {
		return next >= len(p.src) || p.at(next) == '}' || p.startsStatement(next)
	}
	if lastSig >= 0 {
		last := p.src[lastSig]
		if strings.ContainsRune("+-*/%&|<>=!?:,.", last) {
			return false
		}
		if last == 'n' && p.at(lastSig-1) == 'i' && !isIdentRune(p.at(lastSig-2)) {
			return false
		}
	}
	if next >= len(p.src) {
		return true
	}
	rest := string(p.src[next:min(next+2, len(p.src))])
	continues := strings.ContainsRune(".?:", p.at(next)) || rest == "&&" || rest == "||"
	return !continues
}

// startsStatement reports whether a statement keyword or an assignment begins at i.
func (p *parser) startsStatement(i int) bool {
	if w := p.peekIdent(i); statementKeywords[w] || w == "else" {
		return true
	}
	_, ok, err := p.detectAssign(i)
	return ok || err != nil
}

// nextLineStart skips blank and comment-only lines from i and returns the first significant rune.
func (p *parser) nextLineStart(i int) int {
	for i < len(p.src) {
		switch {
		case p.src[i] == '\n' || unicode.IsSpace(p.src[i]):
			i++
		case p.atComment(i):
			for i < len(p.src) && p.src[i] != '\n' {
				i++
			}
		default:
			return i
		}
	}
	return i
}

func (p *parser) skipString(i int) (int, error) {
	quote, start := p.src[i], i
	j := i
	for quote != '`' && j > 0 && i-j < 2 && strings.ContainsRune("rRbB", p.src[j-1]) {
		j--
	}
	raw := quote == '`' || j < i && !isIdentRune(p.at(j-1)) && strings.ContainsAny(string(p.src[j:i]), "rR")
	triple := p.at(i+1) == quote && p.at(i+2) == quote
	if triple {
		i += 3
	} else {
		i++
	}
	for i < len(p.src) {
		c := p.src[i]
		switch {
		case c == '\\' && !raw:
			i += 2
			continue
		case c == quote && !triple:
			return i + 1, nil
		case c == quote && p.at(i+1) == quote && p.at(i+2) == quote:
			return i + 3, nil
		}
		i++
	}
	return 0, p.errorf(start, "unterminated string")
}

// skipBracket returns the position after the `]` matching the `[` at i.
func (p *parser) skipBracket(i int) (int, error) {
	open, depth := i, 0
	for i < len(p.src) {
		switch p.src[i] {
		case '"', '\'', '`':
			end, err := p.skipString(i)
			if err != nil {
				return 0, err
			}
			i = end
			continue
		case '/':
			if p.atComment(i) {
				for i < len(p.src) && p.src[i] != '\n' {
					i++
				}
				continue
			}
		case '(', '[', '{':
			depth++
		case ')', ']', '}':
			depth--
			if depth == 0 {
				return i + 1, nil
			}
		}
		i++
	}
	return 0, p.errorf(open, "unclosed [")
}

func (p *parser) atComment(i int) bool { return p.at(i) == '/' && p.at(i+1) == '/' }

func (p *parser) skipComment() {
	for !p.eof() && p.src[p.pos] != '\n' {
		p.pos++
	}
}

func (p *parser) skipHorizontal() { p.pos = p.skipHorizontalFrom(p.pos) }

func (p *parser) skipHorizontalFrom(i int) int {
	for i < len(p.src) && (p.src[i] == ' ' || p.src[i] == '\t' || p.src[i] == '\r') {
		i++
	}
	return i
}

func (p *parser) skipSpaceAndComments() {
	for !p.eof() {
		switch {
		case p.atComment(p.pos):
			p.skipComment()
		case unicode.IsSpace(p.src[p.pos]):
			p.pos++
		default:
			return
		}
	}
}

func (p *parser) skipSeparators() {
	for {
		p.skipSpaceAndComments()
		if p.at(p.pos) != ';' {
			return
		}
		p.pos++
		p.separated = true
	}
}

func (p *parser) peekIdent(i int) string {
	if i >= len(p.src) {
		return ""
	}
	j := i
	for j < len(p.src) && (isIdentRune(p.src[j]) && (j > i || !unicode.IsDigit(p.src[j]))) {
		j++
	}
	return string(p.src[i:j])
}

// isQuote reports whether c opens a string or a backtick-escaped field selector, which both end
// only at their own closing quote.
func isQuote(c rune) bool { return c == '"' || c == '\'' || c == '`' }

func isIdentRune(c rune) bool {
	return c == '_' || c < unicode.MaxASCII && (unicode.IsLetter(c) || unicode.IsDigit(c))
}
