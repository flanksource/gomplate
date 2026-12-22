# CEL Expressions

CEL expressions use the [Common Expression Language (CEL)](https://cel.dev/).

Use the [Gomplate playground](https://flanksource.github.io/gomplate/?playground) to test expressions with YAML or JSON input.

## Types

| Type | Description |
|---|---|
| `int` | 64-bit signed integers |
| `uint` | 64-bit unsigned integers |
| `double` | 64-bit IEEE floating-point numbers |
| `bool` | Booleans (`true` or `false`) |
| `string` | Strings of Unicode code points |
| `bytes` | Byte sequences |
| `list` | Lists of values |
| `map` | Associative arrays with `int`, `uint`, `bool`, or `string` keys |
| `null_type` | The value `null` |
| `type` | Values representing the types above |

### Native Go struct types

Register a Go struct type to expose it directly to CEL instead of converting top-level values of that type to maps:

```go
type Person struct {
    DisplayName string `json:"display_name"`
}

if err := gomplate.RegisterType(Person{}); err != nil {
    return err
}

result, err := gomplate.RunExpression(
    map[string]any{"person": Person{DisplayName: "Ada"}},
    gomplate.Template{Expression: "person.display_name"},
)
```

Registration is process-wide, concurrency-safe, and applies to subsequent CEL compilations. JSON field names are honored; a JSON tag containing only options, such as `json:",omitempty"`, retains the Go field name. When an expression returns a registered top-level value directly, the result is the original Go value. Unregistered values and Go-template evaluation retain the existing serialization behavior.

---

## Standard Operators

### Arithmetic Operators

| Operator | Description | Example |
|---|---|---|
| `+` | Addition (also string/list concatenation) | `2 + 3` → `5`<br>`"hello" + " world"` → `"hello world"`<br>`[1, 2] + [3, 4]` → `[1, 2, 3, 4]` |
| `-` | Subtraction (also negation) | `5 - 3` → `2`<br>`-5` → `-5` |
| `*` | Multiplication | `3 * 4` → `12` |
| `/` | Division | `10 / 2` → `5` |
| `%` | Remainder (modulo) | `10 % 3` → `1` |

### Comparison Operators

| Operator | Description | Example |
|---|---|---|
| `==` | Equal | `5 == 5` → `true` |
| `!=` | Not equal | `5 != 3` → `true` |
| `<` | Less than | `3 < 5` → `true` |
| `<=` | Less than or equal | `5 <= 5` → `true` |
| `>` | Greater than | `5 > 3` → `true` |
| `>=` | Greater than or equal | `5 >= 5` → `true` |

### Logical Operators

| Operator | Description | Example |
|---|---|---|
| `&&` | Logical AND | `true && false` → `false` |
| `\|\|` | Logical OR | `true \|\| false` → `true` |
| `!` | Logical NOT | `!true` → `false` |
| `? :` | Ternary conditional | `true ? "yes" : "no"` → `"yes"` |

---

## Type Conversion Functions

| Function | Description | Example |
|---|---|---|
| `bool()` | Convert to boolean | `bool("true")` → `true` |
| `bytes()` | Convert to bytes | `bytes("hello")` → `b'hello'` |
| `double()` | Convert to double | `double(5)` → `5.0` |
| `duration()` | Convert to duration | `duration("1h")` → 1 hour duration |
| `int()` | Convert to integer | `int(5.7)` → `5` |
| `string()` | Convert to string | `string(123)` → `"123"` |
| `timestamp()` | Convert to timestamp | `timestamp("2023-01-01T00:00:00Z")` |
| `uint()` | Convert to unsigned integer | `uint(5)` → `5u` |
| `type()` | Get the type of a value | `type(5)` → `int` |
| `dyn()` | Create a dynamic value | `dyn({"key": "value"})` |

---

## Built-in Functions

### Type Checking

```
type(5)              // "int"
type("hello")        // "string"
type([1, 2, 3])      // "list"
type({"key": "value"}) // "map"
```

---

## Statements, variables and loops (CEL Script)

Any expression can also be a script with `let` variables, reassignment, `if`/`else`, `for` loops, `break`, `continue` and `return`. Leaf expressions are plain CEL, and a plain expression runs unchanged. See [CEL Script](docs/content/cel-script.md) for the full reference.

```
let total = 0
for item in items {
  if !item.enabled { continue }
  total += item.count
}
return total
```

---

## Handling null types and missing keys

When dealing with CEL objects, a key might not exist or a middle key in a chain might be missing.

```
// Assume obj = {'a': {'b': 'c'}}
obj.a.b             // "c"
obj.a.d             // Error: attribute 'd' doesn't exist
obj.a.?d.orValue("fallback") // "fallback value"
```

See [or](#or) and [orValue](#orvalue) below for details.

A non-strict template (`Strict: false`) also reads a top-level variable the environment does not hold as `null`, instead of failing with `undeclared reference`: `records == null` is `true` and `records.truncated != true` is `true` when there is no `records`. `!` is not a zero-value operator, so `!records.truncated` is `null`, exactly as when `records` is present and `null`; write `records.truncated != true` for a boolean. Comprehension variables, functions, namespaces and types are never treated as missing variables, and a `Strict` template keeps the `undeclared reference` error.

---

## matchQuery

`matchQuery` matches a given resource against a search query.

```
matchQuery(r, s)
// r = resource
// s = search query

matchQuery(.config, "type=Kubernetes::Pod")
matchQuery(.config, "type=Kubernetes::Pod tags.cluster=homelab")
```

---

## labels

### matchLabel

`matchLabel` matches a map's key against one or more patterns. Useful for matching Kubernetes labels.

```
matchLabel(labels, key, patterns)
// labels  = map of labels
// key     = the label key to check
// patterns = comma-separated patterns to match against
```

**Pattern Syntax:**
- Use `*` for wildcards (e.g., `us-*` matches `us-east-1`, `us-west-2`)
- Use `!` for exclusion (e.g., `!production` matches any value except `production`)
- Use `!*` to match when the label doesn't exist
- Multiple patterns are evaluated as OR conditions

```
matchLabel(config.labels, "region", "us-*")        // true if region starts with "us-"
matchLabel(config.labels, "env", "prod,staging")   // true if env is "prod" OR "staging"
matchLabel(config.labels, "env", "!production")    // true if env is NOT "production"
matchLabel(config.labels, "optional", "!*")        // true if "optional" label doesn't exist
matchLabel(config.tags, "cluster", "*-prod,*-staging")
```

---

## aws

### aws.arnToMap

Takes in an AWS ARN, parses it, and returns a map.

```
aws.arnToMap("arn:aws:sns:eu-west-1:123:MMS-Topic")
// map[string]string{
//   "service": string,
//   "region": string,
//   "account": string,
//   "resource": string,
// }
```

### aws.fromAWSMap

`aws.fromAWSMap` takes a list of `map[string]string` and merges them into a single map. The input map has the field "Name".

```
aws.fromAWSMap(x).hello == "world"  // true
// Where x = [
//   { Name: 'hello', Value: 'world' },
//   { Name: 'John', Value: 'Doe' },
// ]
```

---

## base64

### base64.encode

Encodes the given byte slice to a Base64 encoded string.

```
base64.encode("hello") // "aGVsbG8="
```

### base64.decode

Decodes the given base64 encoded string back to its original form.

```
base64.decode("aGVsbG8=") // b'hello'
```

### base64.encodeUrl

Encodes bytes to a base64url string (the URL- and filename-safe alphabet, `-` and `_` instead of `+` and `/`), with padding.

```
base64.encodeUrl(b"hello")          // "aGVsbG8="
base64.encodeUrl(b"\xff\xff\xff")   // "____"
```

### base64.decodeUrl

Decodes a base64url string, padded or not, to bytes. A string that is not base64url is an error.

```
base64.decodeUrl("aGVsbG8")   // b'hello'
base64.decodeUrl("____")      // b'\xff\xff\xff'
```

---

## collections

### .keys

Returns a list of keys from a map.

```
{"first": "John", "last": "Doe"}.keys()   // ["first", "last"]
```

### .merge

Merges a second map into the first.

```
{"first": "John"}.merge({"last": "Doe"})  // {"first": "John", "last": "Doe"}
```

### .omit

Removes a list of keys from a map.

```
{"first": "John", "last": "Doe"}.omit(["first"])  // {"last": "Doe"}
```

### .sort

Returns a sorted list.

```
[3, 2, 1].sort()           // [1, 2, 3]
['c', 'b', 'a'].sort()     // ['a', 'b', 'c']
```

### .distinct

Returns a new list with duplicate elements removed.

```
[1, 2, 2, 3, 3, 3].distinct()          // [1, 2, 3]
["a", "b", "a", "c"].distinct()        // ["a", "b", "c"]
```

### .flatten

Recursively flattens nested lists.

```
[[1, 2], [3, 4]].flatten()     // [1, 2, 3, 4]
[1, [2, [3, 4]]].flatten()     // [1, 2, 3, 4]
```

### .reverse

Returns a new list with elements in reverse order.

```
[1, 2, 3, 4].reverse()         // [4, 3, 2, 1]
["a", "b", "c"].reverse()      // ["c", "b", "a"]
```

### range

Generates a list of integers.

```
range(5)          // [0, 1, 2, 3, 4]
range(2, 5)       // [2, 3, 4]
range(0, 10, 2)   // [0, 2, 4, 6, 8]
```

### .uniq

Returns a list of unique items.

```
[1,2,3,3,3].uniq().sum()     // 10 (note: .sum() not available, illustrative)
["a", "b", "b"].uniq()       // ["a", "b"]
```

### .values

Returns a list of values from a map.

```
{'a': 1, 'b': 2}.values()    // [1, 2]
```

### keyValToMap

Converts a string in `key=value,key2=value2` format into a map.

```
keyValToMap("a=b,c=d")                      // {"a": "b", "c": "d"}
keyValToMap("env=prod,region=us-east-1")    // {"env": "prod", "region": "us-east-1"}
```

### mapToKeyVal

Converts a map into a string in `key=value,key2=value2` format.

```
{"a": "b", "c": "d"}.mapToKeyVal()         // "a=b,c=d"
```

### all

Tests whether a predicate holds for **all** elements of a list or keys of a map.

```
[1, 2, 3].all(e, e > 0)                                         // true
{"a": "apple", "b": "banana"}.all(k, k.startsWith("a"))         // false
```

### exists

Checks if there is at least one element in a list that satisfies a condition.

```
[1, 2, 3].exists(e, e == 2)     // true
```

### exists_one

Checks if there is exactly one element in a list that satisfies a condition.

```
[1, 2, 3].exists_one(e, e > 1)  // false
[1, 2, 3].exists_one(e, e == 2) // true
```

### filter

Creates a new list containing only elements that satisfy a condition.

```
[1, 2, 3, 4].filter(e, e > 2)   // [3, 4]
```

### fold

Combines all elements of a collection using a binary function.

```
// For lists:
[1, 2, 3].fold(e, acc, acc + e)   // 6

// For maps:
{"a": "apple", "b": "banana"}.fold(k, v, acc, acc + v)   // "applebanana"

// Build a map from a list of key/value objects:
dyn(tags).fold(tag, acc, merge(acc, {tag.key: tag.value}))
```

When folding a variable declared as `any`, wrap it with `dyn(...)` so CEL can use it as a comprehension range. The `merge(left, right)` helper returns a map containing all keys from both maps; values from `right` replace values from `left` on duplicate keys.

### has

Tests whether a field is available in a message or map.

```
has(person.name)    // true if 'name' is present, false otherwise
```

### in

Membership test operator.

```
"apple" in ["apple", "banana"]    // true
3 in [1, 2, 4]                    // false
```

### map

Creates a new list by transforming each element.

```
[1, 2, 3].map(e, e * 2)           // [2, 4, 6]
[1, 2, 3].map(x, x > 1, x + 1)   // [3, 4]
```

### or

If the left-hand side is none-type, return the right-hand side optional value.

```
obj.?field.or(m[?key])
l[?index].or(obj.?field.subfield).or(obj.?other)
```

### orValue

Returns the value if present, otherwise returns a default.

```
{'a': 'x', 'b': 'y', 'c': 'z'}.?c.orValue('empty')   // "z"
{'a': 'x', 'b': 'y'}.?c.orValue('empty')              // "empty"
[1, 2, 3][?2].orValue(5)                               // 3
[1, 2][?2].orValue(5)                                  // 5
```

### size

Returns the number of elements in a collection or characters in a string.

```
"apple".size()                      // 5
b"abc".size()                       // 3
["apple", "banana", "cherry"].size() // 3
{"a": 1, "b": 2}.size()             // 2
```

### slice

Returns a new sub-list using the given indices.

```
[1, 2, 3, 4].slice(1, 3)    // [2, 3]
[1, 2, 3, 4].slice(2, 4)    // [3, 4]
```

### .percentile

Returns the nearest-rank percentile `q` of a list of ints and/or doubles as a double: the sample at `sorted[max(ceil(q/100*n)-1, 0)]`. `q` must be in (0, 100]. An empty list, a non-numeric sample (including a bool), a NaN or infinite sample, or a `q` outside (0, 100] is an error.

```
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].percentile(90)   // 9.0
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].percentile(95)   // 10.0
[3, 2.5, 1].percentile(50)                       // 2.5
```

### .stats

Summarizes a list of ints and/or doubles as `{min, avg, max, p50, p90, p95, p99, samples}`. `samples` is an int and the rest are doubles. The percentiles use the same nearest-rank rule as `.percentile`, and the same inputs are errors.

```
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].stats()
// {"min": 1.0, "avg": 5.5, "max": 10.0, "p50": 5.0, "p90": 9.0, "p95": 10.0, "p99": 10.0, "samples": 10}
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].stats().p90      // 9.0
```

### .sum

Returns the sum of a list of ints, uints, doubles or durations; an empty list sums to `0`. A list of decimal strings is summed exactly and returns a string, and any element that is not a plain decimal is an error.

```
[1, 2, 3].sum()                              // 6
[duration("1m"), duration("1s")].sum()       // duration("61s")
["1.10", "2.25"].sum()                       // "3.35"
```

### .min

Returns the smallest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.

```
[1, 5, 3].min()        // 1
["b", "a"].min()       // "a"
```

### .max

Returns the largest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.

```
[1, 5, 3].max()        // 5
```

### .isSorted

Returns whether a list of comparable values is in ascending order; equal neighbours count as sorted, and an empty or one-element list is sorted.

```
[1, 2, 2, 3].isSorted()   // true
[3, 1].isSorted()         // false
```

### .hasAll

Returns whether the target list contains every element of the argument list, i.e. the target is a superset of the argument. An empty argument list returns `true`.

```
[1, 2, 3, 4].hasAll([2, 3])   // true
[1, 2, 3].hasAll([2, 4])      // false
```

### .hasAny

Returns whether the target list shares at least one element with the argument list. If either list is empty the result is `false`.

```
[1, 2, 3].hasAny([3, 4])   // true
[1].hasAny([])             // false
```

### .hasOnly

Returns whether every element of the target list is in the argument list, i.e. the target is a subset of the argument. An empty target list returns `true`.

```
[1, 1, 2].hasOnly([1, 2, 3])   // true
[1, 4].hasOnly([1, 2])         // false
```

### .hasExactly

Returns whether the two lists hold the same set of elements; duplicates and list size are ignored.

```
[1].hasExactly([1, 1])            // true
[1, 2, 3].hasExactly([3, 2, 1])   // true
[1, 2].hasExactly([1])            // false
```

### lists.range

Returns the list of ints from `0` up to, but not including, its argument. A negative size is an error.

```
lists.range(4)    // [0, 1, 2, 3]
lists.range(0)    // []
```

### .first

Returns the first element of a list, or the value under the lexicographically smallest key of a map. Callable as `first(x)` or `x.first()`; an empty list or map, `null`, an empty optional or any other value returns `null`.

```
[1, 2, 3].first()            // 1
first({"b": 2, "a": 1})      // 1
[].first()                   // null
```

### .last

Returns the last element of a list, or the value under the lexicographically largest key of a map. Callable as `last(x)` or `x.last()`; an empty list or map, `null`, an empty optional or any other value returns `null`.

```
[1, 2, 3].last()             // 3
last({"b": 2, "a": 1})       // 2
```

### coalesce

Returns the first of its one to five arguments that is not `null`, an empty string, an empty list, an empty map or an empty optional; optionals are unwrapped. Returns `null` when every argument is empty.

```
coalesce("", null, "x")     // "x"
coalesce([], {}, 0)         // 0
coalesce(obj.?name, "unknown")
```

### .one

Returns the only element of a list, and is an error unless the list has exactly one element.

```
[5].one()                                  // 5
[5, 6].one()                               // error: one requires exactly one row, got 2
rows.filter(r, r.id == "a").one()
```

### .pick

Returns a map holding only the entries of a map whose keys are in the given list (the inverse of `.omit`).

```
{"a": 1, "b": 2, "c": 3}.pick(["a", "c"])   // {"a": 1, "c": 3}
```

### .sortBy

Sorts a list by a key computed for each element: `list.sortBy(x, <key expression>)`. The keys must be comparable values of one type. The single-argument form `list.sortBy("field")` is also declared, but currently fails for every list with "expected an array or slice".

```
[{"n": "b"}, {"n": "a"}].sortBy(x, x.n)   // [{"n": "a"}, {"n": "b"}]
```

### Dict

Builds a map from a list of alternating keys and values; keys are converted to strings, and an odd trailing key maps to `""`.

```
Dict(["a", 1, "b", "x"])   // {"a": 1, "b": "x"}
Dict(["a", 1, "b"])        // {"a": 1, "b": ""}
```

### Append

Declared as `Append(value, list)` to return a new list with `value` added at the end, but it currently fails for every CEL list with "expected an array or slice". Use `list + [value]` instead.

```
[1, 2] + [3]   // [1, 2, 3]
```

### Prepend

Declared as `Prepend(value, list)` to return a new list with `value` added at the start, but it currently fails for every CEL list with "expected an array or slice". Use `[value] + list` instead.

```
[0] + [1, 2]   // [0, 1, 2]
```

---

## sets

### sets.contains

Returns whether the first list contains all elements of the second list.

```
sets.contains([], [])               // true
sets.contains([], [1])              // false
sets.contains([1, 2, 3, 4], [2, 3]) // true
```

### sets.equivalent

Returns whether two lists are set-equivalent.

```
sets.equivalent([], [])             // true
sets.equivalent([1], [1, 1])        // true
sets.equivalent([1, 2, 3], [3u, 2.0, 1]) // true
```

### sets.intersects

Returns whether the two lists share at least one common element.

```
sets.intersects([1], [])            // false
sets.intersects([1], [1, 2])        // true
```

---

## csv

### CSV

Converts a CSV formatted array into a two-dimensional array.

```
CSV(["Alice,30", "Bob,31"])[0][0]   // "Alice"
```

### data.CSVByRow

Parses CSV into a list of rows, each a map from column name to cell string. The argument is a list: `[csv]` takes the column names from the first line, `[delim, csv]` also sets a one-character delimiter, `[header, csv]` names the columns with a comma-separated header (`""` names them `A`, `B`, …), and `[delim, header, csv]` sets both.

```
data.CSVByRow(["name,age\nAlice,30\nBob,31"])   // [{"name": "Alice", "age": "30"}, {"name": "Bob", "age": "31"}]
data.CSVByRow([";", "name;age\nAlice;30"])      // [{"name": "Alice", "age": "30"}]
data.CSVByRow(["", "Alice,30"])                 // [{"A": "Alice", "B": "30"}]
```

### data.CSVByColumn

Parses CSV into a map from column name to the list of that column's cells. It takes the same list argument as `data.CSVByRow`.

```
data.CSVByColumn(["name,age\nAlice,30\nBob,31"])   // {"name": ["Alice", "Bob"], "age": ["30", "31"]}
```

### toCSV

Renders a two-dimensional array of rows as RFC 4180 CSV with CRLF line endings. The argument is a list: `[rows]` uses `,`, `[delim, rows]` uses a one-character delimiter. The rows must come from the input data; a list of lists written in the expression is refused with "must be a two-dimensional array".

```
toCSV([rows])          // "a,b\r\nc,d\r\n"  where rows = [["a", "b"], ["c", "d"]]
toCSV([";", rows])     // "a;b\r\nc;d\r\n"
```

---

## crypto

Each hash takes a string (another value is hashed by its string form). The plain functions return the digest as lowercase hex; the `…Bytes` variants return the raw digest as bytes.

### crypto.SHA1

Returns the SHA-1 digest of its argument as a hex string. SHA-1 is broken for security purposes; use it only for checksums and identifiers.

```
crypto.SHA1("hello")    // "aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d"
```

### crypto.SHA224

Returns the SHA-224 digest of its argument as a hex string.

```
crypto.SHA224("hello")  // "ea09ae9cc6768c50fcee903ed054556e5bfc8347907f12598aa24193"
```

### crypto.SHA256

Returns the SHA-256 digest of its argument as a hex string.

```
crypto.SHA256("hello")  // "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
```

### crypto.SHA384

Returns the SHA-384 digest of its argument as a hex string.

```
crypto.SHA384("hello")  // "59e1748777448c69de6b800d7a33bbfb9ff1b463e44354c3553bcdb9c666fa90125a3c79f90397bdf5f6a13de828684f"
```

### crypto.SHA512

Returns the SHA-512 digest of its argument as a hex string.

```
crypto.SHA512("hello")  // "9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca72323c3d99ba5c11d7c7acc6e14b8c5da0c4663475c2e5c3adef46f73bcdec043"
```

### crypto.SHA512_224

Returns the SHA-512/224 digest of its argument as a hex string.

```
crypto.SHA512_224("hello")  // "fe8509ed1fb7dcefc27e6ac1a80eddbec4cb3d2c6fe565244374061c"
```

### crypto.SHA512_256

Returns the SHA-512/256 digest of its argument as a hex string.

```
crypto.SHA512_256("hello")  // "e30d87cfa2a75db545eac4d61baf970366a8357c7f72fa95b52d0accb698f13a"
```

### crypto.SHA1Bytes

Returns the SHA-1 digest of its argument as bytes.

```
base64.encode(crypto.SHA1Bytes("hello"))
```

### crypto.SHA224Bytes

Returns the SHA-224 digest of its argument as bytes.

```
crypto.SHA224Bytes("hello").size()   // 28
```

### crypto.SHA256Bytes

Returns the SHA-256 digest of its argument as bytes.

```
base64.encode(crypto.SHA256Bytes("hello"))   // "LPJNul+wow4m6DsqxbninhsWHlwfp0JecwQzYpOLmCQ="
```

### crypto.SHA384Bytes

Returns the SHA-384 digest of its argument as bytes.

```
crypto.SHA384Bytes("hello").size()   // 48
```

### crypto.SHA512Bytes

Returns the SHA-512 digest of its argument as bytes.

```
crypto.SHA512Bytes("hello").size()   // 64
```

### crypto.SHA512_224Bytes

Returns the SHA-512/224 digest of its argument as bytes.

```
crypto.SHA512_224Bytes("hello").size()   // 28
```

### crypto.SHA512_256Bytes

Returns the SHA-512/256 digest of its argument as bytes.

```
crypto.SHA512_256Bytes("hello").size()   // 32
```

---

## dates

### timestamp

Represents a point in time.

```
timestamp("2023-01-01T00:00:00Z")
timestamp("2023-07-04T12:00:00Z")
```

### .getDate

Extracts the date part from a timestamp.

```
"2023-01-01T12:34:56Z".getDate()    // "2023-01-01"
```

### Date Part Accessors

| Function | Description | Range |
|---|---|---|
| `<date>.getDayOfMonth()` | Day of the month | 1–31 |
| `<date>.getDayOfWeek()` | Day of the week (Sunday=0) | 0–6 |
| `<date>.getDayOfYear()` | Day of the year | 1–366 |
| `<date>.getFullYear()` | Full 4-digit year | |
| `<date>.getHours()` | Hour | 0–23 |
| `<date>.getMilliseconds()` | Milliseconds | 0–999 |
| `<date>.getMinutes()` | Minutes | 0–59 |
| `<date>.getMonth()` | Month (January=0) | 0–11 |
| `<date>.getSeconds()` | Seconds | 0–59 |

### .format

Renders a timestamp in UTC: RFC3339 with no argument, otherwise the given Go layout, optionally in a named IANA zone. `string(timestamp)` keeps the zone the value was made in, so `string(time.Now())` renders in the host's zone; `format()` does not. An empty layout or an unknown zone is an error. Named zones need a zoneinfo database: `ceval` and the playground embed one, while a program using gomplate as a library must import `time/tzdata` if its host may not have one.

```
timestamp("2026-12-16T10:00:42+02:00").format()                         // "2026-12-16T08:00:42Z"
timestamp("2026-12-16T10:00:42+02:00").format("2006-01-02 15:04")       // "2026-12-16 08:00"
timestamp("2026-12-16T08:00:42Z").format("15:04 MST", "Africa/Harare")  // "10:00 CAT"
```

### .utc

Returns the same instant in UTC, so `string()` renders it with a `Z` suffix.

```
string(time.Now().utc())                                   // "2026-12-21T12:04:44.123Z"
string(timestamp("2026-12-16T10:00:42+02:00").utc())       // "2026-12-16T08:00:42Z"
```

### .truncate

Rounds a timestamp down to a multiple of a positive duration, in UTC.

```
time.Now().truncate(duration("1m")).format()                                // "2026-12-21T12:04:00Z"
timestamp("2026-12-16T10:07:42+02:00").truncate(duration("5m")).format()    // "2026-12-16T08:05:00Z"
```

### duration

Parses a string into a duration.

```
duration("5h")    // 5 hours
duration("30m")   // 30 minutes
duration("7d")    // 7 days
```

### time.ZoneName

Returns the name of the local system's time zone.

```
time.ZoneName()   // "PST"
```

### time.ZoneOffset

Returns the offset of the local system's time zone in minutes.

```
time.ZoneOffset()   // -480 (for PST)
```

### time.Parse

Parses a string into a time object using a specified layout.

```
time.Parse("2006-01-02", "2023-09-26")
time.Parse("02-01-2006", "26-09-2023")
time.Parse("15:04 02-01-2006", "14:30 26-09-2023")
```

### time.ParseLocal

Parses a string into a time object using the local time zone.

```
time.ParseLocal("2006-01-02 15:04", "2023-09-26 14:30")
```

### time.ParseInLocation

Parses a string into a time object for a specific time zone.

```
time.ParseInLocation("2006-01-02", "America/New_York", "2023-09-26")
time.ParseInLocation("02-01-2006", "Europe/London", "26-09-2023")
time.ParseInLocation("15:04 02-01-2006", "Asia/Tokyo", "14:30 26-09-2023")
```

### time.Now

Returns the current time.

```
time.Now()
```

### time.ParseDuration

Parses a string into a duration with support for days.

```
time.ParseDuration("1h30m")    // 1 hour 30 minutes
time.ParseDuration("7d")       // 7 days
time.ParseDuration("30d12h")   // 30 days and 12 hours
time.ParseDuration("-2h45m")   // negative duration
```

### time.Since

Calculates the duration elapsed since a given time.

```
time.Since(time.Parse("2006-01-02", "2023-09-26"))
time.Since(time.Now())    // very small duration
```

### time.Until

Calculates the duration remaining until a specified future time.

```
time.Until(time.Parse("2006-01-02", "2023-10-01"))
```

### time.ParseDateTime

Parses a date-time string in any of the common forms and returns a timestamp, or `null` when none applies. It accepts datemath (`now-1h`, `now/d`), Unix seconds (10 digits) and milliseconds (13 digits), RFC 3339 with or without fractional seconds or a zone, an ISO date, and `2006-01-02 15:04:05` with optional fractional seconds or a zone abbreviation.

```
time.ParseDateTime("2023-11-14T22:13:20Z")   // 2023-11-14T22:13:20Z
time.ParseDateTime("2023-11-14")             // 2023-11-14T00:00:00Z
time.ParseDateTime("1700000000")             // 2023-11-14T22:13:20Z, in the local zone
time.ParseDateTime("now-1h")                 // one hour ago
time.ParseDateTime("garbage")                // null
```

### time.InTimeRange

Returns whether the time of day of a timestamp (or RFC 3339 string) lies within `[start, end]`, both inclusive. `start` and `end` are `"HH:MM"` or `"HH:MM:SS"`; the time of day is read in the value's own offset, and the range does not wrap past midnight.

```
time.InTimeRange("2023-11-14T10:30:00Z", "09:00", "17:00")              // true
time.InTimeRange(timestamp("2023-11-14T18:00:00Z"), "09:00", "17:00")   // false
```

### in_business_hours

Returns whether a date-time string falls within business hours: the `business_hours` property's intervals, by default Monday to Friday 09:00–17:00. Returns `null` when the property configures no intervals, and is an error when the string cannot be parsed as a time.

```
in_business_hours("2023-11-14T10:30:00Z")   // true  (a Tuesday)
in_business_hours("2023-11-18T10:30:00Z")   // false (a Saturday)
```

### date

Returns the calendar day of a timestamp or RFC 3339 string as `YYYY-MM-DD`, in UTC. Callable as `date(x)` or `x.date()`; any other string or type is an error.

```
date(timestamp("2023-11-14T10:00:00Z"))   // "2023-11-14"
date("2023-11-14T23:30:00-02:00")         // "2023-11-15"
"2023-11-14T10:00:00Z".date()             // "2023-11-14"
```

### Age

Returns the duration elapsed since an RFC 3339 timestamp string; a number is read as a duration in nanoseconds instead. An unparseable string is an error. `age` is an alias.

```
Age("2020-01-01T00:00:00Z") > duration("24h")   // true
Age(90)                                         // duration("90ns")
```

### age

Alias of `Age`: the duration elapsed since an RFC 3339 timestamp string, or a number of nanoseconds as a duration.

```
age("2020-01-01T00:00:00Z") > duration("24h")   // true
```

### HumanDuration

Formats a duration compactly: whole days as `d` and weeks as `w` past a day, sub-second values in `ms`/`µs`/`ns`, and zero units dropped. A non-duration argument returns `""`. Dropping zero units also currently eats a trailing `0` of a unit (`duration("90m")` renders `1h3`), so check values ending in `10s`, `30m` and similar.

```
HumanDuration(duration("2h5m"))   // "2h5m"
HumanDuration(duration("49h"))    // "2d1h"
```

### time.Nanosecond

Returns a duration of the given number of nanoseconds.

```
time.Nanosecond(7)   // duration("7ns")
```

### time.Microsecond

Returns a duration of the given number of microseconds.

```
time.Microsecond(3)   // duration("3us")
```

### time.Millisecond

Returns a duration of the given number of milliseconds.

```
time.Millisecond(250)   // duration("250ms")
```

### time.Second

Returns a duration of the given number of seconds.

```
time.Second(5)   // duration("5s")
```

### time.Minute

Returns a duration of the given number of minutes.

```
time.Minute(30)   // duration("30m")
```

### time.Hour

Returns a duration of the given number of hours.

```
time.Hour(2) == duration("2h")   // true
```

### time.Unix

Declared to convert seconds since the Unix epoch to a time, but in CEL it currently returns a two-element list `[time, error]` whose time is always the epoch (`1970-01-01T00:00:00Z` in the local zone), whatever the argument. Use `time.ParseDateTime` with a Unix-seconds string instead.

```
time.ParseDateTime("1700000000")   // 2023-11-14T22:13:20Z
```

---

## encode

### urlencode

Encodes a string as URL-encoded.

```
urlencode("hello world ?")    // "hello+world+%3F"
```

### urldecode

Decodes a URL-encoded string.

```
urldecode("hello+world+%3F")  // "hello world ?"
```

---

## filepath

### filepath.Base

Returns the last element of path.

```
filepath.Base("/home/user/projects/gencel")   // "gencel"
```

### filepath.Clean

Returns the shortest path equivalent by lexical processing.

```
filepath.Clean("/foo/bar/../baz")    // "/foo/baz"
```

### filepath.Dir

Returns all but the last element of path (the directory).

```
filepath.Dir("/home/user/projects/gencel")   // "/home/user/projects"
```

### filepath.Ext

Returns the file name extension.

```
filepath.Ext("/opt/image.jpg")    // ".jpg"
```

### filepath.IsAbs

Reports whether the path is absolute.

```
filepath.IsAbs("/home/user/projects/gencel")   // true
filepath.IsAbs("projects/gencel")              // false
```

### filepath.Join

Joins path elements into a single path.

```
filepath.Join(["/home/user", "projects", "gencel"])   // "/home/user/projects/gencel"
```

### filepath.Match

Reports whether a name matches the shell file name pattern.

```
filepath.Match("*.txt", "foo.json")   // false
filepath.Match("*.txt", "foo.txt")    // true
```

### filepath.Rel

Returns a relative path from basepath to targpath.

```
filepath.Rel("/foo/bar", "/foo/bar/baz")   // "baz"
```

### filepath.Split

Splits path into directory and file name components.

```
filepath.Split("/foo/bar/baz")   // ["/foo/bar/" "baz"]
```

### filepath.FromSlash

Returns the path with each `/` replaced by the operating system's separator; on Linux and macOS the path is unchanged.

```
filepath.FromSlash("a/b")   // "a/b" (on Windows "a\\b")
```

### filepath.ToSlash

Returns the path with each operating-system separator replaced by `/`; on Linux and macOS the path is unchanged.

```
filepath.ToSlash("a/b")     // "a/b" (on Windows "a\\b" also gives "a/b")
```

### filepath.VolumeName

Returns the leading volume name of a Windows path (`C:` or `\\host\share`), and `""` on other operating systems.

```
filepath.VolumeName("/a/b")   // ""
```

---

## JSON

### .JSON

Parses a string into an object.

```
'{"name": "Alice", "age": 30}'.JSON()
```

### .JSONArray

Parses a string into an array.

```
'[{"name": "Alice"}, {"name": "Bob"}]'.JSONArray()
```

### .toJSON

Converts an object into a JSON formatted string.

```
[{ name: "John" }].toJSON()      // '[{"name":"John"}]'
{'name': 'John'}.toJSON()        // '{"name":"John"}'
1.toJSON()                       // "1"
```

### .toJSONPretty

Converts data into a JSON string with indentation.

```
{'name': 'aditya'}.toJSONPretty('\t')
// {
//   "name": "aditya"
// }
```

### jmespath

Evaluates a [JMESPath](https://jmespath.org/) expression against an object.

```
jmespath("city", { name: "John", age: 30, city: "NY" })   // "NY"
```

### jsonpath

Evaluates a [JSONPath](https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base) expression against an object.

```
jsonpath("$.name", { name: "John", age: 30 })                 // "John"
jsonpath("$.items[0]", { items: ["apple", "banana"] })         // "apple"
jsonpath("$.addresses[-1:].city", { addresses: [{city:"NYC"},{city:"SF"}] }) // "SF"
jsonpath("$.user.email", '{"user": {"email": "john@example.com"}}')  // "john@example.com"
```

### jq

Applies a jq expression to filter or transform data.

```
jq(".name", { name: "John", age: 30 })                 // "John"
jq("{name, age}", { name: "John", age: 30, city: "NY" }) // {"name":"John","age":30}
jq(".[] | select(.age > 25)", [{ name: "John", age: 30 }, { name: "Jane", age: 25 }])
// [{"name": "John", "age": 30}]
```

### xpath

Evaluates an XPath expression against an XML string and returns the text content of every matching node as a list of strings. Malformed XML or an invalid expression is an error; use `.first()` for a single value.

```
xpath("//b", "<a><b>1</b><b>2</b></a>")           // ["1", "2"]
xpath("//b", "<a><b>1</b><b>2</b></a>").first()   // "1"
```

### xpathUpdate

Replaces the value of each element, attribute, or text node selected by an XPath expression and returns the XML. The replacement is escaped as literal text. Updating an element replaces its children. Invalid XML, invalid XPath, an empty selection, or an unsupported node type returns an error.

```
xpathUpdate("//id", "<order><id>old</id></order>", "new")   // "<order><id>new</id></order>"
xpathUpdate("//item/@id", '<item id="old"/>', "new")        // '<item id="new"/>'
```

### json.encode

Encodes a CEL value as a compact JSON string.

```
json.encode({"a": [1, "x"]})   // '{"a":[1,"x"]}'
```

### json.parse

Parses a JSON string into an optional value: `optional.of(value)` on success, `optional.none()` when the string is not valid JSON. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.

```
json.parse('{"a": 1}').value()     // {"a": 1}
json.parse('123', int).value()     // 123
json.parse('{bad').hasValue()      // false
```

---

## yaml and toml

### YAML

Parses a YAML string whose top level is a mapping into a map. Invalid YAML is an error.

```
YAML("a: 1\nb: [x, y]")   // {"a": 1, "b": ["x", "y"]}
```

### YAMLArray

Parses a YAML string whose top level is a sequence into a list. Invalid YAML is an error.

```
YAMLArray("- a\n- b")   // ["a", "b"]
```

### toYAML

Renders a value as a YAML string. Maps and lists from the input data render faithfully; a list nested inside a map written in the expression currently renders as `adapter: {}`, so prefer `yaml.encode` for values built in CEL.

```
toYAML({"a": 1})   // "a: 1\n"
toYAML([1, 2])     // "- 1\n- 2\n"
```

### yaml.encode

Encodes a CEL value as a YAML string, nested lists and maps included.

```
yaml.encode({"a": 1, "b": ["x"]})   // "a: 1\nb:\n    - x\n"
```

### yaml.parse

Parses a YAML string into an optional value: `optional.of(value)` on success, `optional.none()` when the string is not valid YAML. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.

```
yaml.parse("a: 1").value()   // {"a": 1}
yaml.parse("a: [").hasValue()   // false
```

### TOML

Parses a TOML document into a map. Invalid TOML is an error.

```
TOML("a = 1\n[b]\nc = 'x'")   // {"a": 1, "b": {"c": "x"}}
```

### toTOML

Renders a map from the input data as a TOML document. A map written in the expression is refused ("cannot encode a map with non-string key type"), as is any value that is not a map.

```
toTOML(person)   // 'name = "Ada"\n'  where person = {"name": "Ada"}
```

---

## kubernetes

`k8s.cpuAsMillicores` and `k8s.memoryAsBytes` are always available. The other `k8s.*` functions need `gomplate.Register(kubernetes.Extension())`; see [Optional function groups](README.md#optional-function-groups).

### k8s.cpuAsMillicores

Returns the millicores of a Kubernetes CPU resource string.

```
k8s.cpuAsMillicores("10m")    // 10
k8s.cpuAsMillicores("0.5")    // 500
k8s.cpuAsMillicores("1.234")  // 1234
```

### k8s.getHealth

Retrieves the health status of a Kubernetes resource as a map.

```
k8s.getHealth(pod)        // map with health info
k8s.getHealth(service)
k8s.getHealth(deployment)
```

### k8s.getStatus

Retrieves the status of a Kubernetes resource as a string.

```
k8s.getStatus(pod)         // "Running"
k8s.getStatus(service)     // "Active"
k8s.getStatus(deployment)  // "Deployed"
```

### k8s.getResourcesLimit

Retrieves the CPU or memory limit of a Kubernetes pod.

```
k8s.getResourcesLimit(pod, "cpu")    // 2
k8s.getResourcesLimit(pod, "memory") // 200
```

### k8s.getResourcesRequests

Retrieves the CPU or memory requests of a Kubernetes pod.

```
k8s.getResourcesRequests(pod, "cpu")    // 2
k8s.getResourcesRequests(pod, "memory") // 200
```

### k8s.isHealthy

Determines if a Kubernetes resource is healthy.

```
k8s.isHealthy(pod)        // true
k8s.isHealthy(service)    // false
k8s.isHealthy(deployment) // true
```

### k8s.is_healthy

Checks whether a resource is healthy. This is an alias for `k8s.isHealthy(pod)`.

### k8s.isReady

Reports the readiness flag from the Kubernetes health assessment. For example, `k8s.isReady(pod)` returns a boolean.

### k8s.neat

Removes generated fields and defaults from a serialized Kubernetes manifest. Use `k8s.neat(manifest)` to retain the format or `k8s.neat(manifest, "yaml")` to select the output format.

### k8s.labels

Returns a map of all labels for a Kubernetes object. The namespace is included for namespaced objects, and labels ending with `-hash` are excluded.

```
k8s.labels(pod)   // {"namespace": "kube-system", "app": "kube-dns"}
```

### k8s.memoryAsBytes

Converts a memory string to bytes.

```
k8s.memoryAsBytes("10Ki")      // 10240
k8s.memoryAsBytes("1.234Gi")   // 1324997410
```

### k8s.nodeProperties

Returns a map of node properties (CPU, memory, ephemeral-storage, zone).

```
k8s.nodeProperties(node)
// {"cpu": 2, "memory": 200, "ephemeral-storage": 100000, "zone": "us-east-1a"}
```

### k8s.podProperties

Returns a map of pod properties (image, cpu, memory, node, created-at, namespace).

```
k8s.podProperties(pod)
// {"image": "postgres:14", "node": "saka", ...}
```

---

## math

### math.Add

Sums a list of numbers.

```
math.Add([1, 2, 3, 4, 5])   // 15
```

### math.Sub

Subtracts the second number from the first.

```
math.Sub(5, 4)   // 1
```

### math.Mul

Returns the product of a list of numbers.

```
math.Mul([1, 2, 3, 4, 5])   // 120
```

### math.Div

Divides the first number by the second.

```
math.Div(4, 2)   // 2
```

### math.Rem

Returns the remainder of dividing the first number by the second.

```
math.Rem(4, 3)   // 1
```

### math.Pow

Returns the result of raising the first number to the power of the second.

```
math.Pow(4, 2)   // 16
```

### math.Seq

Generates a sequence of numbers.

```
math.Seq([1, 5])        // [1, 2, 3, 4, 5]
math.Seq([1, 6, 2])     // [1, 3, 5]
```

### math.Abs

Returns the absolute value of a number.

```
math.Abs(-1)    // 1
```

### math.greatest

Returns the greatest value in a list.

```
math.greatest([1, 2, 3, 4, 5])   // 5
```

### math.least

Returns the least value in a list.

```
math.least([1, 2, 3, 4, 5])   // 1
```

### math.Ceil

Returns the smallest integer greater than or equal to the input.

```
math.Ceil(2.3)   // 3
```

### math.Floor

Returns the largest integer less than or equal to the input.

```
math.Floor(2.3)   // 2
```

### math.Round

Returns the nearest integer to the input.

```
math.Round(2.3)   // 2
math.Round(2.7)   // 3
math.Round(2.5)   // 3
```

### math.Trunc

Returns the integer part of a float, truncating towards zero.

```
math.Trunc(2.7)    // 2
math.Trunc(-2.7)   // -2
```

### math.Sign

Returns the sign of a number: -1, 0, or 1.

```
math.Sign(-5)   // -1
math.Sign(0)    // 0
math.Sign(5)    // 1
```

### math.Sqrt

Returns the square root of a number.

```
math.Sqrt(16)   // 4
math.Sqrt(2)    // 1.4142135623730951
```

### math.IsNaN

Checks if a value is Not-a-Number.

```
math.IsNaN(0.0 / 0.0)   // true
math.IsNaN(5.0)         // false
```

### math.IsInf

Checks if a value is infinite.

```
math.IsInf(1.0 / 0.0)   // true
math.IsInf(5.0)         // false
```

### math.IsFinite

Checks if a value is finite.

```
math.IsFinite(5.0)         // true
math.IsFinite(1.0 / 0.0)   // false
```

### math.containsFloat

Returns whether any element of a list is a double, or a string that parses as a number but not as an integer.

```
math.containsFloat([1, 2.5])     // true
math.containsFloat([1, "2.5"])   // true
math.containsFloat([1, 2])       // false
```

### math.IsInt

Reports whether its argument is an integer or a string that parses as one.

```
type(5) == int   // true
```

### math.IsFloat

Reports whether its argument is a double or a string that parses as a non-integer number.

```
math.containsFloat([2.5])   // true
```

### math.IsNum

Reports whether its argument is an integer or a float (or a string that parses as one).

```
type(2.5) in [int, uint, double]   // true
```

### math.bitOr

Returns the bitwise OR of two ints or two uints.

```
math.bitOr(5, 3)     // 7
math.bitOr(1u, 2u)   // 3u
```

### math.bitAnd

Returns the bitwise AND of two ints or two uints.

```
math.bitAnd(5, 3)     // 1
math.bitAnd(3u, 2u)   // 2u
```

### math.bitXor

Returns the bitwise XOR of two ints or two uints.

```
math.bitXor(5, 3)     // 6
math.bitXor(3u, 5u)   // 6u
```

### math.bitNot

Returns the bitwise NOT (ones' complement) of an int or uint.

```
math.bitNot(5)    // -6
math.bitNot(0u)   // 18446744073709551615u
```

### math.bitShiftLeft

Shifts an int or uint left by an int number of bits. A shift of 64 or more returns `0`, and a negative shift is an error.

```
math.bitShiftLeft(5, 1)    // 10
math.bitShiftLeft(1, 64)   // 0
```

### math.bitShiftRight

Shifts an int or uint right by an int number of bits, filling with zeros (the sign is not extended). A shift of 64 or more returns `0`, and a negative shift is an error.

```
math.bitShiftRight(10, 1)   // 5
math.bitShiftRight(-1, 63)  // 1
```

---

## random

### random.ASCII

Generates a random ASCII string of a specified length.

```
random.ASCII(5)
```

### random.Alpha

Generates a random alphabetic string of a specified length.

```
random.Alpha(5)
```

### random.AlphaNum

Generates a random alphanumeric string of a specified length.

```
random.AlphaNum(5)
```

### random.String

Generates a random string of a specified length and optional character set.

```
random.String(5)
random.String(5, ["a", "d"])   // 5 chars between 'a' and 'd'
```

### random.Item

Returns a random item from a list.

```
random.Item(["a", "b", "c"])
```

### random.Number

Returns a random integer within a specified range.

```
random.Number(1, 10)
```

### random.Float

Returns a random float within a specified range.

```
random.Float(1, 10)
```

---

## regexp

### regexp.Find

Finds the first occurrence of a pattern within a string.

```
regexp.Find("llo", "hello")         // "llo"
regexp.Find("\\d+", "abc123def")    // "123"
regexp.Find("xyz", "hello")         // ""
```

### regexp.FindAll

Retrieves all occurrences of a pattern within a string.

```
regexp.FindAll("a.", -1, "banana")    // ["ba", "na", "na"]
regexp.FindAll("\\d", 2, "12345")     // ["1", "2"]
regexp.FindAll("z", -1, "hello")      // []
```

### regexp.Match

Checks if a string matches a regular expression pattern.

```
regexp.Match("^h.llo", "hello")    // true
regexp.Match("^b", "apple")        // false
regexp.Match("\\d+", "abc123")     // true
```

### regexp.QuoteMeta

Quotes all regular expression metacharacters in a string.

```
regexp.QuoteMeta("a.b")     // "a\\.b"
regexp.QuoteMeta("abc")     // "abc"
```

### regexp.Replace

Replaces occurrences of a pattern within a string.

```
regexp.Replace("a.", "x", "banana")      // "bxnxna"
regexp.Replace("z", "x", "apple")        // "apple"
regexp.Replace("\\d+", "num", "abc123")  // "abcnum"
```

### regexp.ReplaceLiteral

Replaces occurrences of a substring without regex interpretation.

```
regexp.ReplaceLiteral("apple", "orange", "apple pie")   // "orange pie"
regexp.ReplaceLiteral("a.", "x", "a.b c.d")            // "x b c.d"
```

### regexp.Split

Splits a string into substrings separated by a pattern.

```
regexp.Split("a.", -1, "banana")           // ["", "n", "n"]
regexp.Split("\\s", 2, "apple pie is delicious")  // ["apple", "pie is delicious"]
regexp.Split("z", -1, "hello")             // ["hello"]
```

---

## strings

### .abbrev

Abbreviates a string using ellipses.

```
"Now is the time for all good men".abbrev(5, 20)   // "...s the time for..."
"KubernetesPod".abbrev(1, 5)                       // "Ku..."
"KubernetesPod".abbrev(6)                          // "Kub..."
```

### .camelCase

Converts a string to camelCase format.

```
"hello world".camelCase()               // "HelloWorld"
"hello_world".camelCase()               // "HelloWorld"
"hello beautiful world!".camelCase()    // "HelloBeautifulWorld"
```

### .charAt

Returns the character at the given position.

```
"hello".charAt(4)    // "o"
```

### .contains

Checks if a string contains a given substring.

```
"apple".contains("app")   // true
```

### .endsWith

Determines if a string ends with a specified substring.

```
"hello".endsWith("lo")   // true
```

### .format

Creates a new string with printf-style substitutions.

```
"this is a string: %s\nand an integer: %d".format(["str", 42])
// "this is a string: str\nand an integer: 42"
```

### .indent

Indents each line of a string by the specified width and prefix.

```
"hello world".indent(4, "-")   // "----hello world"
```

### .indexOf

Returns the integer index of the first occurrence of a substring.

```
"hello mellow".indexOf("")        // 0
"hello mellow".indexOf("ello")    // 1
"hello mellow".indexOf("jello")   // -1
"hello mellow".indexOf("", 2)     // 2
```

### .join

Concatenates elements of a string list.

```
["hello", "mellow"].join()      // "hellomellow"
["hello", "mellow"].join(" ")   // "hello mellow"
[].join("/")                    // ""
```

### .kebabCase

Converts a string to kebab-case format.

```
"Hello World".kebabCase()            // "hello-world"
"HelloWorld".kebabCase()             // "hello-world"
"Hello Beautiful World!".kebabCase() // "hello-beautiful-world"
```

### .lastIndexOf

Returns the index of the last occurrence of a substring.

```
"hello mellow".lastIndexOf("")        // 12
"hello mellow".lastIndexOf("ello")    // 7
"hello mellow".lastIndexOf("jello")   // -1
"hello mellow".lastIndexOf("ello", 6) // 1
```

### .lowerAscii

Returns a new string with all ASCII characters lower-cased.

```
"TacoCat".lowerAscii()       // "tacocat"
"TacoCÆt Xii".lowerAscii()   // "tacocÆt xii"
```

### .matches

Determines if a string matches a regular expression pattern.

```
"apple".matches("^a.*e$")                                            // true
"example@email.com".matches("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$") // true
"12345".matches("^\\d+$")                                            // true
```

Built-in CEL regex operations, including `.matches()`, reject regex programs larger than 10,000 instructions. This limit applies to both literal and dynamically supplied patterns. It does not apply to gomplate's separate `regexp.*` functions.

### .quote

Makes a string safe to print by escaping special characters.

```
strings.quote('single-quote with "double quote"')
// '"single-quote with \"double quote\""'
```

### .repeat

Repeats a string a given number of times.

```
"apple".repeat(3)   // "appleappleapple"
```

### .replace

Replaces occurrences of a substring with a replacement string.

```
"hello hello".replace("he", "we")       // "wello wello"
"hello hello".replace("he", "we", 1)    // "wello hello"
"hello hello".replace("he", "we", 0)    // "hello hello"
```

### .replaceAll

Replaces all occurrences of a substring.

```
"I have an apple".replaceAll("apple", "orange")   // "I have an orange"
```

### .reverse

Returns a string with characters in reverse order.

```
"gums".reverse()          // "smug"
"John Smith".reverse()    // "htimS nhoJ"
```

### .runeCount

Counts the number of runes in a string.

```
"Hello World".runeCount()   // 11
```

### .shellQuote

Quotes a string for safe use as a shell token.

```
"Hello World".shellQuote()        // "'Hello World'"
"Hello$World".shellQuote()        // "'Hello$World'"
```

### .size

Returns the number of characters in a string or elements in a collection.

```
["apple", "banana", "cherry"].size()   // 3
"hello".size()                         // 5
```

### .slug

Converts a string into a URL-friendly slug.

```
"Hello World!".slug()           // "hello-world"
"Hello, World!".slug()          // "hello-world"
"Hello Beautiful World".slug()  // "hello-beautiful-world"
```

### .snakeCase

Converts a string to snake_case format.

```
"Hello World".snakeCase()            // "hello_world"
"HelloWorld".snakeCase()             // "hello_world"
"Hello Beautiful World!".snakeCase() // "hello_beautiful_world"
```

### .sort

Sorts a string alphabetically.

```
"hello".sort()   // "ehllo"
```

### .split

Splits a string by a separator.

```
"hello hello hello".split(" ")       // ["hello", "hello", "hello"]
"hello hello hello".split(" ", 2)    // ["hello", "hello hello"]
"hello hello hello".split(" ", -1)   // ["hello", "hello", "hello"]
```

### .squote

Adds single quotes around a string.

```
"Hello World".squote()   // "'Hello World'"
```

### .startsWith

Determines if a string starts with a specified substring.

```
"hello".startsWith("he")   // true
```

### .substring

Returns a substring given a numeric range.

```
"tacocat".substring(4)     // "cat"
"tacocat".substring(0, 4)  // "taco"
```

### .title

Converts the first character of each word to uppercase.

```
"hello world".title()   // "Hello World"
```

### .trim

Removes leading and trailing whitespace.

```
"  \ttrim\n    ".trim()   // "trim"
```

### .trimPrefix

Removes a prefix from a string.

```
"hello world".trimPrefix("hello ")   // "world"
```

### .trimSuffix

Removes a suffix from a string.

```
"hello world".trimSuffix(" world")   // "hello"
```

### .upperAscii

Returns a new string with all ASCII characters upper-cased.

```
"TacoCat".upperAscii()   // "TACOCAT"
```

### .toUpper

Returns the string with every letter upper-cased, using Unicode case rules (unlike `.upperAscii`). It is a member function only: `x.toUpper()`, not `toUpper(x)`.

```
"Hello World".toUpper()   // "HELLO WORLD"
"straße".toUpper()        // "STRASSE"
```

### .toLower

Returns the string with every letter lower-cased, using Unicode case rules (unlike `.lowerAscii`). It is a member function only.

```
"Hello World".toLower()   // "hello world"
```

### .trimSpace

Returns the string with leading and trailing Unicode white space removed. It is a member function only.

```
"  hi \n".trimSpace()   // "hi"
```

### .wordWrap

Wraps a string at word boundaries so no line exceeds the given width; an optional second argument replaces the `\n` line break.

```
"the quick brown fox".wordWrap(10)           // "the quick\nbrown fox"
"the quick brown fox".wordWrap(10, "<br>")   // "the quick<br>brown fox"
```

### .replaceAllRegex

Replaces every match of a regular expression with a replacement string, in which `$1` or `${name}` expands to a capture group. An invalid pattern is an error.

```
"a1b22c".replaceAllRegex("[0-9]+", "-")          // "a-b-c"
"key=value".replaceAllRegex("(\\w+)=(\\w+)", "$2=$1")   // "value=key"
```

### .splitRegex

Declared to split a string around matches of a regular expression, but it currently returns `null` for every input (it asks for zero substrings). Use `regexp.Split([pattern, s])` instead.

```
regexp.Split(["[0-9]+", "a1b22c"])   // ["a", "b", "c"]
```

### SplitN

Declared as `SplitN(sep, n, s)` to split `s` around `sep` into at most `n` substrings, but it currently fails for every call ("interface {} is int64, not int"). Use `s.split(sep, n)` instead.

```
"a,b,c".split(",", 2)   // ["a", "b,c"]
```

### HumanSize

Formats a byte count with binary (1024-based) units: `B`, `K`, `M`, `G`, `T` and up. It takes an int, a double (truncated) or a string of digits; a string that is not a whole number returns `"NaN"`.

```
HumanSize(500)          // "500B"
HumanSize(1536)         // "1.5K"
HumanSize("2048")       // "2K"
HumanSize(1073741824)   // "1G"
```

### Semver

Parses a semantic version string into a map of strings: `major`, `minor`, `patch`, `prerelease`, `metadata` and `original`. A string that is not a semantic version is an error.

```
Semver("1.2.3-beta.1+build.5").minor        // "2"
Semver("1.2.3-beta.1+build.5").prerelease   // "beta.1"
```

### SemverCompare

Returns whether a version satisfies a constraint, `SemverCompare(constraint, version)`, using [Masterminds semver](https://github.com/Masterminds/semver) constraint syntax (`>=1.2.0`, `~1.2`, `^1`, `1.x`, ranges joined with `,` or `||`). An invalid constraint or version is an error.

```
SemverCompare(">=1.2.0", "1.3.0")   // true
SemverCompare("<1.0", "1.3.0")      // false
```

### text

Returns the string form of any value (`fmt.Sprint` of its Go value). Callable as `text(x)` or `x.text()`; a `null` argument is an error, or yields `null` where null-safe evaluation is on.

```
text(42)          // "42"
(1.5).text()      // "1.5"
```

### f

Renders a Go template with its second argument as data, `f(format, data)`. Both `{{ }}` and `$( )` delimiters work. When `data` is a map from the input its keys are the template's top-level variables; any other value is bound as `.data`. A template error is an error.

```
f("Hello {{.name}}", person)     // "Hello Ada"  where person = {"name": "Ada"}
f("Hello $(.name)", person)      // "Hello Ada"
f("{{.data}} items", 3)          // "3 items"
```

---

## urls

### url

Parses an absolute URI or an absolute path into a URL value for the `get…` accessors. A relative reference or malformed URL is an error.

```
url("https://example.com:8080/a b/c?x=1&x=2").getHost()   // "example.com:8080"
url("/absolute-path").getEscapedPath()                    // "/absolute-path"
```

### isURL

Returns whether a string is an absolute URI or an absolute path that `url` would accept.

```
isURL("https://example.com")   // true
isURL("../relative-path")      // false
```

### .getScheme

Returns a URL's scheme, or `""` when it has none.

```
url("https://example.com/").getScheme()   // "https"
url("/path").getScheme()                  // ""
```

### .getHost

Returns a URL's host with its port, IPv6 addresses in brackets, or `""` when it has none.

```
url("https://example.com:80/").getHost()   // "example.com:80"
url("https://[::1]:80/").getHost()         // "[::1]:80"
```

### .getHostname

Returns a URL's host without its port, IPv6 addresses without brackets, or `""` when it has none.

```
url("https://example.com:80/").getHostname()   // "example.com"
url("https://[::1]:80/").getHostname()         // "::1"
```

### .getPort

Returns a URL's port as a string, or `""` when it has none.

```
url("https://example.com:80/").getPort()   // "80"
url("https://example.com/").getPort()      // ""
```

### .getEscapedPath

Returns a URL's path, percent-escaped, or `""` when it has none.

```
url("https://example.com/path with spaces/").getEscapedPath()   // "/path%20with%20spaces/"
```

### .getQuery

Returns a URL's query parameters as a map from key to the list of its values, unescaped; a URL without a query returns `{}`.

```
url("https://example.com/path?k1=a&k2=b&k2=c").getQuery()   // {"k1": ["a"], "k2": ["b", "c"]}
```

---

## net

### net.ContainsCIDR

Returns whether an IP address lies inside a CIDR block, `net.ContainsCIDR(cidr, ip)`. An unparseable CIDR or IP returns `false`.

```
net.ContainsCIDR("10.0.0.0/8", "10.1.2.3")      // true
net.ContainsCIDR("10.0.0.0/8", "192.168.0.1")   // false
```

### net.IsValidIP

Returns whether a string is a valid IPv4 or IPv6 address.

```
net.IsValidIP("::1")         // true
net.IsValidIP("300.1.1.1")   // false
```

---

## uuid

### uuid.V1

Returns a new version 1 (time and node based) UUID string.

```
uuid.V1()   // "6ba7b810-9dad-11d1-80b4-00c04fd430c8"
```

### uuid.V4

Returns a new version 4 (random) UUID string.

```
uuid.V4()   // "f47ac10b-58cc-4372-a567-0e02b2c3d479"
```

### uuid.Nil

Returns the nil UUID, all zeros.

```
uuid.Nil()   // "00000000-0000-0000-0000-000000000000"
```

### uuid.IsValid

Returns whether a string is a UUID in any form `uuid.Parse` accepts; the version and variant are not checked.

```
uuid.IsValid("{6ba7b810-9dad-11d1-80b4-00c04fd430c8}")   // true
uuid.IsValid("not-a-uuid")                               // false
```

### uuid.Parse

Parses a UUID in standard, `urn:uuid:`, braced (`{…}`) or raw hex form and returns it in canonical lowercase form. An invalid UUID is an error.

```
uuid.Parse("urn:uuid:6BA7B810-9DAD-11D1-80B4-00C04FD430C8")   // "6ba7b810-9dad-11d1-80b4-00c04fd430c8"
```

### uuid.HashUUID

Returns a deterministic, version 5 style UUID from the SHA-256 hash of a list of values, concatenated as strings under the nil namespace; the same input always gives the same UUID.

```
uuid.HashUUID(["a", "b"])   // "22c078ba-731c-5c77-838b-77f0998f8057"
uuid.HashUUID(["ab"])       // "22c078ba-731c-5c77-838b-77f0998f8057" (values are concatenated)
```

---

## test

### test.Assert

Fails the evaluation unless a condition is true; returns `""` when it holds. The argument is a list, `[condition]` or `[message, condition]`, and a failure reads `assertion failed: <message>`.

```
test.Assert([size(items) > 0])
test.Assert(["must be positive", count > 0])   // error: assertion failed: must be positive
```

### test.Fail

Always fails the evaluation, with an optional message. The argument is a list, `[]` or `[message]`, and the error reads `template generation failed: <message>`.

```
test.Fail(["unsupported kind"])   // error: template generation failed: unsupported kind
```

### test.Required

Returns a value, failing the evaluation when it is `null` or `""`. The argument is a list, `[value]` or `[message, value]`; the default message is "can not render template: a required value was not set".

```
test.Required(["x"])                         // "x"
test.Required(["name is required", ""])      // error: name is required
```

### test.Ternary

Declared as `test.Ternary(ifTrue, ifFalse, condition)`, but in CEL it currently returns `ifFalse` whatever the condition. Use the `condition ? ifTrue : ifFalse` operator instead.

```
1 > 0 ? "yes" : "no"   // "yes"
```

### test.Kind

Returns the Go kind of the value behind its argument: `int64` for an int, `float64` for a double, `string`, `bool`; lists and maps report `ptr`.

```
test.Kind(1)     // "int64"
test.Kind("a")   // "string"
```

### test.IsKind

Returns whether `test.Kind` of the second argument equals the first, where the kind `number` matches any integer or floating-point kind.

```
test.IsKind("string", "a")   // true
test.IsKind("number", 1)     // true
```

---

## debugging

### debug

Returns its argument unchanged after logging it at debug level on the `cel` logger; `debug(label, value)` prefixes the log line with a label.

```
debug({"a": 1})            // {"a": 1}, logged
debug("count", size(xs))   // size(xs), logged as "count: …"
```
