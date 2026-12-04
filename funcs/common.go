package funcs

import (
	"fmt"
	"reflect"

	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/celvalues"
)

func convertMap(arg ref.Val) (map[string]any, error) {
	m, ok := celvalues.Native(arg).(map[string]any)
	if !ok {
		return nil, fmt.Errorf("not a map with string keys %T", arg.Value())
	}
	return m, nil
}

// sliceToNative concatenates the elements of each list argument as Go values of type K.
func sliceToNative[K any](args ...ref.Val) ([]K, error) {
	var out []K
	elementType := reflect.TypeFor[K]()
	for _, arg := range args {
		list := reflect.ValueOf(celvalues.Native(arg))
		if list.Kind() != reflect.Slice && list.Kind() != reflect.Array {
			return nil, fmt.Errorf("not a list %T", arg.Value())
		}
		for i := range list.Len() {
			native := list.Index(i).Interface()
			element, ok := native.(K)
			if !ok && (native != nil || elementType.Kind() != reflect.Interface) {
				return nil, fmt.Errorf("list element %d is %T, not %s", i, native, elementType)
			}
			out = append(out, element)
		}
	}
	return out, nil
}
