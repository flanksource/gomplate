package texttemplate

import (
	"errors"
	"fmt"
	"io"
	"reflect"
	"text/template/parse"
)

// ValuesProvider lets a caller expose data to a template without converting it up front.
type ValuesProvider interface {
	// Field resolves .name (and string-keyed index) on receiver. found=false hands the lookup back to
	// the standard method, struct-field and map-key resolution; found=true with an invalid value is a
	// missing key and follows the missingkey option.
	Field(receiver reflect.Value, name string) (value reflect.Value, found bool, err error)
	// Value shapes a value about to be printed, ranged over, truth-tested or passed to a function.
	// Intermediate values of a field chain and $variable assignments are not passed through Value.
	Value(v reflect.Value) (reflect.Value, error)
}

// ExecuteOptions configures a single execution. The zero value is identical to text/template.
type ExecuteOptions struct {
	// Values resolves fields and shapes consumed values; nil uses text/template semantics.
	Values ValuesProvider
	// NilSafe makes field access through a nil or missing receiver, and index of a nil collection,
	// a missing key or an out-of-range position, yield the missing value instead of an error, and a
	// missing value prints as empty text instead of "<no value>". missingkey=error still reports
	// missing map keys.
	NilSafe bool
	// OnMissing, when set, is called for every lookup that finds nothing: a missing map key or
	// struct field, a field read through a nil pointer, interface or untyped nil, an index of a
	// nil value or a position past the end. It takes the place of NilSafe and of the default
	// "<no value>": the value it returns is the value of the whole reference (a field chain stops at
	// the first miss), a nil value prints as empty text, and an error ends the execution wrapped in
	// a *MissingError naming the reference. Returning KeepAction leaves the enclosing action's
	// original text in the output. The hook also replaces the missingkey option. It is not called
	// for a value that exists and is nil.
	OnMissing func(MissingRef) (any, error)
}

// ExecuteWith applies a parsed template to data like Execute, with per-execution options.
func (t *Template) ExecuteWith(wr io.Writer, data any, opts ExecuteOptions) error {
	return t.execute(wr, data, opts)
}

// consume passes a value that is about to be printed, ranged, truth-tested or handed to a
// function through the provider.
func (s *state) consume(v reflect.Value) reflect.Value {
	if s.values == nil {
		return v
	}
	out, err := s.values.Value(v)
	if err != nil {
		s.errorf("%v", err)
	}
	return out
}

// rangeable is what a range iterates: a collection as it is, so each element becomes dot (or a
// variable) unconsumed and reads its fields like any other value; anything else consumed, as a
// struct only becomes iterable once serialized to a map.
func (s *state) rangeable(v reflect.Value) reflect.Value {
	if collection, _ := indirect(v); collection.IsValid() {
		switch collection.Kind() {
		case reflect.Array, reflect.Slice, reflect.Map:
			return v
		}
	}
	return s.consume(v)
}

// argValue consumes a function argument. A nil type marks the receiver of a chain such as
// (pipe).Field, which is an intermediate and stays raw.
func (s *state) argValue(v reflect.Value, typ reflect.Type) reflect.Value {
	if typ == nil {
		return v
	}
	return s.consume(v)
}

func (s *state) providerField(receiver reflect.Value, name string) (reflect.Value, bool) {
	value, found, err := s.values.Field(receiver, name)
	if err != nil {
		s.errorf("%v", err)
	}
	return value, found
}

// missingField is the result of a key no lookup resolved: OnMissing's answer, else following the
// missingkey option. receiver tells a struct (a missing field) from a map.
func (s *state) missingField(node parse.Node, name string, receiver reflect.Value) reflect.Value {
	if s.onMissing != nil {
		return s.miss(node, missingReason(receiver), name)
	}
	return s.missingKeyOption(name)
}

func missingReason(receiver reflect.Value) string {
	if receiver.Kind() == reflect.Struct {
		return ReasonMissingField
	}
	return ReasonMissingKey
}

func (s *state) missingKeyOption(name string) reflect.Value {
	if s.tmpl.option.missingKey == mapError {
		s.errorf("map has no entry for key %q", name)
	}
	return zero
}

// rawArg evaluates the argument nodes that produce data rather than literals, unconverted.
func (s *state) rawArg(dot reflect.Value, n parse.Node) (reflect.Value, bool) {
	switch arg := n.(type) {
	case *parse.DotNode:
		return dot, true
	case *parse.FieldNode:
		return s.evalFieldNode(dot, arg, []parse.Node{n}, missingVal), true
	case *parse.VariableNode:
		return s.evalVariableNode(dot, arg, nil, missingVal), true
	case *parse.PipeNode:
		return s.evalPipeline(dot, arg), true
	case *parse.IdentifierNode:
		return s.evalFunction(dot, arg, arg, nil, missingVal), true
	case *parse.ChainNode:
		return s.evalChainNode(dot, arg, nil, missingVal), true
	}
	return reflect.Value{}, false
}

// evalIndex runs the index builtin on raw arguments, so a provider resolves string keys lazily
// and nil-safety applies.
func (s *state) evalIndex(dot reflect.Value, node parse.Node, args []parse.Node, final reflect.Value) reflect.Value {
	argv := make([]reflect.Value, 0, len(args)+1)
	for _, arg := range args {
		v, ok := s.rawArg(dot, arg)
		if !ok {
			v = s.evalArg(dot, reflectValueType, arg).Interface().(reflect.Value)
		}
		argv = append(argv, reflect.ValueOf(v))
	}
	if !isMissing(final) {
		argv = append(argv, reflect.ValueOf(final))
	}
	s.at(node) // the reference OnMissing reports
	v, err := safeCall(reflect.ValueOf(s.index), argv)
	if err != nil {
		s.errorf("error calling index: %w", err)
	}
	s.unwindKept()
	return v.Interface().(reflect.Value)
}

// indexMiss is an index lookup that found nothing: OnMissing's answer, else the missingkey option.
// It runs inside safeCall, so it returns the hook's error and leaves a KeepAction to evalIndex.
func (s *state) indexMiss(reason, key string) (reflect.Value, error) {
	if s.onMissing != nil {
		return s.lookupMiss(s.node, reason, key)
	}
	return s.missingKeyOption(key), nil
}

// index is the index builtin with provider lookups for string keys and nil-safety.
func (s *state) index(item reflect.Value, indexes ...reflect.Value) (reflect.Value, error) {
	item = indirectInterface(item)
	for _, index := range indexes {
		index = indirectInterface(index)
		if !item.IsValid() {
			return s.indexNil(index, "index of untyped nil")
		}
		var isNil bool
		if item, isNil = indirect(item); isNil {
			return s.indexNil(index, "index of nil pointer")
		}
		answered := s.misses
		next, err := s.indexOne(item, index)
		if err != nil {
			return zero, err
		}
		if s.misses != answered { // OnMissing answered for the whole reference
			return next, nil
		}
		item = next
	}
	if !item.IsValid() && len(indexes) == 0 {
		return s.indexNil(reflect.Value{}, "index of untyped nil")
	}
	return item, nil
}

// indexKey is the position or key an index looked up, as OnMissing reports it.
func indexKey(index reflect.Value) string {
	if !index.IsValid() {
		return ""
	}
	return fmt.Sprint(index)
}

// indexNil is an index of nil: OnMissing's answer, else nil-safety's empty value, else the error.
func (s *state) indexNil(index reflect.Value, message string) (reflect.Value, error) {
	switch {
	case s.onMissing != nil:
		return s.lookupMiss(s.node, ReasonNilPointer, indexKey(index))
	case s.nilSafe:
		return zero, nil
	}
	return zero, errors.New(message)
}

// indexOne mirrors one step of the text/template index builtin; missing map keys still yield the
// element's zero value so map[string]string lookups print "" as before.
func (s *state) indexOne(item, index reflect.Value) (reflect.Value, error) {
	if s.values != nil && index.Kind() == reflect.String {
		if v, found := s.providerField(item, index.String()); found {
			if !v.IsValid() {
				return s.indexMiss(missingReason(item), index.String())
			}
			return v, nil
		}
		if item.Kind() == reflect.Struct {
			return s.indexMiss(ReasonMissingField, index.String())
		}
	}
	switch item.Kind() {
	case reflect.Array, reflect.Slice, reflect.String:
		x, err := indexArg(index, item.Len())
		if intLike(index.Kind()) && (err != nil || x >= item.Len()) {
			switch {
			case s.onMissing != nil:
				return s.lookupMiss(s.node, ReasonIndexOutOfRange, indexKey(index))
			case s.nilSafe:
				return zero, nil
			}
		}
		if err != nil {
			return zero, err
		}
		return item.Index(x), nil
	case reflect.Map:
		key, err := prepareArg(index, item.Type().Key())
		if err != nil {
			return zero, err
		}
		if x := item.MapIndex(key); x.IsValid() {
			return x, nil
		}
		if s.onMissing != nil {
			return s.lookupMiss(s.node, ReasonMissingKey, indexKey(index))
		}
		return reflect.Zero(item.Type().Elem()), nil
	}
	return zero, fmt.Errorf("can't index item of type %s", item.Type())
}
