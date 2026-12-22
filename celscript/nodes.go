package celscript

import (
	"errors"
	"fmt"
	"reflect"

	"cel.dev/cel-go/common/operators"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/common/types/traits"
	"cel.dev/cel-go/interpreter"
	"github.com/flanksource/gomplate/v4/nilsafe"
)

// A lowered script is a tree of marker calls, __cs_script__(__cs_block__([...])). The decorator
// below replaces every marker with a native statement node while cel-go plans the program, so
// statements run as Go control flow over a slot array, and only the leaf expressions are cel-go
// Interpretables. The markers are never evaluated as calls: their bindings fail loudly.

// ctrl is how a statement hands control back to its enclosing block.
type ctrl uint8

const (
	ctrlNext ctrl = iota
	ctrlBreak
	ctrlContinue
	// ctrlReturn ends the script; state.ret holds the result, or the error that stopped it.
	ctrlReturn
)

// state is one evaluation's variables, indexed by slot.
type state struct {
	slots []ref.Val
	ret   ref.Val
}

type stmt interface {
	exec(f *interpreter.ExecutionFrame, s *state) ctrl
	// link assigns slot indexes to the variable names the statement writes.
	link(slots map[string]int)
}

func slotOf(slots map[string]int, name string) int {
	if i, ok := slots[name]; ok {
		return i
	}
	slots[name] = len(slots)
	return slots[name]
}

// fail ends the script with v when it is an error or unknown, the way a CEL expression would.
func fail(v ref.Val, s *state) bool {
	if types.IsUnknownOrError(v) {
		s.ret = v
		return true
	}
	return false
}

// scriptNode is the root: it pushes the variables as a scope that leaf expressions resolve
// names through, so comprehension variables inside a leaf still shadow them.
type scriptNode struct {
	id    int64
	body  stmt
	slots map[string]int
}

func (n *scriptNode) ID() int64 { return n.id }

func (n *scriptNode) Eval(a interpreter.Activation) ref.Val {
	return interpreter.EvalActivation(a, n.Exec)
}

func (n *scriptNode) Exec(f *interpreter.ExecutionFrame) ref.Val {
	s := &state{slots: make([]ref.Val, len(n.slots))}
	child := f.Push(&slotActivation{names: n.slots, slots: s.slots})
	c := n.body.exec(child, s)
	child.Pop()
	if c != ctrlReturn || s.ret == nil {
		return types.NewErr("celscript: the script ended without a value")
	}
	return s.ret
}

type slotActivation struct {
	names map[string]int
	slots []ref.Val
}

func (a *slotActivation) ResolveName(name string) (any, bool) {
	i, ok := a.names[name]
	if !ok || a.slots[i] == nil {
		return nil, false
	}
	return a.slots[i], true
}

func (a *slotActivation) Parent() interpreter.Activation { return nil }

type blockNode struct{ stmts []stmt }

func (n *blockNode) exec(f *interpreter.ExecutionFrame, s *state) ctrl {
	for _, st := range n.stmts {
		if c := st.exec(f, s); c != ctrlNext {
			return c
		}
	}
	return ctrlNext
}

func (n *blockNode) link(slots map[string]int) {
	for _, st := range n.stmts {
		st.link(slots)
	}
}

// setNode writes a variable. When the value is `name + rhs` and the variable holds a list, rhs
// is appended to its persistent form instead of copying the list.
type setNode struct {
	name   string
	slot   int
	value  interpreter.InterpretableV2
	append interpreter.InterpretableV2
}

func (n *setNode) exec(f *interpreter.ExecutionFrame, s *state) ctrl {
	if n.append != nil {
		if current, ok := s.slots[n.slot].(traits.Lister); ok {
			rhs := n.append.Exec(f)
			if fail(rhs, s) {
				return ctrlReturn
			}
			if _, ok := rhs.(traits.Lister); ok {
				s.slots[n.slot] = own(current).(*plist).Add(rhs)
				return ctrlNext
			}
			return n.store(s, n.addValues(f, current, rhs))
		}
	}
	return n.store(s, n.value.Exec(f))
}

func (n *setNode) store(s *state, v ref.Val) ctrl {
	if fail(v, s) {
		return ctrlReturn
	}
	s.slots[n.slot] = v
	return ctrlNext
}

// addValues is `current + rhs` on operands that are already evaluated, through the nil-safe
// wrapper when there is one, so that rhs is not evaluated a second time.
func (n *setNode) addValues(f *interpreter.ExecutionFrame, current traits.Lister, rhs ref.Val) ref.Val {
	if call, ok := n.value.(nilsafe.ValuesExec); ok {
		return call.ExecValues(f, []ref.Val{current, rhs})
	}
	return current.Add(rhs)
}

func (n *setNode) link(slots map[string]int) { n.slot = slotOf(slots, n.name) }

// pathSetNode writes a value nested in a map or list variable. For a compound assignment
// (update), the value reads the entry's current value as the variable __cs_cur__, so the path is
// evaluated once.
type pathSetNode struct {
	name    string
	slot    int
	path    interpreter.InterpretableV2
	value   interpreter.InterpretableV2
	update  bool
	curSlot int
}

func (n *pathSetNode) exec(f *interpreter.ExecutionFrame, s *state) ctrl {
	path := n.path.Exec(f)
	if fail(path, s) {
		return ctrlReturn
	}
	keys := path.(traits.Lister)
	steps := make([]ref.Val, 0, int(keys.Size().(types.Int)))
	for it := keys.Iterator(); it.HasNext() == types.True; {
		steps = append(steps, it.Next())
	}
	if n.update {
		cur := getPath(s.slots[n.slot], steps)
		if fail(cur, s) {
			return ctrlReturn
		}
		s.slots[n.curSlot] = cur
	}
	v := n.value.Exec(f)
	if n.update {
		s.slots[n.curSlot] = nil
	}
	if fail(v, s) {
		return ctrlReturn
	}
	updated := setPath(s.slots[n.slot], steps, v)
	if fail(updated, s) {
		return ctrlReturn
	}
	s.slots[n.slot] = updated
	return ctrlNext
}

func (n *pathSetNode) link(slots map[string]int) {
	n.slot = slotOf(slots, n.name)
	if n.update {
		n.curSlot = slotOf(slots, currentVar)
	}
}

type ifNode struct {
	cond      interpreter.InterpretableV2
	then, els stmt
}

func (n *ifNode) exec(f *interpreter.ExecutionFrame, s *state) ctrl {
	switch c := n.cond.Exec(f); c {
	case types.True:
		return n.then.exec(f, s)
	case types.False:
		return n.els.exec(f, s)
	default:
		if !fail(c, s) {
			s.ret = types.NewErr("if condition must be a bool, got %s", c.Type().TypeName())
		}
		return ctrlReturn
	}
}

func (n *ifNode) link(slots map[string]int) {
	n.then.link(slots)
	n.els.link(slots)
}

// forNode visits list elements (or index and element) and sorted map keys (or key and value).
// Any other iterable, such as a host's row cursor, is pulled one element at a time.
type forNode struct {
	id                 int64
	key, value         string
	keySlot, valueSlot int
	rng                interpreter.InterpretableV2
	body               stmt
}

func (n *forNode) exec(f *interpreter.ExecutionFrame, s *state) ctrl {
	r := n.rng.Exec(f)
	if fail(r, s) {
		return ctrlReturn
	}
	interrupted := func() bool {
		if f.CheckInterrupt() {
			s.ret = types.NewErr("operation interrupted")
			return true
		}
		return false
	}
	visit := func(k, v ref.Val) (ctrl, bool) {
		if t := f.CostTracker(); t != nil {
			t.Qualify(n.id)
		}
		if n.value == "" {
			s.slots[n.keySlot] = k
		} else {
			s.slots[n.keySlot], s.slots[n.valueSlot] = k, v
		}
		switch c := n.body.exec(f, s); c {
		case ctrlBreak:
			return ctrlNext, false
		case ctrlReturn:
			return ctrlReturn, false
		}
		return ctrlNext, true
	}
	switch t := r.(type) {
	case traits.Lister:
		size := int(t.Size().(types.Int))
		for i := 0; i < size; i++ {
			if interrupted() {
				return ctrlReturn
			}
			e := t.Get(types.Int(i))
			k, v := e, ref.Val(nil)
			if n.value != "" {
				k, v = types.Int(i), e
			}
			if c, more := visit(k, v); !more {
				return c
			}
		}
	case traits.Mapper:
		for _, k := range sortedKeys(t) {
			if interrupted() {
				return ctrlReturn
			}
			var v ref.Val
			if n.value != "" {
				v = t.Get(k)
			}
			if c, more := visit(k, v); !more {
				return c
			}
		}
	case traits.Iterable:
		it := t.Iterator()
		for i := 0; ; i++ {
			// Checked before HasNext, because a host iterator may block or do I/O in either call.
			if interrupted() {
				return ctrlReturn
			}
			more := it.HasNext()
			if fail(more, s) {
				return ctrlReturn
			}
			if more != types.True {
				break
			}
			e := it.Next()
			if fail(e, s) {
				return ctrlReturn
			}
			k, v := e, ref.Val(nil)
			if n.value != "" {
				k, v = types.Int(i), e
			}
			if c, more := visit(k, v); !more {
				return c
			}
		}
	default:
		s.ret = notIterable(r)
		return ctrlReturn
	}
	return ctrlNext
}

func (n *forNode) link(slots map[string]int) {
	n.keySlot = slotOf(slots, n.key)
	if n.value != "" {
		n.valueSlot = slotOf(slots, n.value)
	}
	n.body.link(slots)
}

type jumpNode struct{ c ctrl }

func (n *jumpNode) exec(*interpreter.ExecutionFrame, *state) ctrl { return n.c }
func (n *jumpNode) link(map[string]int)                           {}

type returnNode struct{ value interpreter.InterpretableV2 }

func (n *returnNode) exec(f *interpreter.ExecutionFrame, s *state) ctrl {
	s.ret = n.value.Exec(f)
	return ctrlReturn
}

func (n *returnNode) link(map[string]int) {}

// decorate replaces marker calls with statement nodes. It runs on every node after its
// arguments, so a marker's statement arguments have already been replaced.
func decorate(i interpreter.InterpretableV2) (interpreter.InterpretableV2, error) {
	call, ok := i.(interpreter.InterpretableCall)
	if !ok {
		return i, nil
	}
	args := call.Args()
	switch call.Function() {
	case scriptFunc:
		body, err := stmtArg(args[0])
		if err != nil {
			return nil, err
		}
		slots := map[string]int{}
		body.link(slots)
		return &scriptNode{id: i.ID(), body: body, slots: slots}, nil
	case blockFunc:
		stmts, err := blockStmts(args[0])
		if err != nil {
			return nil, err
		}
		return asStmt(i, &blockNode{stmts: stmts}), nil
	case setFunc:
		name, err := constString(args[0])
		if err != nil {
			return nil, err
		}
		return asStmt(i, &setNode{name: name, value: args[1], append: appendOperand(name, args[1])}), nil
	case setPathFunc, updatePathFunc:
		name, err := constString(args[0])
		if err != nil {
			return nil, err
		}
		return asStmt(i, &pathSetNode{name: name, path: args[1], value: args[2], update: call.Function() == updatePathFunc}), nil
	case ifFunc:
		then, err := stmtArg(args[1])
		if err != nil {
			return nil, err
		}
		els, err := stmtArg(args[2])
		if err != nil {
			return nil, err
		}
		return asStmt(i, &ifNode{cond: args[0], then: then, els: els}), nil
	case forFunc:
		key, err := constString(args[0])
		if err != nil {
			return nil, err
		}
		value, err := constString(args[1])
		if err != nil {
			return nil, err
		}
		body, err := stmtArg(args[3])
		if err != nil {
			return nil, err
		}
		return asStmt(i, &forNode{id: i.ID(), key: key, value: value, rng: args[2], body: body}), nil
	case breakFunc:
		return asStmt(i, &jumpNode{c: ctrlBreak}), nil
	case continueFunc:
		return asStmt(i, &jumpNode{c: ctrlContinue}), nil
	case returnFunc:
		return asStmt(i, &returnNode{value: args[0]}), nil
	}
	return i, nil
}

// stmtNode is the InterpretableV2 a decorator returns for a statement. It presents itself as a
// constant whose value is the statement: cel-go's state tracking wraps every node in unexported
// types but keeps a constant's Value, and folding a block's list of constants keeps the values.
type stmtNode struct {
	id int64
	stmtVal
}

func (n stmtNode) ID() int64                                { return n.id }
func (n stmtNode) Value() ref.Val                           { return n.stmtVal }
func (n stmtNode) Eval(interpreter.Activation) ref.Val      { return n.stmtVal }
func (n stmtNode) Exec(*interpreter.ExecutionFrame) ref.Val { return n.stmtVal }

// stmtVal carries a statement through cel-go's planner as an opaque value.
type stmtVal struct{ stmt }

var stmtType = types.NewOpaqueType("celscript.statement")

func (v stmtVal) ConvertToNative(reflect.Type) (any, error) {
	return nil, errors.New("celscript: a statement has no value")
}
func (v stmtVal) ConvertToType(ref.Type) ref.Val {
	return types.NewErr("celscript: a statement has no value")
}
func (v stmtVal) Equal(ref.Val) ref.Val { return types.False }
func (v stmtVal) Type() ref.Type        { return stmtType }
func (v stmtVal) Value() any            { return v.stmt }

func asStmt(i interpreter.InterpretableV2, s stmt) interpreter.InterpretableV2 {
	return stmtNode{id: i.ID(), stmtVal: stmtVal{s}}
}

func stmtArg(i interpreter.InterpretableV2) (stmt, error) {
	if c, ok := i.(interpreter.InterpretableConst); ok {
		if v, ok := c.Value().(stmtVal); ok {
			return v.stmt, nil
		}
	}
	return nil, errMarker("a statement", i)
}

// blockStmts reads a block's statements from its list argument, folded to a constant or not.
func blockStmts(i interpreter.InterpretableV2) ([]stmt, error) {
	var out []stmt
	switch l := i.(type) {
	case interpreter.InterpretableConstructor:
		for _, e := range l.InitVals() {
			st, err := stmtArg(e)
			if err != nil {
				return nil, err
			}
			out = append(out, st)
		}
		return out, nil
	case interpreter.InterpretableConst:
		list, ok := l.Value().(traits.Lister)
		if !ok {
			break
		}
		for it := list.Iterator(); it.HasNext() == types.True; {
			v, ok := it.Next().(stmtVal)
			if !ok {
				return nil, errMarker("a statement", i)
			}
			out = append(out, v.stmt)
		}
		return out, nil
	}
	return nil, errMarker("a list of statements", i)
}

func errMarker(want string, got interpreter.InterpretableV2) error {
	return fmt.Errorf("celscript: expected %s in a lowered script, got %T", want, got)
}

func constString(i interpreter.InterpretableV2) (string, error) {
	if c, ok := i.(interpreter.InterpretableConst); ok {
		if s, ok := c.Value().(types.String); ok {
			return string(s), nil
		}
	}
	return "", errMarker("a variable name", i)
}

// appendOperand returns rhs when value is `name + rhs`.
func appendOperand(name string, value interpreter.InterpretableV2) interpreter.InterpretableV2 {
	call, ok := value.(interpreter.InterpretableCall)
	if !ok || call.Function() != operators.Add || len(call.Args()) != 2 {
		return nil
	}
	attr, ok := call.Args()[0].(interpreter.InterpretableAttribute)
	if !ok {
		return nil
	}
	ns, ok := attr.Attr().(interpreter.NamespacedAttribute)
	if !ok || len(ns.Qualifiers()) != 0 || len(ns.CandidateVariableNames()) != 1 || ns.CandidateVariableNames()[0] != name {
		return nil
	}
	return call.Args()[1]
}
