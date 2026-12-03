package gomplate

import (
	"encoding/json"
	"fmt"
	"reflect"
	"strings"
	"time"

	"cel.dev/cel-go/cel"
	"github.com/flanksource/commons/context"
	"github.com/flanksource/commons/logger"
	"github.com/flanksource/commons/properties"
	"github.com/mitchellh/reflectwalk"
	"gopkg.in/yaml.v3"
)

type StructTemplater struct {
	Context context.Context
	Values  map[string]interface{}
	// IgnoreFields from walking where key is field name and value is field type
	IgnoreFields map[string]string
	Funcs        map[string]any
	DelimSets    []Delims
	// If specified create a function for each value so that is can be accessed via {{ value }} in addition to {{ .value }}
	ValueFunctions bool
	RequiredTag    string

	// Strict renders every string with Template.Strict: a reference through a nil pointer and an
	// index out of range are errors, and a missing map key or struct field renders as "<no value>"
	// instead of empty text, exactly as RunTemplate does with Strict. The default (false) renders a
	// missing value as empty text.
	Strict bool

	// OnMissing is called whenever a lookup finds nothing while a string renders (see
	// Template.OnMissing and MissingRef). It returns the value to use in its place, an error that
	// aborts the walk with the reference named, or KeepAction to leave the original {{ … }} text for
	// a later pass. When set it takes precedence over Strict.
	OnMissing func(MissingRef) (any, error)

	// CelEnvs are added to the environment of every `$cel:` string (see CelPrefix).
	CelEnvs []cel.EnvOption
}

// A string that starts with CelPrefix or JavascriptPrefix is evaluated as a CEL expression or a
// JavaScript program instead of a Go template, e.g. `$cel: amount * 2` or `$js: name.toUpperCase()`.
// The result replaces the whole string: a string result as is, a number, bool or time as text and a
// list or map as JSON. A map[string]any value or a nested map keeps the native result.
//
// CEL cannot report a missing reference to OnMissing, so with OnMissing or Strict set a `$cel:`
// string is evaluated strictly and a missing reference is an error; guard optional reads with has().
// `$js:` needs gomplate.Register(js.Extension()).
const (
	CelPrefix        = "$cel:"
	JavascriptPrefix = "$js:"
)

// ExpressionTemplate returns the CEL or JavaScript template a `$cel:` or `$js:` string holds.
func ExpressionTemplate(val string) (Template, bool) {
	trimmed := strings.TrimSpace(val)
	if expression, ok := strings.CutPrefix(trimmed, CelPrefix); ok {
		return Template{Expression: strings.TrimSpace(expression)}, true
	}
	if script, ok := strings.CutPrefix(trimmed, JavascriptPrefix); ok {
		return Template{Javascript: strings.TrimSpace(script)}, true
	}
	return Template{}, false
}

type Delims struct {
	Left, Right string
}

// this func is required to fulfil the reflectwalk.StructWalker interface
func (w StructTemplater) Struct(reflect.Value) error {
	return nil
}

func setMapIndex(newMap reflect.Value, newKey reflect.Value, val reflect.Value) error {
	if !newKey.Type().AssignableTo(newMap.Type().Key()) {
		if !newKey.Type().ConvertibleTo(newMap.Type().Key()) {
			return fmt.Errorf("cannot convert %v of type %s to %s", newKey.Interface(), newKey.Type(), newMap.Type().Key())
		}
		newKey = newKey.Convert(newMap.Type().Key())
	}
	newMap.SetMapIndex(newKey, val)
	return nil
}

func (w StructTemplater) StructField(f reflect.StructField, v reflect.Value) error {
	if !v.CanSet() {
		return nil
	}

	for key, value := range w.IgnoreFields {
		if key == f.Name && value == f.Type.String() {
			return reflectwalk.SkipEntry
		}
	}

	if w.RequiredTag != "" && f.Tag.Get(w.RequiredTag) != "true" {
		return reflectwalk.SkipEntry
	}

	switch v.Kind() {

	case reflect.String:
		val, err := w.Template(v.String())
		if err != nil {
			return err
		}
		v.SetString(val)

	case reflect.Slice:
		switch v.Type().Elem().Kind() {
		case reflect.Uint8:
			val, err := w.Template(string(v.Bytes()))
			if err != nil {
				return err
			}
			v.SetBytes([]byte(val))
		case reflect.String:
			if v.Len() > 0 {
				newSlice := reflect.MakeSlice(v.Type(), v.Len(), v.Cap())
				for i := 0; i < v.Len(); i++ {
					val := v.Index(i)
					switch val.Kind() {
					case reflect.String:
						newVal, err := w.Template(val.String())
						if err != nil {
							return err
						}
						newSlice.Index(i).Set(reflect.ValueOf(newVal))
					case reflect.Map:
						marshalled, err := yaml.Marshal(val.Interface())
						if err != nil {
							newSlice.Index(i).Set(val)
						} else {
							templated, err := w.Template(string(marshalled))
							if err != nil {
								return err
							}

							var unmarshalled map[string]any
							if err := yaml.Unmarshal([]byte(templated), &unmarshalled); err != nil {
								newSlice.Index(i).Set(val)
							} else {
								newSlice.Index(i).Set(reflect.ValueOf(unmarshalled))
							}
						}
					default:
						newSlice.Index(i).Set(val)
					}
				}
				v.Set(newSlice)
			}
		}

	case reflect.Map:
		if len(v.MapKeys()) != 0 {
			newMap := reflect.MakeMap(v.Type())
			for _, key := range v.MapKeys() {
				val := v.MapIndex(key)
				newKey, err := w.templateKey(key)
				if err != nil {
					return err
				}

				concreteVal := reflect.ValueOf(val.Interface())
				switch concreteVal.Kind() {
				case reflect.String:
					newVal, err := w.mapValue(concreteVal.String(), v.Type().Elem())
					if err != nil {
						return err
					}
					if err := setMapIndex(newMap, newKey, newVal); err != nil {
						return err
					}

				case reflect.Map:
					evaluated, err := w.evaluateExpressions(val.Interface())
					if err != nil {
						return err
					}
					marshalled, err := yaml.Marshal(evaluated)
					if err != nil {
						if err := setMapIndex(newMap, newKey, val); err != nil {
							return err
						}
					} else {
						templated, err := w.Template(string(marshalled))
						if err != nil {
							return err
						}

						var unmarshalled map[string]any
						if err := yaml.Unmarshal([]byte(templated), &unmarshalled); err != nil {
							if err := setMapIndex(newMap, newKey, val); err != nil {
								return err
							}
						} else {
							if err := setMapIndex(newMap, newKey, reflect.ValueOf(unmarshalled)); err != nil {
								return err
							}
						}
					}

				default:
					if err := setMapIndex(newMap, newKey, val); err != nil {
						return err
					}
				}
			}
			v.Set(newMap)
		}
	}

	return nil
}

// evaluate runs a `$cel:` or `$js:` template over the walk's values.
func (w StructTemplater) evaluate(expression Template) (any, error) {
	if expression.Javascript != "" {
		return RunTemplateContext(w.Context, w.Values, expression)
	}
	if expression.Expression == "" {
		return nil, fmt.Errorf("%s holds no expression", CelPrefix)
	}
	expression.CelEnvs = w.CelEnvs
	expression.Strict = w.Strict || w.OnMissing != nil
	out, err := RunExpressionContext(w.Context, w.Values, expression)
	if err != nil {
		return nil, fmt.Errorf("%s %s: %w", CelPrefix, expression.Expression, err)
	}
	return out, nil
}

// mapValue renders a string map value: a map of any keeps an expression's native result.
func (w StructTemplater) mapValue(val string, elem reflect.Type) (reflect.Value, error) {
	expression, ok := ExpressionTemplate(val)
	if !ok || elem.Kind() != reflect.Interface {
		out, err := w.Template(val)
		return reflect.ValueOf(out), err
	}
	out, err := w.evaluate(expression)
	if err != nil {
		return reflect.Value{}, err
	}
	if out == nil {
		return reflect.Zero(elem), nil
	}
	return reflect.ValueOf(out), nil
}

// evaluateExpressions replaces every `$cel:` and `$js:` string under a nested map or list with its
// native result, before the Go template pass renders the rest of it as YAML.
func (w StructTemplater) evaluateExpressions(value any) (any, error) {
	switch typed := value.(type) {
	case string:
		if expression, ok := ExpressionTemplate(typed); ok {
			return w.evaluate(expression)
		}
		return typed, nil
	case map[string]any:
		out := make(map[string]any, len(typed))
		for key, item := range typed {
			evaluated, err := w.evaluateExpressions(item)
			if err != nil {
				return nil, err
			}
			out[key] = evaluated
		}
		return out, nil
	case []any:
		out := make([]any, len(typed))
		for i, item := range typed {
			evaluated, err := w.evaluateExpressions(item)
			if err != nil {
				return nil, err
			}
			out[i] = evaluated
		}
		return out, nil
	default:
		return value, nil
	}
}

// expressionText is the text an expression's result renders as in a string.
func expressionText(out any) (string, error) {
	switch typed := out.(type) {
	case nil:
		return "", nil
	case string:
		return typed, nil
	case []byte:
		return string(typed), nil
	case time.Time:
		return typed.Format(time.RFC3339Nano), nil
	case fmt.Stringer:
		return typed.String(), nil
	}
	switch reflect.ValueOf(out).Kind() {
	case reflect.Map, reflect.Slice, reflect.Array, reflect.Struct:
		encoded, err := json.Marshal(out)
		if err != nil {
			return "", fmt.Errorf("encoding expression result %v: %w", out, err)
		}
		return string(encoded), nil
	default:
		return fmt.Sprint(out), nil
	}
}

func (w StructTemplater) templateKey(v reflect.Value) (reflect.Value, error) {
	if v.Kind() == reflect.String {
		key, err := w.Template(v.String())
		if err != nil {
			return reflect.Value{}, err
		}
		return reflect.ValueOf(key), nil
	}
	return v, nil
}

func (w StructTemplater) Walk(object interface{}) error {
	if w.Context.Logger == nil {
		w.Context = newContext()
	}
	if w.Context.Logger.IsLevelEnabled(3) && properties.On(false, "gomplate.log") {
		w.Context.Logger.V(3).Infof("walking %s", logger.Pretty(object))
	}
	return reflectwalk.Walk(object, w)
}

func (w StructTemplater) Template(val string) (string, error) {
	if strings.TrimSpace(val) == "" {
		return val, nil
	}
	if w.Context.Logger.IsLevelEnabled(4) && properties.On(false, "gomplate.log") {
		w.Context.Logger.V(4).Infof("templating %s", val)
	}
	if expression, ok := ExpressionTemplate(val); ok {
		out, err := w.evaluate(expression)
		if err != nil {
			return "", err
		}
		return expressionText(out)
	}
	in := val

	if w.Funcs == nil {
		w.Funcs = make(map[string]any)
	}
	if w.ValueFunctions {
		for k, v := range w.Values {
			_v := v
			w.Funcs[k] = func() interface{} {
				return _v
			}
		}
	}

	delimSets := w.DelimSets

	// parse go-template headers and override the delim set, as otherwise the header get stripped out
	// for the first set of delims and reverts back to the default for the subsequent delimeters
	template, err := parseAndStripTemplateHeader(Template{Template: val})
	if err != nil {
		return "", err
	}

	val = template.Template
	if template.LeftDelim != "" && template.RightDelim != "" {
		delimSets = []Delims{{Left: template.LeftDelim, Right: template.RightDelim}}
	}

	if len(delimSets) == 0 {
		delimSets = []Delims{{Left: "{{", Right: "}}"}}
	}

	for _, delims := range delimSets {
		val, err = goTemplate(w.Context, Template{
			Template:   val,
			Functions:  w.Funcs,
			RightDelim: delims.Right,
			LeftDelim:  delims.Left,
			Strict:     w.Strict,
			OnMissing:  w.OnMissing,
		}, w.Values)

		if err != nil {
			return val, err
		}
	}
	val = strings.TrimSpace(val)
	if strings.TrimSpace(val) != strings.TrimSpace(in) && w.Context.Logger.IsLevelEnabled(6) && properties.On(false, "gomplate.log") {
		w.Context.Logger.V(6).Infof("==> %s", val)
	}
	return val, nil
}
