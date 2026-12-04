package celvalues

import (
	"reflect"

	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/common/types/traits"
)

// Native unwraps a CEL value into Go values, converting the lists and maps cel-go built
// (a list or map literal) element by element and leaving numbers as CEL produced them.
// Host-provided native objects keep their original type, and a map with keys Go cannot
// hash keeps its CEL representation.
func Native(out ref.Val) any {
	if out == types.NullValue {
		return nil
	}

	if !holdsCELValues(out.Value()) {
		return out.Value()
	}
	switch value := out.(type) {
	case traits.Lister:
		rows := make([]any, 0, int(value.Size().(types.Int)))
		for iterator := value.Iterator(); iterator.HasNext() == types.True; {
			rows = append(rows, Native(iterator.Next()))
		}
		return rows
	case traits.Mapper:
		strings, keys := map[string]any{}, map[any]any{}
		for iterator := value.Iterator(); iterator.HasNext() == types.True; {
			key := iterator.Next()
			nativeKey, nativeValue := Native(key), Native(value.Get(key))
			if nativeKey != nil && !reflect.ValueOf(nativeKey).Comparable() {
				return out.Value()
			}
			keys[nativeKey] = nativeValue
			if name, ok := nativeKey.(string); ok {
				strings[name] = nativeValue
			}
		}
		if len(strings) == len(keys) {
			return strings
		}
		return keys
	default:
		return out.Value()
	}
}

var refValType = reflect.TypeOf((*ref.Val)(nil)).Elem()

// holdsCELValues reports the aggregates cel-go built itself, which are the ones
// carrying ref.Vals rather than Go values. A value that is neither a Go map nor
// a Go slice is one of cel-go's own structs -- the map literal whose Value() is
// a mapAccessor, and which marshals to {"Adapter":{}}.
func holdsCELValues(value any) bool {
	reflected := reflect.ValueOf(value)
	switch reflected.Kind() {
	case reflect.Slice, reflect.Array:
		return reflected.Type().Elem().Implements(refValType)
	case reflect.Map:
		return reflected.Type().Key().Implements(refValType) ||
			reflected.Type().Elem().Implements(refValType)
	default:
		return true
	}
}
