package funcs

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/celvalues"
)

var filepathBaseGen = cel.Function("filepath.Base",
	cel.Overload("filepath.Base_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Base(celvalues.Native(args[0])))

		}),
	),
)

var filepathCleanGen = cel.Function("filepath.Clean",
	cel.Overload("filepath.Clean_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Clean(celvalues.Native(args[0])))

		}),
	),
)

var filepathDirGen = cel.Function("filepath.Dir",
	cel.Overload("filepath.Dir_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Dir(celvalues.Native(args[0])))

		}),
	),
)

var filepathExtGen = cel.Function("filepath.Ext",
	cel.Overload("filepath.Ext_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Ext(celvalues.Native(args[0])))

		}),
	),
)

var filepathFromSlashGen = cel.Function("filepath.FromSlash",
	cel.Overload("filepath.FromSlash_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.FromSlash(celvalues.Native(args[0])))

		}),
	),
)

var filepathIsAbsGen = cel.Function("filepath.IsAbs",
	cel.Overload("filepath.IsAbs_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.BoolType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.IsAbs(celvalues.Native(args[0])))

		}),
	),
)

var filepathJoinGen = cel.Function("filepath.Join",
	cel.Overload("filepath.Join_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs
			list, err := sliceToNative[interface{}](args[0].(ref.Val))
			if err != nil {
				return types.WrapErr(err)
			}

			return types.DefaultTypeAdapter.NativeToValue(x.Join(list...))

		}),
	),
)

var filepathMatchGen = cel.Function("filepath.Match",
	cel.Overload("filepath.Match_interface{}_interface{}",

		[]*cel.Type{
			cel.DynType, cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			a0, err := x.Match(celvalues.Native(args[0]), celvalues.Native(args[1]))
			if err != nil {
				return types.WrapErr(err)
			}

			return types.DefaultTypeAdapter.NativeToValue(a0)
		}),
	),
)

var filepathRelGen = cel.Function("filepath.Rel",
	cel.Overload("filepath.Rel_interface{}_interface{}",

		[]*cel.Type{
			cel.DynType, cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			a0, err := x.Rel(celvalues.Native(args[0]), celvalues.Native(args[1]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(a0)
		}),
	),
)

var filepathSplitGen = cel.Function("filepath.Split",
	cel.Overload("filepath.Split_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Split(celvalues.Native(args[0])))

		}),
	),
)

var filepathToSlashGen = cel.Function("filepath.ToSlash",
	cel.Overload("filepath.ToSlash_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.ToSlash(celvalues.Native(args[0])))

		}),
	),
)

var filepathVolumeNameGen = cel.Function("filepath.VolumeName",
	cel.Overload("filepath.VolumeName_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x FilePathFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.VolumeName(celvalues.Native(args[0])))

		}),
	),
)
