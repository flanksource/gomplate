# Go Templates

`template` expressions use the [Go Text Template](https://pkg.go.dev/text/template) library with additional functions provided by the [gomplate](https://docs.gomplate.ca/) library.

## Escaping

If you need to pass a template through a Helm Chart and prevent Helm from processing it, escape it:

```
{{`{{ .secret }}`}}
```

Alternatively, [change the templating delimiters](#delimiters).

## Multiline YAML

When using a YAML multiline string, use `|` and not `>` (which strips newlines):

```yaml
# Wrong - strips newlines
exec:
  script: >
    #! pwsh
    Get-Items | ConvertTo-JSON

# Correct - preserves newlines
exec:
  script: |
    #! pwsh
    Get-Items | ConvertTo-JSON
```

## Delimiters

The template delimiters can be changed from the defaults (`{{` and `}}`) using `gotemplate` comments:

```
# gotemplate: left-delim=$[[ right-delim=]]
$message = "$[[.config.name]]"
Write-Host "{{ $message }}"
```

## Reading the environment

Templates run on gomplate's fork of `text/template` ([`texttemplate`](texttemplate/README.md)), which reads the environment lazily: a template pays only for the values it touches, however large the environment is.

- Struct fields are addressed by their `encoding/json` key (`{{ .config.metadata.name }}` for a `json:"name"` tag). Untagged fields use their Go name, `json:"-"` and unexported fields are absent, embedded struct fields are promoted. A key that matches no field falls back to methods and Go field names, then is missing.
- A value that is printed, ranged over, tested by `if`/`with` or passed to a function is converted exactly as before: structs become `map[string]interface{}`, UUIDs strings, `AsMap()` values their map. Dates, durations and Money stay native, at any depth.

### Nil-safe access

A missing key or nil value renders as empty text. Field access through `nil`, and `index` of a nil value, a missing key or an out-of-range position, are missing too instead of failing:

```
{{ .check.status.lastRun.time }}   {{/* empty when status is nil */}}
{{ index .results 5 }}             {{/* empty when there are fewer results */}}
```

Type errors, such as indexing a list with a string, still fail. Set `Strict: true` on the `Template` to restore `text/template` behaviour, as it does for CEL: those accesses fail, and a missing key renders `<no value>`.

### Strict and on-missing rendering in `StructTemplater`

`StructTemplater` renders every string it walks and is lenient by default. Set `Strict: true` to render each string with `Template.Strict` (the same as `RunTemplate`): a nil pointer or out-of-range index is an error and a missing key renders `<no value>`. Set `OnMissing` to decide per reference instead. It is called for every lookup that finds nothing (a missing map key or struct field, a field through nil, an `index` past the end) and wins over `Strict`; the same field exists on `Template`.

```go
w := gomplate.StructTemplater{
	Values: env,
	OnMissing: func(ref gomplate.MissingRef) (any, error) {
		switch ref.Key {
		case "later":
			return gomplate.KeepAction, nil // leave "{{ .later.value }}" for a second pass
		case "optional":
			return "", nil // substitute empty text
		}
		return nil, fmt.Errorf("%s is not defined", ref.Path) // abort, wrapped in *gomplate.MissingError
	},
}
```

The hook's value replaces the whole reference (a chain such as `.a.b.c` reports once, at the segment that missed, and `{{ .a.b.c | upper }}` pipes the replacement on). `ref.Action` is the enclosing action's source, and `KeepAction` writes it back unchanged; it is an error for an action that prints nothing (`if`, `with`, `range`, `template`, or a `$x :=` declaration). The hook also sees references the template guards itself, such as `{{ .a.b | default "x" }}` or `{{ if .a.b }}`, before the guard runs.

### `$cel:` and `$js:` strings in `StructTemplater`

A string `StructTemplater` walks that starts with `$cel:` is evaluated as a CEL expression over the same values instead of as a Go template, and one that starts with `$js:` as JavaScript (which needs `gomplate.Register(js.Extension())`). Only a prefix at the start of the value counts; leading and trailing space is ignored.

```yaml
total: "$cel: amount * 12"
name: "$js: first.toUpperCase() + ' ' + last"
note: "{{ .first }} pays $cel: nothing"   # a Go template: the prefix is not at the start
```

The result replaces the whole string: a string as is, a number or bool as its text, a timestamp as RFC 3339 and a list or map as JSON. A `map[string]any` value, and any value of a nested map, keeps the native result instead, so `rows: "$cel: items.filter(i, i.active)"` holds a list. `StructTemplater.CelEnvs` adds functions to every `$cel:` expression.

CEL reads a missing map key as null, which renders empty. CEL cannot report a missing reference to `OnMissing`, so with `OnMissing` or `Strict` set a `$cel:` string is evaluated strictly and a missing key fails the walk, naming the expression. Guard an optional key with `has(a.b)`.

### Custom values providers

Go callers can replace how fields are resolved and values converted by setting `Template.ValuesProvider` to a `texttemplate.ValuesProvider`. Embedding `gomplate.DefaultValuesProvider` keeps the default behaviour for everything the custom provider does not handle:

```go
type redacting struct{ gomplate.DefaultValuesProvider }

func (p redacting) Field(receiver reflect.Value, name string) (reflect.Value, bool, error) {
	if name == "password" {
		return reflect.ValueOf("****"), true, nil
	}
	return p.DefaultValuesProvider.Field(receiver, name)
}

out, err := gomplate.RunTemplate(env, gomplate.Template{
	Template:       "{{ .db.user }}:{{ .db.password }}",
	ValuesProvider: redacting{},
})
```

---

## base64

### Encode

Encodes data as a Base64 string (standard Base64 encoding, [RFC4648 §4](https://tools.ietf.org/html/rfc4648#section-4)).

```
{{ base64.Encode "hello world" }}      // aGVsbG8gd29ybGQ=
{{ "hello world" | base64.Encode }}    // aGVsbG8gd29ybGQ=
```

### Decode

Decodes a Base64 string. Supports both standard and URL-safe encodings.

```
{{ base64.Decode "aGVsbG8gd29ybGQ=" }}         // hello world
{{ "aGVsbG8gd29ybGQ=" | base64.Decode }}        // hello world
```

### DecodeBytes

Decodes a Base64 string (standard, else URL-safe encoding) and returns the raw bytes instead of a string; the input is converted to a string first. Fails when the input is neither encoding.

```
{{ base64.DecodeBytes "aGVsbG8=" | conv.ToString }}   // hello
```

---

## Collection

### dict

Creates a map with string keys from key/value pairs.

```
{{ coll.Dict "name" "Frank" "age" 42 | data.ToYAML }}
// age: 42
// name: Frank

{{ dict 1 2 3 | toJSON }}   // {"1":2,"3":""}

{{ define "T1" }}Hello {{ .thing }}!{{ end -}}
{{ template "T1" (dict "thing" "world")}}
{{ template "T1" (dict "thing" "everybody")}}
// Hello world!
// Hello everybody!
```

### slice

Creates a slice (array). Useful when ranging over variables.

```
{{ range slice "Bart" "Lisa" "Maggie" }}Hello, {{ . }}{{ end }}
// Hello, Bart
// Hello, Lisa
// Hello, Maggie
```

### has

Reports whether a given object has a property with the given key, or whether a slice contains the given value.

```
{{ $l := slice "foo" "bar" "baz" }}there is {{ if has $l "bar" }}a{{else}}no{{end}} bar
// there is a bar

{{ $o := dict "foo" "bar" "baz" "qux" }}
{{ if has $o "foo" }}{{ $o.foo }}{{ else }}THERE IS NO FOO{{ end }}   // bar
```

### jmespath

Evaluates a [JMESPath](https://jmespath.org/) expression against an object or JSON string.

```
{{ $data := dict "foo" 1 "bar" 2 "baz" 3 }}
{{ $data | jmespath "foo" }}   // 1

{{ $data | toJSON | jmespath "foo" }}   // 1
```

### jsonpath

Evaluates a [JSONPath](https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base) expression against an object or JSON string.

```
{{ $data := dict "foo" 1 "bar" 2 "baz" 3 }}
{{ $data | jsonpath "$.foo" }}   // 1

{{ $data | toJSON | jsonpath "$.foo" }}   // 1
```

### jq

Filters input using the [jq query language](https://stedolan.github.io/jq/), implemented via [gojq](https://github.com/itchyny/gojq).

Returns a single value for single results, or an array for multiple results.

```
{{ .books | jq `[.works[]|{"title":.title,"authors":[.authors[].name],"published":.first_publish_year}][0]` }}
// map[authors:[Lewis Carroll] published:1865 title:Alice's Adventures in Wonderland]
```

### Keys

Returns a list of keys from one or more maps (ordered by map position then alphabetically).

```
{{ coll.Keys (dict "foo" 1 "bar" 2) }}   // [bar foo]
```

### Values

Returns a list of values from one or more maps (ordered by map position then key alphabetically).

```
{{ coll.Values (dict "foo" 1 "bar" 2) }}   // [2 1]
```

### append

Appends a value to the end of a list (produces a new list).

```
{{ slice 1 1 2 3 | append 5 }}   // [1 1 2 3 5]
```

### prepend

Prepends a value to the beginning of a list (produces a new list).

```
{{ slice 4 3 2 1 | prepend 5 }}   // [5 4 3 2 1]
```

### uniq

Removes duplicate values from a list, without changing order (produces a new list).

```
{{ slice 1 2 3 2 3 4 1 5 | uniq }}   // [1 2 3 4 5]
```

### flatten

Flattens a nested list. Defaults to complete flattening; can be limited with `depth`.

```
{{ "[[1,2],[],[3,4],[[[5],6],7]]" | jsonArray | flatten }}         // [1 2 3 4 5 6 7]
{{ coll.Flatten 2 ("[[1,2],[],[3,4],[[[5],6],7]]" | jsonArray) }}  // [1 2 3 4 [[5] 6] 7]
```

### reverse

Reverses a list (produces a new list).

```
{{ slice 4 3 2 1 | reverse }}   // [1 2 3 4]
```

### Sort

Sorts a list using natural sort order. Maps and structs can be sorted by a named key.

```
{{ slice "foo" "bar" "baz" | coll.Sort }}    // [bar baz foo]
{{ sort (slice 3 4 1 2 5) }}                 // [1 2 3 4 5]
```

### Merge

Combines multiple maps. The first map is the base; subsequent maps provide overrides (left-to-right precedence).

```
{{ $default := dict "foo" 1 "bar" 2}}
{{ $config := dict "foo" 8 }}
{{ merge $config $default }}
// map[bar:2 foo:8]
```

### Pick

Returns a new map containing only the specified keys.

```
{{ $data := dict "foo" 1 "bar" 2 "baz" 3 }}
{{ coll.Pick "foo" "baz" $data }}   // map[baz:3 foo:1]
```

### Omit

Returns a new map without the specified keys.

```
{{ $data := dict "foo" 1 "bar" 2 "baz" 3 }}
{{ coll.Omit "foo" "baz" $data }}   // map[bar:2]
```

### Coalesce

Returns the first argument that is neither nil nor empty (an empty string, list, map, or a nil pointer counts as empty; `0` and `false` do not), or nil when every argument is empty. `coll.Coalesce` and `coalesce` are the same function.

```
{{ coll.Coalesce "" nil "fallback" }}   // fallback
{{ coalesce (slice) "" 0 }}             // 0
```

### First

Returns the first element of a list, the first character of a string, or the value at the lexicographically smallest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.First` and `first` are the same function.

```
{{ coll.First (slice "a" "b" "c") }}   // a
{{ first "hello" }}                    // h
{{ first (dict "b" 2 "a" 1) }}         // 1
```

### Last

Returns the last element of a list, the last character of a string, or the value at the lexicographically largest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.Last` and `last` are the same function.

```
{{ coll.Last (slice "a" "b" "c") }}   // c
{{ last "hello" }}                    // o
```

### matchLabel

Reports whether the value of `key` in a labels map matches any of the patterns. Patterns are case-insensitive, may be comma-separated, use `*` as a prefix/suffix wildcard and `!` to exclude; a missing key (or a non-string value) matches only when every pattern is an exclusion.

```
{{ matchLabel (dict "env" "prod-eu") "env" "prod-*" }}   // true
{{ matchLabel (dict "env" "dev") "env" "!dev" }}         // false
{{ matchLabel (dict "app" "web") "env" "!dev" }}         // true
```

### mapToKeyVal

Formats a map as comma-separated `key=value` pairs, in map iteration order (unordered for more than one key).

```
{{ mapToKeyVal (dict "app" "web") }}   // app=web
```

### keyValToMap

Parses comma-separated `key=value` pairs into a map of strings, trimming whitespace around each pair. Fails when a pair does not contain exactly one `=`.

```
{{ keyValToMap "app=web, tier=frontend" }}   // map[app:web tier:frontend]
```

### xpath

Evaluates an XPath expression against an XML string and returns the inner text of every matching node as a list of strings. Fails when the XML cannot be parsed or the expression is invalid.

```
{{ xpath "//item" "<list><item>a</item><item>b</item></list>" }}   // [a b]
```

### xpathUpdate

Replaces the value of every matching element, attribute, or text node with escaped literal text and returns the XML. Updating an element replaces its children. The function returns an error when the input or selection is invalid or no nodes match.

```
{{ xpathUpdate "//id" "<order><id>old</id></order>" "new" }}   // <order><id>new</id></order>
```

---

## Convert

### bool

Converts a true-ish string to a boolean.

```
{{ $FOO := true }}
{{ if $FOO }}foo{{ else }}bar{{ end }}   // foo
```

### default

Provides a default value for empty inputs.

```
{{ "" | default "foo" }}      // foo
{{ "bar" | default "baz" }}   // bar
```

### Dict

Same as [`coll.Dict`](#dict) — creates a map with string keys.

```
{{ $dict := conv.Dict "name" "Frank" "age" 42 }}
{{ $dict | data.ToYAML }}
// age: 42
// name: Frank
```

### slice

Creates a slice. Same as [`coll.slice`](#slice).

```
{{ range slice "Bart" "Lisa" "Maggie" }}Hello, {{ . }}{{ end }}
```

### has

Same as [`coll.has`](#has).

### join

Concatenates array elements into a string with a separator.

```
{{ $a := slice 1 2 3 }}{{ join $a "-" }}   // 1-2-3
```

### urlParse

Parses a URL string.

```
{{ ($u := conv.URL "https://example.com:443/foo/bar").Host }}   // example.com:443
{{ (conv.URL "https://user:supersecret@example.com").Redacted }}  // https://user:xxxxx@example.com
```

### URL

Parses the input (converted to a string) as a URL and returns a Go `*url.URL`, whose fields such as `.Host`, `.Port`, `.Path` and `.Query` can be read. Fails when the string is not a valid URL. `urlParse` is an alias.

```
{{ (conv.URL "https://example.com:8443/path?q=1").Port }}   // 8443
```

### Atoi

Converts the input to a string and parses it as a base-10 `int`, returning `0` when it is not a whole number (no whitespace, decimals or hex).

```
{{ conv.Atoi "42" }}    // 42
{{ conv.Atoi "4.2" }}   // 0
```

### ParseInt

Parses a string as an `int64` with a given base.

```
{{ $val := conv.ParseInt "7C0" 16 32 }}   // 1984
```

### ParseFloat

Parses a string as a `float64`.

```
{{ $pi := conv.ParseFloat "3.14159265359" 64 }}
```

### ParseUint

Parses a string as a `uint64`.

```
{{ conv.ParseUint "FFFFFFFFFFFFFFFF" 16 64 }}   // 18446744073709551615
```

### ToBool

Converts input to a boolean. `true` values: `1`, `"t"`, `"true"`, `"yes"` (any case).

```
{{ conv.ToBool "yes" }}    // true
{{ conv.ToBool true }}     // true
{{ conv.ToBool false }}    // false
{{ conv.ToBool "blah" }}   // false
```

### ToBools

Converts a list of inputs to an array of booleans.

```
{{ conv.ToBools "yes" true "0x01" }}   // [true true true]
```

### ToInt64

Converts input to an `int64`.

```
{{ conv.ToInt64 "9223372036854775807" }}   // 9223372036854775807
{{ conv.ToInt64 "0x42" }}                 // 66
{{ conv.ToInt64 true }}                   // 1
```

### ToInt

Converts input to an `int`.

```
{{ conv.ToInt "0x42" }}   // 66
```

### ToInt64s

Converts each argument to an `int64` (as `conv.ToInt64` does) and returns them as a list; an unconvertible value becomes `0`.

```
{{ conv.ToInt64s true 0x42 "123,456.99" "1.2345e+3" }}   // [1 66 123456 1234]
```

### ToInts

Converts each argument to an `int` (as `conv.ToInt` does) and returns them as a list; an unconvertible value becomes `0`.

```
{{ conv.ToInts "1" 2.9 false }}   // [1 2 0]
```

### ToFloat64

Converts input to a `float64`.

```
{{ conv.ToFloat64 "8.233e-1" }}   // 0.8233
{{ conv.ToFloat64 "9,000.09" }}   // 9000.09
```

### ToFloat64s

Converts multiple inputs to an array of `float64`s.

```
{{ conv.ToFloat64s true 0x42 "123,456.99" "1.2345e+3" }}   // [1 66 123456.99 1234.5]
```

### ToString

Converts any input to a `string`.

```
{{ conv.ToString 0xFF }}             // 255
{{ dict "foo" "bar" | conv.ToString }} // map[foo:bar]
```

### ToStrings

Converts multiple inputs to an array of `string`s.

```
{{ conv.ToStrings nil 42 true 0xF (slice 1 2 3) }}   // [nil 42 true 15 [1 2 3]]
```

---

## Cryptography

Every hash function takes one input: a string or byte slice is hashed as-is, `nil` as empty input, and anything else as its string form. The plain functions return the digest as a lower-case hexadecimal string; the `…Bytes` variants return the raw digest bytes.

### SHA1

Returns the SHA-1 digest of the input as a hexadecimal string. SHA-1 is cryptographically broken; use it only for non-security checksums.

```
{{ crypto.SHA1 "foo" }}   // 0beec7b5ea3f0fdbc95d0dd47f3c5bc275da8a33
```

### SHA1Bytes

Returns the 20-byte SHA-1 digest of the input as raw bytes. SHA-1 is cryptographically broken; use it only for non-security checksums.

```
{{ crypto.SHA1Bytes "foo" | base64.Encode }}   // C+7Hteo/D9vJXQ3UfzxbwnXaijM=
```

### SHA224

Returns the SHA-224 digest of the input as a hexadecimal string.

```
{{ crypto.SHA224 "foo" }}   // 0808f64e60d58979fcb676c96ec938270dea42445aeefcd3a4e6f8db
```

### SHA224Bytes

Returns the 28-byte SHA-224 digest of the input as raw bytes.

```
{{ crypto.SHA224Bytes "foo" | base64.Encode }}
```

### SHA256

Returns the SHA-256 digest of the input as a hexadecimal string.

```
{{ crypto.SHA256 "foo" }}   // 2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae
```

### SHA256Bytes

Returns the 32-byte SHA-256 digest of the input as raw bytes.

```
{{ crypto.SHA256Bytes "foo" | len }}   // 32
```

### SHA384

Returns the SHA-384 digest of the input as a hexadecimal string.

```
{{ crypto.SHA384 "foo" }}   // 98c11ffdfdd540676b1a137cb1a22b2a70350c9a44171d6b1180c6be5cbb2ee3f79d532c8a1dd9ef2e8e08e752a3babb
```

### SHA384Bytes

Returns the 48-byte SHA-384 digest of the input as raw bytes.

```
{{ crypto.SHA384Bytes "foo" | base64.Encode }}
```

### SHA512

Returns the SHA-512 digest of the input as a hexadecimal string.

```
{{ crypto.SHA512 "foo" }}   // f7fbba6e0636f890e56fbbf3283e524c6fa3204ae298382d624741d0dc6638326e282c41be5e4254d8820772c5518a2c5a8c0c7f7eda19594a7eb539453e1ed7
```

### SHA512Bytes

Returns the 64-byte SHA-512 digest of the input as raw bytes.

```
{{ crypto.SHA512Bytes "foo" | base64.Encode }}
```

### SHA512_224

Returns the SHA-512/224 digest (SHA-512 truncated to 224 bits) of the input as a hexadecimal string.

```
{{ crypto.SHA512_224 "foo" }}   // d68f258d37d670cfc1ec1001a0394784233f88f056994f9a7e5e99be
```

### SHA512_224Bytes

Returns the 28-byte SHA-512/224 digest of the input as raw bytes.

```
{{ crypto.SHA512_224Bytes "foo" | base64.Encode }}
```

### SHA512_256

Returns the SHA-512/256 digest (SHA-512 truncated to 256 bits) of the input as a hexadecimal string.

```
{{ crypto.SHA512_256 "foo" }}   // d58042e6aa5a335e03ad576c6a9e43b41591bfd2077f72dec9df7930e492055d
```

### SHA512_256Bytes

Returns the 32-byte SHA-512/256 digest of the input as raw bytes.

```
{{ crypto.SHA512_256Bytes "foo" | base64.Encode }}
```

---

## Data

### json

Converts a JSON string into an object.

```
{{ ('{"hello":"world"}' | json).hello }}   // world
```

### jsonArray

Converts a JSON string into a slice. Only works for JSON Arrays.

```
{{ ('[ "you", "world" ]' | jsonArray) 1 }}   // world
```

### yaml

Converts a YAML string into an object.

```
{{ $FOO := "hello: world" }}
Hello {{ (yaml $FOO).hello }}   // Hello world
```

### yamlArray

Converts a YAML string into a slice.

```
{{ $FOO := "- hello\n- world" }}
{{ (yamlArray $FOO) 0 }}   // hello
```

### toml

Converts a TOML document into an object.

```
{{ $t := `[data]
hello = "world"` }}
Hello {{ (toml $t).data.hello }}   // Hello world
```

### csv

Converts a CSV-format string into a 2-dimensional string array.

```
{{ $c := `C,32
Go,25
COBOL,357` }}
{{ range ($c | csv) }}
{{ index . 0 }} has {{ index . 1 }} keywords.
{{ end }}
// C has 32 keywords.
// Go has 25 keywords.
// COBOL has 357 keywords.
```

### csvByRow

Converts a CSV-format string into a slice of maps.

```
{{ $c := `lang,keywords
C,32
Go,25` }}
{{ range ($c | csvByRow) }}
{{ .lang }} has {{ .keywords }} keywords.
{{ end }}
```

### csvByColumn

Like `csvByRow`, but returns a columnar map.

```
{{ $langs := ($c | csvByColumn ";" "lang,keywords").lang }}
```

### toJSON

Converts an object to a JSON document.

```
{{ (`{"foo":{"hello":"world"}}` | json).foo | toJSON }}   // {"hello":"world"}
```

### toJSONPretty

Converts an object to a pretty-printed JSON document.

```
{{ `{"hello":"world"}` | data.JSON | data.ToJSONPretty "  " }}
// {
//   "hello": "world"
// }
```

### toYAML

Converts an object to a YAML document.

```
{{ (`{"foo":{"hello":"world"}}` | data.JSON).foo | data.ToYAML }}   // hello: world
```

### toTOML

Converts an object to a TOML document.

```
{{ `{"foo":"bar"}` | data.JSON | data.ToTOML }}   // foo = "bar"
```

### toCSV

Converts a `[][]string` to a CSV document.

```
{{ $rows := (jsonArray `[["first","second"],["1","2"],["3","4"]]`) -}}
{{ data.ToCSV ";" $rows }}
```

---

## filepath

### Base

Returns the last element of path.

```
{{ filepath.Base "/tmp/foo" }}   // foo
```

### Clean

Returns the shortest equivalent path by lexical processing.

```
{{ filepath.Clean "/tmp//foo/../" }}   // /tmp
```

### Dir

Returns all but the last element of path.

```
{{ filepath.Dir "/tmp/foo" }}   // /tmp
```

### Ext

Returns the file name extension.

```
{{ filepath.Ext "/tmp/foo.csv" }}   // .csv
```

### IsAbs

Reports whether the path is absolute.

```
{{ filepath.IsAbs "/tmp/foo.csv" }}   // true
```

### Join

Joins path elements into a single path.

```
{{ filepath.Join "/tmp" "foo" "bar" }}   // /tmp/foo/bar
```

### Match

Reports whether name matches the shell file name pattern.

```
{{ filepath.Match "*.csv" "foo.csv" }}   // true
```

### Rel

Returns a relative path from basepath to targetpath.

```
{{ filepath.Rel "/a" "/a/b/c" }}   // b/c
```

### Split

Splits path into directory and file name.

```
{{ $p := filepath.Split "/tmp/foo" }}{{ index $p 0 }} / {{ index $p 1 }}
// /tmp/ / foo
```

### ToSlash

Returns the path with each OS-specific separator replaced by `/`. On Unix, where the separator already is `/`, the path is returned unchanged.

```
{{ filepath.ToSlash "/foo/bar" }}   // /foo/bar   (C:\foo\bar → C:/foo/bar on Windows)
```

### FromSlash

Returns the path with each `/` replaced by the OS-specific separator. On Unix, where the separator already is `/`, the path is returned unchanged.

```
{{ filepath.FromSlash "/foo/bar" }}   // /foo/bar   (\foo\bar on Windows)
```

### VolumeName

Returns the leading volume name (Windows).

```
{{ filepath.VolumeName "C:/foo/bar" }}   // C:
```

---

## math

### Abs

Returns the absolute value.

```
{{ math.Abs -3.5 }}   // 3.5
{{ math.Abs -42 }}    // 42
```

### Add

Adds all given operands.

```
{{ math.Add 1 2 3 4 }}     // 10
{{ math.Add 1.5 2 3 }}     // 6.5
```

### Ceil

Returns the least integer ≥ the given value.

```
{{ math.Ceil 5.1 }}   // 6
{{ math.Ceil 42 }}    // 42
```

### Div

Divides the first number by the second (result is `float64`).

```
{{ math.Div 8 2 }}   // 4
{{ math.Div 3 2 }}   // 1.5
```

### Floor

Returns the greatest integer ≤ the given value.

```
{{ math.Floor 5.1 }}   // 4
{{ math.Floor 42 }}    // 42
```

### IsFloat

Returns whether the given number is a floating-point literal.

```
{{ math.IsFloat 1.0 }}    // true
{{ math.IsFloat 42 }}     // false
```

### IsInt

Returns whether the given number is an integer.

```
{{ math.IsInt 42 }}     // true
{{ math.IsInt 3.14 }}   // false
```

### IsNum

Returns whether the given input is a number.

```
{{ math.IsNum "foo" }}       // false
{{ math.IsNum 0xDeadBeef }}  // true
```

### Max

Returns the largest number provided.

```
{{ math.Max 0 8.0 4.5 "-1.5e-11" }}   // 8
```

### Min

Returns the smallest number provided.

```
{{ math.Min 0 8 4.5 "-1.5e-11" }}   // -1.5e-11
```

### Mul

Multiplies all given operands.

```
{{ math.Mul 8 8 2 }}   // 128
```

### Pow

Calculates an exponent.

```
{{ math.Pow 10 2 }}    // 100
{{ math.Pow 2 32 }}    // 4294967296
{{ math.Pow 1.5 2 }}   // 2.25
```

### Rem

Returns the remainder from integer division.

```
{{ math.Rem 5 3 }}    // 2
{{ math.Rem -5 3 }}   // -2
```

### Round

Returns the nearest integer, rounding half away from zero.

```
{{ math.Round 5.1 }}    // 5
{{ math.Round 42.9 }}   // 43
{{ math.Round 6.5 }}    // 7
```

### Seq

Returns a sequence from `start` to `end` in steps of `step`.

```
{{ range (math.Seq 5) }}{{.}} {{end}}                   // 1 2 3 4 5
{{ conv.Join (math.Seq 10 -3 2) ", " }}                 // 10, 8, 6, 4, 2, 0, -2
```

### Sub

Subtracts the second from the first operand.

```
{{ math.Sub 3 1 }}   // 2
```

---

## Path

### Base

Returns the last element of path.

```
{{ path.Base "/tmp/foo" }}   // foo
```

### Clean

Returns the shortest equivalent path.

```
{{ path.Clean "/tmp//foo/../" }}   // /tmp
```

### Dir

Returns the directory component of path.

```
{{ path.Dir "/tmp/foo" }}   // /tmp
```

### Ext

Returns the file name extension.

```
{{ path.Ext "/tmp/foo.csv" }}   // .csv
```

### IsAbs

Reports whether the path is absolute.

```
{{ path.IsAbs "/tmp/foo.csv" }}    // true
{{ path.IsAbs "../foo.csv" }}      // false
```

### Join

Joins path elements.

```
{{ path.Join "/tmp" "foo" "bar" }}   // /tmp/foo/bar
```

### Match

Reports whether name matches the shell file name pattern.

```
{{ path.Match "*.csv" "foo.csv" }}   // true
```

### Split

Splits path into directory and file name.

```
{{ index (path.Split "/tmp/foo") 0 }}   // /tmp/
```

---

## Random

### ASCII

Generates a random string from the printable 7-bit ASCII set.

```
{{ random.ASCII 8 }}   // _woJ%D&K
```

### Alpha

Generates a random alphabetical string.

```
{{ random.Alpha 42 }}   // oAqHKxHiytYicMxTMGHnUnAfltPVZDhFkVkgDvatJK
```

### AlphaNum

Generates a random alphanumeric string.

```
{{ random.AlphaNum 16 }}   // 4olRl9mRmVp1nqSm
```

### String

Generates a random string of a desired length with an optional character set.

```
{{ random.String 8 }}                      // FODZ01u_
{{ random.String 16 `[[:xdigit:]]` }}      // B9e0527C3e45E1f3
{{ random.String 8 "c" "m" }}              // ffmidgjc
```

### Item

Picks an element at random from a slice.

```
{{ random.Item (slice "red" "green" "blue") }}   // blue
```

### Number

Picks a random integer (default: 0–100).

```
{{ random.Number }}          // 55
{{ random.Number -10 10 }}   // -3
{{ random.Number 5 }}        // 2
```

### Float

Picks a random floating-point number.

```
{{ random.Float }}           // 0.2029946480303966
{{ random.Float 100 }}       // 71.28595374161743
{{ random.Float -100 200 }}  // 105.59119437834909
```

---

## regexp

### Find

Returns the leftmost match in `input` for the given regular expression.

```
{{ regexp.Find "[a-z]{3}" "foobar" }}          // foo
{{ "will not match" | regexp.Find "[0-9]" }}   // (empty)
```

### FindAll

Returns all successive matches of a regular expression.

```
{{ regexp.FindAll "[a-z]{3}" "foobar" | toJSON }}          // ["foo","bar"]
{{ "foo bar baz qux" | regexp.FindAll "[a-z]{3}" 3 | toJSON }}  // ["foo","bar","baz"]
```

### Match

Returns `true` if the regular expression matches the input.

```
{{ "hairyhenderson" | regexp.Match `^h` }}   // true
```

### QuoteMeta

Escapes all regular expression metacharacters in the input.

```
{{ `{hello}` | regexp.QuoteMeta }}   // \{hello\}
```

### Replace

Replaces matches of a regular expression with a replacement string (with `$` variable expansion).

```
{{ regexp.Replace "(foo)bar" "$1" "foobar" }}   // foo
{{ regexp.Replace "(?P<first>[a-zA-Z]+) (?P<last>[a-zA-Z]+)" "${last}, ${first}" "Alan Turing" }}   // Turing, Alan
```

### ReplaceLiteral

Replaces matches with a literal replacement string (no `$` expansion).

```
{{ regexp.ReplaceLiteral "(foo)bar" "$1" "foobar" }}   // $1
```

### Split

Splits a string into sub-strings separated by the expression.

```
{{ regexp.Split `[\s,.]` "foo bar,baz.qux" | toJSON }}   // ["foo","bar","baz","qux"]
```

---

## Strings

### Abbrev

Abbreviates a string using `...`.

```
{{ "foobarbazquxquux" | strings.Abbrev 9 }}        // foobar...
{{ "foobarbazquxquux" | strings.Abbrev 6 9 }}      // ...baz...
```

### Contains

Reports whether a substring is contained within a string.

```
{{ "foo" | strings.Contains "f" }}   // true
```

### HasPrefix

Tests whether a string begins with a certain prefix.

```
{{ "http://example.com" | strings.HasPrefix "http://" }}   // true
```

### HasSuffix

Tests whether a string ends with a certain suffix.

```
{{ if not ("http://example.com" | strings.HasSuffix ":80") }}:80{{ end }}
// :80
```

### Indent

Indents each line of a string.

```
{{ `{"bar": {"baz": 2}}` | json | toYAML | strings.Indent "  " }}
//   bar:
//     baz: 2
```

### Split

Creates a slice by splitting a string on a delimiter.

```
{{ "Bart,Lisa,Maggie" | strings.Split "," }}   // [Bart Lisa Maggie]

{{ range ("Bart,Lisa,Maggie" | strings.Split ",") }}Hello, {{.}}{{ end }}
// Hello, Bart
// Hello, Lisa
// Hello, Maggie

{{ index ("Bart,Lisa,Maggie" | strings.Split ",") 0 }}   // Bart
```

### SplitN

Creates a slice by splitting a string on a delimiter with a count limit.

```
{{ range ("foo:bar:baz" | strings.SplitN ":" 2) }}{{.}}{{ end }}
// foo
// bar:baz
```

### Quote

Surrounds a string with double-quote characters.

```
{{ "in" | quote }}          // "in"
{{ strings.Quote 500 }}     // "500"
```

### Repeat

Returns `count` copies of the input string.

```
{{ "hello " | strings.Repeat 5 }}   // hello hello hello hello hello
```

### ReplaceAll

Replaces all occurrences of a substring.

```
{{ strings.ReplaceAll "." "-" "172.21.1.42" }}   // 172-21-1-42
{{ "172.21.1.42" | strings.ReplaceAll "." "-" }}  // 172-21-1-42
```

### Slug

Creates a URL-friendly slug from a string.

```
{{ "Hello, world!" | strings.Slug }}   // hello-world
```

### shellQuote

Quotes a string for safe use in a POSIX shell.

```
{{ slice "one word" "foo='bar baz'" | shellQuote }}
// 'one word' 'foo='"'"'bar baz'"'"''
```

### squote

Surrounds a string with single-quote characters.

```
{{ "in" | squote }}                // 'in'
{{ "it's a banana" | squote }}     // 'it''s a banana'
```

### Title

Converts a string to title-case.

```
{{ strings.Title "hello, world!" }}   // Hello, World!
```

### ToLower

Converts to lower-case.

```
{{ strings.ToLower "HELLO, WORLD!" }}   // hello, world!
```

### ToUpper

Converts to upper-case.

```
{{ strings.ToUpper "hello, world!" }}   // HELLO, WORLD!
```

### Trim

Removes the given characters from the beginning and end of a string.

```
{{ "_-foo-_" | strings.Trim "_-" }}   // foo
```

### TrimPrefix

Removes a leading prefix from a string.

```
{{ "hello, world" | strings.TrimPrefix "hello, " }}   // world
```

### TrimSpace

Removes leading and trailing whitespace.

```
{{ "  \n\t foo" | strings.TrimSpace }}   // foo
```

### TrimSuffix

Removes a trailing suffix from a string.

```
{{ "hello, world" | strings.TrimSuffix "world" }}   // hello, 
```

### Trunc

Truncates a string to the given length.

```
{{ "hello, world" | strings.Trunc 5 }}   // hello
```

### CamelCase

Converts a sentence to CamelCase.

```
{{ "Hello, World!" | strings.CamelCase }}   // HelloWorld
{{ "hello jello" | strings.CamelCase }}     // helloJello
```

### SnakeCase

Converts a sentence to snake_case.

```
{{ "Hello, World!" | strings.SnakeCase }}   // Hello_world
{{ "hello jello" | strings.SnakeCase }}     // hello_jello
```

### KebabCase

Converts a sentence to kebab-case.

```
{{ "Hello, World!" | strings.KebabCase }}   // Hello-world
{{ "hello jello" | strings.KebabCase }}     // hello-jello
```

### WordWrap

Inserts line breaks so that lines are at most `width` characters wide.

```
{{ "Hello, World!" | strings.WordWrap 7 }}
// Hello,
// World!
```

### RuneCount

Returns the number of Unicode code-points in the input.

```
{{ strings.RuneCount "Ω" }}   // 1
```

### contains (alias)

Reports whether the second string is contained within the first.

```
{{ if contains "foo" "f" }}yes{{ else }}no{{ end }}   // yes
```

### HasPrefix (alias)

Tests whether the string begins with a certain substring.

```
{{ if hasPrefix "http://example.com" "https" }}foo{{ else }}bar{{ end }}   // bar
```

### HasSuffix (alias)

Tests whether the string ends with a certain substring.

```
{{ if not (hasSuffix "http://example.com" ":80") }}:80{{ end }}   // :80
```

### split (alias)

Same as `strings.Split`.

```
{{ range split "Bart,Lisa,Maggie" "," }}Hello, {{ . }}{{ end }}
```

### splitN (alias)

Same as `strings.SplitN`.

```
{{ range splitN "foo:bar:baz" ":" 2 }}{{ . }}{{ end }}
// foo
// bar:baz
```

### Trim (alias)

```
{{ trim "  world " " " }}   // world
```

### startsWith

Reports whether the first string begins with the second. Same as `hasPrefix`.

```
{{ startsWith "example.com" "https" }}   // false
```

### endsWith

Reports whether the first string ends with the second. Same as `hasSuffix`.

```
{{ endsWith "example.com" ".com" }}   // true
```

### Sort

Sorts a list of strings in ascending lexical order and returns it; elements of a `[]any` list are converted to strings first, so numbers sort as text. Fails for any input that is not a list.

```
{{ strings.Sort (slice "b" "c" "a") }}   // [a b c]
{{ strings.Sort (slice 10 9 1) }}        // [1 10 9]
```

### HumanDuration

Formats a duration compactly: under a second in `ns`/`µs`/`ms`, over a day as days, hours and minutes (`1d2h`), over a week as weeks, days and hours (`1w1d8h`). Accepts a `time.Duration`, an `int64` or a `float64` number of nanoseconds; any other type (including a plain template integer literal) gives `""`. `humanDuration` is an alias.

```
{{ strings.HumanDuration (time.Millisecond 1500) }}   // 1.5s
{{ humanDuration (time.Hour 26) }}                     // 1d2h
{{ humanDuration (time.ParseDuration "200h") }}        // 1w1d8h
```

### HumanSize

Formats a byte count with a binary (1024-based) unit suffix `B`, `K`, `M`, `G`, `T`, `P` or `E` and at most one decimal. Accepts integers, floats or a base-10 string (`"NaN"` when the string is not a number). `humanSize` is an alias.

```
{{ humanSize 1536 }}                    // 1.5K
{{ strings.HumanSize 1073741824 }}      // 1G
```

### Semver

Parses a semantic version (a leading `v` and missing minor/patch parts are allowed) and returns a `*semver.Version` with methods such as `.Major`, `.Minor`, `.Patch`, `.Prerelease` and `.Metadata`. Fails on an invalid version. `semver` is an alias.

```
{{ (semver "1.2.3-beta.1").Minor }}         // 2
{{ (strings.Semver "v1.2.3").Major }}       // 1
```

### SemverCompare

Reports whether a version satisfies a semver constraint; the constraint comes first (`>=1.2.0`, `~1.2`, `^1.0`, ranges), the version second. Fails when either cannot be parsed. `semverCompare` is an alias.

```
{{ semverCompare ">=1.2.0" "1.4.1" }}        // true
{{ strings.SemverCompare "~1.2" "1.3.0" }}   // false
```

### SemverMap

Parses a semantic version and returns its parts as a map of strings with keys `major`, `minor`, `patch`, `prerelease`, `metadata` and `original`. Fails on an invalid version.

```
{{ (strings.SemverMap "1.2.3-rc.1+build.5").prerelease }}   // rc.1
```

---

## Test

### Assert

Fails template rendering with `assertion failed` (plus the optional message) unless the last argument is truthy; otherwise renders nothing. Takes the value alone, or a message string followed by the value. `assert` is an alias.

```
{{ test.Assert (eq 1 1) }}                       // (renders nothing)
{{ assert "port must be set" (ne .port "") }}    // when .port is "": error assertion failed: port must be set
```

### Required

Returns the value unchanged, or fails template rendering when it is nil or an empty string. Takes the value alone, or a custom error message followed by the value; the default message is `can not render template: a required value was not set`. `required` is an alias.

```
{{ required "name is required" .name }}   // the value of .name, or error: name is required
{{ test.Required "a value" }}             // a value
```

### Fail

Causes template generation to fail immediately, with an optional message.

```
{{ fail }}
{{ test.Fail "something is wrong!" }}
```

### IsKind

Reports whether the argument is of the given Kind.

```
{{ $data := "hello world" }}
{{ if isKind "string" $data }}{{ $data }} is a string{{ end }}
// hello world is a string
```

### Kind

Reports the _kind_ of the given argument.

```
{{ kind "hello world" }}                   // string
{{ dict "key1" true | test.Kind }}         // map
```

### ternary

Returns one of two values depending on whether the third is truthy.

```
{{ ternary "FOO" "BAR" false }}    // BAR
{{ ternary "FOO" "BAR" "yes" }}    // FOO
```

---

## Time

### Now

Returns the current local time as `time.Time`.

```
{{ (time.Now).UTC.Format "Day 2 of month 1 in year 2006 (timezone MST)" }}
// Day 14 of month 10 in year 2017 (timezone UTC)

{{ ((time.Now).AddDate 0 1 0).Format "Mon Jan 2 15:04:05 MST 2006" }}
// Tue Nov 14 09:57:02 EST 2017
```

### Parse

Parses a timestamp string using a given layout.

```
{{ (time.Parse "2006-01-02" "1993-10-23").Format "Monday January 2, 2006 MST" }}
// Saturday October 23, 1993 UTC
```

### ParseDuration

Parses a duration string. Valid units: `ns`, `us`, `ms`, `s`, `m`, `h`.

```
{{ ((time.Now).Add (time.ParseDuration "2h30m")).Format time.Kitchen }}   // 3:13AM
```

### ParseLocal

Same as `time.Parse`, but interprets the time in the local time zone.

```
{{ (time.ParseLocal time.Kitchen "6:00AM").Format "15:04 MST" }}   // 06:00 EST
```

### ParseInLocation

Same as `time.Parse`, but interprets the time in the given location's time zone.

```
{{ (time.ParseInLocation time.Kitchen "Africa/Luanda" "6:00AM").Format "15:04 MST" }}   // 06:00 LMT
```

### Since

Returns the time elapsed since a given time.

```
{{ $t := time.Parse time.RFC3339 "1970-01-01T00:00:00Z" }}
{{ time.Since $t }}   // 423365h0m24.353828924s
```

### Unix

Returns the `time.Time` corresponding to a Unix timestamp (seconds since epoch).

```
{{ (time.Unix 42).UTC.Format time.Stamp }}   // Jan  1, 00:00:42
```

### Until

Returns the duration until a given time.

```
{{ $t := time.Parse time.RFC3339 "2020-01-01T00:00:00Z" }}
{{ time.Until $t }}   // 14922h56m46.578625891s
```

### ZoneName

Returns the local system's time zone name.

```
{{ time.ZoneName }}   // UTC
```

### ZoneOffset

Returns the local system's time zone offset in seconds.

```
{{ time.ZoneOffset }}   // 0
```

### Hour

Returns a `time.Duration` of the given number of hours; the number is converted to an integer first.

```
{{ time.Hour 2 }}   // 2h0m0s
```

### Minute

Returns a `time.Duration` of the given number of minutes; the number is converted to an integer first.

```
{{ time.Minute 90 }}   // 1h30m0s
```

### Second

Returns a `time.Duration` of the given number of seconds; the number (or numeric string) is converted to an integer first.

```
{{ time.Second "30" }}   // 30s
```

### Millisecond

Returns a `time.Duration` of the given number of milliseconds; the number is converted to an integer first.

```
{{ time.Millisecond 1500 }}   // 1.5s
```

### Microsecond

Returns a `time.Duration` of the given number of microseconds; the number is converted to an integer first.

```
{{ time.Microsecond 250 }}   // 250µs
```

### Nanosecond

Returns a `time.Duration` of the given number of nanoseconds; the number is converted to an integer first.

```
{{ time.Nanosecond 42 }}   // 42ns
```

### InTimeRange

Reports whether the time of day of a timestamp lies between `start` and `end` (`HH:MM` or `HH:MM:SS`, both inclusive to the second; the date is ignored). The timestamp is a `time.Time` or an RFC 3339, `2006-01-02T15:04:05` or `2006-01-02 15:04:05` string. Fails on an unparseable timestamp or time of day.

```
{{ time.InTimeRange "2024-05-01T10:30:00Z" "09:00" "17:00" }}   // true
{{ time.InTimeRange "2024-05-01T17:00:30Z" "09:00" "17:00" }}   // false
```

### InBusinessHour

Reports whether a timestamp string falls within business hours: the time intervals of the `business_hours` property, or Monday to Friday 09:00–17:00 when none is set. Accepts RFC 3339, ANSI C, `2006-01-02 15:04:05`, `2006-01-02T15:04:05` and date-only strings, and fails on any other. `in_business_hours` is an alias.

```
{{ time.InBusinessHour "2024-05-01T10:30:00Z" }}   // true  (a Wednesday)
```

### in_business_hours

Alias of `time.InBusinessHour`: reports whether a timestamp string falls within business hours (the `business_hours` property, or Monday to Friday 09:00–17:00 by default).

```
{{ in_business_hours "2024-05-04T10:30:00Z" }}   // false  (a Saturday)
```

### parseDateTime

Parses a timestamp string into a `*time.Time`, trying in order: a datemath expression (starting with `now`, or containing `/`, such as `now-1h` or `now/d`), Unix seconds or milliseconds, RFC 3339 (with or without fractional seconds or zone), `2006-01-02`, `2006-01-02 15:04:05[.fff]` and `2006-01-02 15:04:05 MST`. Returns nil for an empty or unrecognised string instead of failing.

```
{{ (parseDateTime "2024-05-01 10:30:00").Format "2006-01-02T15:04" }}   // 2024-05-01T10:30
{{ (parseDateTime "1714559400").UTC.Format "2006-01-02T15:04" }}         // 2024-05-01T10:30
```

---

## net

### ContainsCIDR

Reports whether an IP address lies within a CIDR block; the CIDR comes first. Returns false when either the CIDR or the IP is invalid.

```
{{ net.ContainsCIDR "10.0.0.0/8" "10.1.2.3" }}    // true
{{ net.ContainsCIDR "10.0.0.0/8" "not-an-ip" }}   // false
```

### IsValidIP

Reports whether a string is a valid IPv4 or IPv6 address.

```
{{ net.IsValidIP "2001:db8::1" }}   // true
{{ net.IsValidIP "10.0.0.256" }}    // false
```

---

## uuid

### V1

Returns a new version 1 UUID, built from the current time and the host's MAC address. Prefer `uuid.V4` unless time ordering is needed.

```
{{ uuid.V1 }}   // 2ccdee86-ef4e-11f1-b368-224cb20fe711
```

### V4

Returns a new random (version 4) UUID.

```
{{ uuid.V4 }}   // f8dd0fe4-aa69-44f2-9f6d-2761934345df
```

### Nil

Returns the nil UUID, all zeros.

```
{{ uuid.Nil }}   // 00000000-0000-0000-0000-000000000000
```

### Parse

Parses a UUID in the standard, `urn:uuid:`, braced `{…}` or raw 32-hex-digit form and returns it in the canonical lower-case hyphenated form. Fails when the input is not a UUID.

```
{{ uuid.Parse "urn:uuid:6BA7B810-9DAD-11D1-80B4-00C04FD430C8" }}   // 6ba7b810-9dad-11d1-80b4-00c04fd430c8
```

### IsValid

Reports whether the input is a UUID in any form `uuid.Parse` accepts; the version and variant are not checked.

```
{{ uuid.IsValid "{6ba7b810-9dad-11d1-80b4-00c04fd430c8}" }}   // true
{{ uuid.IsValid "not-a-uuid" }}                               // false
```

### HashUUID

Returns a deterministic UUID derived from the SHA-256 hash of its arguments, concatenated as strings under the nil-UUID namespace, so the same input always yields the same UUID. Arguments are joined without a separator, so `"acme" "web"` and `"acmeweb"` give the same UUID.

```
{{ uuid.HashUUID "acme" "web" }}   // 87a45101-50d5-5d08-acce-bb7d71ec8677
```

---

## Kubernetes

### k8s.GetHealth

Returns the health assessment of a resource. Read its message with `{{ (k8s.GetHealth .pod).Message }}`. The global alias is `getHealth`.

### k8s.GetHealthMap

Returns health details as a string map. For example, `{{ (k8s.GetHealthMap .pod).status }}` reads the status.

### k8s.GetStatus

Returns the resource status and message as a single string. Use `{{ k8s.GetStatus .pod }}` or `{{ getStatus .pod }}`.

### k8s.IsHealthy

Reports whether the resource is healthy. Use `{{ k8s.IsHealthy .pod }}` or `{{ isHealthy .pod }}`.

### k8s.IsReady

Reports the readiness flag from the resource health assessment. Use `{{ k8s.IsReady .pod }}` or `{{ isReady .pod }}`.

### k8s.Neat

Removes generated fields and defaults from a YAML or JSON manifest string, preserving its format. Use `{{ k8s.Neat .manifest }}` or `{{ neat .manifest }}`.

## URL encoding

### urlencode

Escapes a string for safe use in a URL query, encoding spaces as `+` and other reserved characters as `%XX`.

```
{{ urlencode "a b&c" }}   // a+b%26c
```

### urldecode

Reverses `urlencode`: decodes `%XX` escapes and turns `+` into a space. Fails on a malformed escape.

```
{{ urldecode "a+b%26c" }}   // a b&c
```
