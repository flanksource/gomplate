package funcs

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/celvalues"
)

var base64EncodeGen = cel.Function("base64.Encode",
	cel.Overload("base64.Encode_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x Base64Funcs

			value, err := x.Encode(celvalues.Native(args[0]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(value)

		}),
	),
)

var base64DecodeGen = cel.Function("base64.Decode",
	cel.Overload("base64.Decode_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x Base64Funcs

			value, err := x.Decode(celvalues.Native(args[0]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(value)

		}),
	),
)

var base64DecodeBytesGen = cel.Function("base64.DecodeBytes",
	cel.Overload("base64.DecodeBytes_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x Base64Funcs

			value, err := x.DecodeBytes(celvalues.Native(args[0]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(value)

		}),
	),
)
