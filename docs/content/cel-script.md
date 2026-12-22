---
title: CEL Script
weight: 15
menu: main
---

Use **CEL Script** when you need to keep a running total, stop at the first match or update a nested value. It works anywhere Gomplate evaluates CEL, including `expr:`, `$cel:` strings and `ceval`. Each condition and assignment uses ordinary CEL expressions.

### Try the examples

Select **CEL Script** in the [playground](https://flanksource.github.io/gomplate/?playground). Each example uses the same three pods. The API and web pods are running with two and three restarts. The worker failed after six restarts.

| Example | What to look for | Result |
|---|---|---|
| Count restarts | `continue` skips the failed worker before the addition. | `5` |
| Find a failure | `return` exits the loop as soon as a pod fails. Change the worker's phase to Running to get `all clear`. | `worker` |
| Group by team | `counts[?key].orValue(0)` starts a new team at zero. The API and web pods both belong to core. | `2` |

Run the same scripts from a checkout with [ceval](https://github.com/flanksource/gomplate/releases/latest) on your path.

```sh
ceval -f examples/celscript/pods.yaml -e "$(cat examples/celscript/restarts.cel)"
ceval -f examples/celscript/pods.yaml -e "$(cat examples/celscript/failure.cel)"
ceval -f examples/celscript/pods.yaml -e "$(cat examples/celscript/teams.cel)"
```

### Combine the results

This script counts restarts across all pods, collects failed names and groups the running pods by team. With the sample input it returns eleven restarts, one failed worker and two running pods on the core team.

```cel
let restarts = 0
let failed = []
let byTeam = {}
for pod in pods {
  restarts += pod.restarts
  if pod.phase != "Running" {
    failed = failed + [pod.name]
    continue
  }
  let team = pod.?team.orValue("none")
  byTeam[team] = byTeam[?team].orValue(0) + 1
}
return {"restarts": restarts, "failed": failed, "byTeam": byTeam}
```

### Script statements

| Statement | Meaning |
|---|---|
| `let x = expr` | Declare a variable. Redeclaring a visible name, an input variable or a reserved word is an error. Declarations are scoped to their block. |
| `x = expr`, `x += expr` (also `-=` `*=` `/=` `%=`) | Rebind a declared variable. Input variables cannot be assigned: copy them with `let` first. |
| `m.a.b = expr`, `m[key].count += expr`, `xs[0].n = expr` | Set a value nested in a map or list, through any mix of fields and indexes. A missing map on the way is created. Other variables holding the same map or list never see the change. |
| `if cond { … } else if cond { … } else { … }` | Conditional. A map literal in the condition needs parentheses: `if x == ({}) { … }`. |
| `for x in expr { … }` | Iterate list elements, or the keys of a map in sorted order. |
| `for k, v in expr { … }` | Iterate index and element of a list, or key and value of a map in key order. |
| `break`, `continue` | Leave the loop, or skip to its next iteration. |
| `return expr` | End the script with a value, also from inside loops. |
| `expr` | A bare expression is the result when it is the last statement. Anywhere else its value would be lost, so it is an error. |

Statements end at a newline or `;`. A `let` or assignment continues onto the next line while brackets are open, when the line ends with an operator, or when the next line starts with `.`, `?`, `:`, `&&` or `||`. A bare expression or `return` continues until a line that starts a statement, so multi-line CEL keeps working unchanged. Comments start with `//`.

Every path through the script must end in `return` or a final expression. There is no `while`: loops always run over a collection, for example `for i in lists.range(10) { … }`.

A program that embeds Gomplate can also supply an iterator, for example over database rows. `for` reads it one element at a time and stops reading at `break` or `return`. An iterator has no size or index. `map` and `filter` over it return an ordinary list. `for` checks for cancellation between reads and cannot interrupt a read in progress, and Gomplate never closes the iterator, so the program that supplies it must set read deadlines and release its resources.

### How it runs

A script is lowered to one CEL expression made of statement markers around its leaf expressions, for example `__cs_set__("t", t + (x))`. When the program is built, a cel-go decorator replaces each marker with a native statement: variables live in a slot array, loops are Go loops, and `break`, `continue` and `return` are Go control flow. Only the leaf expressions are evaluated by cel-go, so nil-safe reads, the program cache and every CEL function work as in a plain expression. Lists and maps a script builds are persistent structures, so appending to a list or setting a key in a loop costs O(log n) instead of a copy.

Leaf expressions are type-checked when the script compiles, and errors point at the script's line and column. Script variables are checked as `dyn`, because a variable can hold values of different types over a run, so a type error that involves one (`let x = 1; return x + 'a'`) is reported when the script runs. `ceval -explain -f env.yaml -e '…'` prints the CEL a script lowers to.
