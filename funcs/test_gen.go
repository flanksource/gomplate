package funcs

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/celvalues"
)

var testAssertGen = cel.Function("test.Assert",
	cel.Overload("test.Assert_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TestFuncs
			list, err := sliceToNative[interface{}](args[0].(ref.Val))
			if err != nil {
				return types.WrapErr(err)
			}

			result, err := x.Assert(list...)
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(result)

		}),
	),
)

var testFailGen = cel.Function("test.Fail",
	cel.Overload("test.Fail_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TestFuncs
			list, err := sliceToNative[interface{}](args[0].(ref.Val))
			if err != nil {
				return types.WrapErr(err)
			}

			result, err := x.Fail(list...)
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(result)

		}),
	),
)

var testRequiredGen = cel.Function("test.Required",
	cel.Overload("test.Required_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TestFuncs
			list, err := sliceToNative[interface{}](args[0].(ref.Val))
			if err != nil {
				return types.WrapErr(err)
			}

			result, err := x.Required(list...)
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(result)

		}),
	),
)

var testTernaryGen = cel.Function("test.Ternary",
	cel.Overload("test.Ternary_interface{}_interface{}_interface{}",

		[]*cel.Type{
			cel.DynType, cel.DynType, cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TestFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Ternary(celvalues.Native(args[0]), celvalues.Native(args[1]), celvalues.Native(args[2])))

		}),
	),
)

var testKindGen = cel.Function("test.Kind",
	cel.Overload("test.Kind_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TestFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Kind(celvalues.Native(args[0])))

		}),
	),
)

var testIsKindGen = cel.Function("test.IsKind",
	cel.Overload("test.IsKind_string_interface{}",

		[]*cel.Type{
			cel.StringType, cel.DynType,
		},
		cel.BoolType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TestFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.IsKind(args[0].Value().(string), celvalues.Native(args[1])))

		}),
	),
)
