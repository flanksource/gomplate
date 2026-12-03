package genmonarch

import (
	"fmt"

	"cel.dev/cel-go/cel"

	gomplate "github.com/flanksource/gomplate/v4"
)

// celGroups maps each CEL function a registered extension adds on top of
// gomplate's core to that extension's name. A name the core also declares stays
// core: an extension adding overloads does not make the function opt-in.
func celGroups() (map[string]string, error) {
	core, err := cel.NewEnv(gomplate.CoreCelEnvOptions()...)
	if err != nil {
		return nil, fmt.Errorf("building gomplate's core CEL environment: %w", err)
	}
	coreNames := core.Functions()
	groups := map[string]string{}
	for _, ext := range gomplate.RegisteredExtensions() {
		if len(ext.CelOptions) == 0 {
			continue
		}
		env, err := core.Extend(ext.CelOptions...)
		if err != nil {
			return nil, fmt.Errorf("building the CEL environment of extension %q: %w", ext.Name, err)
		}
		for name := range env.Functions() {
			if _, isCore := coreNames[name]; !isCore {
				groups[name] = ext.Name
			}
		}
	}
	return groups, nil
}
