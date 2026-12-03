// Package templatefuncs describes the extension bindings installed at runtime.
package templatefuncs

import gomplate "github.com/flanksource/gomplate/v4"

type Binding struct {
	Function any
	Group    string
}

// ExtensionBindings returns the winning binding and group for each name.
func ExtensionBindings() map[string]Binding {
	bindings := map[string]Binding{}
	for _, ext := range gomplate.RegisteredExtensions() {
		for name, fn := range ext.TemplateFuncs {
			bindings[name] = Binding{Function: fn, Group: ext.Name}
		}
	}
	return bindings
}
