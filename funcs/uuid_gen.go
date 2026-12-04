package funcs

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/celvalues"
)

var uuidV1Gen = cel.Function("uuid.V1",
	cel.Overload("uuid.V1_",
		nil,
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x UUIDFuncs

			result, err := x.V1()
			if err != nil {
				return types.WrapErr(err)
			}
			return types.String(result)
		}),
	),
)

var uuidV4Gen = cel.Function("uuid.V4",
	cel.Overload("uuid.V4_",
		nil,
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x UUIDFuncs

			result, err := x.V4()
			if err != nil {
				return types.WrapErr(err)
			}
			return types.String(result)

		}),
	),
)

var uuidNilGen = cel.Function("uuid.Nil",
	cel.Overload("uuid.Nil_",
		nil,
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x UUIDFuncs

			result, err := x.Nil()
			if err != nil {
				return types.WrapErr(err)
			}
			return types.String(result)

		}),
	),
)

var uuidIsValidGen = cel.Function("uuid.IsValid",
	cel.Overload("uuid.IsValid_interface{}",

		[]*cel.Type{
			cel.StringType,
		},
		cel.BoolType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x UUIDFuncs

			result, err := x.IsValid(celvalues.Native(args[0]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.Bool(result)
		}),
	),
)

var uuidParseGen = cel.Function("uuid.Parse",
	cel.Overload("uuid.Parse_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x UUIDFuncs

			result, err := x.Parse(celvalues.Native(args[0]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(result)

		}),
	),
)

var uuidHashUUIDGen = cel.Function("uuid.HashUUID",
	cel.Overload("uuid.HashUUID_list",

		[]*cel.Type{
			cel.ListType(cel.DynType),
		},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x UUIDFuncs

			list, err := sliceToNative[interface{}](args...)
			if err != nil {
				return types.WrapErr(err)
			}

			result, err := x.HashUUID(list...)
			if err != nil {
				return types.WrapErr(err)
			}
			return types.String(result)

		}),
	),
)
