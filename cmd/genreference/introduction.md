# Get started with Gomplate

Gomplate evaluates expressions against structured data and renders text from templates. Start with a YAML document and a question. Which pods need attention?

## Run your first expression

Save the following input as `pods.yaml`. Each top-level key becomes a variable in CEL.

```yaml
pods:
  - name: api
    phase: Running
  - name: worker
    phase: Failed
```

Filter the list to keep only failed pods, then extract their names.

```cel
pods.filter(p, p.phase == "Failed").map(p, p.name)
```

The result is `["worker"]`. Change the worker's phase to `Running` and the result becomes an empty list. Try the same input with [CEL Script](?reference=cel#cel-script) when you want to stop at the first match.

## Use the command line

Download [ceval for your platform](https://github.com/flanksource/gomplate/releases/latest) and put the executable on your path. Run this command in the directory containing `pods.yaml`.

```sh
ceval -f pods.yaml -e 'pods.filter(p, p.phase == "Failed").map(p, p.name)'
```

The `-f` flag supplies the input file. The `-e` flag supplies the expression. Run `ceval serve` to open a local editor at [localhost:8321](http://127.0.0.1:8321).

## Add Gomplate to Go

From a Go module, install the v4 package.

```sh
go get github.com/flanksource/gomplate/v4
```

Pass your variables as a map. Check the error before using the result.

```go
package main

import (
    "fmt"
    "log"

    "github.com/flanksource/gomplate/v4"
)

func main() {
    result, err := gomplate.RunExpression(
        map[string]any{"replicas": 3},
        gomplate.Template{Expression: "replicas * 2"},
    )
    if err != nil {
        log.Fatal(err)
    }
    fmt.Println(result) // 6
}
```

See [Concepts](?concepts) to choose a language or browse the [CEL](?reference=cel#function-index) and [Go template](?reference=gotemplate#function-index) function indexes.
