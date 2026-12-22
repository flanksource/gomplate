package celscript

import (
	"fmt"
	"sort"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/common/types/traits"
)

// The statement markers of lowered CEL. The __cs prefix is reserved in scripts.
const (
	scriptFunc  = "__cs_script__"
	blockFunc   = "__cs_block__"
	setFunc     = "__cs_set__"
	setPathFunc = "__cs_setpath__"
	// updatePathFunc is a compound path assignment, whose value reads the entry as currentVar.
	updatePathFunc = "__cs_updatepath__"
	currentVar     = "__cs_cur__"
	ifFunc         = "__cs_if__"
	forFunc        = "__cs_for__"
	breakFunc      = "__cs_break__"
	continueFunc   = "__cs_continue__"
	returnFunc     = "__cs_return__"
)

// Library declares the statement markers that lowered scripts are made of, and installs the
// decorator that replaces them with native statement nodes when a program is built. Every
// environment that compiles a transpiled script needs it.
func Library() cel.EnvOption { return cel.Lib(library{}) }

type library struct{}

func (library) LibraryName() string { return "gomplate.celscript" }

func (library) ProgramOptions() []cel.ProgramOption {
	return []cel.ProgramOption{cel.CustomDecoratorV2(decorate)}
}

func (library) CompileOptions() []cel.EnvOption {
	dyn, str, list := cel.DynType, cel.StringType, cel.ListType(cel.DynType)
	return []cel.EnvOption{
		marker(scriptFunc, dyn),
		marker(blockFunc, list),
		marker(setFunc, str, dyn),
		marker(setPathFunc, str, list, dyn),
		marker(updatePathFunc, str, list, dyn),
		marker(ifFunc, dyn, dyn, dyn),
		marker(forFunc, str, str, dyn, dyn),
		marker(breakFunc),
		marker(continueFunc),
		marker(returnFunc, dyn),
	}
}

// marker declares a statement marker. Its binding only runs if the decorator was not installed,
// which would evaluate every branch of the script, so it fails instead.
func marker(name string, params ...*cel.Type) cel.EnvOption {
	return cel.Function(name, cel.Overload(fmt.Sprintf("%s_%d", name, len(params)), params, cel.DynType,
		cel.FunctionBinding(func(...ref.Val) ref.Val {
			return types.NewErr("celscript: %s ran as a function: the program was built without celscript.Library's decorator", name)
		})))
}

func notIterable(target ref.Val) ref.Val {
	if types.IsError(target) {
		return target
	}
	return types.NewErr("cannot iterate over %s, only a list, map or iterator", target.Type().TypeName())
}

// sortedKeys orders map keys so iteration is deterministic: comparable keys of one type by
// value, mixed types by type name.
func sortedKeys(m traits.Mapper) []ref.Val {
	var keys []ref.Val
	for it := m.Iterator(); it.HasNext() == types.True; {
		keys = append(keys, it.Next())
	}
	sort.SliceStable(keys, func(i, j int) bool {
		a, b := keys[i], keys[j]
		if a.Type() == b.Type() {
			if c, ok := a.(traits.Comparer); ok {
				if r, ok := c.Compare(b).(types.Int); ok {
					return r < 0
				}
			}
		}
		return fmt.Sprintf("%s:%v", a.Type().TypeName(), a.Value()) < fmt.Sprintf("%s:%v", b.Type().TypeName(), b.Value())
	})
	return keys
}
