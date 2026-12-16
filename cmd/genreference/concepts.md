# Concepts

An evaluation takes a source expression or template and an input document. Choose the language based on the value you want to produce.

## Choosing a language

| Language | Use it for | Example |
|---|---|---|
| [CEL](?reference=cel) | Conditions and transformations | `replicas > 1` |
| [CEL Script](?reference=cel#cel-script) | Running totals, grouping and early returns | `let n = replicas * 2; return n` |
| [Go templates](?reference=gotemplate) | Rendering text, YAML or JSON | `{{ .service.name }}` |
| JSONPath | Selecting fields from a document | `$.service.name` |
| JavaScript | ES5 expressions using the Otto interpreter | `service.name.toUpperCase()` |

## Inputs and results

Use this input to compare the languages.

```yaml
service:
  name: api
replicas: 3
```

CEL exposes `service` and `replicas` as variables. The expression `replicas > 1` returns a boolean. A template starts with the document as dot (`.`). The template below renders the text `API has 3 replicas`. A pipe sends the value on its left to the next function as the last argument.

```gomplate
{{ .service.name | strings.ToUpper }} has {{ .replicas }} replicas
```

## Missing fields

Use `.?` in CEL to read an optional field. The result is an optional value. Call `orValue` to choose what a missing field means for your application.

```cel
service.?team.orValue("unassigned")
```

With the input above the result is `"unassigned"`. Add `team: core` under `service` to get `"core"`. See [nulls and missing keys](?reference=cel#handling-null-types-and-missing-keys) for more cases.

## Expressions and scripts

A single CEL expression returns one value. CEL Script adds local variables, assignment, loops and early returns. Both use the same functions. Use `let` to create a local variable before changing it. Inputs are read-only.

```cel
let desired = replicas
if desired < 4 {
  desired += 1
}
return desired
```

This returns `4` and leaves `replicas` at `3`. The [CEL Script guide](?reference=cel#cel-script) shows how to collect results across a list.

## Where code runs

The hosted playground evaluates in a Web Worker using WebAssembly. Input stays in the browser during evaluation. A shared playground URL contains the expression and input, so remove sensitive values before sharing it.

An application embedding Gomplate chooses which functions to register. For example, `k8s.cpuAsMillicores` is part of the core library. A Go host that calls `k8s.isHealthy` must [register the Kubernetes extension](https://github.com/flanksource/gomplate/blob/main/README.md#optional-function-groups).
