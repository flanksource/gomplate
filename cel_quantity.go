package gomplate

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/conv"
)

func cpuAsMillicoresFunction() cel.EnvOption {
	return cel.Function("k8s.cpuAsMillicores",
		cel.Overload("k8s.cpuAsMillicores_string",
			[]*cel.Type{cel.StringType},
			cel.IntType,
			cel.UnaryBinding(func(obj ref.Val) ref.Val {
				objVal := conv.ToString(obj.Value())
				return types.Int(conv.CPUAsMillicores(objVal))
			}),
		),
	)
}

func memoryAsBytesFunction() cel.EnvOption {
	return cel.Function("k8s.memoryAsBytes",
		cel.Overload("k8s.memoryAsBytes_string",
			[]*cel.Type{cel.StringType},
			cel.IntType,
			cel.UnaryBinding(func(obj ref.Val) ref.Val {
				objVal := conv.ToString(obj.Value())
				return types.Int(conv.MemoryAsBytes(objVal))
			}),
		),
	)
}
