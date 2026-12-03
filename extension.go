package gomplate

import (
	"slices"
	"sync"
	"sync/atomic"

	"cel.dev/cel-go/cel"
)

// Extension is an optional group of functions. gomplate never imports an extension's
// package, so a program links that package's dependencies only when it imports it to
// register it, as in gomplate.Register(kubernetes.Extension(), js.Extension()).
type Extension struct {
	// Name identifies the extension. Registering the same name again replaces it.
	Name string
	// CelOptions are added to the environment of every CEL expression.
	CelOptions []cel.EnvOption
	// TemplateFuncs are added to the functions of every Go template.
	TemplateFuncs map[string]any
	// Javascript, when set, runs Template.Javascript.
	Javascript func(environment map[string]any, script string) (string, error)
}

var extensions struct {
	sync.Mutex
	registered atomic.Pointer[[]Extension]
}

// Register enables extensions for every later evaluation in the process. Call it once at
// startup, before evaluating templates: it rebuilds the base CEL environment and empties
// the compiled expression and template caches, and evaluations that run during the call
// may still use the earlier extensions.
func Register(exts ...Extension) {
	extensions.Lock()
	defer extensions.Unlock()

	list := slices.Clone(registeredExtensions())
	for _, ext := range exts {
		if i := slices.IndexFunc(list, func(e Extension) bool { return e.Name == ext.Name }); i >= 0 {
			list[i] = ext
		} else {
			list = append(list, ext)
		}
	}
	extensions.registered.Store(&list)

	resetCelBaseEnvs()
	celExpressionCache.Flush()
	extendedCelEnvCache.Flush()
	goTemplateCache.Flush()
}

// RegisteredExtensions returns the extensions enabled in this process, in
// registration order. Tooling uses it to tell an opt-in group's functions from
// the core's, e.g. to describe only what a program actually registers.
func RegisteredExtensions() []Extension {
	return slices.Clone(registeredExtensions())
}

func registeredExtensions() []Extension {
	if list := extensions.registered.Load(); list != nil {
		return *list
	}
	return nil
}

func extensionCelOptions() []cel.EnvOption {
	var opts []cel.EnvOption
	for _, ext := range registeredExtensions() {
		opts = append(opts, ext.CelOptions...)
	}
	return opts
}

func addExtensionTemplateFuncs(dst map[string]any) {
	for _, ext := range registeredExtensions() {
		addToMap(dst, ext.TemplateFuncs)
	}
}

// javascriptRunner returns the most recently registered Javascript runner, or nil.
func javascriptRunner() func(map[string]any, string) (string, error) {
	list := registeredExtensions()
	for i := len(list) - 1; i >= 0; i-- {
		if list[i].Javascript != nil {
			return list[i].Javascript
		}
	}
	return nil
}
