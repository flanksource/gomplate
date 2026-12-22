package main

import (
	"encoding/json"
	"flag"
	"fmt"
	"io"
	"maps"
	"os"
	"slices"
	_ "time/tzdata" // Windows and scratch images have no zoneinfo

	"github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/celscript"
	"github.com/flanksource/gomplate/v4/js"
	"github.com/flanksource/gomplate/v4/kubernetes"
	"github.com/flanksource/gomplate/v4/version"
	"gopkg.in/yaml.v3"
)

func loadEnvironment(path string) (map[string]any, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, fmt.Errorf("read env file %q: %w", path, err)
	}

	var env map[string]any
	if err := json.Unmarshal(data, &env); err == nil && env != nil {
		return env, nil
	}
	if err := yaml.Unmarshal(data, &env); err == nil && env != nil {
		return env, nil
	}

	var generic any
	if err := yaml.Unmarshal(data, &generic); err != nil {
		return nil, fmt.Errorf("parse env file %q as yaml/json: %w", path, err)
	}

	return map[string]any{"data": generic}, nil
}

func printValue(w io.Writer, value any) error {
	switch v := value.(type) {
	case string:
		_, err := fmt.Fprintln(w, v)
		return err
	default:
		b, err := json.MarshalIndent(v, "", "  ")
		if err != nil {
			_, err = fmt.Fprintln(w, value)
			return err
		}
		_, err = fmt.Fprintln(w, string(b))
		return err
	}
}

func run(args []string, stdout, stderr io.Writer) int {
	if len(args) > 0 {
		switch args[0] {
		case "serve":
			return runServe(args[1:], stdout, stderr)
		case "version", "--version":
			_, err := fmt.Fprintf(stdout, "ceval %s (%s)\n", version.Version, version.GitCommit)
			if err != nil {
				return 1
			}
			return 0
		}
	}
	fs := flag.NewFlagSet("ceval", flag.ContinueOnError)
	fs.SetOutput(stderr)

	var file string
	var expr string
	fs.StringVar(&file, "f", "", "Path to env yaml/json file")
	fs.StringVar(&file, "file", "", "Path to env yaml/json file")
	fs.StringVar(&expr, "e", "", "CEL expression to evaluate")
	fs.StringVar(&expr, "expr", "", "CEL expression to evaluate")
	explain := fs.Bool("explain", false, "Print the CEL a CEL Script lowers to instead of evaluating it")

	if err := fs.Parse(args); err != nil {
		return 2
	}

	if file == "" || expr == "" {
		_, _ = fmt.Fprintln(stderr, "usage: ceval -f env.yaml -e \"labels['a/b/c']\"")
		_, _ = fmt.Fprintln(stderr, "       ceval serve [-addr 127.0.0.1:8321] [-timeout 5s]")
		fs.PrintDefaults()
		return 2
	}

	env, err := loadEnvironment(file)
	if err != nil {
		_, _ = fmt.Fprintf(stderr, "error: %v\n", err)
		return 1
	}

	if *explain {
		script, err := celscript.Transpile(expr, slices.Collect(maps.Keys(env)))
		if err != nil {
			_, _ = fmt.Fprintf(stderr, "error: %v\n", err)
			return 1
		}
		if _, err := fmt.Fprintln(stdout, script.CEL); err != nil {
			_, _ = fmt.Fprintf(stderr, "error: %v\n", err)
			return 1
		}
		return 0
	}

	out, err := gomplate.RunExpression(env, gomplate.Template{Expression: expr})
	if err != nil {
		_, _ = fmt.Fprintf(stderr, "error: %v\n", err)
		return 1
	}

	if err := printValue(stdout, out); err != nil {
		_, _ = fmt.Fprintf(stderr, "error: %v\n", err)
		return 1
	}

	return 0
}

func main() {
	gomplate.Register(kubernetes.Extension(), js.Extension())
	os.Exit(run(os.Args[1:], os.Stdout, os.Stderr))
}
