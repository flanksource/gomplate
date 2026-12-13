package celscript

import (
	"fmt"
	"maps"
	"strings"
	"unicode/utf8"
)

const reservedPrefix = "__cs"

// celReserved are CEL keywords and reserved words, which cannot name a variable.
var celReserved = map[string]bool{
	"true": true, "false": true, "null": true, "in": true, "as": true, "break": true, "const": true,
	"continue": true, "else": true, "for": true, "function": true, "if": true, "import": true,
	"let": true, "loop": true, "namespace": true, "package": true, "return": true, "var": true,
	"void": true, "while": true, "type": true,
}

// span maps a leaf copied into the generated CEL back to the script. scope holds the script
// variables the leaf may read; it is nil for generated text such as an operator.
type span struct {
	gen, src, length int
	scope            map[string]bool
}

// lowerer writes a script as a tree of statement markers around its leaf expressions, which are
// copied verbatim, and checks the scoping and control-flow rules on the way.
type lowerer struct {
	src   []rune
	sb    strings.Builder
	n     int
	spans []span
	// vars are every variable the script declares, which the checker must know.
	vars map[string]bool
	// err is the first error found in a leaf, which write-only methods cannot return.
	err error
}

type lowerCtx struct {
	vars   map[string]bool
	inputs map[string]bool
	inLoop bool
}

func (c lowerCtx) declare(names ...string) lowerCtx {
	c.vars = maps.Clone(c.vars)
	for _, name := range names {
		c.vars[name] = true
	}
	return c
}

func (l *lowerer) errorf(at int, format string, args ...any) error {
	return newError(l.src, at, format, args...)
}

func (l *lowerer) write(parts ...string) {
	for _, s := range parts {
		l.sb.WriteString(s)
		l.n += utf8.RuneCountInString(s)
	}
}

// leaf writes a script expression in parentheses and records where it came from, and the
// variables that are in scope for it.
func (l *lowerer) leaf(c lowerCtx, e Expr) {
	if at := reservedIdent(e); at >= 0 && l.err == nil {
		l.err = l.errorf(at, "names starting with %s are reserved", reservedPrefix)
	}
	l.write("(")
	l.spans = append(l.spans, span{gen: l.n, src: e.Offset, length: utf8.RuneCountInString(e.Src), scope: c.vars})
	l.write(e.Src, ")")
}

// operator writes a compound assignment's operator, which the script wrote at src.
func (l *lowerer) operator(op string, src int) {
	l.spans = append(l.spans, span{gen: l.n, src: src, length: utf8.RuneCountInString(op)})
	l.write(op)
}

// reservedIdent returns the script offset of the first identifier in e that uses the reserved
// prefix outside a string or a backtick selector, or -1.
func reservedIdent(e Expr) int {
	p := &parser{src: []rune(e.Src)}
	for i := 0; i < len(p.src); {
		switch c := p.src[i]; {
		case isQuote(c):
			end, err := p.skipString(i)
			if err != nil {
				return -1
			}
			i = end
		case isIdentRune(c) && !isIdentRune(p.at(i-1)):
			name := p.peekIdent(i)
			if strings.HasPrefix(name, reservedPrefix) {
				return e.Offset + i
			}
			i += max(len([]rune(name)), 1)
		default:
			i++
		}
	}
	return -1
}

func (l *lowerer) name(name string) { l.write(fmt.Sprintf("%q", name)) }

// block writes __cs_block__([...]). tail says whether the block ends the script, so that its last
// statement may be a bare expression.
func (l *lowerer) block(c lowerCtx, stmts []Stmt, tail bool) error {
	l.write(blockFunc, "([")
	for i, stmt := range stmts {
		if i > 0 {
			l.write(", ")
			if jumps(stmts[i-1]) {
				return l.errorf(stmt.offset(), "unreachable statement")
			}
		}
		var err error
		if c, err = l.stmt(c, stmt, tail && i == len(stmts)-1); err != nil {
			return err
		}
	}
	l.write("])")
	return nil
}

// stmt writes one statement and returns the scope for the statements after it.
func (l *lowerer) stmt(c lowerCtx, stmt Stmt, tail bool) (lowerCtx, error) {
	switch s := stmt.(type) {
	case *Let:
		if err := l.checkNew(c, s.Name, s.At); err != nil {
			return c, err
		}
		l.vars[s.Name] = true
		l.write(setFunc, "(")
		l.name(s.Name)
		l.write(", ")
		l.leaf(c, s.Value)
		l.write(")")
		return c.declare(s.Name), nil
	case *Assign:
		if err := l.checkAssignable(c, s.Name, s.At); err != nil {
			return c, err
		}
		l.write(setFunc, "(")
		l.name(s.Name)
		l.write(", ")
		if s.Op != "" {
			l.write(s.Name, " ")
			l.operator(s.Op, s.OpAt)
			l.write(" ")
		}
		l.leaf(c, s.Value)
		l.write(")")
	case *PathAssign:
		if err := l.checkAssignable(c, s.Name, s.At); err != nil {
			return c, err
		}
		l.pathAssign(c, s)
	case *If:
		l.write(ifFunc, "(")
		l.leaf(c, s.Cond)
		l.write(", ")
		if err := l.block(c, s.Then, tail); err != nil {
			return c, err
		}
		l.write(", ")
		if err := l.block(c, s.Else, tail); err != nil {
			return c, err
		}
		l.write(")")
	case *For:
		return c, l.forLoop(c, s)
	case *Break, *Continue:
		if !c.inLoop {
			return c, l.errorf(stmt.offset(), "%s outside a for loop", keywordOf(stmt))
		}
		if _, ok := s.(*Break); ok {
			l.write(breakFunc, "()")
		} else {
			l.write(continueFunc, "()")
		}
	case *Return:
		l.write(returnFunc, "(")
		l.leaf(c, s.Value)
		l.write(")")
	case *ExprStmt:
		if !tail {
			return c, l.errorf(s.At, "the value of this expression is unused: assign it, or return it")
		}
		l.write(returnFunc, "(")
		l.leaf(c, s.Value)
		l.write(")")
	default:
		return c, l.errorf(stmt.offset(), "unsupported statement %T", stmt)
	}
	return c, nil
}

func (l *lowerer) pathAssign(c lowerCtx, s *PathAssign) {
	fn := setPathFunc
	if s.Op != "" {
		fn = updatePathFunc
		l.vars[currentVar] = true
	}
	l.write(fn, "(")
	l.name(s.Name)
	l.write(", [")
	for i, step := range s.Path {
		if i > 0 {
			l.write(", ")
		}
		l.pathKey(c, step)
	}
	l.write("], ")
	if s.Op != "" {
		l.write(currentVar, " ")
		l.operator(s.Op, s.OpAt)
		l.write(" ")
	}
	l.leaf(c, s.Value)
	l.write(")")
}

// pathKey writes one step of an assignment path as a map key or list index.
func (l *lowerer) pathKey(c lowerCtx, step PathStep) {
	if step.Key != nil {
		l.leaf(c, *step.Key)
		return
	}
	l.name(step.Field)
}

func (l *lowerer) forLoop(c lowerCtx, s *For) error {
	names := []string{s.Key}
	if s.Value != "" {
		names = append(names, s.Value)
	}
	for _, name := range names {
		if err := l.checkNew(c, name, s.At); err != nil {
			return err
		}
		l.vars[name] = true
	}
	if s.Key == s.Value {
		return l.errorf(s.At, "the loop variables must differ")
	}
	l.write(forFunc, "(")
	l.name(s.Key)
	l.write(", ")
	l.name(s.Value)
	l.write(", ")
	l.leaf(c, s.Range)
	l.write(", ")
	body := c.declare(names...)
	body.inLoop = true
	if err := l.block(body, s.Body, false); err != nil {
		return err
	}
	l.write(")")
	return nil
}

func (l *lowerer) checkNew(c lowerCtx, name string, at int) error {
	switch {
	case strings.HasPrefix(name, reservedPrefix):
		return l.errorf(at, "%s: names starting with %s are reserved", name, reservedPrefix)
	case celReserved[name]:
		return l.errorf(at, "%s is a reserved word", name)
	case c.inputs[name]:
		return l.errorf(at, "%s is an input variable and cannot be redeclared", name)
	case c.vars[name]:
		return l.errorf(at, "%s is already declared", name)
	}
	return nil
}

func (l *lowerer) checkAssignable(c lowerCtx, name string, at int) error {
	switch {
	case c.vars[name]:
		return nil
	case c.inputs[name]:
		return l.errorf(at, "%s is an input variable: declare a copy with let", name)
	default:
		return l.errorf(at, "%s is not declared: use let %s = …", name, name)
	}
}

func keywordOf(s Stmt) string {
	if _, ok := s.(*Break); ok {
		return "break"
	}
	return "continue"
}

// jumps reports whether control never continues past the statement.
func jumps(s Stmt) bool {
	switch s.(type) {
	case *Return, *Break, *Continue:
		return true
	}
	return false
}

// returns reports whether every path through stmts ends the script with a value.
func returns(stmts []Stmt) bool {
	if len(stmts) == 0 {
		return false
	}
	switch s := stmts[len(stmts)-1].(type) {
	case *Return, *ExprStmt:
		return true
	case *If:
		return returns(s.Then) && returns(s.Else)
	}
	return false
}
