package texttemplate

import (
	"fmt"
	"io"
	"reflect"
	"strings"
	"text/template/parse"
)

// The reasons a lookup is reported to ExecuteOptions.OnMissing.
const (
	ReasonMissingKey      = "missing key"        // a map key, or a string index, nothing resolved
	ReasonMissingField    = "missing field"      // a struct has no such field
	ReasonNilPointer      = "nil pointer"        // a field was read through a nil pointer, interface or untyped nil
	ReasonIndexOutOfRange = "index out of range" // index of a position past the end of a slice, array or string
)

// MissingRef describes one lookup that found nothing.
type MissingRef struct {
	// Path is the reference as the template wrote it, such as ".setup.missingValue" or
	// "index .items 3". A chain reports once, for the first segment that missed.
	Path string
	// Key is the segment that missed: the field name, map key or index position.
	Key string
	// Action is the source text of the enclosing action as written, with its delimiters (for
	// example "{{ .setup.missingValue | upper }}"); for a control action such as `if`, only the
	// opening tag. Empty when the template was not parsed through Parse.
	Action string
	// Reason is one of the Reason constants.
	Reason string
}

// MissingError is the error an OnMissing hook's own error is wrapped in, so the caller sees which
// reference failed and can recover it with errors.As.
type MissingError struct {
	Ref MissingRef
	Err error
}

func (e *MissingError) Error() string {
	return fmt.Sprintf("%s: %s: %v", e.Ref.Path, e.Ref.Reason, e.Err)
}

func (e *MissingError) Unwrap() error { return e.Err }

type keepAction struct{}

// KeepAction, returned from OnMissing, leaves the enclosing action's original text (MissingRef.Action)
// in the output in place of the action's value, and skips the rest of the action. It is for a later
// pass to resolve and is refused (an error) for an action that prints nothing: a variable declaration
// or an if, with, range or template action.
var KeepAction any = keepAction{}

// keepSignal unwinds an action that OnMissing asked to keep, to the walk that prints it.
type keepSignal struct{ text string }

// actionRef is the pipeline of the action being evaluated.
type actionRef struct {
	pipe      *parse.PipeNode
	printable bool // the action prints its value, so its text can stand in for it
}

// beginAction marks the action whose pipeline is about to be evaluated.
func (s *state) beginAction(pipe *parse.PipeNode, printable bool) {
	s.action = actionRef{pipe: pipe, printable: printable}
}

// walkAction evaluates and prints an action node; with an OnMissing hook it also prints the
// original text of an action the hook asked to keep.
func (s *state) walkAction(dot reflect.Value, node *parse.ActionNode) {
	printable := len(node.Pipe.Decl) == 0
	s.beginAction(node.Pipe, printable)
	if s.onMissing != nil {
		defer s.printKept()
	}
	// Do not pop variables so they persist until next end.
	// Also, if the action declares variables, don't print the result.
	val := s.evalPipeline(dot, node.Pipe)
	if printable {
		s.printValue(node, s.consume(val)) // gomplate: consume
	}
}

func (s *state) printKept() {
	r := recover()
	if r == nil {
		return
	}
	kept, ok := r.(keepSignal)
	if !ok {
		panic(r)
	}
	if _, err := io.WriteString(s.wr, kept.text); err != nil {
		s.writeError(err)
	}
}

// miss reports a lookup that found nothing to OnMissing and returns its replacement value, which is
// the invalid value for a nil replacement. An error from the hook ends the execution.
func (s *state) miss(node parse.Node, reason, key string) reflect.Value {
	v, err := s.lookupMiss(node, reason, key)
	if err != nil {
		s.errorf("%w", err)
	}
	s.unwindKept()
	return v
}

// unwindKept ends the action a hook asked to keep. It is never called inside safeCall, which would
// turn the unwinding into an error.
func (s *state) unwindKept() {
	if s.keep != nil {
		kept := *s.keep
		s.keep = nil
		panic(kept)
	}
}

func (s *state) lookupMiss(node parse.Node, reason, key string) (reflect.Value, error) {
	ref := MissingRef{Key: key, Reason: reason, Action: s.actionText()}
	if node != nil {
		ref.Path = node.String()
	}
	out, err := s.onMissing(ref)
	if err != nil {
		return zero, &MissingError{Ref: ref, Err: err}
	}
	s.misses++
	switch out.(type) {
	case nil:
		return zero, nil
	case keepAction:
		if !s.action.printable || ref.Action == "" {
			return zero, &MissingError{Ref: ref, Err: fmt.Errorf("cannot keep the action text: %s", s.unkeepable(ref))}
		}
		s.keep = &keepSignal{text: ref.Action}
		return zero, nil
	}
	return reflect.ValueOf(out), nil
}

func (s *state) unkeepable(ref MissingRef) string {
	if ref.Action == "" {
		return "its source is not available"
	}
	return "the action does not print a value"
}

// actionText is the source of the action being evaluated, from its delimiter to its delimiter.
func (s *state) actionText() string {
	if s.action.pipe == nil || s.tmpl == nil || s.tmpl.Tree == nil || s.tmpl.common == nil {
		return ""
	}
	text, ok := s.tmpl.source(s.tmpl.Tree)
	if !ok {
		return ""
	}
	left, right := s.tmpl.leftDelim, s.tmpl.rightDelim
	if left == "" {
		left = "{{"
	}
	if right == "" {
		right = "}}"
	}
	return actionSource(text, int(s.action.pipe.Position()), left, right)
}

// actionSource slices the action containing the pipeline that starts at pos out of text. Between
// the left delimiter and a pipeline there is only a trim marker or a keyword, so the nearest left
// delimiter before it opens the action; the right delimiter is the first outside a quoted string.
func actionSource(text string, pos int, left, right string) string {
	if pos < 0 || pos > len(text) {
		return ""
	}
	start := strings.LastIndex(text[:pos], left)
	if start < 0 {
		return ""
	}
	var quote byte
	for i := pos; i < len(text); i++ {
		c := text[i]
		switch {
		case quote == 0 && strings.HasPrefix(text[i:], right):
			return text[start : i+len(right)]
		case quote == 0 && (c == '"' || c == '`' || c == '\''):
			quote = c
		case quote != 0 && c == '\\' && quote != '`':
			i++
		case quote != 0 && c == quote:
			quote = 0
		}
	}
	return ""
}
