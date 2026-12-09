package funcs

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/coll"
)

var celXPathUpdate = cel.Function("xpathUpdate",
	cel.Overload("xpathUpdate_string_string_string",
		[]*cel.Type{cel.StringType, cel.StringType, cel.StringType},
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {
			result, err := coll.XPathUpdate(args[0].Value().(string), args[1].Value().(string), args[2].Value().(string))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.String(result)
		}),
	),
)
