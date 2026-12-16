// Command genreference emits the playground's built-in catalogue and inline pages.
package main

import (
	_ "embed"
	"encoding/json"
	"fmt"
	"os"

	gomplate "github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/catalog"
	"github.com/flanksource/gomplate/v4/gendocs"
	"github.com/flanksource/gomplate/v4/js"
	"github.com/flanksource/gomplate/v4/kubernetes"
)

//go:embed introduction.md
var introduction string

//go:embed concepts.md
var concepts string

func main() {
	gomplate.Register(kubernetes.Extension(), js.Extension())
	if err := generate(); err != nil {
		fmt.Fprintln(os.Stderr, "genreference:", err)
		os.Exit(1)
	}
}

func generate() error {
	c, err := catalog.Build(catalog.Host{
		Name: "Gomplate",
		Docs: catalog.Docs{
			CEL:        catalog.Page{URL: "?reference=cel"},
			GoTemplate: catalog.Page{URL: "?reference=gotemplate"},
		},
	})
	if err != nil {
		return err
	}
	pages := map[string]gendocs.Page{
		"docs": {Markdown: introduction}, "concepts": {Markdown: concepts},
		"cel": c.CELPage, "gotemplate": c.GoTemplatePage,
	}
	bundle := map[string]any{"spec": c.Spec}
	for name, page := range pages {
		sections, err := page.Sections()
		if err != nil {
			return fmt.Errorf("%s: %w", name, err)
		}
		bundle[name] = sections
	}
	return json.NewEncoder(os.Stdout).Encode(bundle)
}
