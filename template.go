package gomplate

import (
	"bufio"
	"bytes"
	"context"
	"encoding/binary"
	"fmt"
	"slices"
	"strconv"
	"strings"
	"time"

	"cel.dev/cel-go/cel"
	commonsContext "github.com/flanksource/commons/context"
	"github.com/flanksource/commons/logger"
	"github.com/flanksource/commons/properties"
	gotemplate "github.com/flanksource/gomplate/v4/texttemplate"
	"github.com/patrickmn/go-cache"
	"github.com/samber/oops"
	"google.golang.org/protobuf/types/known/structpb"
)

// MissingRef describes a lookup that found nothing in a go template, as Template.OnMissing receives it.
type MissingRef = gotemplate.MissingRef

// MissingError wraps an error returned by Template.OnMissing with the reference it was returned for.
type MissingError = gotemplate.MissingError

// KeepAction, returned from Template.OnMissing, leaves the enclosing {{ … }} action's original text
// in the output instead of its value. It is refused for actions that print nothing (variable
// declarations, if, with, range, template).
var KeepAction = gotemplate.KeepAction

var funcMap gotemplate.FuncMap

var (
	// keep the cache period low as lots of anonymous functions can pile up the cache.
	goTemplateCache = cache.New(time.Hour, time.Hour)
)

func init() {
	funcMap = CreateFuncs(context.Background())
}

type Template struct {
	Template   string `yaml:"template,omitempty" json:"template,omitempty"` // Go template
	JSONPath   string `yaml:"jsonPath,omitempty" json:"jsonPath,omitempty"`
	Expression string `yaml:"expr,omitempty" json:"expr,omitempty"` // A cel-go expression
	Javascript string `yaml:"javascript,omitempty" json:"javascript,omitempty"`
	RightDelim string `yaml:"-" json:"-"`
	LeftDelim  string `yaml:"-" json:"-"`

	// DelimSets, when non-empty, runs the gotemplate over the input once per
	// delimiter pair, feeding the output of each pass into the next. Useful for
	// inputs that mix delimiter styles (e.g. {{ }} and $( )).
	// A header (# gotemplate: left-delim=… right-delim=…) overrides DelimSets to
	// a single pass. Falls back to LeftDelim/RightDelim if both are set, otherwise
	// to the default {{ }}.
	DelimSets []Delims `yaml:"-" json:"-"`

	// ValueFunctions, when true, exposes each key in the environment as a
	// zero-arg function in addition to dot-access. Enables {{ foo }} alongside
	// the standard {{ .foo }}.
	ValueFunctions bool `yaml:"-" json:"-"`

	// Strict disables nil-safe evaluation: for cel expressions missing attributes are errors, and
	// for go templates field access through nil and out-of-range or nil index are errors.
	Strict bool `yaml:"-" json:"-"`

	// OnMissing, for go templates, is called whenever a lookup finds nothing: a missing map key or
	// struct field, a field read through a nil pointer or nil value, or an index past the end. The
	// value it returns replaces the whole reference (nil renders as empty text); an error aborts the
	// render, wrapped in a *MissingError that names the reference; returning KeepAction leaves the
	// original {{ … }} action text in the output for a later pass.
	//
	// It takes precedence over Strict, which takes precedence over the default nil-safe rendering of
	// a missing value as empty text. Note that it also sees references guarded by the template itself,
	// such as `{{ .a.b | default "x" }}` or `{{ if .a.b }}`, before the guard runs.
	OnMissing func(MissingRef) (any, error) `yaml:"-" json:"-"`

	// ValuesProvider resolves fields and shapes consumed values for go templates, so the
	// environment is read lazily instead of being serialized up front.
	// Nil uses DefaultValuesProvider.
	ValuesProvider gotemplate.ValuesProvider `yaml:"-" json:"-"`

	// CelEnvs are additional, opaque cel-env options. A template with CelEnvs is
	// never cached: its compiled program could hold a binding that closes over
	// an earlier call's state. Declare context-bound functions as CelFunctions.
	CelEnvs []cel.EnvOption `yaml:"-" json:"-"`

	// CelFunctions are CEL functions whose implementations are bound on each
	// evaluation, so templates using them are still cached by their declarations.
	CelFunctions []CelFunction `yaml:"-" json:"-"`

	// A map of functions that are accessible to cel expressions
	// and go templates.
	// NOTE: For cel expressions, the functions must be of type func() any.
	// If any other function type is used, an error will be returned.
	// Opt to CelFunctions for those cases.
	Functions map[string]any `yaml:"-" json:"-"`

	// CacheKey, when non-empty, is used as the program-cache key for this
	// template, bypassing the IsCacheable() heuristic. The caller asserts that
	// any two templates sharing this key may share the compiled cel.Program
	// (same expression semantics, same env shape, same function semantics).
	//
	// The go template path includes this label alongside the body and delimiters.
	// It cannot override go template cache eligibility. A parsed
	// go template keeps the Functions it was parsed with, and the caller cannot
	// assert those are interchangeable across calls; see isGoTemplateCacheable.
	CacheKey string `yaml:"-" json:"-"`

	// CacheTime controls how long the compiled program/template is retained
	// in the cache. Zero means use the cache's default TTL; a positive value
	// is an explicit TTL; a negative value means no expiration.
	CacheTime time.Duration `yaml:"-" json:"-"`
}

func (t Template) String() string {
	if t.Template != "" {
		return "gotemplate: " + t.Template
	}
	if t.Expression != "" {
		return "cel: " + t.Expression
	}
	if t.Javascript != "" {
		return "js: " + t.Javascript
	}
	if t.JSONPath != "" {
		return "jsonpath: " + t.JSONPath
	}
	return ""
}

func (t Template) ShortString() string {
	if t.Template != "" {
		return "gotemplate: " + short(t.Template)
	}
	if t.Expression != "" {
		return "cel: " + short(t.Expression)
	}
	if t.Javascript != "" {
		return "js: " + short(t.Javascript)
	}
	if t.JSONPath != "" {
		return "jsonpath: " + short(t.JSONPath)
	}
	return ""
}

func short(v string) string {
	v = strings.TrimSpace(v)
	if len(v) == 0 {
		return ""
	}
	lines := strings.Split(v, "\n")
	if len(lines) == 1 {
		return lines[0]
	}
	return fmt.Sprintf("%s .. %d more lines", lines[0], len(lines)-1)
}

// autoCacheKey encodes template fields and environment variable names with length prefixes.
// Go templates always use it; CEL uses it when CacheKey is not supplied.
func (t Template) autoCacheKey(env map[string]any) string {
	var buffer [256]byte
	return string(t.appendCacheKey(buffer[:0], env))
}

func (t Template) appendCacheKey(key []byte, env map[string]any) []byte {
	for _, field := range [...]string{t.CacheKey, t.RightDelim, t.LeftDelim, t.Expression, t.Javascript, t.JSONPath, t.Template} {
		key = appendCacheField(key, field)
	}
	var smallEnv [8]string
	envVars := smallEnv[:0]
	if len(env) > len(smallEnv) {
		envVars = make([]string, 0, len(env))
	}
	for name := range env {
		envVars = append(envVars, name)
	}
	slices.Sort(envVars)
	key = binary.AppendUvarint(key, uint64(len(envVars)))
	for _, name := range envVars {
		key = appendCacheField(key, name)
	}
	return key
}

func appendCacheField(key []byte, field string) []byte {
	return append(binary.AppendUvarint(key, uint64(len(field))), field...)
}

// cacheKey returns the key to use for the program/template cache. If the caller
// supplied CacheKey, it is used verbatim; otherwise the auto-derived key is used.
func (t Template) cacheKey(env map[string]any) string {
	if t.CacheKey != "" {
		return t.CacheKey
	}
	return t.autoCacheKey(env)
}

func (t Template) IsCacheable() bool {
	// An explicit CacheKey is the caller asserting the program is reusable
	// regardless of CelEnvs identity.
	if t.CacheKey != "" {
		return true
	}

	// Functions and CelFunctions are declared with late bindings and supplied on
	// each evaluation, so they never live in a cached program. CelEnvs are opaque
	// options that may bind a closure into the program, and a function value cannot
	// be identified to key on.
	//
	// Reference: https://pkg.go.dev/reflect#Value.Pointer
	// 	> If v's Kind is Func, the returned pointer is an underlying code pointer,
	//  > but not necessarily enough to identify a single function uniquely.
	return len(t.CelEnvs) == 0
}

// isGoTemplateCacheable reports whether a parsed go template may be reused across
// calls. It is IsCacheable without the CacheKey bypass.
//
// A parsed go template retains the Functions that were bound when it was parsed,
// so reusing one would serve an earlier call's function values. An explicit
// CacheKey cannot make that safe. Using it alone would also collapse delimiter
// passes onto a single entry, so keys always include the body and delimiters.
func (t Template) isGoTemplateCacheable() bool {
	return len(t.CelEnvs) == 0 && len(t.Functions) == 0
}

func (t Template) IsEmpty() bool {
	return t.Template == "" && t.JSONPath == "" && t.Expression == "" && t.Javascript == ""
}

func newContext() commonsContext.Context {
	return commonsContext.NewContext(context.TODO(),
		commonsContext.WithLogger(logger.GetLogger("gomplate")))
}

func RunTemplateBool(environment map[string]any, template Template) (bool, error) {
	output, err := RunTemplateContext(newContext(), environment, template)
	if err != nil {
		return false, err
	}

	result, err := strconv.ParseBool(output)
	if err != nil {
		return false, fmt.Errorf("failed to parse template output (%s) as bool: %w", output, err)
	}

	return result, nil
}

func RunTemplate(environment map[string]any, template Template) (string, error) {
	return RunTemplateContext(newContext(), environment, template)
}

func RunTemplateContext(ctx commonsContext.Context, environment map[string]any, template Template) (string, error) {
	// javascript
	if template.Javascript != "" {
		run := javascriptRunner()
		if run == nil {
			return "", fmt.Errorf("javascript templates are not enabled: call gomplate.Register(js.Extension())")
		}
		return run(environment, template.Javascript)
	}

	// gotemplate
	if template.Template != "" {
		return runGoTemplate(ctx, template, environment)
	}

	// cel-go
	if template.Expression != "" {
		out, err := RunExpressionContext(ctx, environment, template)
		if err != nil {
			return "", err
		}
		if _, ok := out.(structpb.NullValue); ok || out == nil {
			return "", nil
		}
		return fmt.Sprintf("%v", out), nil
	}

	return "", nil
}

// runGoTemplate binds value functions and renders each selected delimiter pass in order.
func runGoTemplate(ctx commonsContext.Context, template Template, environment map[string]any) (string, error) {
	// Parse the gotemplate header once up-front so we can detect whether the
	// header set delimiters (which overrides DelimSets to a single pass).
	origLeft, origRight := template.LeftDelim, template.RightDelim
	parsed, err := parseAndStripTemplateHeader(template)
	if err != nil {
		return "", err
	}
	template = parsed
	headerSetDelims := template.LeftDelim != origLeft || template.RightDelim != origRight

	if template.ValueFunctions {
		funcs := make(map[string]any, len(template.Functions)+len(environment))
		for k, v := range template.Functions {
			funcs[k] = v
		}
		for k, v := range environment {
			_v := v
			funcs[k] = func() any { return _v }
		}
		template.Functions = funcs
	}

	var delimSets []Delims
	switch {
	case headerSetDelims:
		delimSets = []Delims{{Left: template.LeftDelim, Right: template.RightDelim}}
	case len(template.DelimSets) > 0:
		delimSets = template.DelimSets
	case template.LeftDelim != "" && template.RightDelim != "":
		delimSets = []Delims{{Left: template.LeftDelim, Right: template.RightDelim}}
	default:
		delimSets = []Delims{{Left: "{{", Right: "}}"}}
	}

	val := template.Template
	for _, d := range delimSets {
		pass := template
		pass.Template = val
		pass.LeftDelim = d.Left
		pass.RightDelim = d.Right
		pass.DelimSets = nil
		out, err := goTemplate(ctx, pass, environment, true)
		if err != nil {
			return out, err
		}
		val = out
	}
	return val, nil
}

// goTemplate caches eligible parses by their full identity and executes with fresh input.
func goTemplate(ctx commonsContext.Context, template Template, environment map[string]any, trimOutput bool) (string, error) {
	template, err := parseAndStripTemplateHeader(template)
	if err != nil {
		return "", err
	}
	var cacheKey string
	var tpl *gotemplate.Template
	cacheable := template.isGoTemplateCacheable()
	if cacheable {
		cacheKey = template.autoCacheKey(nil)
		cached, ok := goTemplateCache.Get(cacheKey)
		if ok {
			if cachedTpl, ok := cached.(*gotemplate.Template); ok {
				if ctx.Logger != nil && properties.On(false, "gomplate.log") {
					ctx.Logger.V(7).Infof("%s using cached template", template.ShortString())
				}
				tpl = cachedTpl
			}
		}
	}

	if tpl == nil {
		tpl = gotemplate.New("")
		if template.LeftDelim != "" {
			tpl = tpl.Delims(template.LeftDelim, template.RightDelim)
		}

		funcs := make(map[string]any)
		for k, v := range funcMap {
			funcs[k] = v
		}
		addExtensionTemplateFuncs(funcs)
		for k, v := range template.Functions {
			funcs[k] = v
		}

		tpl, err = tpl.Funcs(funcs).Parse(template.Template)
		if err != nil {
			return "", oops.With("template", template.Template).Wrap(err)
		}

		if cacheable {
			goTemplateCache.Set(cacheKey, tpl, template.CacheTime)
		}
	}

	provider := template.ValuesProvider
	if provider == nil {
		provider = DefaultValuesProvider{}
	}

	var buf bytes.Buffer
	if err := tpl.ExecuteWith(&buf, environment, gotemplate.ExecuteOptions{
		Values:    provider,
		NilSafe:   !template.Strict && template.OnMissing == nil,
		OnMissing: template.OnMissing,
	}); err != nil {
		return "", oops.
			With("template", template.Template).
			// With("environment", environment).
			Wrap(err)
	}

	out := buf.String()
	if trimOutput {
		out = strings.TrimSpace(out)
	}
	if ctx.Logger != nil && out != template.Template && properties.On(false, "gomplate.log") {
		ctx.Logger.V(4).Infof("templated %s ==> %s", template.ShortString(), out)
	}
	return out, nil
}

func parseAndStripTemplateHeader(template Template) (Template, error) {
	header, content := extractHeaderAndContent(template.Template)
	if header == "" {
		return template, nil
	}

	template.Template = content

	fields := strings.Fields(header)
	for _, field := range fields {
		split := strings.SplitN(field, "=", 2)
		if len(split) != 2 {
			return template, fmt.Errorf("invalid header: %s", field)
		}

		switch split[0] {
		case "right-delim":
			template.RightDelim = split[1]
		case "left-delim":
			template.LeftDelim = split[1]
		}
	}

	return template, nil
}

const templateHeaderPrefix = "# gotemplate: "

func extractHeaderAndContent(template string) (string, string) {
	if !strings.HasPrefix(template, "#") && !strings.HasPrefix(template, "---") {
		return "", template
	}
	scanner := bufio.NewScanner(strings.NewReader(template))

	// Loop through headers.
	// There could be multiple, we look for the gotemplate header.
	for scanner.Scan() {
		line := scanner.Text()

		if line == "---" {
			// Special case for yaml where the header might not start from the first line.
			continue
		}

		// end of headers.
		isHeader := strings.HasPrefix(line, "#")
		if !isHeader {
			break
		}

		if strings.HasPrefix(line, templateHeaderPrefix) {
			header := strings.TrimPrefix(line, templateHeaderPrefix)
			return header, strings.Replace(template, fmt.Sprintf("%s\n", line), "", 1)
		}
	}

	return "", template
}
