---
title: CEL Script
weight: 15
menu: main
---

Every CEL expression in gomplate (`expr:`, `$cel:` strings, `ceval`) can also be a **CEL Script**: statements with variables you can reassign, `if`/`else` and `for` loops, whose leaf expressions are ordinary CEL. A plain expression is a one-statement script and runs exactly as before.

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
  let team = pod.labels[?"team"].orValue("none")
  byTeam[team] = byTeam[?team].orValue(0) + 1
}
return {"restarts": restarts, "failed": failed, "byTeam": byTeam}
```

## Statements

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

## How it runs

A script is lowered to one CEL expression made of statement markers around its leaf expressions, for example `__cs_set__("t", t + (x))`. When the program is built, a cel-go decorator replaces each marker with a native statement: variables live in a slot array, loops are Go loops, and `break`, `continue` and `return` are Go control flow. Only the leaf expressions are evaluated by cel-go, so nil-safe reads, the program cache and every CEL function work as in a plain expression. Lists and maps a script builds are persistent structures, so appending to a list or setting a key in a loop costs O(log n) instead of a copy.

Leaf expressions are type-checked when the script compiles, and errors point at the script's line and column. Script variables are checked as `dyn`, because a variable can hold values of different types over a run, so a type error that involves one (`let x = 1; return x + 'a'`) is reported when the script runs. `ceval -explain -f env.yaml -e '…'` prints the CEL a script lowers to.
