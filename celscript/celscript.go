package celscript

import (
	"errors"
	"fmt"
	"maps"
	"slices"
	"strings"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
)

// Error is a script error at a 1-based line and column of the script.
type Error struct {
	Line, Column int
	Message      string
	snippet      string
}

func (e *Error) Error() string {
	msg := fmt.Sprintf("line %d, column %d: %s", e.Line, e.Column, e.Message)
	if e.snippet == "" {
		return msg
	}
	return msg + "\n | " + e.snippet + "\n | " + strings.Repeat(" ", max(e.Column-1, 0)) + "^"
}

func newError(src []rune, offset int, format string, args ...any) *Error {
	offset = min(max(offset, 0), len(src))
	line, lineStart := 1, 0
	for i := 0; i < offset; i++ {
		if src[i] == '\n' {
			line, lineStart = line+1, i+1
		}
	}
	lineEnd := lineStart
	for lineEnd < len(src) && src[lineEnd] != '\n' {
		lineEnd++
	}
	return &Error{
		Line: line, Column: offset - lineStart + 1,
		Message: fmt.Sprintf(format, args...),
		snippet: strings.TrimRight(string(src[lineStart:lineEnd]), " \t\r"),
	}
}

// Program is a script lowered to a single CEL expression.
type Program struct {
	// CEL is the expression to compile, in an environment that includes Library. For a script
	// that is a single expression it is the source unchanged.
	CEL string
	// Lowered is false when the script was a single expression, so CEL is the source as given.
	Lowered bool
	// vars are the script's own variables, which Compile declares to the checker.
	vars  []string
	src   []rune
	spans []span
}

// Transpile parses a CEL Script and lowers it to one CEL expression. inputs are the names of the
// environment's variables, which a script reads but cannot assign or redeclare.
func Transpile(src string, inputs []string) (*Program, error) {
	stmts, separated, err := parse(src)
	if err != nil {
		return nil, err
	}
	runes := []rune(src)
	if len(stmts) == 0 {
		return nil, newError(runes, 0, "empty script")
	}
	if _, ok := stmts[0].(*ExprStmt); ok && len(stmts) == 1 && !separated {
		return &Program{CEL: src, src: runes}, nil
	}
	l := &lowerer{src: runes, vars: map[string]bool{}}
	c := lowerCtx{vars: map[string]bool{}, inputs: map[string]bool{}}
	for _, name := range inputs {
		c.inputs[name] = true
	}
	l.write(scriptFunc, "(")
	if err := l.block(c, stmts, true); err != nil {
		return nil, err
	}
	l.write(")")
	if l.err != nil {
		return nil, l.err
	}
	if !returns(stmts) {
		return nil, l.errorf(len(runes), "missing return: the script must end with an expression or a return on every path")
	}
	return &Program{CEL: l.sb.String(), Lowered: true, vars: slices.Sorted(maps.Keys(l.vars)), src: runes, spans: l.spans}, nil
}

// Compile type-checks the lowered CEL in env extended with the script's own variables, and
// reports issues at their script positions. Build the program from the returned environment.
// env must include Library.
//
// The script is checked with every variable dyn, then again with the variables inferTypes could
// type, so that using one with the wrong type is a compile error.
func (p *Program) Compile(env *cel.Env) (*cel.Env, *cel.Ast, error) {
	dynEnv, ast, err := p.check(env, nil)
	if err != nil || !p.Lowered {
		return dynEnv, ast, err
	}
	if err := p.checkScope(dynEnv, ast); err != nil {
		return nil, nil, err
	}
	inferred := inferTypes(ast)
	if len(inferred) == 0 {
		return dynEnv, ast, nil
	}
	return p.check(env, inferred)
}

// Vars are the names of the script's own variables, which Compile declares to the checker.
func (p *Program) Vars() []string { return p.vars }

// checkScope reports a leaf that reads a script variable declared in a block it is not inside:
// every variable is declared to the checker, so it would otherwise read as null.
func (p *Program) checkScope(env *cel.Env, checked *cel.Ast) error {
	declared := map[string]bool{}
	for _, name := range p.vars {
		declared[name] = true
	}
	tree := checked.NativeRep()
	gen := []rune(p.CEL)
	var errs []error
	FreeRoots(env, tree.Expr(), func(id int64, names []string) {
		name := names[0]
		if !declared[name] {
			return
		}
		loc := tree.SourceInfo().GetStartLocation(id)
		offset := runeOffset(gen, loc.Line(), loc.Column())
		for _, s := range p.spans {
			if s.scope != nil && offset >= s.gen && offset < s.gen+s.length {
				if !s.scope[name] {
					errs = append(errs, newError(p.src, s.src+offset-s.gen, "%s is not in scope here", name))
				}
				return
			}
		}
	})
	return errors.Join(errs...)
}

func (p *Program) check(env *cel.Env, inferred map[string]*types.Type) (*cel.Env, *cel.Ast, error) {
	if len(p.vars) > 0 {
		decls := make([]cel.EnvOption, 0, len(p.vars))
		for _, name := range p.vars {
			t := inferred[name]
			if t == nil {
				t = cel.DynType
			}
			decls = append(decls, cel.Variable(name, t))
		}
		var err error
		if env, err = env.Extend(decls...); err != nil {
			return nil, nil, err
		}
	}
	ast, issues := env.Compile(p.CEL)
	if err := p.MapIssues(issues); err != nil {
		return nil, nil, err
	}
	return env, ast, nil
}

// MapIssues returns the compile issues of CEL as errors at their positions in the script.
func (p *Program) MapIssues(issues *cel.Issues) error {
	if issues == nil || issues.Err() == nil {
		return nil
	}
	if !p.Lowered {
		return issues.Err()
	}
	gen := []rune(p.CEL)
	var errs []error
	for _, issue := range issues.Errors() {
		offset := runeOffset(gen, issue.Location.Line(), issue.Location.Column())
		errs = append(errs, newError(p.src, p.scriptOffset(offset), "%s", issue.Message))
	}
	return errors.Join(errs...)
}

// scriptOffset maps a generated offset into the script: exactly within a copied leaf, otherwise
// to the start of the closest leaf before it.
func (p *Program) scriptOffset(offset int) int {
	best := 0
	for _, s := range p.spans {
		if offset >= s.gen && offset <= s.gen+s.length {
			return s.src + offset - s.gen
		}
		if s.gen <= offset {
			best = s.src
		}
	}
	return best
}

func runeOffset(text []rune, line, column int) int {
	offset := 0
	for l := 1; l < line && offset < len(text); offset++ {
		if text[offset] == '\n' {
			l++
		}
	}
	return offset + column
}
