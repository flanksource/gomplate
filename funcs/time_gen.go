package funcs

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/celvalues"

	gotime "time"
)

var timeZoneNameGen = cel.Function("time.ZoneName",
	cel.Overload("time.ZoneName_",
		nil,
		cel.StringType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.String(x.ZoneName())

		}),
	),
)

var timeZoneOffsetGen = cel.Function("time.ZoneOffset",
	cel.Overload("time.ZoneOffset_",
		nil,
		cel.IntType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.Int(x.ZoneOffset())

		}),
	),
)

var timeParseGen = cel.Function("time.Parse",
	cel.Overload("time.Parse_string_interface{}",

		[]*cel.Type{
			cel.StringType, cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			result, err := x.Parse(args[0].Value().(string), celvalues.Native(args[1]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(result)

		}),
	),
)

var timeParseLocalGen = cel.Function("time.ParseLocal",
	cel.Overload("time.ParseLocal_string_interface{}",

		[]*cel.Type{
			cel.StringType, cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			result, err := x.ParseLocal(args[0].Value().(string), celvalues.Native(args[1]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(result)

		}),
	),
)

var timeParseInLocationGen = cel.Function("time.ParseInLocation",
	cel.Overload("time.ParseInLocation_string_string_interface{}",

		[]*cel.Type{
			cel.StringType, cel.StringType, cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			result, err := x.ParseInLocation(args[0].Value().(string), args[1].Value().(string), celvalues.Native(args[2]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(result)
		}),
	),
)

var timeNowGen = cel.Function("time.Now",
	cel.Overload("time.Now_",
		nil,
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Now())

		}),
	),
)

var timeUnixGen = cel.Function("time.Unix",
	cel.Overload("time.Unix_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			value, err := x.Unix(celvalues.Native(args[0]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(value)

		}),
	),
)

var timeNanosecondGen = cel.Function("time.Nanosecond",
	cel.Overload("time.Nanosecond_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Nanosecond(celvalues.Native(args[0])))

		}),
	),
)

var timeMicrosecondGen = cel.Function("time.Microsecond",
	cel.Overload("time.Microsecond_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Microsecond(celvalues.Native(args[0])))

		}),
	),
)

var timeMillisecondGen = cel.Function("time.Millisecond",
	cel.Overload("time.Millisecond_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Millisecond(celvalues.Native(args[0])))

		}),
	),
)

var timeSecondGen = cel.Function("time.Second",
	cel.Overload("time.Second_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Second(celvalues.Native(args[0])))

		}),
	),
)

var timeMinuteGen = cel.Function("time.Minute",
	cel.Overload("time.Minute_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Minute(celvalues.Native(args[0])))

		}),
	),
)

var timeHourGen = cel.Function("time.Hour",
	cel.Overload("time.Hour_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Hour(celvalues.Native(args[0])))

		}),
	),
)

var timeParseDurationGen2 = cel.Function("duration",
	cel.Overload("duration_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			result, err := x.ParseDuration(celvalues.Native(args[0]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(result)

		}),
	),
)
var timeParseDurationGen = cel.Function("time.ParseDuration",
	cel.Overload("time.ParseDuration_interface{}",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			result, err := x.ParseDuration(celvalues.Native(args[0]))
			if err != nil {
				return types.WrapErr(err)
			}
			return types.DefaultTypeAdapter.NativeToValue(result)

		}),
	),
)

var timeSinceGen = cel.Function("time.Since",
	cel.Overload("time.Since_gotime.Time",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Since(args[0].Value().(gotime.Time)))

		}),
	),
)

var timeUntilGen = cel.Function("time.Until",
	cel.Overload("time.Until_gotime.Time",

		[]*cel.Type{
			cel.DynType,
		},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {

			var x TimeFuncs

			return types.DefaultTypeAdapter.NativeToValue(x.Until(args[0].Value().(gotime.Time)))

		}),
	),
)

var timeParseDateTimeGen = cel.Function("time.ParseDateTime",
	cel.Overload("time.ParseDateTime_string",
		[]*cel.Type{cel.StringType},
		cel.DynType,
		cel.FunctionBinding(func(args ...ref.Val) ref.Val {
			timeStr := args[0].Value().(string)
			result := ParseDateTime(timeStr)
			if result == nil {
				return types.NullValue
			}
			return types.DefaultTypeAdapter.NativeToValue(*result)
		}),
	),
)
