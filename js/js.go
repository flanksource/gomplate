// Package js runs Template.Javascript with otto. Enable it with
// gomplate.Register(js.Extension()).
package js

import (
	_ "embed"
	"fmt"
	"os"
	"strings"

	gomplate "github.com/flanksource/gomplate/v4"
	"github.com/robertkrimen/otto"
	"github.com/robertkrimen/otto/registry"
	_ "github.com/robertkrimen/otto/underscore"
)

//go:embed k8s.js
var k8s string

//go:embed shared.js
var shared string

func init() {
	_ = registry.Register(func() string { return k8s })
	_ = registry.Register(func() string { return shared })
}

// Extension returns the otto runner for Template.Javascript, with underscore and the
// k8s.js and shared.js helpers loaded.
func Extension() gomplate.Extension {
	return gomplate.Extension{Name: "javascript", Javascript: run}
}

func run(environment map[string]any, script string) (string, error) {
	vm := otto.New()
	for k, v := range environment {
		if err := vm.Set(k, v); err != nil {
			return "", fmt.Errorf("error setting %s: %w", k, err)
		}
	}

	out, err := vm.Run(script)
	if err != nil {
		return "", fmt.Errorf("failed to run javascript: %w", err)
	}

	s, err := out.ToString()
	if err != nil {
		return "", fmt.Errorf("failed to cast output to string: %w", err)
	}
	return s, nil
}

// LoadSharedLibrary loads a shared library for Otto
func LoadSharedLibrary(source string) error {
	source = strings.TrimSpace(source)
	data, err := os.ReadFile(source)
	if err != nil {
		return fmt.Errorf("failed to read shared library %s: %s", source, err)
	}

	registry.Register(func() string { return string(data) })
	return nil
}
