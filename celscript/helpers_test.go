package celscript_test

import (
	"errors"

	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/common/types/traits"
)

// toNative converts a CEL result to []any, map[any]any and Go scalars for comparison.
func toNative(v ref.Val) any {
	switch t := v.(type) {
	case traits.Mapper:
		out := map[any]any{}
		for it := t.Iterator(); it.HasNext() == types.True; {
			k := it.Next()
			out[k.Value()] = toNative(t.Get(k))
		}
		return out
	case traits.Lister:
		out := []any{}
		for it := t.Iterator(); it.HasNext() == types.True; {
			out = append(out, toNative(it.Next()))
		}
		return out
	default:
		return v.Value()
	}
}

func errorsAs(err error, target any) bool { return errors.As(err, target) }
