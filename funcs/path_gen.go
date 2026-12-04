package funcs

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/celvalues"
)

var pathBaseGen = cel.Function("path.Base",
	cel.Overload("path.Base_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x PathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Base(celvalues.Native(args[0])))

		}),
	),
)

var pathCleanGen = cel.Function("path.Clean",
	cel.Overload("path.Clean_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x PathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Clean(celvalues.Native(args[0])))

		}),
	),
)

var pathDirGen = cel.Function("path.Dir",
	cel.Overload("path.Dir_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x PathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Dir(celvalues.Native(args[0])))

		}),
	),
)

var pathExtGen = cel.Function("path.Ext",
	cel.Overload("path.Ext_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x PathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Ext(celvalues.Native(args[0])))

		}),
	),
)

var pathIsAbsGen = cel.Function("path.IsAbs",
	cel.Overload("path.IsAbs_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.BoolType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x PathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.IsAbs(celvalues.Native(args[0])))

		}),
	),
)

var pathJoinGen = cel.Function("path.Join",
	cel.Overload("path.Join_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x PathFuncs
			list, err := sliceToNative[interface{}](args[0])
			if err != nil {
				return types.WrapErr(err)
			}

			return types.DefaultTypeAdapter.NativeToValue(x.Join(list...))

		}),
	),
)

var pathMatchGen = cel.Function("path.Match",
	cel.Overload("path.Match_interface{}_interface{}",

		[]*cel.Type{
			cel.DynType, cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x PathFuncs

			value, err := x.Match(celvalues.Native(args[0]), celvalues.Native(args[1]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(value)

		}),
	),
)

var pathSplitGen = cel.Function("path.Split",
	cel.Overload("path.Split_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x PathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Split(celvalues.Native(args[0])))

		}),
	),
)
