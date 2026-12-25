const e={cel:[{id:"cel-expressions-reference",title:"CEL Expressions Reference",level:1,markdown:`# CEL Expressions Reference

CEL expressions use the [Common Expression Language (CEL)](https://cel.dev/).

Use the [Gomplate playground](https://flanksource.github.io/gomplate/?playground) to test expressions with YAML or JSON input.

`,html:`<h1 id="cel-expressions-reference">CEL Expressions Reference</h1>
<p>CEL expressions use the <a href="https://cel.dev/">Common Expression Language (CEL)</a>.</p>
<p>Use the <a href="https://flanksource.github.io/gomplate/?playground">Gomplate playground</a> to test expressions with YAML or JSON input.</p>
`},{id:"types",title:"Types",level:2,markdown:"## Types\n\n| Type | Description |\n|---|---|\n| `int` | 64-bit signed integers |\n| `uint` | 64-bit unsigned integers |\n| `double` | 64-bit IEEE floating-point numbers |\n| `bool` | Booleans (`true` or `false`) |\n| `string` | Strings of Unicode code points |\n| `bytes` | Byte sequences |\n| `list` | Lists of values |\n| `map` | Associative arrays with `int`, `uint`, `bool`, or `string` keys |\n| `null_type` | The value `null` |\n| `type` | Values representing the types above |\n\n",html:`<h2 id="types">Types</h2>
<table>
<thead>
<tr>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>int</code></td>
<td>64-bit signed integers</td>
</tr>
<tr>
<td><code>uint</code></td>
<td>64-bit unsigned integers</td>
</tr>
<tr>
<td><code>double</code></td>
<td>64-bit IEEE floating-point numbers</td>
</tr>
<tr>
<td><code>bool</code></td>
<td>Booleans (<code>true</code> or <code>false</code>)</td>
</tr>
<tr>
<td><code>string</code></td>
<td>Strings of Unicode code points</td>
</tr>
<tr>
<td><code>bytes</code></td>
<td>Byte sequences</td>
</tr>
<tr>
<td><code>list</code></td>
<td>Lists of values</td>
</tr>
<tr>
<td><code>map</code></td>
<td>Associative arrays with <code>int</code>, <code>uint</code>, <code>bool</code>, or <code>string</code> keys</td>
</tr>
<tr>
<td><code>null_type</code></td>
<td>The value <code>null</code></td>
</tr>
<tr>
<td><code>type</code></td>
<td>Values representing the types above</td>
</tr>
</tbody>
</table>
`},{id:"native-go-struct-types",title:"Native Go struct types",level:3,markdown:`### Native Go struct types

Register a Go struct type to expose it directly to CEL instead of converting top-level values of that type to maps:

\`\`\`go
type Person struct {
    DisplayName string \`json:"display_name"\`
}

if err := gomplate.RegisterType(Person{}); err != nil {
    return err
}

result, err := gomplate.RunExpression(
    map[string]any{"person": Person{DisplayName: "Ada"}},
    gomplate.Template{Expression: "person.display_name"},
)
\`\`\`

Registration is process-wide, concurrency-safe, and applies to subsequent CEL compilations. JSON field names are honored; a JSON tag containing only options, such as \`json:",omitempty"\`, retains the Go field name. When an expression returns a registered top-level value directly, the result is the original Go value. Unregistered values and Go-template evaluation retain the existing serialization behavior.

---

`,html:`<h3 id="native-go-struct-types">Native Go struct types</h3>
<p>Register a Go struct type to expose it directly to CEL instead of converting top-level values of that type to maps:</p>
<pre><code class="language-go">type Person struct {
    DisplayName string \`json:&quot;display_name&quot;\`
}

if err := gomplate.RegisterType(Person{}); err != nil {
    return err
}

result, err := gomplate.RunExpression(
    map[string]any{&quot;person&quot;: Person{DisplayName: &quot;Ada&quot;}},
    gomplate.Template{Expression: &quot;person.display_name&quot;},
)
</code></pre>
<p>Registration is process-wide, concurrency-safe, and applies to subsequent CEL compilations. JSON field names are honored; a JSON tag containing only options, such as <code>json:&quot;,omitempty&quot;</code>, retains the Go field name. When an expression returns a registered top-level value directly, the result is the original Go value. Unregistered values and Go-template evaluation retain the existing serialization behavior.</p>
<hr>
`},{id:"standard-operators",title:"Standard Operators",level:2,markdown:`## Standard Operators

`,html:`<h2 id="standard-operators">Standard Operators</h2>
`},{id:"arithmetic-operators",title:"Arithmetic Operators",level:3,markdown:'### Arithmetic Operators\n\n| Operator | Description | Example |\n|---|---|---|\n| `+` | Addition (also string/list concatenation) | `2 + 3` → `5`<br>`"hello" + " world"` → `"hello world"`<br>`[1, 2] + [3, 4]` → `[1, 2, 3, 4]` |\n| `-` | Subtraction (also negation) | `5 - 3` → `2`<br>`-5` → `-5` |\n| `*` | Multiplication | `3 * 4` → `12` |\n| `/` | Division | `10 / 2` → `5` |\n| `%` | Remainder (modulo) | `10 % 3` → `1` |\n\n',html:`<h3 id="arithmetic-operators">Arithmetic Operators</h3>
<table>
<thead>
<tr>
<th>Operator</th>
<th>Description</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>+</code></td>
<td>Addition (also string/list concatenation)</td>
<td><code>2 + 3</code> → <code>5</code><br><code>&quot;hello&quot; + &quot; world&quot;</code> → <code>&quot;hello world&quot;</code><br><code>[1, 2] + [3, 4]</code> → <code>[1, 2, 3, 4]</code></td>
</tr>
<tr>
<td><code>-</code></td>
<td>Subtraction (also negation)</td>
<td><code>5 - 3</code> → <code>2</code><br><code>-5</code> → <code>-5</code></td>
</tr>
<tr>
<td><code>*</code></td>
<td>Multiplication</td>
<td><code>3 * 4</code> → <code>12</code></td>
</tr>
<tr>
<td><code>/</code></td>
<td>Division</td>
<td><code>10 / 2</code> → <code>5</code></td>
</tr>
<tr>
<td><code>%</code></td>
<td>Remainder (modulo)</td>
<td><code>10 % 3</code> → <code>1</code></td>
</tr>
</tbody>
</table>
`},{id:"comparison-operators",title:"Comparison Operators",level:3,markdown:"### Comparison Operators\n\n| Operator | Description | Example |\n|---|---|---|\n| `==` | Equal | `5 == 5` → `true` |\n| `!=` | Not equal | `5 != 3` → `true` |\n| `<` | Less than | `3 < 5` → `true` |\n| `<=` | Less than or equal | `5 <= 5` → `true` |\n| `>` | Greater than | `5 > 3` → `true` |\n| `>=` | Greater than or equal | `5 >= 5` → `true` |\n\n",html:`<h3 id="comparison-operators">Comparison Operators</h3>
<table>
<thead>
<tr>
<th>Operator</th>
<th>Description</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>==</code></td>
<td>Equal</td>
<td><code>5 == 5</code> → <code>true</code></td>
</tr>
<tr>
<td><code>!=</code></td>
<td>Not equal</td>
<td><code>5 != 3</code> → <code>true</code></td>
</tr>
<tr>
<td><code>&lt;</code></td>
<td>Less than</td>
<td><code>3 &lt; 5</code> → <code>true</code></td>
</tr>
<tr>
<td><code>&lt;=</code></td>
<td>Less than or equal</td>
<td><code>5 &lt;= 5</code> → <code>true</code></td>
</tr>
<tr>
<td><code>&gt;</code></td>
<td>Greater than</td>
<td><code>5 &gt; 3</code> → <code>true</code></td>
</tr>
<tr>
<td><code>&gt;=</code></td>
<td>Greater than or equal</td>
<td><code>5 &gt;= 5</code> → <code>true</code></td>
</tr>
</tbody>
</table>
`},{id:"logical-operators",title:"Logical Operators",level:3,markdown:'### Logical Operators\n\n| Operator | Description | Example |\n|---|---|---|\n| `&&` | Logical AND | `true && false` → `false` |\n| `\\|\\|` | Logical OR | `true \\|\\| false` → `true` |\n| `!` | Logical NOT | `!true` → `false` |\n| `? :` | Ternary conditional | `true ? "yes" : "no"` → `"yes"` |\n\n---\n\n',html:`<h3 id="logical-operators">Logical Operators</h3>
<table>
<thead>
<tr>
<th>Operator</th>
<th>Description</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>&amp;&amp;</code></td>
<td>Logical AND</td>
<td><code>true &amp;&amp; false</code> → <code>false</code></td>
</tr>
<tr>
<td><code>||</code></td>
<td>Logical OR</td>
<td><code>true || false</code> → <code>true</code></td>
</tr>
<tr>
<td><code>!</code></td>
<td>Logical NOT</td>
<td><code>!true</code> → <code>false</code></td>
</tr>
<tr>
<td><code>? :</code></td>
<td>Ternary conditional</td>
<td><code>true ? &quot;yes&quot; : &quot;no&quot;</code> → <code>&quot;yes&quot;</code></td>
</tr>
</tbody>
</table>
<hr>
`},{id:"type-conversion-functions",title:"Type Conversion Functions",level:2,markdown:'## Type Conversion Functions\n\n| Function | Description | Example |\n|---|---|---|\n| `bool()` | Convert to boolean | `bool("true")` → `true` |\n| `bytes()` | Convert to bytes | `bytes("hello")` → `b\'hello\'` |\n| `double()` | Convert to double | `double(5)` → `5.0` |\n| `duration()` | Convert to duration | `duration("1h")` → 1 hour duration |\n| `int()` | Convert to integer | `int(5.7)` → `5` |\n| `string()` | Convert to string | `string(123)` → `"123"` |\n| `timestamp()` | Convert to timestamp | `timestamp("2023-01-01T00:00:00Z")` |\n| `uint()` | Convert to unsigned integer | `uint(5)` → `5u` |\n| `type()` | Get the type of a value | `type(5)` → `int` |\n| `dyn()` | Create a dynamic value | `dyn({"key": "value"})` |\n\n---\n\n',html:`<h2 id="type-conversion-functions">Type Conversion Functions</h2>
<table>
<thead>
<tr>
<th>Function</th>
<th>Description</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>bool()</code></td>
<td>Convert to boolean</td>
<td><code>bool(&quot;true&quot;)</code> → <code>true</code></td>
</tr>
<tr>
<td><code>bytes()</code></td>
<td>Convert to bytes</td>
<td><code>bytes(&quot;hello&quot;)</code> → <code>b'hello'</code></td>
</tr>
<tr>
<td><code>double()</code></td>
<td>Convert to double</td>
<td><code>double(5)</code> → <code>5.0</code></td>
</tr>
<tr>
<td><code>duration()</code></td>
<td>Convert to duration</td>
<td><code>duration(&quot;1h&quot;)</code> → 1 hour duration</td>
</tr>
<tr>
<td><code>int()</code></td>
<td>Convert to integer</td>
<td><code>int(5.7)</code> → <code>5</code></td>
</tr>
<tr>
<td><code>string()</code></td>
<td>Convert to string</td>
<td><code>string(123)</code> → <code>&quot;123&quot;</code></td>
</tr>
<tr>
<td><code>timestamp()</code></td>
<td>Convert to timestamp</td>
<td><code>timestamp(&quot;2023-01-01T00:00:00Z&quot;)</code></td>
</tr>
<tr>
<td><code>uint()</code></td>
<td>Convert to unsigned integer</td>
<td><code>uint(5)</code> → <code>5u</code></td>
</tr>
<tr>
<td><code>type()</code></td>
<td>Get the type of a value</td>
<td><code>type(5)</code> → <code>int</code></td>
</tr>
<tr>
<td><code>dyn()</code></td>
<td>Create a dynamic value</td>
<td><code>dyn({&quot;key&quot;: &quot;value&quot;})</code></td>
</tr>
</tbody>
</table>
<hr>
`},{id:"built-in-functions",title:"Built-in Functions",level:2,markdown:`## Built-in Functions

`,html:`<h2 id="built-in-functions">Built-in Functions</h2>
`},{id:"type-checking",title:"Type Checking",level:3,markdown:`### Type Checking

\`\`\`cel
type(5)              // "int"
type("hello")        // "string"
type([1, 2, 3])      // "list"
type({"key": "value"}) // "map"
\`\`\`

---

`,html:`<h3 id="type-checking">Type Checking</h3>
<pre><code class="language-cel">type(5)              // &quot;int&quot;
type(&quot;hello&quot;)        // &quot;string&quot;
type([1, 2, 3])      // &quot;list&quot;
type({&quot;key&quot;: &quot;value&quot;}) // &quot;map&quot;
</code></pre>
<hr>
`},{id:"statements-variables-and-loops-cel-script",title:"Statements, variables and loops (CEL Script)",level:2,markdown:"## Statements, variables and loops (CEL Script)\n\nAny expression can also be a script with `let` variables, reassignment, `if`/`else`, `for` loops, `break`, `continue` and `return`. Leaf expressions are plain CEL, and a plain expression runs unchanged. See [CEL Script](#cel-script) for the full reference.\n\n```cel\nlet total = 0\nfor item in items {\n  if !item.enabled { continue }\n  total += item.count\n}\nreturn total\n```\n\n---\n\n",html:`<h2 id="statements-variables-and-loops-cel-script">Statements, variables and loops (CEL Script)</h2>
<p>Any expression can also be a script with <code>let</code> variables, reassignment, <code>if</code>/<code>else</code>, <code>for</code> loops, <code>break</code>, <code>continue</code> and <code>return</code>. Leaf expressions are plain CEL, and a plain expression runs unchanged. See <a href="#cel-script">CEL Script</a> for the full reference.</p>
<pre><code class="language-cel">let total = 0
for item in items {
  if !item.enabled { continue }
  total += item.count
}
return total
</code></pre>
<hr>
`},{id:"handling-null-types-and-missing-keys",title:"Handling null types and missing keys",level:2,markdown:"## Handling null types and missing keys\n\nWhen dealing with CEL objects, a key might not exist or a middle key in a chain might be missing.\n\n```cel\n// Assume obj = {'a': {'b': 'c'}}\nobj.a.b             // \"c\"\nobj.a.d             // Error: attribute 'd' doesn't exist\nobj.a.?d.orValue(\"fallback\") // \"fallback value\"\n```\n\nSee [or](#or) and [orValue](#orvalue) below for details.\n\nA non-strict template (`Strict: false`) also reads a top-level variable the environment does not hold as `null`, instead of failing with `undeclared reference`: `records == null` is `true` and `records.truncated != true` is `true` when there is no `records`. `!` is not a zero-value operator, so `!records.truncated` is `null`, exactly as when `records` is present and `null`; write `records.truncated != true` for a boolean. Comprehension variables, functions, namespaces and types are never treated as missing variables, and a `Strict` template keeps the `undeclared reference` error.\n\n---\n\n",html:`<h2 id="handling-null-types-and-missing-keys">Handling null types and missing keys</h2>
<p>When dealing with CEL objects, a key might not exist or a middle key in a chain might be missing.</p>
<pre><code class="language-cel">// Assume obj = {'a': {'b': 'c'}}
obj.a.b             // &quot;c&quot;
obj.a.d             // Error: attribute 'd' doesn't exist
obj.a.?d.orValue(&quot;fallback&quot;) // &quot;fallback value&quot;
</code></pre>
<p>See <a href="#or">or</a> and <a href="#orvalue">orValue</a> below for details.</p>
<p>A non-strict template (<code>Strict: false</code>) also reads a top-level variable the environment does not hold as <code>null</code>, instead of failing with <code>undeclared reference</code>: <code>records == null</code> is <code>true</code> and <code>records.truncated != true</code> is <code>true</code> when there is no <code>records</code>. <code>!</code> is not a zero-value operator, so <code>!records.truncated</code> is <code>null</code>, exactly as when <code>records</code> is present and <code>null</code>; write <code>records.truncated != true</code> for a boolean. Comprehension variables, functions, namespaces and types are never treated as missing variables, and a <code>Strict</code> template keeps the <code>undeclared reference</code> error.</p>
<hr>
`},{id:"matchquery",title:"matchQuery",level:2,markdown:`## matchQuery

\`matchQuery\` matches a given resource against a search query.

\`\`\`cel
matchQuery(r, s)
// r = resource
// s = search query

matchQuery(.config, "type=Kubernetes::Pod")
matchQuery(.config, "type=Kubernetes::Pod tags.cluster=homelab")
\`\`\`

---

`,html:`<h2 id="matchquery">matchQuery</h2>
<p><code>matchQuery</code> matches a given resource against a search query.</p>
<pre><code class="language-cel">matchQuery(r, s)
// r = resource
// s = search query

matchQuery(.config, &quot;type=Kubernetes::Pod&quot;)
matchQuery(.config, &quot;type=Kubernetes::Pod tags.cluster=homelab&quot;)
</code></pre>
<hr>
`},{id:"labels",title:"labels",level:2,markdown:`## labels

`,html:`<h2 id="labels">labels</h2>
`},{id:"matchlabel",title:"matchLabel",level:3,markdown:'### matchLabel\n\n`matchLabel` matches a map\'s key against one or more patterns. Useful for matching Kubernetes labels.\n\n```cel\nmatchLabel(labels, key, patterns)\n// labels  = map of labels\n// key     = the label key to check\n// patterns = comma-separated patterns to match against\n```\n\n**Pattern Syntax:**\n- Use `*` for wildcards (e.g., `us-*` matches `us-east-1`, `us-west-2`)\n- Use `!` for exclusion (e.g., `!production` matches any value except `production`)\n- Use `!*` to match when the label doesn\'t exist\n- Multiple patterns are evaluated as OR conditions\n\n```cel\nmatchLabel(config.labels, "region", "us-*")        // true if region starts with "us-"\nmatchLabel(config.labels, "env", "prod,staging")   // true if env is "prod" OR "staging"\nmatchLabel(config.labels, "env", "!production")    // true if env is NOT "production"\nmatchLabel(config.labels, "optional", "!*")        // true if "optional" label doesn\'t exist\nmatchLabel(config.tags, "cluster", "*-prod,*-staging")\n```\n\n---\n\n',html:`<h3 id="matchlabel">matchLabel</h3>
<p><code>matchLabel</code> matches a map's key against one or more patterns. Useful for matching Kubernetes labels.</p>
<pre><code class="language-cel">matchLabel(labels, key, patterns)
// labels  = map of labels
// key     = the label key to check
// patterns = comma-separated patterns to match against
</code></pre>
<p><strong>Pattern Syntax:</strong></p>
<ul>
<li>Use <code>*</code> for wildcards (e.g., <code>us-*</code> matches <code>us-east-1</code>, <code>us-west-2</code>)</li>
<li>Use <code>!</code> for exclusion (e.g., <code>!production</code> matches any value except <code>production</code>)</li>
<li>Use <code>!*</code> to match when the label doesn't exist</li>
<li>Multiple patterns are evaluated as OR conditions</li>
</ul>
<pre><code class="language-cel">matchLabel(config.labels, &quot;region&quot;, &quot;us-*&quot;)        // true if region starts with &quot;us-&quot;
matchLabel(config.labels, &quot;env&quot;, &quot;prod,staging&quot;)   // true if env is &quot;prod&quot; OR &quot;staging&quot;
matchLabel(config.labels, &quot;env&quot;, &quot;!production&quot;)    // true if env is NOT &quot;production&quot;
matchLabel(config.labels, &quot;optional&quot;, &quot;!*&quot;)        // true if &quot;optional&quot; label doesn't exist
matchLabel(config.tags, &quot;cluster&quot;, &quot;*-prod,*-staging&quot;)
</code></pre>
<hr>
`},{id:"aws",title:"aws",level:2,markdown:`## aws

`,html:`<h2 id="aws">aws</h2>
`},{id:"awsarntomap",title:"aws.arnToMap",level:3,markdown:`### aws.arnToMap

Takes in an AWS ARN, parses it, and returns a map.

\`\`\`cel
aws.arnToMap("arn:aws:sns:eu-west-1:123:MMS-Topic")
// map[string]string{
//   "service": string,
//   "region": string,
//   "account": string,
//   "resource": string,
// }
\`\`\`

`,html:`<h3 id="awsarntomap">aws.arnToMap</h3>
<p>Takes in an AWS ARN, parses it, and returns a map.</p>
<pre><code class="language-cel">aws.arnToMap(&quot;arn:aws:sns:eu-west-1:123:MMS-Topic&quot;)
// map[string]string{
//   &quot;service&quot;: string,
//   &quot;region&quot;: string,
//   &quot;account&quot;: string,
//   &quot;resource&quot;: string,
// }
</code></pre>
`},{id:"awsfromawsmap",title:"aws.fromAWSMap",level:3,markdown:`### aws.fromAWSMap

\`aws.fromAWSMap\` takes a list of \`map[string]string\` and merges them into a single map. The input map has the field "Name".

\`\`\`cel
aws.fromAWSMap(x).hello == "world"  // true
// Where x = [
//   { Name: 'hello', Value: 'world' },
//   { Name: 'John', Value: 'Doe' },
// ]
\`\`\`

---

`,html:`<h3 id="awsfromawsmap">aws.fromAWSMap</h3>
<p><code>aws.fromAWSMap</code> takes a list of <code>map[string]string</code> and merges them into a single map. The input map has the field &quot;Name&quot;.</p>
<pre><code class="language-cel">aws.fromAWSMap(x).hello == &quot;world&quot;  // true
// Where x = [
//   { Name: 'hello', Value: 'world' },
//   { Name: 'John', Value: 'Doe' },
// ]
</code></pre>
<hr>
`},{id:"base64",title:"base64",level:2,markdown:`## base64

`,html:`<h2 id="base64">base64</h2>
`},{id:"base64encode",title:"base64.encode",level:3,markdown:`### base64.encode

Encodes the given byte slice to a Base64 encoded string.

\`\`\`cel
base64.encode("hello") // "aGVsbG8="
\`\`\`

`,html:`<h3 id="base64encode">base64.encode</h3>
<p>Encodes the given byte slice to a Base64 encoded string.</p>
<pre><code class="language-cel">base64.encode(&quot;hello&quot;) // &quot;aGVsbG8=&quot;
</code></pre>
`},{id:"base64decode",title:"base64.decode",level:3,markdown:`### base64.decode

Decodes the given base64 encoded string back to its original form.

\`\`\`cel
base64.decode("aGVsbG8=") // b'hello'
\`\`\`

`,html:`<h3 id="base64decode">base64.decode</h3>
<p>Decodes the given base64 encoded string back to its original form.</p>
<pre><code class="language-cel">base64.decode(&quot;aGVsbG8=&quot;) // b'hello'
</code></pre>
`},{id:"base64encodeurl",title:"base64.encodeUrl",level:3,markdown:'### base64.encodeUrl\n\nEncodes bytes to a base64url string (the URL- and filename-safe alphabet, `-` and `_` instead of `+` and `/`), with padding.\n\n```cel\nbase64.encodeUrl(b"hello")          // "aGVsbG8="\nbase64.encodeUrl(b"\\xff\\xff\\xff")   // "____"\n```\n\n',html:`<h3 id="base64encodeurl">base64.encodeUrl</h3>
<p>Encodes bytes to a base64url string (the URL- and filename-safe alphabet, <code>-</code> and <code>_</code> instead of <code>+</code> and <code>/</code>), with padding.</p>
<pre><code class="language-cel">base64.encodeUrl(b&quot;hello&quot;)          // &quot;aGVsbG8=&quot;
base64.encodeUrl(b&quot;\\xff\\xff\\xff&quot;)   // &quot;____&quot;
</code></pre>
`},{id:"base64decodeurl",title:"base64.decodeUrl",level:3,markdown:`### base64.decodeUrl

Decodes a base64url string, padded or not, to bytes. A string that is not base64url is an error.

\`\`\`cel
base64.decodeUrl("aGVsbG8")   // b'hello'
base64.decodeUrl("____")      // b'\\xff\\xff\\xff'
\`\`\`

---

`,html:`<h3 id="base64decodeurl">base64.decodeUrl</h3>
<p>Decodes a base64url string, padded or not, to bytes. A string that is not base64url is an error.</p>
<pre><code class="language-cel">base64.decodeUrl(&quot;aGVsbG8&quot;)   // b'hello'
base64.decodeUrl(&quot;____&quot;)      // b'\\xff\\xff\\xff'
</code></pre>
<hr>
`},{id:"collections",title:"collections",level:2,markdown:`## collections

`,html:`<h2 id="collections">collections</h2>
`},{id:"keys",title:".keys",level:3,markdown:`### .keys

Returns a list of keys from a map.

\`\`\`cel
{"first": "John", "last": "Doe"}.keys()   // ["first", "last"]
\`\`\`

`,html:`<h3 id="keys">.keys</h3>
<p>Returns a list of keys from a map.</p>
<pre><code class="language-cel">{&quot;first&quot;: &quot;John&quot;, &quot;last&quot;: &quot;Doe&quot;}.keys()   // [&quot;first&quot;, &quot;last&quot;]
</code></pre>
`},{id:"merge",title:".merge",level:3,markdown:`### .merge

Merges a second map into the first.

\`\`\`cel
{"first": "John"}.merge({"last": "Doe"})  // {"first": "John", "last": "Doe"}
\`\`\`

`,html:`<h3 id="merge">.merge</h3>
<p>Merges a second map into the first.</p>
<pre><code class="language-cel">{&quot;first&quot;: &quot;John&quot;}.merge({&quot;last&quot;: &quot;Doe&quot;})  // {&quot;first&quot;: &quot;John&quot;, &quot;last&quot;: &quot;Doe&quot;}
</code></pre>
`},{id:"omit",title:".omit",level:3,markdown:`### .omit

Removes a list of keys from a map.

\`\`\`cel
{"first": "John", "last": "Doe"}.omit(["first"])  // {"last": "Doe"}
\`\`\`

`,html:`<h3 id="omit">.omit</h3>
<p>Removes a list of keys from a map.</p>
<pre><code class="language-cel">{&quot;first&quot;: &quot;John&quot;, &quot;last&quot;: &quot;Doe&quot;}.omit([&quot;first&quot;])  // {&quot;last&quot;: &quot;Doe&quot;}
</code></pre>
`},{id:"sort",title:".sort",level:3,markdown:`### .sort

Returns a sorted list.

\`\`\`cel
[3, 2, 1].sort()           // [1, 2, 3]
['c', 'b', 'a'].sort()     // ['a', 'b', 'c']
\`\`\`

`,html:`<h3 id="sort">.sort</h3>
<p>Returns a sorted list.</p>
<pre><code class="language-cel">[3, 2, 1].sort()           // [1, 2, 3]
['c', 'b', 'a'].sort()     // ['a', 'b', 'c']
</code></pre>
`},{id:"distinct",title:".distinct",level:3,markdown:`### .distinct

Returns a new list with duplicate elements removed.

\`\`\`cel
[1, 2, 2, 3, 3, 3].distinct()          // [1, 2, 3]
["a", "b", "a", "c"].distinct()        // ["a", "b", "c"]
\`\`\`

`,html:`<h3 id="distinct">.distinct</h3>
<p>Returns a new list with duplicate elements removed.</p>
<pre><code class="language-cel">[1, 2, 2, 3, 3, 3].distinct()          // [1, 2, 3]
[&quot;a&quot;, &quot;b&quot;, &quot;a&quot;, &quot;c&quot;].distinct()        // [&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]
</code></pre>
`},{id:"flatten",title:".flatten",level:3,markdown:`### .flatten

Recursively flattens nested lists.

\`\`\`cel
[[1, 2], [3, 4]].flatten()     // [1, 2, 3, 4]
[1, [2, [3, 4]]].flatten()     // [1, 2, 3, 4]
\`\`\`

`,html:`<h3 id="flatten">.flatten</h3>
<p>Recursively flattens nested lists.</p>
<pre><code class="language-cel">[[1, 2], [3, 4]].flatten()     // [1, 2, 3, 4]
[1, [2, [3, 4]]].flatten()     // [1, 2, 3, 4]
</code></pre>
`},{id:"reverse",title:".reverse",level:3,markdown:`### .reverse

Returns a new list with elements in reverse order.

\`\`\`cel
[1, 2, 3, 4].reverse()         // [4, 3, 2, 1]
["a", "b", "c"].reverse()      // ["c", "b", "a"]
\`\`\`

`,html:`<h3 id="reverse">.reverse</h3>
<p>Returns a new list with elements in reverse order.</p>
<pre><code class="language-cel">[1, 2, 3, 4].reverse()         // [4, 3, 2, 1]
[&quot;a&quot;, &quot;b&quot;, &quot;c&quot;].reverse()      // [&quot;c&quot;, &quot;b&quot;, &quot;a&quot;]
</code></pre>
`},{id:"range",title:"range",level:3,markdown:`### range

Generates a list of integers.

\`\`\`cel
range(5)          // [0, 1, 2, 3, 4]
range(2, 5)       // [2, 3, 4]
range(0, 10, 2)   // [0, 2, 4, 6, 8]
\`\`\`

`,html:`<h3 id="range">range</h3>
<p>Generates a list of integers.</p>
<pre><code class="language-cel">range(5)          // [0, 1, 2, 3, 4]
range(2, 5)       // [2, 3, 4]
range(0, 10, 2)   // [0, 2, 4, 6, 8]
</code></pre>
`},{id:"uniq",title:".uniq",level:3,markdown:`### .uniq

Returns a list of unique items.

\`\`\`cel
[1,2,3,3,3].uniq().sum()     // 10 (note: .sum() not available, illustrative)
["a", "b", "b"].uniq()       // ["a", "b"]
\`\`\`

`,html:`<h3 id="uniq">.uniq</h3>
<p>Returns a list of unique items.</p>
<pre><code class="language-cel">[1,2,3,3,3].uniq().sum()     // 10 (note: .sum() not available, illustrative)
[&quot;a&quot;, &quot;b&quot;, &quot;b&quot;].uniq()       // [&quot;a&quot;, &quot;b&quot;]
</code></pre>
`},{id:"values",title:".values",level:3,markdown:`### .values

Returns a list of values from a map.

\`\`\`cel
{'a': 1, 'b': 2}.values()    // [1, 2]
\`\`\`

`,html:`<h3 id="values">.values</h3>
<p>Returns a list of values from a map.</p>
<pre><code class="language-cel">{'a': 1, 'b': 2}.values()    // [1, 2]
</code></pre>
`},{id:"keyvaltomap",title:"keyValToMap",level:3,markdown:`### keyValToMap

Converts a string in \`key=value,key2=value2\` format into a map.

\`\`\`cel
keyValToMap("a=b,c=d")                      // {"a": "b", "c": "d"}
keyValToMap("env=prod,region=us-east-1")    // {"env": "prod", "region": "us-east-1"}
\`\`\`

`,html:`<h3 id="keyvaltomap">keyValToMap</h3>
<p>Converts a string in <code>key=value,key2=value2</code> format into a map.</p>
<pre><code class="language-cel">keyValToMap(&quot;a=b,c=d&quot;)                      // {&quot;a&quot;: &quot;b&quot;, &quot;c&quot;: &quot;d&quot;}
keyValToMap(&quot;env=prod,region=us-east-1&quot;)    // {&quot;env&quot;: &quot;prod&quot;, &quot;region&quot;: &quot;us-east-1&quot;}
</code></pre>
`},{id:"maptokeyval",title:"mapToKeyVal",level:3,markdown:'### mapToKeyVal\n\nConverts a map into a string in `key=value,key2=value2` format.\n\n```cel\n{"a": "b", "c": "d"}.mapToKeyVal()         // "a=b,c=d"\n```\n\n',html:`<h3 id="maptokeyval">mapToKeyVal</h3>
<p>Converts a map into a string in <code>key=value,key2=value2</code> format.</p>
<pre><code class="language-cel">{&quot;a&quot;: &quot;b&quot;, &quot;c&quot;: &quot;d&quot;}.mapToKeyVal()         // &quot;a=b,c=d&quot;
</code></pre>
`},{id:"all",title:"all",level:3,markdown:`### all

Tests whether a predicate holds for **all** elements of a list or keys of a map.

\`\`\`cel
[1, 2, 3].all(e, e > 0)                                         // true
{"a": "apple", "b": "banana"}.all(k, k.startsWith("a"))         // false
\`\`\`

`,html:`<h3 id="all">all</h3>
<p>Tests whether a predicate holds for <strong>all</strong> elements of a list or keys of a map.</p>
<pre><code class="language-cel">[1, 2, 3].all(e, e &gt; 0)                                         // true
{&quot;a&quot;: &quot;apple&quot;, &quot;b&quot;: &quot;banana&quot;}.all(k, k.startsWith(&quot;a&quot;))         // false
</code></pre>
`},{id:"exists",title:"exists",level:3,markdown:`### exists

Checks if there is at least one element in a list that satisfies a condition.

\`\`\`cel
[1, 2, 3].exists(e, e == 2)     // true
\`\`\`

`,html:`<h3 id="exists">exists</h3>
<p>Checks if there is at least one element in a list that satisfies a condition.</p>
<pre><code class="language-cel">[1, 2, 3].exists(e, e == 2)     // true
</code></pre>
`},{id:"exists_one",title:"exists_one",level:3,markdown:`### exists_one

Checks if there is exactly one element in a list that satisfies a condition.

\`\`\`cel
[1, 2, 3].exists_one(e, e > 1)  // false
[1, 2, 3].exists_one(e, e == 2) // true
\`\`\`

`,html:`<h3 id="exists_one">exists_one</h3>
<p>Checks if there is exactly one element in a list that satisfies a condition.</p>
<pre><code class="language-cel">[1, 2, 3].exists_one(e, e &gt; 1)  // false
[1, 2, 3].exists_one(e, e == 2) // true
</code></pre>
`},{id:"filter",title:"filter",level:3,markdown:`### filter

Creates a new list containing only elements that satisfy a condition.

\`\`\`cel
[1, 2, 3, 4].filter(e, e > 2)   // [3, 4]
\`\`\`

`,html:`<h3 id="filter">filter</h3>
<p>Creates a new list containing only elements that satisfy a condition.</p>
<pre><code class="language-cel">[1, 2, 3, 4].filter(e, e &gt; 2)   // [3, 4]
</code></pre>
`},{id:"fold",title:"fold",level:3,markdown:`### fold

Combines all elements of a collection using a binary function.

\`\`\`cel
// For lists:
[1, 2, 3].fold(e, acc, acc + e)   // 6

// For maps:
{"a": "apple", "b": "banana"}.fold(k, v, acc, acc + v)   // "applebanana"

// Build a map from a list of key/value objects:
dyn(tags).fold(tag, acc, merge(acc, {tag.key: tag.value}))
\`\`\`

When folding a variable declared as \`any\`, wrap it with \`dyn(...)\` so CEL can use it as a comprehension range. The \`merge(left, right)\` helper returns a map containing all keys from both maps; values from \`right\` replace values from \`left\` on duplicate keys.

`,html:`<h3 id="fold">fold</h3>
<p>Combines all elements of a collection using a binary function.</p>
<pre><code class="language-cel">// For lists:
[1, 2, 3].fold(e, acc, acc + e)   // 6

// For maps:
{&quot;a&quot;: &quot;apple&quot;, &quot;b&quot;: &quot;banana&quot;}.fold(k, v, acc, acc + v)   // &quot;applebanana&quot;

// Build a map from a list of key/value objects:
dyn(tags).fold(tag, acc, merge(acc, {tag.key: tag.value}))
</code></pre>
<p>When folding a variable declared as <code>any</code>, wrap it with <code>dyn(...)</code> so CEL can use it as a comprehension range. The <code>merge(left, right)</code> helper returns a map containing all keys from both maps; values from <code>right</code> replace values from <code>left</code> on duplicate keys.</p>
`},{id:"has",title:"has",level:3,markdown:`### has

Tests whether a field is available in a message or map.

\`\`\`cel
has(person.name)    // true if 'name' is present, false otherwise
\`\`\`

`,html:`<h3 id="has">has</h3>
<p>Tests whether a field is available in a message or map.</p>
<pre><code class="language-cel">has(person.name)    // true if 'name' is present, false otherwise
</code></pre>
`},{id:"in",title:"in",level:3,markdown:`### in

Membership test operator.

\`\`\`cel
"apple" in ["apple", "banana"]    // true
3 in [1, 2, 4]                    // false
\`\`\`

`,html:`<h3 id="in">in</h3>
<p>Membership test operator.</p>
<pre><code class="language-cel">&quot;apple&quot; in [&quot;apple&quot;, &quot;banana&quot;]    // true
3 in [1, 2, 4]                    // false
</code></pre>
`},{id:"map",title:"map",level:3,markdown:`### map

Creates a new list by transforming each element.

\`\`\`cel
[1, 2, 3].map(e, e * 2)           // [2, 4, 6]
[1, 2, 3].map(x, x > 1, x + 1)   // [3, 4]
\`\`\`

`,html:`<h3 id="map">map</h3>
<p>Creates a new list by transforming each element.</p>
<pre><code class="language-cel">[1, 2, 3].map(e, e * 2)           // [2, 4, 6]
[1, 2, 3].map(x, x &gt; 1, x + 1)   // [3, 4]
</code></pre>
`},{id:"or",title:"or",level:3,markdown:`### or

If the left-hand side is none-type, return the right-hand side optional value.

\`\`\`cel
obj.?field.or(m[?key])
l[?index].or(obj.?field.subfield).or(obj.?other)
\`\`\`

`,html:`<h3 id="or">or</h3>
<p>If the left-hand side is none-type, return the right-hand side optional value.</p>
<pre><code class="language-cel">obj.?field.or(m[?key])
l[?index].or(obj.?field.subfield).or(obj.?other)
</code></pre>
`},{id:"orvalue",title:"orValue",level:3,markdown:`### orValue

Returns the value if present, otherwise returns a default.

\`\`\`cel
{'a': 'x', 'b': 'y', 'c': 'z'}.?c.orValue('empty')   // "z"
{'a': 'x', 'b': 'y'}.?c.orValue('empty')              // "empty"
[1, 2, 3][?2].orValue(5)                               // 3
[1, 2][?2].orValue(5)                                  // 5
\`\`\`

`,html:`<h3 id="orvalue">orValue</h3>
<p>Returns the value if present, otherwise returns a default.</p>
<pre><code class="language-cel">{'a': 'x', 'b': 'y', 'c': 'z'}.?c.orValue('empty')   // &quot;z&quot;
{'a': 'x', 'b': 'y'}.?c.orValue('empty')              // &quot;empty&quot;
[1, 2, 3][?2].orValue(5)                               // 3
[1, 2][?2].orValue(5)                                  // 5
</code></pre>
`},{id:"size",title:"size",level:3,markdown:`### size

Returns the number of elements in a collection or characters in a string.

\`\`\`cel
"apple".size()                      // 5
b"abc".size()                       // 3
["apple", "banana", "cherry"].size() // 3
{"a": 1, "b": 2}.size()             // 2
\`\`\`

`,html:`<h3 id="size">size</h3>
<p>Returns the number of elements in a collection or characters in a string.</p>
<pre><code class="language-cel">&quot;apple&quot;.size()                      // 5
b&quot;abc&quot;.size()                       // 3
[&quot;apple&quot;, &quot;banana&quot;, &quot;cherry&quot;].size() // 3
{&quot;a&quot;: 1, &quot;b&quot;: 2}.size()             // 2
</code></pre>
`},{id:"slice",title:"slice",level:3,markdown:`### slice

Returns a new sub-list using the given indices.

\`\`\`cel
[1, 2, 3, 4].slice(1, 3)    // [2, 3]
[1, 2, 3, 4].slice(2, 4)    // [3, 4]
\`\`\`

`,html:`<h3 id="slice">slice</h3>
<p>Returns a new sub-list using the given indices.</p>
<pre><code class="language-cel">[1, 2, 3, 4].slice(1, 3)    // [2, 3]
[1, 2, 3, 4].slice(2, 4)    // [3, 4]
</code></pre>
`},{id:"percentile",title:".percentile",level:3,markdown:"### .percentile\n\nReturns the nearest-rank percentile `q` of a list of ints and/or doubles as a double: the sample at `sorted[max(ceil(q/100*n)-1, 0)]`. `q` must be in (0, 100]. An empty list, a non-numeric sample (including a bool), a NaN or infinite sample, or a `q` outside (0, 100] is an error.\n\n```cel\n[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].percentile(90)   // 9.0\n[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].percentile(95)   // 10.0\n[3, 2.5, 1].percentile(50)                       // 2.5\n```\n\n",html:`<h3 id="percentile">.percentile</h3>
<p>Returns the nearest-rank percentile <code>q</code> of a list of ints and/or doubles as a double: the sample at <code>sorted[max(ceil(q/100*n)-1, 0)]</code>. <code>q</code> must be in (0, 100]. An empty list, a non-numeric sample (including a bool), a NaN or infinite sample, or a <code>q</code> outside (0, 100] is an error.</p>
<pre><code class="language-cel">[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].percentile(90)   // 9.0
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].percentile(95)   // 10.0
[3, 2.5, 1].percentile(50)                       // 2.5
</code></pre>
`},{id:"stats",title:".stats",level:3,markdown:'### .stats\n\nSummarizes a list of ints and/or doubles as `{min, avg, max, p50, p90, p95, p99, samples}`. `samples` is an int and the rest are doubles. The percentiles use the same nearest-rank rule as `.percentile`, and the same inputs are errors.\n\n```cel\n[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].stats()\n// {"min": 1.0, "avg": 5.5, "max": 10.0, "p50": 5.0, "p90": 9.0, "p95": 10.0, "p99": 10.0, "samples": 10}\n[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].stats().p90      // 9.0\n```\n\n',html:`<h3 id="stats">.stats</h3>
<p>Summarizes a list of ints and/or doubles as <code>{min, avg, max, p50, p90, p95, p99, samples}</code>. <code>samples</code> is an int and the rest are doubles. The percentiles use the same nearest-rank rule as <code>.percentile</code>, and the same inputs are errors.</p>
<pre><code class="language-cel">[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].stats()
// {&quot;min&quot;: 1.0, &quot;avg&quot;: 5.5, &quot;max&quot;: 10.0, &quot;p50&quot;: 5.0, &quot;p90&quot;: 9.0, &quot;p95&quot;: 10.0, &quot;p99&quot;: 10.0, &quot;samples&quot;: 10}
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].stats().p90      // 9.0
</code></pre>
`},{id:"sum",title:".sum",level:3,markdown:`### .sum

Returns the sum of a list of ints, uints, doubles or durations; an empty list sums to \`0\`. A list of decimal strings is summed exactly and returns a string, and any element that is not a plain decimal is an error.

\`\`\`cel
[1, 2, 3].sum()                              // 6
[duration("1m"), duration("1s")].sum()       // duration("61s")
["1.10", "2.25"].sum()                       // "3.35"
\`\`\`

`,html:`<h3 id="sum">.sum</h3>
<p>Returns the sum of a list of ints, uints, doubles or durations; an empty list sums to <code>0</code>. A list of decimal strings is summed exactly and returns a string, and any element that is not a plain decimal is an error.</p>
<pre><code class="language-cel">[1, 2, 3].sum()                              // 6
[duration(&quot;1m&quot;), duration(&quot;1s&quot;)].sum()       // duration(&quot;61s&quot;)
[&quot;1.10&quot;, &quot;2.25&quot;].sum()                       // &quot;3.35&quot;
</code></pre>
`},{id:"min",title:".min",level:3,markdown:`### .min

Returns the smallest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.

\`\`\`cel
[1, 5, 3].min()        // 1
["b", "a"].min()       // "a"
\`\`\`

`,html:`<h3 id="min">.min</h3>
<p>Returns the smallest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.</p>
<pre><code class="language-cel">[1, 5, 3].min()        // 1
[&quot;b&quot;, &quot;a&quot;].min()       // &quot;a&quot;
</code></pre>
`},{id:"max",title:".max",level:3,markdown:`### .max

Returns the largest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.

\`\`\`cel
[1, 5, 3].max()        // 5
\`\`\`

`,html:`<h3 id="max">.max</h3>
<p>Returns the largest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.</p>
<pre><code class="language-cel">[1, 5, 3].max()        // 5
</code></pre>
`},{id:"issorted",title:".isSorted",level:3,markdown:`### .isSorted

Returns whether a list of comparable values is in ascending order; equal neighbours count as sorted, and an empty or one-element list is sorted.

\`\`\`cel
[1, 2, 2, 3].isSorted()   // true
[3, 1].isSorted()         // false
\`\`\`

`,html:`<h3 id="issorted">.isSorted</h3>
<p>Returns whether a list of comparable values is in ascending order; equal neighbours count as sorted, and an empty or one-element list is sorted.</p>
<pre><code class="language-cel">[1, 2, 2, 3].isSorted()   // true
[3, 1].isSorted()         // false
</code></pre>
`},{id:"hasall",title:".hasAll",level:3,markdown:`### .hasAll

Returns whether the target list contains every element of the argument list, i.e. the target is a superset of the argument. An empty argument list returns \`true\`.

\`\`\`cel
[1, 2, 3, 4].hasAll([2, 3])   // true
[1, 2, 3].hasAll([2, 4])      // false
\`\`\`

`,html:`<h3 id="hasall">.hasAll</h3>
<p>Returns whether the target list contains every element of the argument list, i.e. the target is a superset of the argument. An empty argument list returns <code>true</code>.</p>
<pre><code class="language-cel">[1, 2, 3, 4].hasAll([2, 3])   // true
[1, 2, 3].hasAll([2, 4])      // false
</code></pre>
`},{id:"hasany",title:".hasAny",level:3,markdown:`### .hasAny

Returns whether the target list shares at least one element with the argument list. If either list is empty the result is \`false\`.

\`\`\`cel
[1, 2, 3].hasAny([3, 4])   // true
[1].hasAny([])             // false
\`\`\`

`,html:`<h3 id="hasany">.hasAny</h3>
<p>Returns whether the target list shares at least one element with the argument list. If either list is empty the result is <code>false</code>.</p>
<pre><code class="language-cel">[1, 2, 3].hasAny([3, 4])   // true
[1].hasAny([])             // false
</code></pre>
`},{id:"hasonly",title:".hasOnly",level:3,markdown:`### .hasOnly

Returns whether every element of the target list is in the argument list, i.e. the target is a subset of the argument. An empty target list returns \`true\`.

\`\`\`cel
[1, 1, 2].hasOnly([1, 2, 3])   // true
[1, 4].hasOnly([1, 2])         // false
\`\`\`

`,html:`<h3 id="hasonly">.hasOnly</h3>
<p>Returns whether every element of the target list is in the argument list, i.e. the target is a subset of the argument. An empty target list returns <code>true</code>.</p>
<pre><code class="language-cel">[1, 1, 2].hasOnly([1, 2, 3])   // true
[1, 4].hasOnly([1, 2])         // false
</code></pre>
`},{id:"hasexactly",title:".hasExactly",level:3,markdown:`### .hasExactly

Returns whether the two lists hold the same set of elements; duplicates and list size are ignored.

\`\`\`cel
[1].hasExactly([1, 1])            // true
[1, 2, 3].hasExactly([3, 2, 1])   // true
[1, 2].hasExactly([1])            // false
\`\`\`

`,html:`<h3 id="hasexactly">.hasExactly</h3>
<p>Returns whether the two lists hold the same set of elements; duplicates and list size are ignored.</p>
<pre><code class="language-cel">[1].hasExactly([1, 1])            // true
[1, 2, 3].hasExactly([3, 2, 1])   // true
[1, 2].hasExactly([1])            // false
</code></pre>
`},{id:"listsrange",title:"lists.range",level:3,markdown:`### lists.range

Returns the list of ints from \`0\` up to, but not including, its argument. A negative size is an error.

\`\`\`cel
lists.range(4)    // [0, 1, 2, 3]
lists.range(0)    // []
\`\`\`

`,html:`<h3 id="listsrange">lists.range</h3>
<p>Returns the list of ints from <code>0</code> up to, but not including, its argument. A negative size is an error.</p>
<pre><code class="language-cel">lists.range(4)    // [0, 1, 2, 3]
lists.range(0)    // []
</code></pre>
`},{id:"first",title:".first",level:3,markdown:'### .first\n\nReturns the first element of a list, or the value under the lexicographically smallest key of a map. Callable as `first(x)` or `x.first()`; an empty list or map, `null`, an empty optional or any other value returns `null`.\n\n```cel\n[1, 2, 3].first()            // 1\nfirst({"b": 2, "a": 1})      // 1\n[].first()                   // null\n```\n\n',html:`<h3 id="first">.first</h3>
<p>Returns the first element of a list, or the value under the lexicographically smallest key of a map. Callable as <code>first(x)</code> or <code>x.first()</code>; an empty list or map, <code>null</code>, an empty optional or any other value returns <code>null</code>.</p>
<pre><code class="language-cel">[1, 2, 3].first()            // 1
first({&quot;b&quot;: 2, &quot;a&quot;: 1})      // 1
[].first()                   // null
</code></pre>
`},{id:"last",title:".last",level:3,markdown:'### .last\n\nReturns the last element of a list, or the value under the lexicographically largest key of a map. Callable as `last(x)` or `x.last()`; an empty list or map, `null`, an empty optional or any other value returns `null`.\n\n```cel\n[1, 2, 3].last()             // 3\nlast({"b": 2, "a": 1})       // 2\n```\n\n',html:`<h3 id="last">.last</h3>
<p>Returns the last element of a list, or the value under the lexicographically largest key of a map. Callable as <code>last(x)</code> or <code>x.last()</code>; an empty list or map, <code>null</code>, an empty optional or any other value returns <code>null</code>.</p>
<pre><code class="language-cel">[1, 2, 3].last()             // 3
last({&quot;b&quot;: 2, &quot;a&quot;: 1})       // 2
</code></pre>
`},{id:"coalesce",title:"coalesce",level:3,markdown:'### coalesce\n\nReturns the first of its one to five arguments that is not `null`, an empty string, an empty list, an empty map or an empty optional; optionals are unwrapped. Returns `null` when every argument is empty.\n\n```cel\ncoalesce("", null, "x")     // "x"\ncoalesce([], {}, 0)         // 0\ncoalesce(obj.?name, "unknown")\n```\n\n',html:`<h3 id="coalesce">coalesce</h3>
<p>Returns the first of its one to five arguments that is not <code>null</code>, an empty string, an empty list, an empty map or an empty optional; optionals are unwrapped. Returns <code>null</code> when every argument is empty.</p>
<pre><code class="language-cel">coalesce(&quot;&quot;, null, &quot;x&quot;)     // &quot;x&quot;
coalesce([], {}, 0)         // 0
coalesce(obj.?name, &quot;unknown&quot;)
</code></pre>
`},{id:"one",title:".one",level:3,markdown:`### .one

Returns the only element of a list, and is an error unless the list has exactly one element.

\`\`\`cel
[5].one()                                  // 5
[5, 6].one()                               // error: one requires exactly one row, got 2
rows.filter(r, r.id == "a").one()
\`\`\`

`,html:`<h3 id="one">.one</h3>
<p>Returns the only element of a list, and is an error unless the list has exactly one element.</p>
<pre><code class="language-cel">[5].one()                                  // 5
[5, 6].one()                               // error: one requires exactly one row, got 2
rows.filter(r, r.id == &quot;a&quot;).one()
</code></pre>
`},{id:"pick",title:".pick",level:3,markdown:'### .pick\n\nReturns a map holding only the entries of a map whose keys are in the given list (the inverse of `.omit`).\n\n```cel\n{"a": 1, "b": 2, "c": 3}.pick(["a", "c"])   // {"a": 1, "c": 3}\n```\n\n',html:`<h3 id="pick">.pick</h3>
<p>Returns a map holding only the entries of a map whose keys are in the given list (the inverse of <code>.omit</code>).</p>
<pre><code class="language-cel">{&quot;a&quot;: 1, &quot;b&quot;: 2, &quot;c&quot;: 3}.pick([&quot;a&quot;, &quot;c&quot;])   // {&quot;a&quot;: 1, &quot;c&quot;: 3}
</code></pre>
`},{id:"sortby",title:".sortBy",level:3,markdown:'### .sortBy\n\nSorts a list by a key computed for each element: `list.sortBy(x, <key expression>)`. The keys must be comparable values of one type. The single-argument form `list.sortBy("field")` is also declared, but currently fails for every list with "expected an array or slice".\n\n```cel\n[{"n": "b"}, {"n": "a"}].sortBy(x, x.n)   // [{"n": "a"}, {"n": "b"}]\n```\n\n',html:`<h3 id="sortby">.sortBy</h3>
<p>Sorts a list by a key computed for each element: <code>list.sortBy(x, &lt;key expression&gt;)</code>. The keys must be comparable values of one type. The single-argument form <code>list.sortBy(&quot;field&quot;)</code> is also declared, but currently fails for every list with &quot;expected an array or slice&quot;.</p>
<pre><code class="language-cel">[{&quot;n&quot;: &quot;b&quot;}, {&quot;n&quot;: &quot;a&quot;}].sortBy(x, x.n)   // [{&quot;n&quot;: &quot;a&quot;}, {&quot;n&quot;: &quot;b&quot;}]
</code></pre>
`},{id:"dict",title:"Dict",level:3,markdown:`### Dict

Builds a map from a list of alternating keys and values; keys are converted to strings, and an odd trailing key maps to \`""\`.

\`\`\`cel
Dict(["a", 1, "b", "x"])   // {"a": 1, "b": "x"}
Dict(["a", 1, "b"])        // {"a": 1, "b": ""}
\`\`\`

`,html:`<h3 id="dict">Dict</h3>
<p>Builds a map from a list of alternating keys and values; keys are converted to strings, and an odd trailing key maps to <code>&quot;&quot;</code>.</p>
<pre><code class="language-cel">Dict([&quot;a&quot;, 1, &quot;b&quot;, &quot;x&quot;])   // {&quot;a&quot;: 1, &quot;b&quot;: &quot;x&quot;}
Dict([&quot;a&quot;, 1, &quot;b&quot;])        // {&quot;a&quot;: 1, &quot;b&quot;: &quot;&quot;}
</code></pre>
`},{id:"append",title:"Append",level:3,markdown:'### Append\n\nDeclared as `Append(value, list)` to return a new list with `value` added at the end, but it currently fails for every CEL list with "expected an array or slice". Use `list + [value]` instead.\n\n```cel\n[1, 2] + [3]   // [1, 2, 3]\n```\n\n',html:`<h3 id="append">Append</h3>
<p>Declared as <code>Append(value, list)</code> to return a new list with <code>value</code> added at the end, but it currently fails for every CEL list with &quot;expected an array or slice&quot;. Use <code>list + [value]</code> instead.</p>
<pre><code class="language-cel">[1, 2] + [3]   // [1, 2, 3]
</code></pre>
`},{id:"prepend",title:"Prepend",level:3,markdown:'### Prepend\n\nDeclared as `Prepend(value, list)` to return a new list with `value` added at the start, but it currently fails for every CEL list with "expected an array or slice". Use `[value] + list` instead.\n\n```cel\n[0] + [1, 2]   // [0, 1, 2]\n```\n\n---\n\n',html:`<h3 id="prepend">Prepend</h3>
<p>Declared as <code>Prepend(value, list)</code> to return a new list with <code>value</code> added at the start, but it currently fails for every CEL list with &quot;expected an array or slice&quot;. Use <code>[value] + list</code> instead.</p>
<pre><code class="language-cel">[0] + [1, 2]   // [0, 1, 2]
</code></pre>
<hr>
`},{id:"sets",title:"sets",level:2,markdown:`## sets

`,html:`<h2 id="sets">sets</h2>
`},{id:"setscontains",title:"sets.contains",level:3,markdown:`### sets.contains

Returns whether the first list contains all elements of the second list.

\`\`\`cel
sets.contains([], [])               // true
sets.contains([], [1])              // false
sets.contains([1, 2, 3, 4], [2, 3]) // true
\`\`\`

`,html:`<h3 id="setscontains">sets.contains</h3>
<p>Returns whether the first list contains all elements of the second list.</p>
<pre><code class="language-cel">sets.contains([], [])               // true
sets.contains([], [1])              // false
sets.contains([1, 2, 3, 4], [2, 3]) // true
</code></pre>
`},{id:"setsequivalent",title:"sets.equivalent",level:3,markdown:`### sets.equivalent

Returns whether two lists are set-equivalent.

\`\`\`cel
sets.equivalent([], [])             // true
sets.equivalent([1], [1, 1])        // true
sets.equivalent([1, 2, 3], [3u, 2.0, 1]) // true
\`\`\`

`,html:`<h3 id="setsequivalent">sets.equivalent</h3>
<p>Returns whether two lists are set-equivalent.</p>
<pre><code class="language-cel">sets.equivalent([], [])             // true
sets.equivalent([1], [1, 1])        // true
sets.equivalent([1, 2, 3], [3u, 2.0, 1]) // true
</code></pre>
`},{id:"setsintersects",title:"sets.intersects",level:3,markdown:`### sets.intersects

Returns whether the two lists share at least one common element.

\`\`\`cel
sets.intersects([1], [])            // false
sets.intersects([1], [1, 2])        // true
\`\`\`

---

`,html:`<h3 id="setsintersects">sets.intersects</h3>
<p>Returns whether the two lists share at least one common element.</p>
<pre><code class="language-cel">sets.intersects([1], [])            // false
sets.intersects([1], [1, 2])        // true
</code></pre>
<hr>
`},{id:"csv",title:"csv",level:2,markdown:`## csv

`,html:`<h2 id="csv">csv</h2>
`},{id:"csv-1",title:"CSV",level:3,markdown:`### CSV

Converts a CSV formatted array into a two-dimensional array.

\`\`\`cel
CSV(["Alice,30", "Bob,31"])[0][0]   // "Alice"
\`\`\`

`,html:`<h3 id="csv-1">CSV</h3>
<p>Converts a CSV formatted array into a two-dimensional array.</p>
<pre><code class="language-cel">CSV([&quot;Alice,30&quot;, &quot;Bob,31&quot;])[0][0]   // &quot;Alice&quot;
</code></pre>
`},{id:"datacsvbyrow",title:"data.CSVByRow",level:3,markdown:'### data.CSVByRow\n\nParses CSV into a list of rows, each a map from column name to cell string. The argument is a list: `[csv]` takes the column names from the first line, `[delim, csv]` also sets a one-character delimiter, `[header, csv]` names the columns with a comma-separated header (`""` names them `A`, `B`, …), and `[delim, header, csv]` sets both.\n\n```cel\ndata.CSVByRow(["name,age\\nAlice,30\\nBob,31"])   // [{"name": "Alice", "age": "30"}, {"name": "Bob", "age": "31"}]\ndata.CSVByRow([";", "name;age\\nAlice;30"])      // [{"name": "Alice", "age": "30"}]\ndata.CSVByRow(["", "Alice,30"])                 // [{"A": "Alice", "B": "30"}]\n```\n\n',html:`<h3 id="datacsvbyrow">data.CSVByRow</h3>
<p>Parses CSV into a list of rows, each a map from column name to cell string. The argument is a list: <code>[csv]</code> takes the column names from the first line, <code>[delim, csv]</code> also sets a one-character delimiter, <code>[header, csv]</code> names the columns with a comma-separated header (<code>&quot;&quot;</code> names them <code>A</code>, <code>B</code>, …), and <code>[delim, header, csv]</code> sets both.</p>
<pre><code class="language-cel">data.CSVByRow([&quot;name,age\\nAlice,30\\nBob,31&quot;])   // [{&quot;name&quot;: &quot;Alice&quot;, &quot;age&quot;: &quot;30&quot;}, {&quot;name&quot;: &quot;Bob&quot;, &quot;age&quot;: &quot;31&quot;}]
data.CSVByRow([&quot;;&quot;, &quot;name;age\\nAlice;30&quot;])      // [{&quot;name&quot;: &quot;Alice&quot;, &quot;age&quot;: &quot;30&quot;}]
data.CSVByRow([&quot;&quot;, &quot;Alice,30&quot;])                 // [{&quot;A&quot;: &quot;Alice&quot;, &quot;B&quot;: &quot;30&quot;}]
</code></pre>
`},{id:"datacsvbycolumn",title:"data.CSVByColumn",level:3,markdown:`### data.CSVByColumn

Parses CSV into a map from column name to the list of that column's cells. It takes the same list argument as \`data.CSVByRow\`.

\`\`\`cel
data.CSVByColumn(["name,age\\nAlice,30\\nBob,31"])   // {"name": ["Alice", "Bob"], "age": ["30", "31"]}
\`\`\`

`,html:`<h3 id="datacsvbycolumn">data.CSVByColumn</h3>
<p>Parses CSV into a map from column name to the list of that column's cells. It takes the same list argument as <code>data.CSVByRow</code>.</p>
<pre><code class="language-cel">data.CSVByColumn([&quot;name,age\\nAlice,30\\nBob,31&quot;])   // {&quot;name&quot;: [&quot;Alice&quot;, &quot;Bob&quot;], &quot;age&quot;: [&quot;30&quot;, &quot;31&quot;]}
</code></pre>
`},{id:"tocsv",title:"toCSV",level:3,markdown:'### toCSV\n\nRenders a two-dimensional array of rows as RFC 4180 CSV with CRLF line endings. The argument is a list: `[rows]` uses `,`, `[delim, rows]` uses a one-character delimiter. The rows must come from the input data; a list of lists written in the expression is refused with "must be a two-dimensional array".\n\n```cel\ntoCSV([rows])          // "a,b\\r\\nc,d\\r\\n"  where rows = [["a", "b"], ["c", "d"]]\ntoCSV([";", rows])     // "a;b\\r\\nc;d\\r\\n"\n```\n\n---\n\n',html:`<h3 id="tocsv">toCSV</h3>
<p>Renders a two-dimensional array of rows as RFC 4180 CSV with CRLF line endings. The argument is a list: <code>[rows]</code> uses <code>,</code>, <code>[delim, rows]</code> uses a one-character delimiter. The rows must come from the input data; a list of lists written in the expression is refused with &quot;must be a two-dimensional array&quot;.</p>
<pre><code class="language-cel">toCSV([rows])          // &quot;a,b\\r\\nc,d\\r\\n&quot;  where rows = [[&quot;a&quot;, &quot;b&quot;], [&quot;c&quot;, &quot;d&quot;]]
toCSV([&quot;;&quot;, rows])     // &quot;a;b\\r\\nc;d\\r\\n&quot;
</code></pre>
<hr>
`},{id:"crypto",title:"crypto",level:2,markdown:`## crypto

Each hash takes a string (another value is hashed by its string form). The plain functions return the digest as lowercase hex; the \`…Bytes\` variants return the raw digest as bytes.

`,html:`<h2 id="crypto">crypto</h2>
<p>Each hash takes a string (another value is hashed by its string form). The plain functions return the digest as lowercase hex; the <code>…Bytes</code> variants return the raw digest as bytes.</p>
`},{id:"cryptosha1",title:"crypto.SHA1",level:3,markdown:`### crypto.SHA1

Returns the SHA-1 digest of its argument as a hex string. SHA-1 is broken for security purposes; use it only for checksums and identifiers.

\`\`\`cel
crypto.SHA1("hello")    // "aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d"
\`\`\`

`,html:`<h3 id="cryptosha1">crypto.SHA1</h3>
<p>Returns the SHA-1 digest of its argument as a hex string. SHA-1 is broken for security purposes; use it only for checksums and identifiers.</p>
<pre><code class="language-cel">crypto.SHA1(&quot;hello&quot;)    // &quot;aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d&quot;
</code></pre>
`},{id:"cryptosha224",title:"crypto.SHA224",level:3,markdown:`### crypto.SHA224

Returns the SHA-224 digest of its argument as a hex string.

\`\`\`cel
crypto.SHA224("hello")  // "ea09ae9cc6768c50fcee903ed054556e5bfc8347907f12598aa24193"
\`\`\`

`,html:`<h3 id="cryptosha224">crypto.SHA224</h3>
<p>Returns the SHA-224 digest of its argument as a hex string.</p>
<pre><code class="language-cel">crypto.SHA224(&quot;hello&quot;)  // &quot;ea09ae9cc6768c50fcee903ed054556e5bfc8347907f12598aa24193&quot;
</code></pre>
`},{id:"cryptosha256",title:"crypto.SHA256",level:3,markdown:`### crypto.SHA256

Returns the SHA-256 digest of its argument as a hex string.

\`\`\`cel
crypto.SHA256("hello")  // "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
\`\`\`

`,html:`<h3 id="cryptosha256">crypto.SHA256</h3>
<p>Returns the SHA-256 digest of its argument as a hex string.</p>
<pre><code class="language-cel">crypto.SHA256(&quot;hello&quot;)  // &quot;2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824&quot;
</code></pre>
`},{id:"cryptosha384",title:"crypto.SHA384",level:3,markdown:`### crypto.SHA384

Returns the SHA-384 digest of its argument as a hex string.

\`\`\`cel
crypto.SHA384("hello")  // "59e1748777448c69de6b800d7a33bbfb9ff1b463e44354c3553bcdb9c666fa90125a3c79f90397bdf5f6a13de828684f"
\`\`\`

`,html:`<h3 id="cryptosha384">crypto.SHA384</h3>
<p>Returns the SHA-384 digest of its argument as a hex string.</p>
<pre><code class="language-cel">crypto.SHA384(&quot;hello&quot;)  // &quot;59e1748777448c69de6b800d7a33bbfb9ff1b463e44354c3553bcdb9c666fa90125a3c79f90397bdf5f6a13de828684f&quot;
</code></pre>
`},{id:"cryptosha512",title:"crypto.SHA512",level:3,markdown:`### crypto.SHA512

Returns the SHA-512 digest of its argument as a hex string.

\`\`\`cel
crypto.SHA512("hello")  // "9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca72323c3d99ba5c11d7c7acc6e14b8c5da0c4663475c2e5c3adef46f73bcdec043"
\`\`\`

`,html:`<h3 id="cryptosha512">crypto.SHA512</h3>
<p>Returns the SHA-512 digest of its argument as a hex string.</p>
<pre><code class="language-cel">crypto.SHA512(&quot;hello&quot;)  // &quot;9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca72323c3d99ba5c11d7c7acc6e14b8c5da0c4663475c2e5c3adef46f73bcdec043&quot;
</code></pre>
`},{id:"cryptosha512_224",title:"crypto.SHA512_224",level:3,markdown:`### crypto.SHA512_224

Returns the SHA-512/224 digest of its argument as a hex string.

\`\`\`cel
crypto.SHA512_224("hello")  // "fe8509ed1fb7dcefc27e6ac1a80eddbec4cb3d2c6fe565244374061c"
\`\`\`

`,html:`<h3 id="cryptosha512_224">crypto.SHA512_224</h3>
<p>Returns the SHA-512/224 digest of its argument as a hex string.</p>
<pre><code class="language-cel">crypto.SHA512_224(&quot;hello&quot;)  // &quot;fe8509ed1fb7dcefc27e6ac1a80eddbec4cb3d2c6fe565244374061c&quot;
</code></pre>
`},{id:"cryptosha512_256",title:"crypto.SHA512_256",level:3,markdown:`### crypto.SHA512_256

Returns the SHA-512/256 digest of its argument as a hex string.

\`\`\`cel
crypto.SHA512_256("hello")  // "e30d87cfa2a75db545eac4d61baf970366a8357c7f72fa95b52d0accb698f13a"
\`\`\`

`,html:`<h3 id="cryptosha512_256">crypto.SHA512_256</h3>
<p>Returns the SHA-512/256 digest of its argument as a hex string.</p>
<pre><code class="language-cel">crypto.SHA512_256(&quot;hello&quot;)  // &quot;e30d87cfa2a75db545eac4d61baf970366a8357c7f72fa95b52d0accb698f13a&quot;
</code></pre>
`},{id:"cryptosha1bytes",title:"crypto.SHA1Bytes",level:3,markdown:`### crypto.SHA1Bytes

Returns the SHA-1 digest of its argument as bytes.

\`\`\`cel
base64.encode(crypto.SHA1Bytes("hello"))
\`\`\`

`,html:`<h3 id="cryptosha1bytes">crypto.SHA1Bytes</h3>
<p>Returns the SHA-1 digest of its argument as bytes.</p>
<pre><code class="language-cel">base64.encode(crypto.SHA1Bytes(&quot;hello&quot;))
</code></pre>
`},{id:"cryptosha224bytes",title:"crypto.SHA224Bytes",level:3,markdown:`### crypto.SHA224Bytes

Returns the SHA-224 digest of its argument as bytes.

\`\`\`cel
crypto.SHA224Bytes("hello").size()   // 28
\`\`\`

`,html:`<h3 id="cryptosha224bytes">crypto.SHA224Bytes</h3>
<p>Returns the SHA-224 digest of its argument as bytes.</p>
<pre><code class="language-cel">crypto.SHA224Bytes(&quot;hello&quot;).size()   // 28
</code></pre>
`},{id:"cryptosha256bytes",title:"crypto.SHA256Bytes",level:3,markdown:`### crypto.SHA256Bytes

Returns the SHA-256 digest of its argument as bytes.

\`\`\`cel
base64.encode(crypto.SHA256Bytes("hello"))   // "LPJNul+wow4m6DsqxbninhsWHlwfp0JecwQzYpOLmCQ="
\`\`\`

`,html:`<h3 id="cryptosha256bytes">crypto.SHA256Bytes</h3>
<p>Returns the SHA-256 digest of its argument as bytes.</p>
<pre><code class="language-cel">base64.encode(crypto.SHA256Bytes(&quot;hello&quot;))   // &quot;LPJNul+wow4m6DsqxbninhsWHlwfp0JecwQzYpOLmCQ=&quot;
</code></pre>
`},{id:"cryptosha384bytes",title:"crypto.SHA384Bytes",level:3,markdown:`### crypto.SHA384Bytes

Returns the SHA-384 digest of its argument as bytes.

\`\`\`cel
crypto.SHA384Bytes("hello").size()   // 48
\`\`\`

`,html:`<h3 id="cryptosha384bytes">crypto.SHA384Bytes</h3>
<p>Returns the SHA-384 digest of its argument as bytes.</p>
<pre><code class="language-cel">crypto.SHA384Bytes(&quot;hello&quot;).size()   // 48
</code></pre>
`},{id:"cryptosha512bytes",title:"crypto.SHA512Bytes",level:3,markdown:`### crypto.SHA512Bytes

Returns the SHA-512 digest of its argument as bytes.

\`\`\`cel
crypto.SHA512Bytes("hello").size()   // 64
\`\`\`

`,html:`<h3 id="cryptosha512bytes">crypto.SHA512Bytes</h3>
<p>Returns the SHA-512 digest of its argument as bytes.</p>
<pre><code class="language-cel">crypto.SHA512Bytes(&quot;hello&quot;).size()   // 64
</code></pre>
`},{id:"cryptosha512_224bytes",title:"crypto.SHA512_224Bytes",level:3,markdown:`### crypto.SHA512_224Bytes

Returns the SHA-512/224 digest of its argument as bytes.

\`\`\`cel
crypto.SHA512_224Bytes("hello").size()   // 28
\`\`\`

`,html:`<h3 id="cryptosha512_224bytes">crypto.SHA512_224Bytes</h3>
<p>Returns the SHA-512/224 digest of its argument as bytes.</p>
<pre><code class="language-cel">crypto.SHA512_224Bytes(&quot;hello&quot;).size()   // 28
</code></pre>
`},{id:"cryptosha512_256bytes",title:"crypto.SHA512_256Bytes",level:3,markdown:`### crypto.SHA512_256Bytes

Returns the SHA-512/256 digest of its argument as bytes.

\`\`\`cel
crypto.SHA512_256Bytes("hello").size()   // 32
\`\`\`

---

`,html:`<h3 id="cryptosha512_256bytes">crypto.SHA512_256Bytes</h3>
<p>Returns the SHA-512/256 digest of its argument as bytes.</p>
<pre><code class="language-cel">crypto.SHA512_256Bytes(&quot;hello&quot;).size()   // 32
</code></pre>
<hr>
`},{id:"dates",title:"dates",level:2,markdown:`## dates

`,html:`<h2 id="dates">dates</h2>
`},{id:"timestamp",title:"timestamp",level:3,markdown:`### timestamp

Represents a point in time.

\`\`\`cel
timestamp("2023-01-01T00:00:00Z")
timestamp("2023-07-04T12:00:00Z")
\`\`\`

`,html:`<h3 id="timestamp">timestamp</h3>
<p>Represents a point in time.</p>
<pre><code class="language-cel">timestamp(&quot;2023-01-01T00:00:00Z&quot;)
timestamp(&quot;2023-07-04T12:00:00Z&quot;)
</code></pre>
`},{id:"getdate",title:".getDate",level:3,markdown:`### .getDate

Extracts the date part from a timestamp.

\`\`\`cel
"2023-01-01T12:34:56Z".getDate()    // "2023-01-01"
\`\`\`

`,html:`<h3 id="getdate">.getDate</h3>
<p>Extracts the date part from a timestamp.</p>
<pre><code class="language-cel">&quot;2023-01-01T12:34:56Z&quot;.getDate()    // &quot;2023-01-01&quot;
</code></pre>
`},{id:"date-part-accessors",title:"Date Part Accessors",level:3,markdown:"### Date Part Accessors\n\n| Function | Description | Range |\n|---|---|---|\n| `<date>.getDayOfMonth()` | Day of the month | 1–31 |\n| `<date>.getDayOfWeek()` | Day of the week (Sunday=0) | 0–6 |\n| `<date>.getDayOfYear()` | Day of the year | 1–366 |\n| `<date>.getFullYear()` | Full 4-digit year | |\n| `<date>.getHours()` | Hour | 0–23 |\n| `<date>.getMilliseconds()` | Milliseconds | 0–999 |\n| `<date>.getMinutes()` | Minutes | 0–59 |\n| `<date>.getMonth()` | Month (January=0) | 0–11 |\n| `<date>.getSeconds()` | Seconds | 0–59 |\n\n",html:`<h3 id="date-part-accessors">Date Part Accessors</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Description</th>
<th>Range</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>&lt;date&gt;.getDayOfMonth()</code></td>
<td>Day of the month</td>
<td>1–31</td>
</tr>
<tr>
<td><code>&lt;date&gt;.getDayOfWeek()</code></td>
<td>Day of the week (Sunday=0)</td>
<td>0–6</td>
</tr>
<tr>
<td><code>&lt;date&gt;.getDayOfYear()</code></td>
<td>Day of the year</td>
<td>1–366</td>
</tr>
<tr>
<td><code>&lt;date&gt;.getFullYear()</code></td>
<td>Full 4-digit year</td>
<td></td>
</tr>
<tr>
<td><code>&lt;date&gt;.getHours()</code></td>
<td>Hour</td>
<td>0–23</td>
</tr>
<tr>
<td><code>&lt;date&gt;.getMilliseconds()</code></td>
<td>Milliseconds</td>
<td>0–999</td>
</tr>
<tr>
<td><code>&lt;date&gt;.getMinutes()</code></td>
<td>Minutes</td>
<td>0–59</td>
</tr>
<tr>
<td><code>&lt;date&gt;.getMonth()</code></td>
<td>Month (January=0)</td>
<td>0–11</td>
</tr>
<tr>
<td><code>&lt;date&gt;.getSeconds()</code></td>
<td>Seconds</td>
<td>0–59</td>
</tr>
</tbody>
</table>
`},{id:"format",title:".format",level:3,markdown:'### .format\n\nRenders a timestamp in UTC: RFC3339 with no argument, otherwise the given Go layout, optionally in a named IANA zone. `string(timestamp)` keeps the zone the value was made in, so `string(time.Now())` renders in the host\'s zone; `format()` does not. An empty layout or an unknown zone is an error. Named zones need a zoneinfo database: `ceval` and the playground embed one, while a program using gomplate as a library must import `time/tzdata` if its host may not have one.\n\n```cel\ntimestamp("2026-12-16T10:00:42+02:00").format()                         // "2026-12-16T08:00:42Z"\ntimestamp("2026-12-16T10:00:42+02:00").format("2006-01-02 15:04")       // "2026-12-16 08:00"\ntimestamp("2026-12-16T08:00:42Z").format("15:04 MST", "Africa/Harare")  // "10:00 CAT"\n```\n\n',html:`<h3 id="format">.format</h3>
<p>Renders a timestamp in UTC: RFC3339 with no argument, otherwise the given Go layout, optionally in a named IANA zone. <code>string(timestamp)</code> keeps the zone the value was made in, so <code>string(time.Now())</code> renders in the host's zone; <code>format()</code> does not. An empty layout or an unknown zone is an error. Named zones need a zoneinfo database: <code>ceval</code> and the playground embed one, while a program using gomplate as a library must import <code>time/tzdata</code> if its host may not have one.</p>
<pre><code class="language-cel">timestamp(&quot;2026-12-16T10:00:42+02:00&quot;).format()                         // &quot;2026-12-16T08:00:42Z&quot;
timestamp(&quot;2026-12-16T10:00:42+02:00&quot;).format(&quot;2006-01-02 15:04&quot;)       // &quot;2026-12-16 08:00&quot;
timestamp(&quot;2026-12-16T08:00:42Z&quot;).format(&quot;15:04 MST&quot;, &quot;Africa/Harare&quot;)  // &quot;10:00 CAT&quot;
</code></pre>
`},{id:"utc",title:".utc",level:3,markdown:'### .utc\n\nReturns the same instant in UTC, so `string()` renders it with a `Z` suffix.\n\n```cel\nstring(time.Now().utc())                                   // "2026-12-21T12:04:44.123Z"\nstring(timestamp("2026-12-16T10:00:42+02:00").utc())       // "2026-12-16T08:00:42Z"\n```\n\n',html:`<h3 id="utc">.utc</h3>
<p>Returns the same instant in UTC, so <code>string()</code> renders it with a <code>Z</code> suffix.</p>
<pre><code class="language-cel">string(time.Now().utc())                                   // &quot;2026-12-21T12:04:44.123Z&quot;
string(timestamp(&quot;2026-12-16T10:00:42+02:00&quot;).utc())       // &quot;2026-12-16T08:00:42Z&quot;
</code></pre>
`},{id:"truncate",title:".truncate",level:3,markdown:`### .truncate

Rounds a timestamp down to a multiple of a positive duration, in UTC.

\`\`\`cel
time.Now().truncate(duration("1m")).format()                                // "2026-12-21T12:04:00Z"
timestamp("2026-12-16T10:07:42+02:00").truncate(duration("5m")).format()    // "2026-12-16T08:05:00Z"
\`\`\`

`,html:`<h3 id="truncate">.truncate</h3>
<p>Rounds a timestamp down to a multiple of a positive duration, in UTC.</p>
<pre><code class="language-cel">time.Now().truncate(duration(&quot;1m&quot;)).format()                                // &quot;2026-12-21T12:04:00Z&quot;
timestamp(&quot;2026-12-16T10:07:42+02:00&quot;).truncate(duration(&quot;5m&quot;)).format()    // &quot;2026-12-16T08:05:00Z&quot;
</code></pre>
`},{id:"duration",title:"duration",level:3,markdown:`### duration

Parses a string into a duration.

\`\`\`cel
duration("5h")    // 5 hours
duration("30m")   // 30 minutes
duration("7d")    // 7 days
\`\`\`

`,html:`<h3 id="duration">duration</h3>
<p>Parses a string into a duration.</p>
<pre><code class="language-cel">duration(&quot;5h&quot;)    // 5 hours
duration(&quot;30m&quot;)   // 30 minutes
duration(&quot;7d&quot;)    // 7 days
</code></pre>
`},{id:"timezonename",title:"time.ZoneName",level:3,markdown:`### time.ZoneName

Returns the name of the local system's time zone.

\`\`\`cel
time.ZoneName()   // "PST"
\`\`\`

`,html:`<h3 id="timezonename">time.ZoneName</h3>
<p>Returns the name of the local system's time zone.</p>
<pre><code class="language-cel">time.ZoneName()   // &quot;PST&quot;
</code></pre>
`},{id:"timezoneoffset",title:"time.ZoneOffset",level:3,markdown:`### time.ZoneOffset

Returns the offset of the local system's time zone in minutes.

\`\`\`cel
time.ZoneOffset()   // -480 (for PST)
\`\`\`

`,html:`<h3 id="timezoneoffset">time.ZoneOffset</h3>
<p>Returns the offset of the local system's time zone in minutes.</p>
<pre><code class="language-cel">time.ZoneOffset()   // -480 (for PST)
</code></pre>
`},{id:"timeparse",title:"time.Parse",level:3,markdown:`### time.Parse

Parses a string into a time object using a specified layout.

\`\`\`cel
time.Parse("2006-01-02", "2023-09-26")
time.Parse("02-01-2006", "26-09-2023")
time.Parse("15:04 02-01-2006", "14:30 26-09-2023")
\`\`\`

`,html:`<h3 id="timeparse">time.Parse</h3>
<p>Parses a string into a time object using a specified layout.</p>
<pre><code class="language-cel">time.Parse(&quot;2006-01-02&quot;, &quot;2023-09-26&quot;)
time.Parse(&quot;02-01-2006&quot;, &quot;26-09-2023&quot;)
time.Parse(&quot;15:04 02-01-2006&quot;, &quot;14:30 26-09-2023&quot;)
</code></pre>
`},{id:"timeparselocal",title:"time.ParseLocal",level:3,markdown:`### time.ParseLocal

Parses a string into a time object using the local time zone.

\`\`\`cel
time.ParseLocal("2006-01-02 15:04", "2023-09-26 14:30")
\`\`\`

`,html:`<h3 id="timeparselocal">time.ParseLocal</h3>
<p>Parses a string into a time object using the local time zone.</p>
<pre><code class="language-cel">time.ParseLocal(&quot;2006-01-02 15:04&quot;, &quot;2023-09-26 14:30&quot;)
</code></pre>
`},{id:"timeparseinlocation",title:"time.ParseInLocation",level:3,markdown:`### time.ParseInLocation

Parses a string into a time object for a specific time zone.

\`\`\`cel
time.ParseInLocation("2006-01-02", "America/New_York", "2023-09-26")
time.ParseInLocation("02-01-2006", "Europe/London", "26-09-2023")
time.ParseInLocation("15:04 02-01-2006", "Asia/Tokyo", "14:30 26-09-2023")
\`\`\`

`,html:`<h3 id="timeparseinlocation">time.ParseInLocation</h3>
<p>Parses a string into a time object for a specific time zone.</p>
<pre><code class="language-cel">time.ParseInLocation(&quot;2006-01-02&quot;, &quot;America/New_York&quot;, &quot;2023-09-26&quot;)
time.ParseInLocation(&quot;02-01-2006&quot;, &quot;Europe/London&quot;, &quot;26-09-2023&quot;)
time.ParseInLocation(&quot;15:04 02-01-2006&quot;, &quot;Asia/Tokyo&quot;, &quot;14:30 26-09-2023&quot;)
</code></pre>
`},{id:"timenow",title:"time.Now",level:3,markdown:`### time.Now

Returns the current time.

\`\`\`cel
time.Now()
\`\`\`

`,html:`<h3 id="timenow">time.Now</h3>
<p>Returns the current time.</p>
<pre><code class="language-cel">time.Now()
</code></pre>
`},{id:"timeparseduration",title:"time.ParseDuration",level:3,markdown:`### time.ParseDuration

Parses a string into a duration with support for days.

\`\`\`cel
time.ParseDuration("1h30m")    // 1 hour 30 minutes
time.ParseDuration("7d")       // 7 days
time.ParseDuration("30d12h")   // 30 days and 12 hours
time.ParseDuration("-2h45m")   // negative duration
\`\`\`

`,html:`<h3 id="timeparseduration">time.ParseDuration</h3>
<p>Parses a string into a duration with support for days.</p>
<pre><code class="language-cel">time.ParseDuration(&quot;1h30m&quot;)    // 1 hour 30 minutes
time.ParseDuration(&quot;7d&quot;)       // 7 days
time.ParseDuration(&quot;30d12h&quot;)   // 30 days and 12 hours
time.ParseDuration(&quot;-2h45m&quot;)   // negative duration
</code></pre>
`},{id:"timesince",title:"time.Since",level:3,markdown:`### time.Since

Calculates the duration elapsed since a given time.

\`\`\`cel
time.Since(time.Parse("2006-01-02", "2023-09-26"))
time.Since(time.Now())    // very small duration
\`\`\`

`,html:`<h3 id="timesince">time.Since</h3>
<p>Calculates the duration elapsed since a given time.</p>
<pre><code class="language-cel">time.Since(time.Parse(&quot;2006-01-02&quot;, &quot;2023-09-26&quot;))
time.Since(time.Now())    // very small duration
</code></pre>
`},{id:"timeuntil",title:"time.Until",level:3,markdown:`### time.Until

Calculates the duration remaining until a specified future time.

\`\`\`cel
time.Until(time.Parse("2006-01-02", "2023-10-01"))
\`\`\`

`,html:`<h3 id="timeuntil">time.Until</h3>
<p>Calculates the duration remaining until a specified future time.</p>
<pre><code class="language-cel">time.Until(time.Parse(&quot;2006-01-02&quot;, &quot;2023-10-01&quot;))
</code></pre>
`},{id:"timeparsedatetime",title:"time.ParseDateTime",level:3,markdown:'### time.ParseDateTime\n\nParses a date-time string in any of the common forms and returns a timestamp, or `null` when none applies. It accepts datemath (`now-1h`, `now/d`), Unix seconds (10 digits) and milliseconds (13 digits), RFC 3339 with or without fractional seconds or a zone, an ISO date, and `2006-01-02 15:04:05` with optional fractional seconds or a zone abbreviation.\n\n```cel\ntime.ParseDateTime("2023-11-14T22:13:20Z")   // 2023-11-14T22:13:20Z\ntime.ParseDateTime("2023-11-14")             // 2023-11-14T00:00:00Z\ntime.ParseDateTime("1700000000")             // 2023-11-14T22:13:20Z, in the local zone\ntime.ParseDateTime("now-1h")                 // one hour ago\ntime.ParseDateTime("garbage")                // null\n```\n\n',html:`<h3 id="timeparsedatetime">time.ParseDateTime</h3>
<p>Parses a date-time string in any of the common forms and returns a timestamp, or <code>null</code> when none applies. It accepts datemath (<code>now-1h</code>, <code>now/d</code>), Unix seconds (10 digits) and milliseconds (13 digits), RFC 3339 with or without fractional seconds or a zone, an ISO date, and <code>2006-01-02 15:04:05</code> with optional fractional seconds or a zone abbreviation.</p>
<pre><code class="language-cel">time.ParseDateTime(&quot;2023-11-14T22:13:20Z&quot;)   // 2023-11-14T22:13:20Z
time.ParseDateTime(&quot;2023-11-14&quot;)             // 2023-11-14T00:00:00Z
time.ParseDateTime(&quot;1700000000&quot;)             // 2023-11-14T22:13:20Z, in the local zone
time.ParseDateTime(&quot;now-1h&quot;)                 // one hour ago
time.ParseDateTime(&quot;garbage&quot;)                // null
</code></pre>
`},{id:"timeintimerange",title:"time.InTimeRange",level:3,markdown:'### time.InTimeRange\n\nReturns whether the time of day of a timestamp (or RFC 3339 string) lies within `[start, end]`, both inclusive. `start` and `end` are `"HH:MM"` or `"HH:MM:SS"`; the time of day is read in the value\'s own offset, and the range does not wrap past midnight.\n\n```cel\ntime.InTimeRange("2023-11-14T10:30:00Z", "09:00", "17:00")              // true\ntime.InTimeRange(timestamp("2023-11-14T18:00:00Z"), "09:00", "17:00")   // false\n```\n\n',html:`<h3 id="timeintimerange">time.InTimeRange</h3>
<p>Returns whether the time of day of a timestamp (or RFC 3339 string) lies within <code>[start, end]</code>, both inclusive. <code>start</code> and <code>end</code> are <code>&quot;HH:MM&quot;</code> or <code>&quot;HH:MM:SS&quot;</code>; the time of day is read in the value's own offset, and the range does not wrap past midnight.</p>
<pre><code class="language-cel">time.InTimeRange(&quot;2023-11-14T10:30:00Z&quot;, &quot;09:00&quot;, &quot;17:00&quot;)              // true
time.InTimeRange(timestamp(&quot;2023-11-14T18:00:00Z&quot;), &quot;09:00&quot;, &quot;17:00&quot;)   // false
</code></pre>
`},{id:"in_business_hours",title:"in_business_hours",level:3,markdown:'### in_business_hours\n\nReturns whether a date-time string falls within business hours: the `business_hours` property\'s intervals, by default Monday to Friday 09:00–17:00. Returns `null` when the property configures no intervals, and is an error when the string cannot be parsed as a time.\n\n```cel\nin_business_hours("2023-11-14T10:30:00Z")   // true  (a Tuesday)\nin_business_hours("2023-11-18T10:30:00Z")   // false (a Saturday)\n```\n\n',html:`<h3 id="in_business_hours">in_business_hours</h3>
<p>Returns whether a date-time string falls within business hours: the <code>business_hours</code> property's intervals, by default Monday to Friday 09:00–17:00. Returns <code>null</code> when the property configures no intervals, and is an error when the string cannot be parsed as a time.</p>
<pre><code class="language-cel">in_business_hours(&quot;2023-11-14T10:30:00Z&quot;)   // true  (a Tuesday)
in_business_hours(&quot;2023-11-18T10:30:00Z&quot;)   // false (a Saturday)
</code></pre>
`},{id:"date",title:"date",level:3,markdown:'### date\n\nReturns the calendar day of a timestamp or RFC 3339 string as `YYYY-MM-DD`, in UTC. Callable as `date(x)` or `x.date()`; any other string or type is an error.\n\n```cel\ndate(timestamp("2023-11-14T10:00:00Z"))   // "2023-11-14"\ndate("2023-11-14T23:30:00-02:00")         // "2023-11-15"\n"2023-11-14T10:00:00Z".date()             // "2023-11-14"\n```\n\n',html:`<h3 id="date">date</h3>
<p>Returns the calendar day of a timestamp or RFC 3339 string as <code>YYYY-MM-DD</code>, in UTC. Callable as <code>date(x)</code> or <code>x.date()</code>; any other string or type is an error.</p>
<pre><code class="language-cel">date(timestamp(&quot;2023-11-14T10:00:00Z&quot;))   // &quot;2023-11-14&quot;
date(&quot;2023-11-14T23:30:00-02:00&quot;)         // &quot;2023-11-15&quot;
&quot;2023-11-14T10:00:00Z&quot;.date()             // &quot;2023-11-14&quot;
</code></pre>
`},{id:"age",title:"Age",level:3,markdown:`### Age

Returns the duration elapsed since an RFC 3339 timestamp string; a number is read as a duration in nanoseconds instead. An unparseable string is an error. \`age\` is an alias.

\`\`\`cel
Age("2020-01-01T00:00:00Z") > duration("24h")   // true
Age(90)                                         // duration("90ns")
\`\`\`

`,html:`<h3 id="age">Age</h3>
<p>Returns the duration elapsed since an RFC 3339 timestamp string; a number is read as a duration in nanoseconds instead. An unparseable string is an error. <code>age</code> is an alias.</p>
<pre><code class="language-cel">Age(&quot;2020-01-01T00:00:00Z&quot;) &gt; duration(&quot;24h&quot;)   // true
Age(90)                                         // duration(&quot;90ns&quot;)
</code></pre>
`},{id:"age-1",title:"age",level:3,markdown:'### age\n\nAlias of `Age`: the duration elapsed since an RFC 3339 timestamp string, or a number of nanoseconds as a duration.\n\n```cel\nage("2020-01-01T00:00:00Z") > duration("24h")   // true\n```\n\n',html:`<h3 id="age-1">age</h3>
<p>Alias of <code>Age</code>: the duration elapsed since an RFC 3339 timestamp string, or a number of nanoseconds as a duration.</p>
<pre><code class="language-cel">age(&quot;2020-01-01T00:00:00Z&quot;) &gt; duration(&quot;24h&quot;)   // true
</code></pre>
`},{id:"humanduration",title:"HumanDuration",level:3,markdown:'### HumanDuration\n\nFormats a duration compactly: whole days as `d` and weeks as `w` past a day, sub-second values in `ms`/`µs`/`ns`, and zero units dropped. A non-duration argument returns `""`. Dropping zero units also currently eats a trailing `0` of a unit (`duration("90m")` renders `1h3`), so check values ending in `10s`, `30m` and similar.\n\n```cel\nHumanDuration(duration("2h5m"))   // "2h5m"\nHumanDuration(duration("49h"))    // "2d1h"\n```\n\n',html:`<h3 id="humanduration">HumanDuration</h3>
<p>Formats a duration compactly: whole days as <code>d</code> and weeks as <code>w</code> past a day, sub-second values in <code>ms</code>/<code>µs</code>/<code>ns</code>, and zero units dropped. A non-duration argument returns <code>&quot;&quot;</code>. Dropping zero units also currently eats a trailing <code>0</code> of a unit (<code>duration(&quot;90m&quot;)</code> renders <code>1h3</code>), so check values ending in <code>10s</code>, <code>30m</code> and similar.</p>
<pre><code class="language-cel">HumanDuration(duration(&quot;2h5m&quot;))   // &quot;2h5m&quot;
HumanDuration(duration(&quot;49h&quot;))    // &quot;2d1h&quot;
</code></pre>
`},{id:"timenanosecond",title:"time.Nanosecond",level:3,markdown:`### time.Nanosecond

Returns a duration of the given number of nanoseconds.

\`\`\`cel
time.Nanosecond(7)   // duration("7ns")
\`\`\`

`,html:`<h3 id="timenanosecond">time.Nanosecond</h3>
<p>Returns a duration of the given number of nanoseconds.</p>
<pre><code class="language-cel">time.Nanosecond(7)   // duration(&quot;7ns&quot;)
</code></pre>
`},{id:"timemicrosecond",title:"time.Microsecond",level:3,markdown:`### time.Microsecond

Returns a duration of the given number of microseconds.

\`\`\`cel
time.Microsecond(3)   // duration("3us")
\`\`\`

`,html:`<h3 id="timemicrosecond">time.Microsecond</h3>
<p>Returns a duration of the given number of microseconds.</p>
<pre><code class="language-cel">time.Microsecond(3)   // duration(&quot;3us&quot;)
</code></pre>
`},{id:"timemillisecond",title:"time.Millisecond",level:3,markdown:`### time.Millisecond

Returns a duration of the given number of milliseconds.

\`\`\`cel
time.Millisecond(250)   // duration("250ms")
\`\`\`

`,html:`<h3 id="timemillisecond">time.Millisecond</h3>
<p>Returns a duration of the given number of milliseconds.</p>
<pre><code class="language-cel">time.Millisecond(250)   // duration(&quot;250ms&quot;)
</code></pre>
`},{id:"timesecond",title:"time.Second",level:3,markdown:`### time.Second

Returns a duration of the given number of seconds.

\`\`\`cel
time.Second(5)   // duration("5s")
\`\`\`

`,html:`<h3 id="timesecond">time.Second</h3>
<p>Returns a duration of the given number of seconds.</p>
<pre><code class="language-cel">time.Second(5)   // duration(&quot;5s&quot;)
</code></pre>
`},{id:"timeminute",title:"time.Minute",level:3,markdown:`### time.Minute

Returns a duration of the given number of minutes.

\`\`\`cel
time.Minute(30)   // duration("30m")
\`\`\`

`,html:`<h3 id="timeminute">time.Minute</h3>
<p>Returns a duration of the given number of minutes.</p>
<pre><code class="language-cel">time.Minute(30)   // duration(&quot;30m&quot;)
</code></pre>
`},{id:"timehour",title:"time.Hour",level:3,markdown:`### time.Hour

Returns a duration of the given number of hours.

\`\`\`cel
time.Hour(2) == duration("2h")   // true
\`\`\`

`,html:`<h3 id="timehour">time.Hour</h3>
<p>Returns a duration of the given number of hours.</p>
<pre><code class="language-cel">time.Hour(2) == duration(&quot;2h&quot;)   // true
</code></pre>
`},{id:"timeunix",title:"time.Unix",level:3,markdown:'### time.Unix\n\nDeclared to convert seconds since the Unix epoch to a time, but in CEL it currently returns a two-element list `[time, error]` whose time is always the epoch (`1970-01-01T00:00:00Z` in the local zone), whatever the argument. Use `time.ParseDateTime` with a Unix-seconds string instead.\n\n```cel\ntime.ParseDateTime("1700000000")   // 2023-11-14T22:13:20Z\n```\n\n---\n\n',html:`<h3 id="timeunix">time.Unix</h3>
<p>Declared to convert seconds since the Unix epoch to a time, but in CEL it currently returns a two-element list <code>[time, error]</code> whose time is always the epoch (<code>1970-01-01T00:00:00Z</code> in the local zone), whatever the argument. Use <code>time.ParseDateTime</code> with a Unix-seconds string instead.</p>
<pre><code class="language-cel">time.ParseDateTime(&quot;1700000000&quot;)   // 2023-11-14T22:13:20Z
</code></pre>
<hr>
`},{id:"encode",title:"encode",level:2,markdown:`## encode

`,html:`<h2 id="encode">encode</h2>
`},{id:"urlencode",title:"urlencode",level:3,markdown:`### urlencode

Encodes a string as URL-encoded.

\`\`\`cel
urlencode("hello world ?")    // "hello+world+%3F"
\`\`\`

`,html:`<h3 id="urlencode">urlencode</h3>
<p>Encodes a string as URL-encoded.</p>
<pre><code class="language-cel">urlencode(&quot;hello world ?&quot;)    // &quot;hello+world+%3F&quot;
</code></pre>
`},{id:"urldecode",title:"urldecode",level:3,markdown:`### urldecode

Decodes a URL-encoded string.

\`\`\`cel
urldecode("hello+world+%3F")  // "hello world ?"
\`\`\`

---

`,html:`<h3 id="urldecode">urldecode</h3>
<p>Decodes a URL-encoded string.</p>
<pre><code class="language-cel">urldecode(&quot;hello+world+%3F&quot;)  // &quot;hello world ?&quot;
</code></pre>
<hr>
`},{id:"filepath",title:"filepath",level:2,markdown:`## filepath

`,html:`<h2 id="filepath">filepath</h2>
`},{id:"filepathbase",title:"filepath.Base",level:3,markdown:`### filepath.Base

Returns the last element of path.

\`\`\`cel
filepath.Base("/home/user/projects/gencel")   // "gencel"
\`\`\`

`,html:`<h3 id="filepathbase">filepath.Base</h3>
<p>Returns the last element of path.</p>
<pre><code class="language-cel">filepath.Base(&quot;/home/user/projects/gencel&quot;)   // &quot;gencel&quot;
</code></pre>
`},{id:"filepathclean",title:"filepath.Clean",level:3,markdown:`### filepath.Clean

Returns the shortest path equivalent by lexical processing.

\`\`\`cel
filepath.Clean("/foo/bar/../baz")    // "/foo/baz"
\`\`\`

`,html:`<h3 id="filepathclean">filepath.Clean</h3>
<p>Returns the shortest path equivalent by lexical processing.</p>
<pre><code class="language-cel">filepath.Clean(&quot;/foo/bar/../baz&quot;)    // &quot;/foo/baz&quot;
</code></pre>
`},{id:"filepathdir",title:"filepath.Dir",level:3,markdown:`### filepath.Dir

Returns all but the last element of path (the directory).

\`\`\`cel
filepath.Dir("/home/user/projects/gencel")   // "/home/user/projects"
\`\`\`

`,html:`<h3 id="filepathdir">filepath.Dir</h3>
<p>Returns all but the last element of path (the directory).</p>
<pre><code class="language-cel">filepath.Dir(&quot;/home/user/projects/gencel&quot;)   // &quot;/home/user/projects&quot;
</code></pre>
`},{id:"filepathext",title:"filepath.Ext",level:3,markdown:`### filepath.Ext

Returns the file name extension.

\`\`\`cel
filepath.Ext("/opt/image.jpg")    // ".jpg"
\`\`\`

`,html:`<h3 id="filepathext">filepath.Ext</h3>
<p>Returns the file name extension.</p>
<pre><code class="language-cel">filepath.Ext(&quot;/opt/image.jpg&quot;)    // &quot;.jpg&quot;
</code></pre>
`},{id:"filepathisabs",title:"filepath.IsAbs",level:3,markdown:`### filepath.IsAbs

Reports whether the path is absolute.

\`\`\`cel
filepath.IsAbs("/home/user/projects/gencel")   // true
filepath.IsAbs("projects/gencel")              // false
\`\`\`

`,html:`<h3 id="filepathisabs">filepath.IsAbs</h3>
<p>Reports whether the path is absolute.</p>
<pre><code class="language-cel">filepath.IsAbs(&quot;/home/user/projects/gencel&quot;)   // true
filepath.IsAbs(&quot;projects/gencel&quot;)              // false
</code></pre>
`},{id:"filepathjoin",title:"filepath.Join",level:3,markdown:`### filepath.Join

Joins path elements into a single path.

\`\`\`cel
filepath.Join(["/home/user", "projects", "gencel"])   // "/home/user/projects/gencel"
\`\`\`

`,html:`<h3 id="filepathjoin">filepath.Join</h3>
<p>Joins path elements into a single path.</p>
<pre><code class="language-cel">filepath.Join([&quot;/home/user&quot;, &quot;projects&quot;, &quot;gencel&quot;])   // &quot;/home/user/projects/gencel&quot;
</code></pre>
`},{id:"filepathmatch",title:"filepath.Match",level:3,markdown:`### filepath.Match

Reports whether a name matches the shell file name pattern.

\`\`\`cel
filepath.Match("*.txt", "foo.json")   // false
filepath.Match("*.txt", "foo.txt")    // true
\`\`\`

`,html:`<h3 id="filepathmatch">filepath.Match</h3>
<p>Reports whether a name matches the shell file name pattern.</p>
<pre><code class="language-cel">filepath.Match(&quot;*.txt&quot;, &quot;foo.json&quot;)   // false
filepath.Match(&quot;*.txt&quot;, &quot;foo.txt&quot;)    // true
</code></pre>
`},{id:"filepathrel",title:"filepath.Rel",level:3,markdown:`### filepath.Rel

Returns a relative path from basepath to targpath.

\`\`\`cel
filepath.Rel("/foo/bar", "/foo/bar/baz")   // "baz"
\`\`\`

`,html:`<h3 id="filepathrel">filepath.Rel</h3>
<p>Returns a relative path from basepath to targpath.</p>
<pre><code class="language-cel">filepath.Rel(&quot;/foo/bar&quot;, &quot;/foo/bar/baz&quot;)   // &quot;baz&quot;
</code></pre>
`},{id:"filepathsplit",title:"filepath.Split",level:3,markdown:`### filepath.Split

Splits path into directory and file name components.

\`\`\`cel
filepath.Split("/foo/bar/baz")   // ["/foo/bar/" "baz"]
\`\`\`

`,html:`<h3 id="filepathsplit">filepath.Split</h3>
<p>Splits path into directory and file name components.</p>
<pre><code class="language-cel">filepath.Split(&quot;/foo/bar/baz&quot;)   // [&quot;/foo/bar/&quot; &quot;baz&quot;]
</code></pre>
`},{id:"filepathfromslash",title:"filepath.FromSlash",level:3,markdown:`### filepath.FromSlash

Returns the path with each \`/\` replaced by the operating system's separator; on Linux and macOS the path is unchanged.

\`\`\`cel
filepath.FromSlash("a/b")   // "a/b" (on Windows "a\\\\b")
\`\`\`

`,html:`<h3 id="filepathfromslash">filepath.FromSlash</h3>
<p>Returns the path with each <code>/</code> replaced by the operating system's separator; on Linux and macOS the path is unchanged.</p>
<pre><code class="language-cel">filepath.FromSlash(&quot;a/b&quot;)   // &quot;a/b&quot; (on Windows &quot;a\\\\b&quot;)
</code></pre>
`},{id:"filepathtoslash",title:"filepath.ToSlash",level:3,markdown:'### filepath.ToSlash\n\nReturns the path with each operating-system separator replaced by `/`; on Linux and macOS the path is unchanged.\n\n```cel\nfilepath.ToSlash("a/b")     // "a/b" (on Windows "a\\\\b" also gives "a/b")\n```\n\n',html:`<h3 id="filepathtoslash">filepath.ToSlash</h3>
<p>Returns the path with each operating-system separator replaced by <code>/</code>; on Linux and macOS the path is unchanged.</p>
<pre><code class="language-cel">filepath.ToSlash(&quot;a/b&quot;)     // &quot;a/b&quot; (on Windows &quot;a\\\\b&quot; also gives &quot;a/b&quot;)
</code></pre>
`},{id:"filepathvolumename",title:"filepath.VolumeName",level:3,markdown:'### filepath.VolumeName\n\nReturns the leading volume name of a Windows path (`C:` or `\\\\host\\share`), and `""` on other operating systems.\n\n```cel\nfilepath.VolumeName("/a/b")   // ""\n```\n\n---\n\n',html:`<h3 id="filepathvolumename">filepath.VolumeName</h3>
<p>Returns the leading volume name of a Windows path (<code>C:</code> or <code>\\\\host\\share</code>), and <code>&quot;&quot;</code> on other operating systems.</p>
<pre><code class="language-cel">filepath.VolumeName(&quot;/a/b&quot;)   // &quot;&quot;
</code></pre>
<hr>
`},{id:"json",title:"JSON",level:2,markdown:`## JSON

`,html:`<h2 id="json">JSON</h2>
`},{id:"json-1",title:".JSON",level:3,markdown:`### .JSON

Parses a string into an object.

\`\`\`cel
'{"name": "Alice", "age": 30}'.JSON()
\`\`\`

`,html:`<h3 id="json-1">.JSON</h3>
<p>Parses a string into an object.</p>
<pre><code class="language-cel">'{&quot;name&quot;: &quot;Alice&quot;, &quot;age&quot;: 30}'.JSON()
</code></pre>
`},{id:"jsonarray",title:".JSONArray",level:3,markdown:`### .JSONArray

Parses a string into an array.

\`\`\`cel
'[{"name": "Alice"}, {"name": "Bob"}]'.JSONArray()
\`\`\`

`,html:`<h3 id="jsonarray">.JSONArray</h3>
<p>Parses a string into an array.</p>
<pre><code class="language-cel">'[{&quot;name&quot;: &quot;Alice&quot;}, {&quot;name&quot;: &quot;Bob&quot;}]'.JSONArray()
</code></pre>
`},{id:"tojson",title:".toJSON",level:3,markdown:`### .toJSON

Converts an object into a JSON formatted string.

\`\`\`cel
[{ name: "John" }].toJSON()      // '[{"name":"John"}]'
{'name': 'John'}.toJSON()        // '{"name":"John"}'
1.toJSON()                       // "1"
\`\`\`

`,html:`<h3 id="tojson">.toJSON</h3>
<p>Converts an object into a JSON formatted string.</p>
<pre><code class="language-cel">[{ name: &quot;John&quot; }].toJSON()      // '[{&quot;name&quot;:&quot;John&quot;}]'
{'name': 'John'}.toJSON()        // '{&quot;name&quot;:&quot;John&quot;}'
1.toJSON()                       // &quot;1&quot;
</code></pre>
`},{id:"tojsonpretty",title:".toJSONPretty",level:3,markdown:`### .toJSONPretty

Converts data into a JSON string with indentation.

\`\`\`cel
{'name': 'aditya'}.toJSONPretty('\\t')
// {
//   "name": "aditya"
// }
\`\`\`

`,html:`<h3 id="tojsonpretty">.toJSONPretty</h3>
<p>Converts data into a JSON string with indentation.</p>
<pre><code class="language-cel">{'name': 'aditya'}.toJSONPretty('\\t')
// {
//   &quot;name&quot;: &quot;aditya&quot;
// }
</code></pre>
`},{id:"jmespath",title:"jmespath",level:3,markdown:`### jmespath

Evaluates a [JMESPath](https://jmespath.org/) expression against an object.

\`\`\`cel
jmespath("city", { name: "John", age: 30, city: "NY" })   // "NY"
\`\`\`

`,html:`<h3 id="jmespath">jmespath</h3>
<p>Evaluates a <a href="https://jmespath.org/">JMESPath</a> expression against an object.</p>
<pre><code class="language-cel">jmespath(&quot;city&quot;, { name: &quot;John&quot;, age: 30, city: &quot;NY&quot; })   // &quot;NY&quot;
</code></pre>
`},{id:"jsonpath",title:"jsonpath",level:3,markdown:`### jsonpath

Evaluates a [JSONPath](https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base) expression against an object.

\`\`\`cel
jsonpath("$.name", { name: "John", age: 30 })                 // "John"
jsonpath("$.items[0]", { items: ["apple", "banana"] })         // "apple"
jsonpath("$.addresses[-1:].city", { addresses: [{city:"NYC"},{city:"SF"}] }) // "SF"
jsonpath("$.user.email", '{"user": {"email": "john@example.com"}}')  // "john@example.com"
\`\`\`

`,html:`<h3 id="jsonpath">jsonpath</h3>
<p>Evaluates a <a href="https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base">JSONPath</a> expression against an object.</p>
<pre><code class="language-cel">jsonpath(&quot;$.name&quot;, { name: &quot;John&quot;, age: 30 })                 // &quot;John&quot;
jsonpath(&quot;$.items[0]&quot;, { items: [&quot;apple&quot;, &quot;banana&quot;] })         // &quot;apple&quot;
jsonpath(&quot;$.addresses[-1:].city&quot;, { addresses: [{city:&quot;NYC&quot;},{city:&quot;SF&quot;}] }) // &quot;SF&quot;
jsonpath(&quot;$.user.email&quot;, '{&quot;user&quot;: {&quot;email&quot;: &quot;john@example.com&quot;}}')  // &quot;john@example.com&quot;
</code></pre>
`},{id:"jq",title:"jq",level:3,markdown:`### jq

Applies a jq expression to filter or transform data.

\`\`\`cel
jq(".name", { name: "John", age: 30 })                 // "John"
jq("{name, age}", { name: "John", age: 30, city: "NY" }) // {"name":"John","age":30}
jq(".[] | select(.age > 25)", [{ name: "John", age: 30 }, { name: "Jane", age: 25 }])
// [{"name": "John", "age": 30}]
\`\`\`

`,html:`<h3 id="jq">jq</h3>
<p>Applies a jq expression to filter or transform data.</p>
<pre><code class="language-cel">jq(&quot;.name&quot;, { name: &quot;John&quot;, age: 30 })                 // &quot;John&quot;
jq(&quot;{name, age}&quot;, { name: &quot;John&quot;, age: 30, city: &quot;NY&quot; }) // {&quot;name&quot;:&quot;John&quot;,&quot;age&quot;:30}
jq(&quot;.[] | select(.age &gt; 25)&quot;, [{ name: &quot;John&quot;, age: 30 }, { name: &quot;Jane&quot;, age: 25 }])
// [{&quot;name&quot;: &quot;John&quot;, &quot;age&quot;: 30}]
</code></pre>
`},{id:"xpath",title:"xpath",level:3,markdown:`### xpath

Evaluates an XPath expression against an XML string and returns the text content of every matching node as a list of strings. Malformed XML or an invalid expression is an error; use \`.first()\` for a single value.

\`\`\`cel
xpath("//b", "<a><b>1</b><b>2</b></a>")           // ["1", "2"]
xpath("//b", "<a><b>1</b><b>2</b></a>").first()   // "1"
\`\`\`

`,html:`<h3 id="xpath">xpath</h3>
<p>Evaluates an XPath expression against an XML string and returns the text content of every matching node as a list of strings. Malformed XML or an invalid expression is an error; use <code>.first()</code> for a single value.</p>
<pre><code class="language-cel">xpath(&quot;//b&quot;, &quot;&lt;a&gt;&lt;b&gt;1&lt;/b&gt;&lt;b&gt;2&lt;/b&gt;&lt;/a&gt;&quot;)           // [&quot;1&quot;, &quot;2&quot;]
xpath(&quot;//b&quot;, &quot;&lt;a&gt;&lt;b&gt;1&lt;/b&gt;&lt;b&gt;2&lt;/b&gt;&lt;/a&gt;&quot;).first()   // &quot;1&quot;
</code></pre>
`},{id:"xpathupdate",title:"xpathUpdate",level:3,markdown:`### xpathUpdate

Replaces the value of each element, attribute, or text node selected by an XPath expression and returns the XML. The replacement is escaped as literal text. Updating an element replaces its children. Invalid XML, invalid XPath, an empty selection, or an unsupported node type returns an error.

\`\`\`cel
xpathUpdate("//id", "<order><id>old</id></order>", "new")   // "<order><id>new</id></order>"
xpathUpdate("//item/@id", '<item id="old"/>', "new")        // '<item id="new"/>'
\`\`\`

`,html:`<h3 id="xpathupdate">xpathUpdate</h3>
<p>Replaces the value of each element, attribute, or text node selected by an XPath expression and returns the XML. The replacement is escaped as literal text. Updating an element replaces its children. Invalid XML, invalid XPath, an empty selection, or an unsupported node type returns an error.</p>
<pre><code class="language-cel">xpathUpdate(&quot;//id&quot;, &quot;&lt;order&gt;&lt;id&gt;old&lt;/id&gt;&lt;/order&gt;&quot;, &quot;new&quot;)   // &quot;&lt;order&gt;&lt;id&gt;new&lt;/id&gt;&lt;/order&gt;&quot;
xpathUpdate(&quot;//item/@id&quot;, '&lt;item id=&quot;old&quot;/&gt;', &quot;new&quot;)        // '&lt;item id=&quot;new&quot;/&gt;'
</code></pre>
`},{id:"jsonencode",title:"json.encode",level:3,markdown:`### json.encode

Encodes a CEL value as a compact JSON string.

\`\`\`cel
json.encode({"a": [1, "x"]})   // '{"a":[1,"x"]}'
\`\`\`

`,html:`<h3 id="jsonencode">json.encode</h3>
<p>Encodes a CEL value as a compact JSON string.</p>
<pre><code class="language-cel">json.encode({&quot;a&quot;: [1, &quot;x&quot;]})   // '{&quot;a&quot;:[1,&quot;x&quot;]}'
</code></pre>
`},{id:"jsonparse",title:"json.parse",level:3,markdown:`### json.parse

Parses a JSON string into an optional value: \`optional.of(value)\` on success, \`optional.none()\` when the string is not valid JSON. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.

\`\`\`cel
json.parse('{"a": 1}').value()     // {"a": 1}
json.parse('123', int).value()     // 123
json.parse('{bad').hasValue()      // false
\`\`\`

---

`,html:`<h3 id="jsonparse">json.parse</h3>
<p>Parses a JSON string into an optional value: <code>optional.of(value)</code> on success, <code>optional.none()</code> when the string is not valid JSON. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.</p>
<pre><code class="language-cel">json.parse('{&quot;a&quot;: 1}').value()     // {&quot;a&quot;: 1}
json.parse('123', int).value()     // 123
json.parse('{bad').hasValue()      // false
</code></pre>
<hr>
`},{id:"yaml-and-toml",title:"yaml and toml",level:2,markdown:`## yaml and toml

`,html:`<h2 id="yaml-and-toml">yaml and toml</h2>
`},{id:"yaml",title:"YAML",level:3,markdown:`### YAML

Parses a YAML string whose top level is a mapping into a map. Invalid YAML is an error.

\`\`\`cel
YAML("a: 1\\nb: [x, y]")   // {"a": 1, "b": ["x", "y"]}
\`\`\`

`,html:`<h3 id="yaml">YAML</h3>
<p>Parses a YAML string whose top level is a mapping into a map. Invalid YAML is an error.</p>
<pre><code class="language-cel">YAML(&quot;a: 1\\nb: [x, y]&quot;)   // {&quot;a&quot;: 1, &quot;b&quot;: [&quot;x&quot;, &quot;y&quot;]}
</code></pre>
`},{id:"yamlarray",title:"YAMLArray",level:3,markdown:`### YAMLArray

Parses a YAML string whose top level is a sequence into a list. Invalid YAML is an error.

\`\`\`cel
YAMLArray("- a\\n- b")   // ["a", "b"]
\`\`\`

`,html:`<h3 id="yamlarray">YAMLArray</h3>
<p>Parses a YAML string whose top level is a sequence into a list. Invalid YAML is an error.</p>
<pre><code class="language-cel">YAMLArray(&quot;- a\\n- b&quot;)   // [&quot;a&quot;, &quot;b&quot;]
</code></pre>
`},{id:"toyaml",title:"toYAML",level:3,markdown:'### toYAML\n\nRenders a value as a YAML string. Maps and lists from the input data render faithfully; a list nested inside a map written in the expression currently renders as `adapter: {}`, so prefer `yaml.encode` for values built in CEL.\n\n```cel\ntoYAML({"a": 1})   // "a: 1\\n"\ntoYAML([1, 2])     // "- 1\\n- 2\\n"\n```\n\n',html:`<h3 id="toyaml">toYAML</h3>
<p>Renders a value as a YAML string. Maps and lists from the input data render faithfully; a list nested inside a map written in the expression currently renders as <code>adapter: {}</code>, so prefer <code>yaml.encode</code> for values built in CEL.</p>
<pre><code class="language-cel">toYAML({&quot;a&quot;: 1})   // &quot;a: 1\\n&quot;
toYAML([1, 2])     // &quot;- 1\\n- 2\\n&quot;
</code></pre>
`},{id:"yamlencode",title:"yaml.encode",level:3,markdown:`### yaml.encode

Encodes a CEL value as a YAML string, nested lists and maps included.

\`\`\`cel
yaml.encode({"a": 1, "b": ["x"]})   // "a: 1\\nb:\\n    - x\\n"
\`\`\`

`,html:`<h3 id="yamlencode">yaml.encode</h3>
<p>Encodes a CEL value as a YAML string, nested lists and maps included.</p>
<pre><code class="language-cel">yaml.encode({&quot;a&quot;: 1, &quot;b&quot;: [&quot;x&quot;]})   // &quot;a: 1\\nb:\\n    - x\\n&quot;
</code></pre>
`},{id:"yamlparse",title:"yaml.parse",level:3,markdown:'### yaml.parse\n\nParses a YAML string into an optional value: `optional.of(value)` on success, `optional.none()` when the string is not valid YAML. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.\n\n```cel\nyaml.parse("a: 1").value()   // {"a": 1}\nyaml.parse("a: [").hasValue()   // false\n```\n\n',html:`<h3 id="yamlparse">yaml.parse</h3>
<p>Parses a YAML string into an optional value: <code>optional.of(value)</code> on success, <code>optional.none()</code> when the string is not valid YAML. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.</p>
<pre><code class="language-cel">yaml.parse(&quot;a: 1&quot;).value()   // {&quot;a&quot;: 1}
yaml.parse(&quot;a: [&quot;).hasValue()   // false
</code></pre>
`},{id:"toml",title:"TOML",level:3,markdown:`### TOML

Parses a TOML document into a map. Invalid TOML is an error.

\`\`\`cel
TOML("a = 1\\n[b]\\nc = 'x'")   // {"a": 1, "b": {"c": "x"}}
\`\`\`

`,html:`<h3 id="toml">TOML</h3>
<p>Parses a TOML document into a map. Invalid TOML is an error.</p>
<pre><code class="language-cel">TOML(&quot;a = 1\\n[b]\\nc = 'x'&quot;)   // {&quot;a&quot;: 1, &quot;b&quot;: {&quot;c&quot;: &quot;x&quot;}}
</code></pre>
`},{id:"totoml",title:"toTOML",level:3,markdown:`### toTOML

Renders a map from the input data as a TOML document. A map written in the expression is refused ("cannot encode a map with non-string key type"), as is any value that is not a map.

\`\`\`cel
toTOML(person)   // 'name = "Ada"\\n'  where person = {"name": "Ada"}
\`\`\`

---

`,html:`<h3 id="totoml">toTOML</h3>
<p>Renders a map from the input data as a TOML document. A map written in the expression is refused (&quot;cannot encode a map with non-string key type&quot;), as is any value that is not a map.</p>
<pre><code class="language-cel">toTOML(person)   // 'name = &quot;Ada&quot;\\n'  where person = {&quot;name&quot;: &quot;Ada&quot;}
</code></pre>
<hr>
`},{id:"kubernetes",title:"kubernetes",level:2,markdown:"## kubernetes\n\n`k8s.cpuAsMillicores` and `k8s.memoryAsBytes` are always available. The other `k8s.*` functions need `gomplate.Register(kubernetes.Extension())`; see [Optional function groups](https://github.com/flanksource/gomplate/blob/main/README.md#optional-function-groups).\n\n",html:`<h2 id="kubernetes">kubernetes</h2>
<p><code>k8s.cpuAsMillicores</code> and <code>k8s.memoryAsBytes</code> are always available. The other <code>k8s.*</code> functions need <code>gomplate.Register(kubernetes.Extension())</code>; see <a href="https://github.com/flanksource/gomplate/blob/main/README.md#optional-function-groups">Optional function groups</a>.</p>
`},{id:"k8scpuasmillicores",title:"k8s.cpuAsMillicores",level:3,markdown:`### k8s.cpuAsMillicores

Returns the millicores of a Kubernetes CPU resource string.

\`\`\`cel
k8s.cpuAsMillicores("10m")    // 10
k8s.cpuAsMillicores("0.5")    // 500
k8s.cpuAsMillicores("1.234")  // 1234
\`\`\`

`,html:`<h3 id="k8scpuasmillicores">k8s.cpuAsMillicores</h3>
<p>Returns the millicores of a Kubernetes CPU resource string.</p>
<pre><code class="language-cel">k8s.cpuAsMillicores(&quot;10m&quot;)    // 10
k8s.cpuAsMillicores(&quot;0.5&quot;)    // 500
k8s.cpuAsMillicores(&quot;1.234&quot;)  // 1234
</code></pre>
`},{id:"k8sgethealth",title:"k8s.getHealth",level:3,markdown:`### k8s.getHealth

Retrieves the health status of a Kubernetes resource as a map.

\`\`\`cel
k8s.getHealth(pod)        // map with health info
k8s.getHealth(service)
k8s.getHealth(deployment)
\`\`\`

`,html:`<h3 id="k8sgethealth">k8s.getHealth</h3>
<p>Retrieves the health status of a Kubernetes resource as a map.</p>
<pre><code class="language-cel">k8s.getHealth(pod)        // map with health info
k8s.getHealth(service)
k8s.getHealth(deployment)
</code></pre>
`},{id:"k8sgetstatus",title:"k8s.getStatus",level:3,markdown:`### k8s.getStatus

Retrieves the status of a Kubernetes resource as a string.

\`\`\`cel
k8s.getStatus(pod)         // "Running"
k8s.getStatus(service)     // "Active"
k8s.getStatus(deployment)  // "Deployed"
\`\`\`

`,html:`<h3 id="k8sgetstatus">k8s.getStatus</h3>
<p>Retrieves the status of a Kubernetes resource as a string.</p>
<pre><code class="language-cel">k8s.getStatus(pod)         // &quot;Running&quot;
k8s.getStatus(service)     // &quot;Active&quot;
k8s.getStatus(deployment)  // &quot;Deployed&quot;
</code></pre>
`},{id:"k8sgetresourceslimit",title:"k8s.getResourcesLimit",level:3,markdown:`### k8s.getResourcesLimit

Retrieves the CPU or memory limit of a Kubernetes pod.

\`\`\`cel
k8s.getResourcesLimit(pod, "cpu")    // 2
k8s.getResourcesLimit(pod, "memory") // 200
\`\`\`

`,html:`<h3 id="k8sgetresourceslimit">k8s.getResourcesLimit</h3>
<p>Retrieves the CPU or memory limit of a Kubernetes pod.</p>
<pre><code class="language-cel">k8s.getResourcesLimit(pod, &quot;cpu&quot;)    // 2
k8s.getResourcesLimit(pod, &quot;memory&quot;) // 200
</code></pre>
`},{id:"k8sgetresourcesrequests",title:"k8s.getResourcesRequests",level:3,markdown:`### k8s.getResourcesRequests

Retrieves the CPU or memory requests of a Kubernetes pod.

\`\`\`cel
k8s.getResourcesRequests(pod, "cpu")    // 2
k8s.getResourcesRequests(pod, "memory") // 200
\`\`\`

`,html:`<h3 id="k8sgetresourcesrequests">k8s.getResourcesRequests</h3>
<p>Retrieves the CPU or memory requests of a Kubernetes pod.</p>
<pre><code class="language-cel">k8s.getResourcesRequests(pod, &quot;cpu&quot;)    // 2
k8s.getResourcesRequests(pod, &quot;memory&quot;) // 200
</code></pre>
`},{id:"k8sishealthy",title:"k8s.isHealthy",level:3,markdown:`### k8s.isHealthy

Determines if a Kubernetes resource is healthy.

\`\`\`cel
k8s.isHealthy(pod)        // true
k8s.isHealthy(service)    // false
k8s.isHealthy(deployment) // true
\`\`\`

`,html:`<h3 id="k8sishealthy">k8s.isHealthy</h3>
<p>Determines if a Kubernetes resource is healthy.</p>
<pre><code class="language-cel">k8s.isHealthy(pod)        // true
k8s.isHealthy(service)    // false
k8s.isHealthy(deployment) // true
</code></pre>
`},{id:"k8sis_healthy",title:"k8s.is_healthy",level:3,markdown:`### k8s.is_healthy

Checks whether a resource is healthy. This is an alias for \`k8s.isHealthy(pod)\`.

`,html:`<h3 id="k8sis_healthy">k8s.is_healthy</h3>
<p>Checks whether a resource is healthy. This is an alias for <code>k8s.isHealthy(pod)</code>.</p>
`},{id:"k8sisready",title:"k8s.isReady",level:3,markdown:`### k8s.isReady

Reports the readiness flag from the Kubernetes health assessment. For example, \`k8s.isReady(pod)\` returns a boolean.

`,html:`<h3 id="k8sisready">k8s.isReady</h3>
<p>Reports the readiness flag from the Kubernetes health assessment. For example, <code>k8s.isReady(pod)</code> returns a boolean.</p>
`},{id:"k8sneat",title:"k8s.neat",level:3,markdown:'### k8s.neat\n\nRemoves generated fields and defaults from a serialized Kubernetes manifest. Use `k8s.neat(manifest)` to retain the format or `k8s.neat(manifest, "yaml")` to select the output format.\n\n',html:`<h3 id="k8sneat">k8s.neat</h3>
<p>Removes generated fields and defaults from a serialized Kubernetes manifest. Use <code>k8s.neat(manifest)</code> to retain the format or <code>k8s.neat(manifest, &quot;yaml&quot;)</code> to select the output format.</p>
`},{id:"k8slabels",title:"k8s.labels",level:3,markdown:'### k8s.labels\n\nReturns a map of all labels for a Kubernetes object. The namespace is included for namespaced objects, and labels ending with `-hash` are excluded.\n\n```cel\nk8s.labels(pod)   // {"namespace": "kube-system", "app": "kube-dns"}\n```\n\n',html:`<h3 id="k8slabels">k8s.labels</h3>
<p>Returns a map of all labels for a Kubernetes object. The namespace is included for namespaced objects, and labels ending with <code>-hash</code> are excluded.</p>
<pre><code class="language-cel">k8s.labels(pod)   // {&quot;namespace&quot;: &quot;kube-system&quot;, &quot;app&quot;: &quot;kube-dns&quot;}
</code></pre>
`},{id:"k8smemoryasbytes",title:"k8s.memoryAsBytes",level:3,markdown:`### k8s.memoryAsBytes

Converts a memory string to bytes.

\`\`\`cel
k8s.memoryAsBytes("10Ki")      // 10240
k8s.memoryAsBytes("1.234Gi")   // 1324997410
\`\`\`

`,html:`<h3 id="k8smemoryasbytes">k8s.memoryAsBytes</h3>
<p>Converts a memory string to bytes.</p>
<pre><code class="language-cel">k8s.memoryAsBytes(&quot;10Ki&quot;)      // 10240
k8s.memoryAsBytes(&quot;1.234Gi&quot;)   // 1324997410
</code></pre>
`},{id:"k8snodeproperties",title:"k8s.nodeProperties",level:3,markdown:`### k8s.nodeProperties

Returns a map of node properties (CPU, memory, ephemeral-storage, zone).

\`\`\`cel
k8s.nodeProperties(node)
// {"cpu": 2, "memory": 200, "ephemeral-storage": 100000, "zone": "us-east-1a"}
\`\`\`

`,html:`<h3 id="k8snodeproperties">k8s.nodeProperties</h3>
<p>Returns a map of node properties (CPU, memory, ephemeral-storage, zone).</p>
<pre><code class="language-cel">k8s.nodeProperties(node)
// {&quot;cpu&quot;: 2, &quot;memory&quot;: 200, &quot;ephemeral-storage&quot;: 100000, &quot;zone&quot;: &quot;us-east-1a&quot;}
</code></pre>
`},{id:"k8spodproperties",title:"k8s.podProperties",level:3,markdown:`### k8s.podProperties

Returns a map of pod properties (image, cpu, memory, node, created-at, namespace).

\`\`\`cel
k8s.podProperties(pod)
// {"image": "postgres:14", "node": "saka", ...}
\`\`\`

---

`,html:`<h3 id="k8spodproperties">k8s.podProperties</h3>
<p>Returns a map of pod properties (image, cpu, memory, node, created-at, namespace).</p>
<pre><code class="language-cel">k8s.podProperties(pod)
// {&quot;image&quot;: &quot;postgres:14&quot;, &quot;node&quot;: &quot;saka&quot;, ...}
</code></pre>
<hr>
`},{id:"math",title:"math",level:2,markdown:`## math

`,html:`<h2 id="math">math</h2>
`},{id:"mathadd",title:"math.Add",level:3,markdown:`### math.Add

Sums a list of numbers.

\`\`\`cel
math.Add([1, 2, 3, 4, 5])   // 15
\`\`\`

`,html:`<h3 id="mathadd">math.Add</h3>
<p>Sums a list of numbers.</p>
<pre><code class="language-cel">math.Add([1, 2, 3, 4, 5])   // 15
</code></pre>
`},{id:"mathsub",title:"math.Sub",level:3,markdown:`### math.Sub

Subtracts the second number from the first.

\`\`\`cel
math.Sub(5, 4)   // 1
\`\`\`

`,html:`<h3 id="mathsub">math.Sub</h3>
<p>Subtracts the second number from the first.</p>
<pre><code class="language-cel">math.Sub(5, 4)   // 1
</code></pre>
`},{id:"mathmul",title:"math.Mul",level:3,markdown:`### math.Mul

Returns the product of a list of numbers.

\`\`\`cel
math.Mul([1, 2, 3, 4, 5])   // 120
\`\`\`

`,html:`<h3 id="mathmul">math.Mul</h3>
<p>Returns the product of a list of numbers.</p>
<pre><code class="language-cel">math.Mul([1, 2, 3, 4, 5])   // 120
</code></pre>
`},{id:"mathdiv",title:"math.Div",level:3,markdown:`### math.Div

Divides the first number by the second.

\`\`\`cel
math.Div(4, 2)   // 2
\`\`\`

`,html:`<h3 id="mathdiv">math.Div</h3>
<p>Divides the first number by the second.</p>
<pre><code class="language-cel">math.Div(4, 2)   // 2
</code></pre>
`},{id:"mathrem",title:"math.Rem",level:3,markdown:`### math.Rem

Returns the remainder of dividing the first number by the second.

\`\`\`cel
math.Rem(4, 3)   // 1
\`\`\`

`,html:`<h3 id="mathrem">math.Rem</h3>
<p>Returns the remainder of dividing the first number by the second.</p>
<pre><code class="language-cel">math.Rem(4, 3)   // 1
</code></pre>
`},{id:"mathpow",title:"math.Pow",level:3,markdown:`### math.Pow

Returns the result of raising the first number to the power of the second.

\`\`\`cel
math.Pow(4, 2)   // 16
\`\`\`

`,html:`<h3 id="mathpow">math.Pow</h3>
<p>Returns the result of raising the first number to the power of the second.</p>
<pre><code class="language-cel">math.Pow(4, 2)   // 16
</code></pre>
`},{id:"mathseq",title:"math.Seq",level:3,markdown:`### math.Seq

Generates a sequence of numbers.

\`\`\`cel
math.Seq([1, 5])        // [1, 2, 3, 4, 5]
math.Seq([1, 6, 2])     // [1, 3, 5]
\`\`\`

`,html:`<h3 id="mathseq">math.Seq</h3>
<p>Generates a sequence of numbers.</p>
<pre><code class="language-cel">math.Seq([1, 5])        // [1, 2, 3, 4, 5]
math.Seq([1, 6, 2])     // [1, 3, 5]
</code></pre>
`},{id:"mathabs",title:"math.Abs",level:3,markdown:`### math.Abs

Returns the absolute value of a number.

\`\`\`cel
math.Abs(-1)    // 1
\`\`\`

`,html:`<h3 id="mathabs">math.Abs</h3>
<p>Returns the absolute value of a number.</p>
<pre><code class="language-cel">math.Abs(-1)    // 1
</code></pre>
`},{id:"mathgreatest",title:"math.greatest",level:3,markdown:`### math.greatest

Returns the greatest value in a list.

\`\`\`cel
math.greatest([1, 2, 3, 4, 5])   // 5
\`\`\`

`,html:`<h3 id="mathgreatest">math.greatest</h3>
<p>Returns the greatest value in a list.</p>
<pre><code class="language-cel">math.greatest([1, 2, 3, 4, 5])   // 5
</code></pre>
`},{id:"mathleast",title:"math.least",level:3,markdown:`### math.least

Returns the least value in a list.

\`\`\`cel
math.least([1, 2, 3, 4, 5])   // 1
\`\`\`

`,html:`<h3 id="mathleast">math.least</h3>
<p>Returns the least value in a list.</p>
<pre><code class="language-cel">math.least([1, 2, 3, 4, 5])   // 1
</code></pre>
`},{id:"mathceil",title:"math.Ceil",level:3,markdown:`### math.Ceil

Returns the smallest integer greater than or equal to the input.

\`\`\`cel
math.Ceil(2.3)   // 3
\`\`\`

`,html:`<h3 id="mathceil">math.Ceil</h3>
<p>Returns the smallest integer greater than or equal to the input.</p>
<pre><code class="language-cel">math.Ceil(2.3)   // 3
</code></pre>
`},{id:"mathfloor",title:"math.Floor",level:3,markdown:`### math.Floor

Returns the largest integer less than or equal to the input.

\`\`\`cel
math.Floor(2.3)   // 2
\`\`\`

`,html:`<h3 id="mathfloor">math.Floor</h3>
<p>Returns the largest integer less than or equal to the input.</p>
<pre><code class="language-cel">math.Floor(2.3)   // 2
</code></pre>
`},{id:"mathround",title:"math.Round",level:3,markdown:`### math.Round

Returns the nearest integer to the input.

\`\`\`cel
math.Round(2.3)   // 2
math.Round(2.7)   // 3
math.Round(2.5)   // 3
\`\`\`

`,html:`<h3 id="mathround">math.Round</h3>
<p>Returns the nearest integer to the input.</p>
<pre><code class="language-cel">math.Round(2.3)   // 2
math.Round(2.7)   // 3
math.Round(2.5)   // 3
</code></pre>
`},{id:"mathtrunc",title:"math.Trunc",level:3,markdown:`### math.Trunc

Returns the integer part of a float, truncating towards zero.

\`\`\`cel
math.Trunc(2.7)    // 2
math.Trunc(-2.7)   // -2
\`\`\`

`,html:`<h3 id="mathtrunc">math.Trunc</h3>
<p>Returns the integer part of a float, truncating towards zero.</p>
<pre><code class="language-cel">math.Trunc(2.7)    // 2
math.Trunc(-2.7)   // -2
</code></pre>
`},{id:"mathsign",title:"math.Sign",level:3,markdown:`### math.Sign

Returns the sign of a number: -1, 0, or 1.

\`\`\`cel
math.Sign(-5)   // -1
math.Sign(0)    // 0
math.Sign(5)    // 1
\`\`\`

`,html:`<h3 id="mathsign">math.Sign</h3>
<p>Returns the sign of a number: -1, 0, or 1.</p>
<pre><code class="language-cel">math.Sign(-5)   // -1
math.Sign(0)    // 0
math.Sign(5)    // 1
</code></pre>
`},{id:"mathsqrt",title:"math.Sqrt",level:3,markdown:`### math.Sqrt

Returns the square root of a number.

\`\`\`cel
math.Sqrt(16)   // 4
math.Sqrt(2)    // 1.4142135623730951
\`\`\`

`,html:`<h3 id="mathsqrt">math.Sqrt</h3>
<p>Returns the square root of a number.</p>
<pre><code class="language-cel">math.Sqrt(16)   // 4
math.Sqrt(2)    // 1.4142135623730951
</code></pre>
`},{id:"mathisnan",title:"math.IsNaN",level:3,markdown:`### math.IsNaN

Checks if a value is Not-a-Number.

\`\`\`cel
math.IsNaN(0.0 / 0.0)   // true
math.IsNaN(5.0)         // false
\`\`\`

`,html:`<h3 id="mathisnan">math.IsNaN</h3>
<p>Checks if a value is Not-a-Number.</p>
<pre><code class="language-cel">math.IsNaN(0.0 / 0.0)   // true
math.IsNaN(5.0)         // false
</code></pre>
`},{id:"mathisinf",title:"math.IsInf",level:3,markdown:`### math.IsInf

Checks if a value is infinite.

\`\`\`cel
math.IsInf(1.0 / 0.0)   // true
math.IsInf(5.0)         // false
\`\`\`

`,html:`<h3 id="mathisinf">math.IsInf</h3>
<p>Checks if a value is infinite.</p>
<pre><code class="language-cel">math.IsInf(1.0 / 0.0)   // true
math.IsInf(5.0)         // false
</code></pre>
`},{id:"mathisfinite",title:"math.IsFinite",level:3,markdown:`### math.IsFinite

Checks if a value is finite.

\`\`\`cel
math.IsFinite(5.0)         // true
math.IsFinite(1.0 / 0.0)   // false
\`\`\`

`,html:`<h3 id="mathisfinite">math.IsFinite</h3>
<p>Checks if a value is finite.</p>
<pre><code class="language-cel">math.IsFinite(5.0)         // true
math.IsFinite(1.0 / 0.0)   // false
</code></pre>
`},{id:"mathcontainsfloat",title:"math.containsFloat",level:3,markdown:`### math.containsFloat

Returns whether any element of a list is a double, or a string that parses as a number but not as an integer.

\`\`\`cel
math.containsFloat([1, 2.5])     // true
math.containsFloat([1, "2.5"])   // true
math.containsFloat([1, 2])       // false
\`\`\`

`,html:`<h3 id="mathcontainsfloat">math.containsFloat</h3>
<p>Returns whether any element of a list is a double, or a string that parses as a number but not as an integer.</p>
<pre><code class="language-cel">math.containsFloat([1, 2.5])     // true
math.containsFloat([1, &quot;2.5&quot;])   // true
math.containsFloat([1, 2])       // false
</code></pre>
`},{id:"mathisint",title:"math.IsInt",level:3,markdown:`### math.IsInt

Reports whether its argument is an integer or a string that parses as one.

\`\`\`cel
type(5) == int   // true
\`\`\`

`,html:`<h3 id="mathisint">math.IsInt</h3>
<p>Reports whether its argument is an integer or a string that parses as one.</p>
<pre><code class="language-cel">type(5) == int   // true
</code></pre>
`},{id:"mathisfloat",title:"math.IsFloat",level:3,markdown:`### math.IsFloat

Reports whether its argument is a double or a string that parses as a non-integer number.

\`\`\`cel
math.containsFloat([2.5])   // true
\`\`\`

`,html:`<h3 id="mathisfloat">math.IsFloat</h3>
<p>Reports whether its argument is a double or a string that parses as a non-integer number.</p>
<pre><code class="language-cel">math.containsFloat([2.5])   // true
</code></pre>
`},{id:"mathisnum",title:"math.IsNum",level:3,markdown:`### math.IsNum

Reports whether its argument is an integer or a float (or a string that parses as one).

\`\`\`cel
type(2.5) in [int, uint, double]   // true
\`\`\`

`,html:`<h3 id="mathisnum">math.IsNum</h3>
<p>Reports whether its argument is an integer or a float (or a string that parses as one).</p>
<pre><code class="language-cel">type(2.5) in [int, uint, double]   // true
</code></pre>
`},{id:"mathbitor",title:"math.bitOr",level:3,markdown:`### math.bitOr

Returns the bitwise OR of two ints or two uints.

\`\`\`cel
math.bitOr(5, 3)     // 7
math.bitOr(1u, 2u)   // 3u
\`\`\`

`,html:`<h3 id="mathbitor">math.bitOr</h3>
<p>Returns the bitwise OR of two ints or two uints.</p>
<pre><code class="language-cel">math.bitOr(5, 3)     // 7
math.bitOr(1u, 2u)   // 3u
</code></pre>
`},{id:"mathbitand",title:"math.bitAnd",level:3,markdown:`### math.bitAnd

Returns the bitwise AND of two ints or two uints.

\`\`\`cel
math.bitAnd(5, 3)     // 1
math.bitAnd(3u, 2u)   // 2u
\`\`\`

`,html:`<h3 id="mathbitand">math.bitAnd</h3>
<p>Returns the bitwise AND of two ints or two uints.</p>
<pre><code class="language-cel">math.bitAnd(5, 3)     // 1
math.bitAnd(3u, 2u)   // 2u
</code></pre>
`},{id:"mathbitxor",title:"math.bitXor",level:3,markdown:`### math.bitXor

Returns the bitwise XOR of two ints or two uints.

\`\`\`cel
math.bitXor(5, 3)     // 6
math.bitXor(3u, 5u)   // 6u
\`\`\`

`,html:`<h3 id="mathbitxor">math.bitXor</h3>
<p>Returns the bitwise XOR of two ints or two uints.</p>
<pre><code class="language-cel">math.bitXor(5, 3)     // 6
math.bitXor(3u, 5u)   // 6u
</code></pre>
`},{id:"mathbitnot",title:"math.bitNot",level:3,markdown:`### math.bitNot

Returns the bitwise NOT (ones' complement) of an int or uint.

\`\`\`cel
math.bitNot(5)    // -6
math.bitNot(0u)   // 18446744073709551615u
\`\`\`

`,html:`<h3 id="mathbitnot">math.bitNot</h3>
<p>Returns the bitwise NOT (ones' complement) of an int or uint.</p>
<pre><code class="language-cel">math.bitNot(5)    // -6
math.bitNot(0u)   // 18446744073709551615u
</code></pre>
`},{id:"mathbitshiftleft",title:"math.bitShiftLeft",level:3,markdown:`### math.bitShiftLeft

Shifts an int or uint left by an int number of bits. A shift of 64 or more returns \`0\`, and a negative shift is an error.

\`\`\`cel
math.bitShiftLeft(5, 1)    // 10
math.bitShiftLeft(1, 64)   // 0
\`\`\`

`,html:`<h3 id="mathbitshiftleft">math.bitShiftLeft</h3>
<p>Shifts an int or uint left by an int number of bits. A shift of 64 or more returns <code>0</code>, and a negative shift is an error.</p>
<pre><code class="language-cel">math.bitShiftLeft(5, 1)    // 10
math.bitShiftLeft(1, 64)   // 0
</code></pre>
`},{id:"mathbitshiftright",title:"math.bitShiftRight",level:3,markdown:`### math.bitShiftRight

Shifts an int or uint right by an int number of bits, filling with zeros (the sign is not extended). A shift of 64 or more returns \`0\`, and a negative shift is an error.

\`\`\`cel
math.bitShiftRight(10, 1)   // 5
math.bitShiftRight(-1, 63)  // 1
\`\`\`

---

`,html:`<h3 id="mathbitshiftright">math.bitShiftRight</h3>
<p>Shifts an int or uint right by an int number of bits, filling with zeros (the sign is not extended). A shift of 64 or more returns <code>0</code>, and a negative shift is an error.</p>
<pre><code class="language-cel">math.bitShiftRight(10, 1)   // 5
math.bitShiftRight(-1, 63)  // 1
</code></pre>
<hr>
`},{id:"random",title:"random",level:2,markdown:`## random

`,html:`<h2 id="random">random</h2>
`},{id:"randomascii",title:"random.ASCII",level:3,markdown:`### random.ASCII

Generates a random ASCII string of a specified length.

\`\`\`cel
random.ASCII(5)
\`\`\`

`,html:`<h3 id="randomascii">random.ASCII</h3>
<p>Generates a random ASCII string of a specified length.</p>
<pre><code class="language-cel">random.ASCII(5)
</code></pre>
`},{id:"randomalpha",title:"random.Alpha",level:3,markdown:`### random.Alpha

Generates a random alphabetic string of a specified length.

\`\`\`cel
random.Alpha(5)
\`\`\`

`,html:`<h3 id="randomalpha">random.Alpha</h3>
<p>Generates a random alphabetic string of a specified length.</p>
<pre><code class="language-cel">random.Alpha(5)
</code></pre>
`},{id:"randomalphanum",title:"random.AlphaNum",level:3,markdown:`### random.AlphaNum

Generates a random alphanumeric string of a specified length.

\`\`\`cel
random.AlphaNum(5)
\`\`\`

`,html:`<h3 id="randomalphanum">random.AlphaNum</h3>
<p>Generates a random alphanumeric string of a specified length.</p>
<pre><code class="language-cel">random.AlphaNum(5)
</code></pre>
`},{id:"randomstring",title:"random.String",level:3,markdown:`### random.String

Generates a random string of a specified length and optional character set.

\`\`\`cel
random.String(5)
random.String(5, ["a", "d"])   // 5 chars between 'a' and 'd'
\`\`\`

`,html:`<h3 id="randomstring">random.String</h3>
<p>Generates a random string of a specified length and optional character set.</p>
<pre><code class="language-cel">random.String(5)
random.String(5, [&quot;a&quot;, &quot;d&quot;])   // 5 chars between 'a' and 'd'
</code></pre>
`},{id:"randomitem",title:"random.Item",level:3,markdown:`### random.Item

Returns a random item from a list.

\`\`\`cel
random.Item(["a", "b", "c"])
\`\`\`

`,html:`<h3 id="randomitem">random.Item</h3>
<p>Returns a random item from a list.</p>
<pre><code class="language-cel">random.Item([&quot;a&quot;, &quot;b&quot;, &quot;c&quot;])
</code></pre>
`},{id:"randomnumber",title:"random.Number",level:3,markdown:`### random.Number

Returns a random integer within a specified range.

\`\`\`cel
random.Number(1, 10)
\`\`\`

`,html:`<h3 id="randomnumber">random.Number</h3>
<p>Returns a random integer within a specified range.</p>
<pre><code class="language-cel">random.Number(1, 10)
</code></pre>
`},{id:"randomfloat",title:"random.Float",level:3,markdown:`### random.Float

Returns a random float within a specified range.

\`\`\`cel
random.Float(1, 10)
\`\`\`

---

`,html:`<h3 id="randomfloat">random.Float</h3>
<p>Returns a random float within a specified range.</p>
<pre><code class="language-cel">random.Float(1, 10)
</code></pre>
<hr>
`},{id:"regexp",title:"regexp",level:2,markdown:`## regexp

`,html:`<h2 id="regexp">regexp</h2>
`},{id:"regexpfind",title:"regexp.Find",level:3,markdown:`### regexp.Find

Finds the first occurrence of a pattern within a string.

\`\`\`cel
regexp.Find("llo", "hello")         // "llo"
regexp.Find("\\\\d+", "abc123def")    // "123"
regexp.Find("xyz", "hello")         // ""
\`\`\`

`,html:`<h3 id="regexpfind">regexp.Find</h3>
<p>Finds the first occurrence of a pattern within a string.</p>
<pre><code class="language-cel">regexp.Find(&quot;llo&quot;, &quot;hello&quot;)         // &quot;llo&quot;
regexp.Find(&quot;\\\\d+&quot;, &quot;abc123def&quot;)    // &quot;123&quot;
regexp.Find(&quot;xyz&quot;, &quot;hello&quot;)         // &quot;&quot;
</code></pre>
`},{id:"regexpfindall",title:"regexp.FindAll",level:3,markdown:`### regexp.FindAll

Retrieves all occurrences of a pattern within a string.

\`\`\`cel
regexp.FindAll("a.", -1, "banana")    // ["ba", "na", "na"]
regexp.FindAll("\\\\d", 2, "12345")     // ["1", "2"]
regexp.FindAll("z", -1, "hello")      // []
\`\`\`

`,html:`<h3 id="regexpfindall">regexp.FindAll</h3>
<p>Retrieves all occurrences of a pattern within a string.</p>
<pre><code class="language-cel">regexp.FindAll(&quot;a.&quot;, -1, &quot;banana&quot;)    // [&quot;ba&quot;, &quot;na&quot;, &quot;na&quot;]
regexp.FindAll(&quot;\\\\d&quot;, 2, &quot;12345&quot;)     // [&quot;1&quot;, &quot;2&quot;]
regexp.FindAll(&quot;z&quot;, -1, &quot;hello&quot;)      // []
</code></pre>
`},{id:"regexpmatch",title:"regexp.Match",level:3,markdown:`### regexp.Match

Checks if a string matches a regular expression pattern.

\`\`\`cel
regexp.Match("^h.llo", "hello")    // true
regexp.Match("^b", "apple")        // false
regexp.Match("\\\\d+", "abc123")     // true
\`\`\`

`,html:`<h3 id="regexpmatch">regexp.Match</h3>
<p>Checks if a string matches a regular expression pattern.</p>
<pre><code class="language-cel">regexp.Match(&quot;^h.llo&quot;, &quot;hello&quot;)    // true
regexp.Match(&quot;^b&quot;, &quot;apple&quot;)        // false
regexp.Match(&quot;\\\\d+&quot;, &quot;abc123&quot;)     // true
</code></pre>
`},{id:"regexpquotemeta",title:"regexp.QuoteMeta",level:3,markdown:`### regexp.QuoteMeta

Quotes all regular expression metacharacters in a string.

\`\`\`cel
regexp.QuoteMeta("a.b")     // "a\\\\.b"
regexp.QuoteMeta("abc")     // "abc"
\`\`\`

`,html:`<h3 id="regexpquotemeta">regexp.QuoteMeta</h3>
<p>Quotes all regular expression metacharacters in a string.</p>
<pre><code class="language-cel">regexp.QuoteMeta(&quot;a.b&quot;)     // &quot;a\\\\.b&quot;
regexp.QuoteMeta(&quot;abc&quot;)     // &quot;abc&quot;
</code></pre>
`},{id:"regexpreplace",title:"regexp.Replace",level:3,markdown:`### regexp.Replace

Replaces occurrences of a pattern within a string.

\`\`\`cel
regexp.Replace("a.", "x", "banana")      // "bxnxna"
regexp.Replace("z", "x", "apple")        // "apple"
regexp.Replace("\\\\d+", "num", "abc123")  // "abcnum"
\`\`\`

`,html:`<h3 id="regexpreplace">regexp.Replace</h3>
<p>Replaces occurrences of a pattern within a string.</p>
<pre><code class="language-cel">regexp.Replace(&quot;a.&quot;, &quot;x&quot;, &quot;banana&quot;)      // &quot;bxnxna&quot;
regexp.Replace(&quot;z&quot;, &quot;x&quot;, &quot;apple&quot;)        // &quot;apple&quot;
regexp.Replace(&quot;\\\\d+&quot;, &quot;num&quot;, &quot;abc123&quot;)  // &quot;abcnum&quot;
</code></pre>
`},{id:"regexpreplaceliteral",title:"regexp.ReplaceLiteral",level:3,markdown:`### regexp.ReplaceLiteral

Replaces occurrences of a substring without regex interpretation.

\`\`\`cel
regexp.ReplaceLiteral("apple", "orange", "apple pie")   // "orange pie"
regexp.ReplaceLiteral("a.", "x", "a.b c.d")            // "x b c.d"
\`\`\`

`,html:`<h3 id="regexpreplaceliteral">regexp.ReplaceLiteral</h3>
<p>Replaces occurrences of a substring without regex interpretation.</p>
<pre><code class="language-cel">regexp.ReplaceLiteral(&quot;apple&quot;, &quot;orange&quot;, &quot;apple pie&quot;)   // &quot;orange pie&quot;
regexp.ReplaceLiteral(&quot;a.&quot;, &quot;x&quot;, &quot;a.b c.d&quot;)            // &quot;x b c.d&quot;
</code></pre>
`},{id:"regexpsplit",title:"regexp.Split",level:3,markdown:`### regexp.Split

Splits a string into substrings separated by a pattern.

\`\`\`cel
regexp.Split("a.", -1, "banana")           // ["", "n", "n"]
regexp.Split("\\\\s", 2, "apple pie is delicious")  // ["apple", "pie is delicious"]
regexp.Split("z", -1, "hello")             // ["hello"]
\`\`\`

---

`,html:`<h3 id="regexpsplit">regexp.Split</h3>
<p>Splits a string into substrings separated by a pattern.</p>
<pre><code class="language-cel">regexp.Split(&quot;a.&quot;, -1, &quot;banana&quot;)           // [&quot;&quot;, &quot;n&quot;, &quot;n&quot;]
regexp.Split(&quot;\\\\s&quot;, 2, &quot;apple pie is delicious&quot;)  // [&quot;apple&quot;, &quot;pie is delicious&quot;]
regexp.Split(&quot;z&quot;, -1, &quot;hello&quot;)             // [&quot;hello&quot;]
</code></pre>
<hr>
`},{id:"strings",title:"strings",level:2,markdown:`## strings

`,html:`<h2 id="strings">strings</h2>
`},{id:"abbrev",title:".abbrev",level:3,markdown:`### .abbrev

Abbreviates a string using ellipses.

\`\`\`cel
"Now is the time for all good men".abbrev(5, 20)   // "...s the time for..."
"KubernetesPod".abbrev(1, 5)                       // "Ku..."
"KubernetesPod".abbrev(6)                          // "Kub..."
\`\`\`

`,html:`<h3 id="abbrev">.abbrev</h3>
<p>Abbreviates a string using ellipses.</p>
<pre><code class="language-cel">&quot;Now is the time for all good men&quot;.abbrev(5, 20)   // &quot;...s the time for...&quot;
&quot;KubernetesPod&quot;.abbrev(1, 5)                       // &quot;Ku...&quot;
&quot;KubernetesPod&quot;.abbrev(6)                          // &quot;Kub...&quot;
</code></pre>
`},{id:"camelcase",title:".camelCase",level:3,markdown:`### .camelCase

Converts a string to camelCase format.

\`\`\`cel
"hello world".camelCase()               // "HelloWorld"
"hello_world".camelCase()               // "HelloWorld"
"hello beautiful world!".camelCase()    // "HelloBeautifulWorld"
\`\`\`

`,html:`<h3 id="camelcase">.camelCase</h3>
<p>Converts a string to camelCase format.</p>
<pre><code class="language-cel">&quot;hello world&quot;.camelCase()               // &quot;HelloWorld&quot;
&quot;hello_world&quot;.camelCase()               // &quot;HelloWorld&quot;
&quot;hello beautiful world!&quot;.camelCase()    // &quot;HelloBeautifulWorld&quot;
</code></pre>
`},{id:"charat",title:".charAt",level:3,markdown:`### .charAt

Returns the character at the given position.

\`\`\`cel
"hello".charAt(4)    // "o"
\`\`\`

`,html:`<h3 id="charat">.charAt</h3>
<p>Returns the character at the given position.</p>
<pre><code class="language-cel">&quot;hello&quot;.charAt(4)    // &quot;o&quot;
</code></pre>
`},{id:"contains",title:".contains",level:3,markdown:`### .contains

Checks if a string contains a given substring.

\`\`\`cel
"apple".contains("app")   // true
\`\`\`

`,html:`<h3 id="contains">.contains</h3>
<p>Checks if a string contains a given substring.</p>
<pre><code class="language-cel">&quot;apple&quot;.contains(&quot;app&quot;)   // true
</code></pre>
`},{id:"endswith",title:".endsWith",level:3,markdown:`### .endsWith

Determines if a string ends with a specified substring.

\`\`\`cel
"hello".endsWith("lo")   // true
\`\`\`

`,html:`<h3 id="endswith">.endsWith</h3>
<p>Determines if a string ends with a specified substring.</p>
<pre><code class="language-cel">&quot;hello&quot;.endsWith(&quot;lo&quot;)   // true
</code></pre>
`},{id:"format-1",title:".format",level:3,markdown:`### .format

Creates a new string with printf-style substitutions.

\`\`\`cel
"this is a string: %s\\nand an integer: %d".format(["str", 42])
// "this is a string: str\\nand an integer: 42"
\`\`\`

`,html:`<h3 id="format-1">.format</h3>
<p>Creates a new string with printf-style substitutions.</p>
<pre><code class="language-cel">&quot;this is a string: %s\\nand an integer: %d&quot;.format([&quot;str&quot;, 42])
// &quot;this is a string: str\\nand an integer: 42&quot;
</code></pre>
`},{id:"indent",title:".indent",level:3,markdown:`### .indent

Indents each line of a string by the specified width and prefix.

\`\`\`cel
"hello world".indent(4, "-")   // "----hello world"
\`\`\`

`,html:`<h3 id="indent">.indent</h3>
<p>Indents each line of a string by the specified width and prefix.</p>
<pre><code class="language-cel">&quot;hello world&quot;.indent(4, &quot;-&quot;)   // &quot;----hello world&quot;
</code></pre>
`},{id:"indexof",title:".indexOf",level:3,markdown:`### .indexOf

Returns the integer index of the first occurrence of a substring.

\`\`\`cel
"hello mellow".indexOf("")        // 0
"hello mellow".indexOf("ello")    // 1
"hello mellow".indexOf("jello")   // -1
"hello mellow".indexOf("", 2)     // 2
\`\`\`

`,html:`<h3 id="indexof">.indexOf</h3>
<p>Returns the integer index of the first occurrence of a substring.</p>
<pre><code class="language-cel">&quot;hello mellow&quot;.indexOf(&quot;&quot;)        // 0
&quot;hello mellow&quot;.indexOf(&quot;ello&quot;)    // 1
&quot;hello mellow&quot;.indexOf(&quot;jello&quot;)   // -1
&quot;hello mellow&quot;.indexOf(&quot;&quot;, 2)     // 2
</code></pre>
`},{id:"join",title:".join",level:3,markdown:`### .join

Concatenates elements of a string list.

\`\`\`cel
["hello", "mellow"].join()      // "hellomellow"
["hello", "mellow"].join(" ")   // "hello mellow"
[].join("/")                    // ""
\`\`\`

`,html:`<h3 id="join">.join</h3>
<p>Concatenates elements of a string list.</p>
<pre><code class="language-cel">[&quot;hello&quot;, &quot;mellow&quot;].join()      // &quot;hellomellow&quot;
[&quot;hello&quot;, &quot;mellow&quot;].join(&quot; &quot;)   // &quot;hello mellow&quot;
[].join(&quot;/&quot;)                    // &quot;&quot;
</code></pre>
`},{id:"kebabcase",title:".kebabCase",level:3,markdown:`### .kebabCase

Converts a string to kebab-case format.

\`\`\`cel
"Hello World".kebabCase()            // "hello-world"
"HelloWorld".kebabCase()             // "hello-world"
"Hello Beautiful World!".kebabCase() // "hello-beautiful-world"
\`\`\`

`,html:`<h3 id="kebabcase">.kebabCase</h3>
<p>Converts a string to kebab-case format.</p>
<pre><code class="language-cel">&quot;Hello World&quot;.kebabCase()            // &quot;hello-world&quot;
&quot;HelloWorld&quot;.kebabCase()             // &quot;hello-world&quot;
&quot;Hello Beautiful World!&quot;.kebabCase() // &quot;hello-beautiful-world&quot;
</code></pre>
`},{id:"lastindexof",title:".lastIndexOf",level:3,markdown:`### .lastIndexOf

Returns the index of the last occurrence of a substring.

\`\`\`cel
"hello mellow".lastIndexOf("")        // 12
"hello mellow".lastIndexOf("ello")    // 7
"hello mellow".lastIndexOf("jello")   // -1
"hello mellow".lastIndexOf("ello", 6) // 1
\`\`\`

`,html:`<h3 id="lastindexof">.lastIndexOf</h3>
<p>Returns the index of the last occurrence of a substring.</p>
<pre><code class="language-cel">&quot;hello mellow&quot;.lastIndexOf(&quot;&quot;)        // 12
&quot;hello mellow&quot;.lastIndexOf(&quot;ello&quot;)    // 7
&quot;hello mellow&quot;.lastIndexOf(&quot;jello&quot;)   // -1
&quot;hello mellow&quot;.lastIndexOf(&quot;ello&quot;, 6) // 1
</code></pre>
`},{id:"lowerascii",title:".lowerAscii",level:3,markdown:`### .lowerAscii

Returns a new string with all ASCII characters lower-cased.

\`\`\`cel
"TacoCat".lowerAscii()       // "tacocat"
"TacoCÆt Xii".lowerAscii()   // "tacocÆt xii"
\`\`\`

`,html:`<h3 id="lowerascii">.lowerAscii</h3>
<p>Returns a new string with all ASCII characters lower-cased.</p>
<pre><code class="language-cel">&quot;TacoCat&quot;.lowerAscii()       // &quot;tacocat&quot;
&quot;TacoCÆt Xii&quot;.lowerAscii()   // &quot;tacocÆt xii&quot;
</code></pre>
`},{id:"matches",title:".matches",level:3,markdown:`### .matches

Determines if a string matches a regular expression pattern.

\`\`\`cel
"apple".matches("^a.*e$")                                            // true
"example@email.com".matches("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\\\.[a-zA-Z]{2,}$") // true
"12345".matches("^\\\\d+$")                                            // true
\`\`\`

Built-in CEL regex operations, including \`.matches()\`, reject regex programs larger than 10,000 instructions. This limit applies to both literal and dynamically supplied patterns. It does not apply to gomplate's separate \`regexp.*\` functions.

`,html:`<h3 id="matches">.matches</h3>
<p>Determines if a string matches a regular expression pattern.</p>
<pre><code class="language-cel">&quot;apple&quot;.matches(&quot;^a.*e$&quot;)                                            // true
&quot;example@email.com&quot;.matches(&quot;^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\\\.[a-zA-Z]{2,}$&quot;) // true
&quot;12345&quot;.matches(&quot;^\\\\d+$&quot;)                                            // true
</code></pre>
<p>Built-in CEL regex operations, including <code>.matches()</code>, reject regex programs larger than 10,000 instructions. This limit applies to both literal and dynamically supplied patterns. It does not apply to gomplate's separate <code>regexp.*</code> functions.</p>
`},{id:"quote",title:".quote",level:3,markdown:`### .quote

Makes a string safe to print by escaping special characters.

\`\`\`cel
strings.quote('single-quote with "double quote"')
// '"single-quote with \\"double quote\\""'
\`\`\`

`,html:`<h3 id="quote">.quote</h3>
<p>Makes a string safe to print by escaping special characters.</p>
<pre><code class="language-cel">strings.quote('single-quote with &quot;double quote&quot;')
// '&quot;single-quote with \\&quot;double quote\\&quot;&quot;'
</code></pre>
`},{id:"repeat",title:".repeat",level:3,markdown:`### .repeat

Repeats a string a given number of times.

\`\`\`cel
"apple".repeat(3)   // "appleappleapple"
\`\`\`

`,html:`<h3 id="repeat">.repeat</h3>
<p>Repeats a string a given number of times.</p>
<pre><code class="language-cel">&quot;apple&quot;.repeat(3)   // &quot;appleappleapple&quot;
</code></pre>
`},{id:"replace",title:".replace",level:3,markdown:`### .replace

Replaces occurrences of a substring with a replacement string.

\`\`\`cel
"hello hello".replace("he", "we")       // "wello wello"
"hello hello".replace("he", "we", 1)    // "wello hello"
"hello hello".replace("he", "we", 0)    // "hello hello"
\`\`\`

`,html:`<h3 id="replace">.replace</h3>
<p>Replaces occurrences of a substring with a replacement string.</p>
<pre><code class="language-cel">&quot;hello hello&quot;.replace(&quot;he&quot;, &quot;we&quot;)       // &quot;wello wello&quot;
&quot;hello hello&quot;.replace(&quot;he&quot;, &quot;we&quot;, 1)    // &quot;wello hello&quot;
&quot;hello hello&quot;.replace(&quot;he&quot;, &quot;we&quot;, 0)    // &quot;hello hello&quot;
</code></pre>
`},{id:"replaceall",title:".replaceAll",level:3,markdown:`### .replaceAll

Replaces all occurrences of a substring.

\`\`\`cel
"I have an apple".replaceAll("apple", "orange")   // "I have an orange"
\`\`\`

`,html:`<h3 id="replaceall">.replaceAll</h3>
<p>Replaces all occurrences of a substring.</p>
<pre><code class="language-cel">&quot;I have an apple&quot;.replaceAll(&quot;apple&quot;, &quot;orange&quot;)   // &quot;I have an orange&quot;
</code></pre>
`},{id:"reverse-1",title:".reverse",level:3,markdown:`### .reverse

Returns a string with characters in reverse order.

\`\`\`cel
"gums".reverse()          // "smug"
"John Smith".reverse()    // "htimS nhoJ"
\`\`\`

`,html:`<h3 id="reverse-1">.reverse</h3>
<p>Returns a string with characters in reverse order.</p>
<pre><code class="language-cel">&quot;gums&quot;.reverse()          // &quot;smug&quot;
&quot;John Smith&quot;.reverse()    // &quot;htimS nhoJ&quot;
</code></pre>
`},{id:"runecount",title:".runeCount",level:3,markdown:`### .runeCount

Counts the number of runes in a string.

\`\`\`cel
"Hello World".runeCount()   // 11
\`\`\`

`,html:`<h3 id="runecount">.runeCount</h3>
<p>Counts the number of runes in a string.</p>
<pre><code class="language-cel">&quot;Hello World&quot;.runeCount()   // 11
</code></pre>
`},{id:"shellquote",title:".shellQuote",level:3,markdown:`### .shellQuote

Quotes a string for safe use as a shell token.

\`\`\`cel
"Hello World".shellQuote()        // "'Hello World'"
"Hello$World".shellQuote()        // "'Hello$World'"
\`\`\`

`,html:`<h3 id="shellquote">.shellQuote</h3>
<p>Quotes a string for safe use as a shell token.</p>
<pre><code class="language-cel">&quot;Hello World&quot;.shellQuote()        // &quot;'Hello World'&quot;
&quot;Hello$World&quot;.shellQuote()        // &quot;'Hello$World'&quot;
</code></pre>
`},{id:"size-1",title:".size",level:3,markdown:`### .size

Returns the number of characters in a string or elements in a collection.

\`\`\`cel
["apple", "banana", "cherry"].size()   // 3
"hello".size()                         // 5
\`\`\`

`,html:`<h3 id="size-1">.size</h3>
<p>Returns the number of characters in a string or elements in a collection.</p>
<pre><code class="language-cel">[&quot;apple&quot;, &quot;banana&quot;, &quot;cherry&quot;].size()   // 3
&quot;hello&quot;.size()                         // 5
</code></pre>
`},{id:"slug",title:".slug",level:3,markdown:`### .slug

Converts a string into a URL-friendly slug.

\`\`\`cel
"Hello World!".slug()           // "hello-world"
"Hello, World!".slug()          // "hello-world"
"Hello Beautiful World".slug()  // "hello-beautiful-world"
\`\`\`

`,html:`<h3 id="slug">.slug</h3>
<p>Converts a string into a URL-friendly slug.</p>
<pre><code class="language-cel">&quot;Hello World!&quot;.slug()           // &quot;hello-world&quot;
&quot;Hello, World!&quot;.slug()          // &quot;hello-world&quot;
&quot;Hello Beautiful World&quot;.slug()  // &quot;hello-beautiful-world&quot;
</code></pre>
`},{id:"snakecase",title:".snakeCase",level:3,markdown:`### .snakeCase

Converts a string to snake_case format.

\`\`\`cel
"Hello World".snakeCase()            // "hello_world"
"HelloWorld".snakeCase()             // "hello_world"
"Hello Beautiful World!".snakeCase() // "hello_beautiful_world"
\`\`\`

`,html:`<h3 id="snakecase">.snakeCase</h3>
<p>Converts a string to snake_case format.</p>
<pre><code class="language-cel">&quot;Hello World&quot;.snakeCase()            // &quot;hello_world&quot;
&quot;HelloWorld&quot;.snakeCase()             // &quot;hello_world&quot;
&quot;Hello Beautiful World!&quot;.snakeCase() // &quot;hello_beautiful_world&quot;
</code></pre>
`},{id:"sort-1",title:".sort",level:3,markdown:`### .sort

Sorts a string alphabetically.

\`\`\`cel
"hello".sort()   // "ehllo"
\`\`\`

`,html:`<h3 id="sort-1">.sort</h3>
<p>Sorts a string alphabetically.</p>
<pre><code class="language-cel">&quot;hello&quot;.sort()   // &quot;ehllo&quot;
</code></pre>
`},{id:"split",title:".split",level:3,markdown:`### .split

Splits a string by a separator.

\`\`\`cel
"hello hello hello".split(" ")       // ["hello", "hello", "hello"]
"hello hello hello".split(" ", 2)    // ["hello", "hello hello"]
"hello hello hello".split(" ", -1)   // ["hello", "hello", "hello"]
\`\`\`

`,html:`<h3 id="split">.split</h3>
<p>Splits a string by a separator.</p>
<pre><code class="language-cel">&quot;hello hello hello&quot;.split(&quot; &quot;)       // [&quot;hello&quot;, &quot;hello&quot;, &quot;hello&quot;]
&quot;hello hello hello&quot;.split(&quot; &quot;, 2)    // [&quot;hello&quot;, &quot;hello hello&quot;]
&quot;hello hello hello&quot;.split(&quot; &quot;, -1)   // [&quot;hello&quot;, &quot;hello&quot;, &quot;hello&quot;]
</code></pre>
`},{id:"squote",title:".squote",level:3,markdown:`### .squote

Adds single quotes around a string.

\`\`\`cel
"Hello World".squote()   // "'Hello World'"
\`\`\`

`,html:`<h3 id="squote">.squote</h3>
<p>Adds single quotes around a string.</p>
<pre><code class="language-cel">&quot;Hello World&quot;.squote()   // &quot;'Hello World'&quot;
</code></pre>
`},{id:"startswith",title:".startsWith",level:3,markdown:`### .startsWith

Determines if a string starts with a specified substring.

\`\`\`cel
"hello".startsWith("he")   // true
\`\`\`

`,html:`<h3 id="startswith">.startsWith</h3>
<p>Determines if a string starts with a specified substring.</p>
<pre><code class="language-cel">&quot;hello&quot;.startsWith(&quot;he&quot;)   // true
</code></pre>
`},{id:"substring",title:".substring",level:3,markdown:`### .substring

Returns a substring given a numeric range.

\`\`\`cel
"tacocat".substring(4)     // "cat"
"tacocat".substring(0, 4)  // "taco"
\`\`\`

`,html:`<h3 id="substring">.substring</h3>
<p>Returns a substring given a numeric range.</p>
<pre><code class="language-cel">&quot;tacocat&quot;.substring(4)     // &quot;cat&quot;
&quot;tacocat&quot;.substring(0, 4)  // &quot;taco&quot;
</code></pre>
`},{id:"title",title:".title",level:3,markdown:`### .title

Converts the first character of each word to uppercase.

\`\`\`cel
"hello world".title()   // "Hello World"
\`\`\`

`,html:`<h3 id="title">.title</h3>
<p>Converts the first character of each word to uppercase.</p>
<pre><code class="language-cel">&quot;hello world&quot;.title()   // &quot;Hello World&quot;
</code></pre>
`},{id:"trim",title:".trim",level:3,markdown:`### .trim

Removes leading and trailing whitespace.

\`\`\`cel
"  \\ttrim\\n    ".trim()   // "trim"
\`\`\`

`,html:`<h3 id="trim">.trim</h3>
<p>Removes leading and trailing whitespace.</p>
<pre><code class="language-cel">&quot;  \\ttrim\\n    &quot;.trim()   // &quot;trim&quot;
</code></pre>
`},{id:"trimprefix",title:".trimPrefix",level:3,markdown:`### .trimPrefix

Removes a prefix from a string.

\`\`\`cel
"hello world".trimPrefix("hello ")   // "world"
\`\`\`

`,html:`<h3 id="trimprefix">.trimPrefix</h3>
<p>Removes a prefix from a string.</p>
<pre><code class="language-cel">&quot;hello world&quot;.trimPrefix(&quot;hello &quot;)   // &quot;world&quot;
</code></pre>
`},{id:"trimsuffix",title:".trimSuffix",level:3,markdown:`### .trimSuffix

Removes a suffix from a string.

\`\`\`cel
"hello world".trimSuffix(" world")   // "hello"
\`\`\`

`,html:`<h3 id="trimsuffix">.trimSuffix</h3>
<p>Removes a suffix from a string.</p>
<pre><code class="language-cel">&quot;hello world&quot;.trimSuffix(&quot; world&quot;)   // &quot;hello&quot;
</code></pre>
`},{id:"upperascii",title:".upperAscii",level:3,markdown:`### .upperAscii

Returns a new string with all ASCII characters upper-cased.

\`\`\`cel
"TacoCat".upperAscii()   // "TACOCAT"
\`\`\`

`,html:`<h3 id="upperascii">.upperAscii</h3>
<p>Returns a new string with all ASCII characters upper-cased.</p>
<pre><code class="language-cel">&quot;TacoCat&quot;.upperAscii()   // &quot;TACOCAT&quot;
</code></pre>
`},{id:"toupper",title:".toUpper",level:3,markdown:'### .toUpper\n\nReturns the string with every letter upper-cased, using Unicode case rules (unlike `.upperAscii`). It is a member function only: `x.toUpper()`, not `toUpper(x)`.\n\n```cel\n"Hello World".toUpper()   // "HELLO WORLD"\n"straße".toUpper()        // "STRASSE"\n```\n\n',html:`<h3 id="toupper">.toUpper</h3>
<p>Returns the string with every letter upper-cased, using Unicode case rules (unlike <code>.upperAscii</code>). It is a member function only: <code>x.toUpper()</code>, not <code>toUpper(x)</code>.</p>
<pre><code class="language-cel">&quot;Hello World&quot;.toUpper()   // &quot;HELLO WORLD&quot;
&quot;straße&quot;.toUpper()        // &quot;STRASSE&quot;
</code></pre>
`},{id:"tolower",title:".toLower",level:3,markdown:'### .toLower\n\nReturns the string with every letter lower-cased, using Unicode case rules (unlike `.lowerAscii`). It is a member function only.\n\n```cel\n"Hello World".toLower()   // "hello world"\n```\n\n',html:`<h3 id="tolower">.toLower</h3>
<p>Returns the string with every letter lower-cased, using Unicode case rules (unlike <code>.lowerAscii</code>). It is a member function only.</p>
<pre><code class="language-cel">&quot;Hello World&quot;.toLower()   // &quot;hello world&quot;
</code></pre>
`},{id:"trimspace",title:".trimSpace",level:3,markdown:`### .trimSpace

Returns the string with leading and trailing Unicode white space removed. It is a member function only.

\`\`\`cel
"  hi \\n".trimSpace()   // "hi"
\`\`\`

`,html:`<h3 id="trimspace">.trimSpace</h3>
<p>Returns the string with leading and trailing Unicode white space removed. It is a member function only.</p>
<pre><code class="language-cel">&quot;  hi \\n&quot;.trimSpace()   // &quot;hi&quot;
</code></pre>
`},{id:"wordwrap",title:".wordWrap",level:3,markdown:`### .wordWrap

Wraps a string at word boundaries so no line exceeds the given width; an optional second argument replaces the \`\\n\` line break.

\`\`\`cel
"the quick brown fox".wordWrap(10)           // "the quick\\nbrown fox"
"the quick brown fox".wordWrap(10, "<br>")   // "the quick<br>brown fox"
\`\`\`

`,html:`<h3 id="wordwrap">.wordWrap</h3>
<p>Wraps a string at word boundaries so no line exceeds the given width; an optional second argument replaces the <code>\\n</code> line break.</p>
<pre><code class="language-cel">&quot;the quick brown fox&quot;.wordWrap(10)           // &quot;the quick\\nbrown fox&quot;
&quot;the quick brown fox&quot;.wordWrap(10, &quot;&lt;br&gt;&quot;)   // &quot;the quick&lt;br&gt;brown fox&quot;
</code></pre>
`},{id:"replaceallregex",title:".replaceAllRegex",level:3,markdown:'### .replaceAllRegex\n\nReplaces every match of a regular expression with a replacement string, in which `$1` or `${name}` expands to a capture group. An invalid pattern is an error.\n\n```cel\n"a1b22c".replaceAllRegex("[0-9]+", "-")          // "a-b-c"\n"key=value".replaceAllRegex("(\\\\w+)=(\\\\w+)", "$2=$1")   // "value=key"\n```\n\n',html:`<h3 id="replaceallregex">.replaceAllRegex</h3>
<p>Replaces every match of a regular expression with a replacement string, in which <code>$1</code> or <code>\${name}</code> expands to a capture group. An invalid pattern is an error.</p>
<pre><code class="language-cel">&quot;a1b22c&quot;.replaceAllRegex(&quot;[0-9]+&quot;, &quot;-&quot;)          // &quot;a-b-c&quot;
&quot;key=value&quot;.replaceAllRegex(&quot;(\\\\w+)=(\\\\w+)&quot;, &quot;$2=$1&quot;)   // &quot;value=key&quot;
</code></pre>
`},{id:"splitregex",title:".splitRegex",level:3,markdown:'### .splitRegex\n\nDeclared to split a string around matches of a regular expression, but it currently returns `null` for every input (it asks for zero substrings). Use `regexp.Split([pattern, s])` instead.\n\n```cel\nregexp.Split(["[0-9]+", "a1b22c"])   // ["a", "b", "c"]\n```\n\n',html:`<h3 id="splitregex">.splitRegex</h3>
<p>Declared to split a string around matches of a regular expression, but it currently returns <code>null</code> for every input (it asks for zero substrings). Use <code>regexp.Split([pattern, s])</code> instead.</p>
<pre><code class="language-cel">regexp.Split([&quot;[0-9]+&quot;, &quot;a1b22c&quot;])   // [&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]
</code></pre>
`},{id:"splitn",title:"SplitN",level:3,markdown:'### SplitN\n\nDeclared as `SplitN(sep, n, s)` to split `s` around `sep` into at most `n` substrings, but it currently fails for every call ("interface {} is int64, not int"). Use `s.split(sep, n)` instead.\n\n```cel\n"a,b,c".split(",", 2)   // ["a", "b,c"]\n```\n\n',html:`<h3 id="splitn">SplitN</h3>
<p>Declared as <code>SplitN(sep, n, s)</code> to split <code>s</code> around <code>sep</code> into at most <code>n</code> substrings, but it currently fails for every call (&quot;interface {} is int64, not int&quot;). Use <code>s.split(sep, n)</code> instead.</p>
<pre><code class="language-cel">&quot;a,b,c&quot;.split(&quot;,&quot;, 2)   // [&quot;a&quot;, &quot;b,c&quot;]
</code></pre>
`},{id:"humansize",title:"HumanSize",level:3,markdown:'### HumanSize\n\nFormats a byte count with binary (1024-based) units: `B`, `K`, `M`, `G`, `T` and up. It takes an int, a double (truncated) or a string of digits; a string that is not a whole number returns `"NaN"`.\n\n```cel\nHumanSize(500)          // "500B"\nHumanSize(1536)         // "1.5K"\nHumanSize("2048")       // "2K"\nHumanSize(1073741824)   // "1G"\n```\n\n',html:`<h3 id="humansize">HumanSize</h3>
<p>Formats a byte count with binary (1024-based) units: <code>B</code>, <code>K</code>, <code>M</code>, <code>G</code>, <code>T</code> and up. It takes an int, a double (truncated) or a string of digits; a string that is not a whole number returns <code>&quot;NaN&quot;</code>.</p>
<pre><code class="language-cel">HumanSize(500)          // &quot;500B&quot;
HumanSize(1536)         // &quot;1.5K&quot;
HumanSize(&quot;2048&quot;)       // &quot;2K&quot;
HumanSize(1073741824)   // &quot;1G&quot;
</code></pre>
`},{id:"semver",title:"Semver",level:3,markdown:'### Semver\n\nParses a semantic version string into a map of strings: `major`, `minor`, `patch`, `prerelease`, `metadata` and `original`. A string that is not a semantic version is an error.\n\n```cel\nSemver("1.2.3-beta.1+build.5").minor        // "2"\nSemver("1.2.3-beta.1+build.5").prerelease   // "beta.1"\n```\n\n',html:`<h3 id="semver">Semver</h3>
<p>Parses a semantic version string into a map of strings: <code>major</code>, <code>minor</code>, <code>patch</code>, <code>prerelease</code>, <code>metadata</code> and <code>original</code>. A string that is not a semantic version is an error.</p>
<pre><code class="language-cel">Semver(&quot;1.2.3-beta.1+build.5&quot;).minor        // &quot;2&quot;
Semver(&quot;1.2.3-beta.1+build.5&quot;).prerelease   // &quot;beta.1&quot;
</code></pre>
`},{id:"semvercompare",title:"SemverCompare",level:3,markdown:'### SemverCompare\n\nReturns whether a version satisfies a constraint, `SemverCompare(constraint, version)`, using [Masterminds semver](https://github.com/Masterminds/semver) constraint syntax (`>=1.2.0`, `~1.2`, `^1`, `1.x`, ranges joined with `,` or `||`). An invalid constraint or version is an error.\n\n```cel\nSemverCompare(">=1.2.0", "1.3.0")   // true\nSemverCompare("<1.0", "1.3.0")      // false\n```\n\n',html:`<h3 id="semvercompare">SemverCompare</h3>
<p>Returns whether a version satisfies a constraint, <code>SemverCompare(constraint, version)</code>, using <a href="https://github.com/Masterminds/semver">Masterminds semver</a> constraint syntax (<code>&gt;=1.2.0</code>, <code>~1.2</code>, <code>^1</code>, <code>1.x</code>, ranges joined with <code>,</code> or <code>||</code>). An invalid constraint or version is an error.</p>
<pre><code class="language-cel">SemverCompare(&quot;&gt;=1.2.0&quot;, &quot;1.3.0&quot;)   // true
SemverCompare(&quot;&lt;1.0&quot;, &quot;1.3.0&quot;)      // false
</code></pre>
`},{id:"text",title:"text",level:3,markdown:'### text\n\nReturns the string form of any value (`fmt.Sprint` of its Go value). Callable as `text(x)` or `x.text()`; a `null` argument is an error, or yields `null` where null-safe evaluation is on.\n\n```cel\ntext(42)          // "42"\n(1.5).text()      // "1.5"\n```\n\n',html:`<h3 id="text">text</h3>
<p>Returns the string form of any value (<code>fmt.Sprint</code> of its Go value). Callable as <code>text(x)</code> or <code>x.text()</code>; a <code>null</code> argument is an error, or yields <code>null</code> where null-safe evaluation is on.</p>
<pre><code class="language-cel">text(42)          // &quot;42&quot;
(1.5).text()      // &quot;1.5&quot;
</code></pre>
`},{id:"f",title:"f",level:3,markdown:'### f\n\nRenders a Go template with its second argument as data, `f(format, data)`. Both `{{ }}` and `$( )` delimiters work. When `data` is a map from the input its keys are the template\'s top-level variables; any other value is bound as `.data`. A template error is an error.\n\n```cel\nf("Hello {{.name}}", person)     // "Hello Ada"  where person = {"name": "Ada"}\nf("Hello $(.name)", person)      // "Hello Ada"\nf("{{.data}} items", 3)          // "3 items"\n```\n\n---\n\n',html:`<h3 id="f">f</h3>
<p>Renders a Go template with its second argument as data, <code>f(format, data)</code>. Both <code>{{ }}</code> and <code>$( )</code> delimiters work. When <code>data</code> is a map from the input its keys are the template's top-level variables; any other value is bound as <code>.data</code>. A template error is an error.</p>
<pre><code class="language-cel">f(&quot;Hello {{.name}}&quot;, person)     // &quot;Hello Ada&quot;  where person = {&quot;name&quot;: &quot;Ada&quot;}
f(&quot;Hello $(.name)&quot;, person)      // &quot;Hello Ada&quot;
f(&quot;{{.data}} items&quot;, 3)          // &quot;3 items&quot;
</code></pre>
<hr>
`},{id:"urls",title:"urls",level:2,markdown:`## urls

`,html:`<h2 id="urls">urls</h2>
`},{id:"url",title:"url",level:3,markdown:`### url

Parses an absolute URI or an absolute path into a URL value for the \`get…\` accessors. A relative reference or malformed URL is an error.

\`\`\`cel
url("https://example.com:8080/a b/c?x=1&x=2").getHost()   // "example.com:8080"
url("/absolute-path").getEscapedPath()                    // "/absolute-path"
\`\`\`

`,html:`<h3 id="url">url</h3>
<p>Parses an absolute URI or an absolute path into a URL value for the <code>get…</code> accessors. A relative reference or malformed URL is an error.</p>
<pre><code class="language-cel">url(&quot;https://example.com:8080/a b/c?x=1&amp;x=2&quot;).getHost()   // &quot;example.com:8080&quot;
url(&quot;/absolute-path&quot;).getEscapedPath()                    // &quot;/absolute-path&quot;
</code></pre>
`},{id:"isurl",title:"isURL",level:3,markdown:`### isURL

Returns whether a string is an absolute URI or an absolute path that \`url\` would accept.

\`\`\`cel
isURL("https://example.com")   // true
isURL("../relative-path")      // false
\`\`\`

`,html:`<h3 id="isurl">isURL</h3>
<p>Returns whether a string is an absolute URI or an absolute path that <code>url</code> would accept.</p>
<pre><code class="language-cel">isURL(&quot;https://example.com&quot;)   // true
isURL(&quot;../relative-path&quot;)      // false
</code></pre>
`},{id:"getscheme",title:".getScheme",level:3,markdown:`### .getScheme

Returns a URL's scheme, or \`""\` when it has none.

\`\`\`cel
url("https://example.com/").getScheme()   // "https"
url("/path").getScheme()                  // ""
\`\`\`

`,html:`<h3 id="getscheme">.getScheme</h3>
<p>Returns a URL's scheme, or <code>&quot;&quot;</code> when it has none.</p>
<pre><code class="language-cel">url(&quot;https://example.com/&quot;).getScheme()   // &quot;https&quot;
url(&quot;/path&quot;).getScheme()                  // &quot;&quot;
</code></pre>
`},{id:"gethost",title:".getHost",level:3,markdown:`### .getHost

Returns a URL's host with its port, IPv6 addresses in brackets, or \`""\` when it has none.

\`\`\`cel
url("https://example.com:80/").getHost()   // "example.com:80"
url("https://[::1]:80/").getHost()         // "[::1]:80"
\`\`\`

`,html:`<h3 id="gethost">.getHost</h3>
<p>Returns a URL's host with its port, IPv6 addresses in brackets, or <code>&quot;&quot;</code> when it has none.</p>
<pre><code class="language-cel">url(&quot;https://example.com:80/&quot;).getHost()   // &quot;example.com:80&quot;
url(&quot;https://[::1]:80/&quot;).getHost()         // &quot;[::1]:80&quot;
</code></pre>
`},{id:"gethostname",title:".getHostname",level:3,markdown:`### .getHostname

Returns a URL's host without its port, IPv6 addresses without brackets, or \`""\` when it has none.

\`\`\`cel
url("https://example.com:80/").getHostname()   // "example.com"
url("https://[::1]:80/").getHostname()         // "::1"
\`\`\`

`,html:`<h3 id="gethostname">.getHostname</h3>
<p>Returns a URL's host without its port, IPv6 addresses without brackets, or <code>&quot;&quot;</code> when it has none.</p>
<pre><code class="language-cel">url(&quot;https://example.com:80/&quot;).getHostname()   // &quot;example.com&quot;
url(&quot;https://[::1]:80/&quot;).getHostname()         // &quot;::1&quot;
</code></pre>
`},{id:"getport",title:".getPort",level:3,markdown:`### .getPort

Returns a URL's port as a string, or \`""\` when it has none.

\`\`\`cel
url("https://example.com:80/").getPort()   // "80"
url("https://example.com/").getPort()      // ""
\`\`\`

`,html:`<h3 id="getport">.getPort</h3>
<p>Returns a URL's port as a string, or <code>&quot;&quot;</code> when it has none.</p>
<pre><code class="language-cel">url(&quot;https://example.com:80/&quot;).getPort()   // &quot;80&quot;
url(&quot;https://example.com/&quot;).getPort()      // &quot;&quot;
</code></pre>
`},{id:"getescapedpath",title:".getEscapedPath",level:3,markdown:`### .getEscapedPath

Returns a URL's path, percent-escaped, or \`""\` when it has none.

\`\`\`cel
url("https://example.com/path with spaces/").getEscapedPath()   // "/path%20with%20spaces/"
\`\`\`

`,html:`<h3 id="getescapedpath">.getEscapedPath</h3>
<p>Returns a URL's path, percent-escaped, or <code>&quot;&quot;</code> when it has none.</p>
<pre><code class="language-cel">url(&quot;https://example.com/path with spaces/&quot;).getEscapedPath()   // &quot;/path%20with%20spaces/&quot;
</code></pre>
`},{id:"getquery",title:".getQuery",level:3,markdown:`### .getQuery

Returns a URL's query parameters as a map from key to the list of its values, unescaped; a URL without a query returns \`{}\`.

\`\`\`cel
url("https://example.com/path?k1=a&k2=b&k2=c").getQuery()   // {"k1": ["a"], "k2": ["b", "c"]}
\`\`\`

---

`,html:`<h3 id="getquery">.getQuery</h3>
<p>Returns a URL's query parameters as a map from key to the list of its values, unescaped; a URL without a query returns <code>{}</code>.</p>
<pre><code class="language-cel">url(&quot;https://example.com/path?k1=a&amp;k2=b&amp;k2=c&quot;).getQuery()   // {&quot;k1&quot;: [&quot;a&quot;], &quot;k2&quot;: [&quot;b&quot;, &quot;c&quot;]}
</code></pre>
<hr>
`},{id:"net",title:"net",level:2,markdown:`## net

`,html:`<h2 id="net">net</h2>
`},{id:"netcontainscidr",title:"net.ContainsCIDR",level:3,markdown:'### net.ContainsCIDR\n\nReturns whether an IP address lies inside a CIDR block, `net.ContainsCIDR(cidr, ip)`. An unparseable CIDR or IP returns `false`.\n\n```cel\nnet.ContainsCIDR("10.0.0.0/8", "10.1.2.3")      // true\nnet.ContainsCIDR("10.0.0.0/8", "192.168.0.1")   // false\n```\n\n',html:`<h3 id="netcontainscidr">net.ContainsCIDR</h3>
<p>Returns whether an IP address lies inside a CIDR block, <code>net.ContainsCIDR(cidr, ip)</code>. An unparseable CIDR or IP returns <code>false</code>.</p>
<pre><code class="language-cel">net.ContainsCIDR(&quot;10.0.0.0/8&quot;, &quot;10.1.2.3&quot;)      // true
net.ContainsCIDR(&quot;10.0.0.0/8&quot;, &quot;192.168.0.1&quot;)   // false
</code></pre>
`},{id:"netisvalidip",title:"net.IsValidIP",level:3,markdown:`### net.IsValidIP

Returns whether a string is a valid IPv4 or IPv6 address.

\`\`\`cel
net.IsValidIP("::1")         // true
net.IsValidIP("300.1.1.1")   // false
\`\`\`

---

`,html:`<h3 id="netisvalidip">net.IsValidIP</h3>
<p>Returns whether a string is a valid IPv4 or IPv6 address.</p>
<pre><code class="language-cel">net.IsValidIP(&quot;::1&quot;)         // true
net.IsValidIP(&quot;300.1.1.1&quot;)   // false
</code></pre>
<hr>
`},{id:"uuid",title:"uuid",level:2,markdown:`## uuid

`,html:`<h2 id="uuid">uuid</h2>
`},{id:"uuidv1",title:"uuid.V1",level:3,markdown:`### uuid.V1

Returns a new version 1 (time and node based) UUID string.

\`\`\`cel
uuid.V1()   // "6ba7b810-9dad-11d1-80b4-00c04fd430c8"
\`\`\`

`,html:`<h3 id="uuidv1">uuid.V1</h3>
<p>Returns a new version 1 (time and node based) UUID string.</p>
<pre><code class="language-cel">uuid.V1()   // &quot;6ba7b810-9dad-11d1-80b4-00c04fd430c8&quot;
</code></pre>
`},{id:"uuidv4",title:"uuid.V4",level:3,markdown:`### uuid.V4

Returns a new version 4 (random) UUID string.

\`\`\`cel
uuid.V4()   // "f47ac10b-58cc-4372-a567-0e02b2c3d479"
\`\`\`

`,html:`<h3 id="uuidv4">uuid.V4</h3>
<p>Returns a new version 4 (random) UUID string.</p>
<pre><code class="language-cel">uuid.V4()   // &quot;f47ac10b-58cc-4372-a567-0e02b2c3d479&quot;
</code></pre>
`},{id:"uuidnil",title:"uuid.Nil",level:3,markdown:`### uuid.Nil

Returns the nil UUID, all zeros.

\`\`\`cel
uuid.Nil()   // "00000000-0000-0000-0000-000000000000"
\`\`\`

`,html:`<h3 id="uuidnil">uuid.Nil</h3>
<p>Returns the nil UUID, all zeros.</p>
<pre><code class="language-cel">uuid.Nil()   // &quot;00000000-0000-0000-0000-000000000000&quot;
</code></pre>
`},{id:"uuidisvalid",title:"uuid.IsValid",level:3,markdown:`### uuid.IsValid

Returns whether a string is a UUID in any form \`uuid.Parse\` accepts; the version and variant are not checked.

\`\`\`cel
uuid.IsValid("{6ba7b810-9dad-11d1-80b4-00c04fd430c8}")   // true
uuid.IsValid("not-a-uuid")                               // false
\`\`\`

`,html:`<h3 id="uuidisvalid">uuid.IsValid</h3>
<p>Returns whether a string is a UUID in any form <code>uuid.Parse</code> accepts; the version and variant are not checked.</p>
<pre><code class="language-cel">uuid.IsValid(&quot;{6ba7b810-9dad-11d1-80b4-00c04fd430c8}&quot;)   // true
uuid.IsValid(&quot;not-a-uuid&quot;)                               // false
</code></pre>
`},{id:"uuidparse",title:"uuid.Parse",level:3,markdown:'### uuid.Parse\n\nParses a UUID in standard, `urn:uuid:`, braced (`{…}`) or raw hex form and returns it in canonical lowercase form. An invalid UUID is an error.\n\n```cel\nuuid.Parse("urn:uuid:6BA7B810-9DAD-11D1-80B4-00C04FD430C8")   // "6ba7b810-9dad-11d1-80b4-00c04fd430c8"\n```\n\n',html:`<h3 id="uuidparse">uuid.Parse</h3>
<p>Parses a UUID in standard, <code>urn:uuid:</code>, braced (<code>{…}</code>) or raw hex form and returns it in canonical lowercase form. An invalid UUID is an error.</p>
<pre><code class="language-cel">uuid.Parse(&quot;urn:uuid:6BA7B810-9DAD-11D1-80B4-00C04FD430C8&quot;)   // &quot;6ba7b810-9dad-11d1-80b4-00c04fd430c8&quot;
</code></pre>
`},{id:"uuidhashuuid",title:"uuid.HashUUID",level:3,markdown:`### uuid.HashUUID

Returns a deterministic, version 5 style UUID from the SHA-256 hash of a list of values, concatenated as strings under the nil namespace; the same input always gives the same UUID.

\`\`\`cel
uuid.HashUUID(["a", "b"])   // "22c078ba-731c-5c77-838b-77f0998f8057"
uuid.HashUUID(["ab"])       // "22c078ba-731c-5c77-838b-77f0998f8057" (values are concatenated)
\`\`\`

---

`,html:`<h3 id="uuidhashuuid">uuid.HashUUID</h3>
<p>Returns a deterministic, version 5 style UUID from the SHA-256 hash of a list of values, concatenated as strings under the nil namespace; the same input always gives the same UUID.</p>
<pre><code class="language-cel">uuid.HashUUID([&quot;a&quot;, &quot;b&quot;])   // &quot;22c078ba-731c-5c77-838b-77f0998f8057&quot;
uuid.HashUUID([&quot;ab&quot;])       // &quot;22c078ba-731c-5c77-838b-77f0998f8057&quot; (values are concatenated)
</code></pre>
<hr>
`},{id:"test",title:"test",level:2,markdown:`## test

`,html:`<h2 id="test">test</h2>
`},{id:"testassert",title:"test.Assert",level:3,markdown:'### test.Assert\n\nFails the evaluation unless a condition is true; returns `""` when it holds. The argument is a list, `[condition]` or `[message, condition]`, and a failure reads `assertion failed: <message>`.\n\n```cel\ntest.Assert([size(items) > 0])\ntest.Assert(["must be positive", count > 0])   // error: assertion failed: must be positive\n```\n\n',html:`<h3 id="testassert">test.Assert</h3>
<p>Fails the evaluation unless a condition is true; returns <code>&quot;&quot;</code> when it holds. The argument is a list, <code>[condition]</code> or <code>[message, condition]</code>, and a failure reads <code>assertion failed: &lt;message&gt;</code>.</p>
<pre><code class="language-cel">test.Assert([size(items) &gt; 0])
test.Assert([&quot;must be positive&quot;, count &gt; 0])   // error: assertion failed: must be positive
</code></pre>
`},{id:"testfail",title:"test.Fail",level:3,markdown:'### test.Fail\n\nAlways fails the evaluation, with an optional message. The argument is a list, `[]` or `[message]`, and the error reads `template generation failed: <message>`.\n\n```cel\ntest.Fail(["unsupported kind"])   // error: template generation failed: unsupported kind\n```\n\n',html:`<h3 id="testfail">test.Fail</h3>
<p>Always fails the evaluation, with an optional message. The argument is a list, <code>[]</code> or <code>[message]</code>, and the error reads <code>template generation failed: &lt;message&gt;</code>.</p>
<pre><code class="language-cel">test.Fail([&quot;unsupported kind&quot;])   // error: template generation failed: unsupported kind
</code></pre>
`},{id:"testrequired",title:"test.Required",level:3,markdown:'### test.Required\n\nReturns a value, failing the evaluation when it is `null` or `""`. The argument is a list, `[value]` or `[message, value]`; the default message is "can not render template: a required value was not set".\n\n```cel\ntest.Required(["x"])                         // "x"\ntest.Required(["name is required", ""])      // error: name is required\n```\n\n',html:`<h3 id="testrequired">test.Required</h3>
<p>Returns a value, failing the evaluation when it is <code>null</code> or <code>&quot;&quot;</code>. The argument is a list, <code>[value]</code> or <code>[message, value]</code>; the default message is &quot;can not render template: a required value was not set&quot;.</p>
<pre><code class="language-cel">test.Required([&quot;x&quot;])                         // &quot;x&quot;
test.Required([&quot;name is required&quot;, &quot;&quot;])      // error: name is required
</code></pre>
`},{id:"testternary",title:"test.Ternary",level:3,markdown:'### test.Ternary\n\nDeclared as `test.Ternary(ifTrue, ifFalse, condition)`, but in CEL it currently returns `ifFalse` whatever the condition. Use the `condition ? ifTrue : ifFalse` operator instead.\n\n```cel\n1 > 0 ? "yes" : "no"   // "yes"\n```\n\n',html:`<h3 id="testternary">test.Ternary</h3>
<p>Declared as <code>test.Ternary(ifTrue, ifFalse, condition)</code>, but in CEL it currently returns <code>ifFalse</code> whatever the condition. Use the <code>condition ? ifTrue : ifFalse</code> operator instead.</p>
<pre><code class="language-cel">1 &gt; 0 ? &quot;yes&quot; : &quot;no&quot;   // &quot;yes&quot;
</code></pre>
`},{id:"testkind",title:"test.Kind",level:3,markdown:'### test.Kind\n\nReturns the Go kind of the value behind its argument: `int64` for an int, `float64` for a double, `string`, `bool`; lists and maps report `ptr`.\n\n```cel\ntest.Kind(1)     // "int64"\ntest.Kind("a")   // "string"\n```\n\n',html:`<h3 id="testkind">test.Kind</h3>
<p>Returns the Go kind of the value behind its argument: <code>int64</code> for an int, <code>float64</code> for a double, <code>string</code>, <code>bool</code>; lists and maps report <code>ptr</code>.</p>
<pre><code class="language-cel">test.Kind(1)     // &quot;int64&quot;
test.Kind(&quot;a&quot;)   // &quot;string&quot;
</code></pre>
`},{id:"testiskind",title:"test.IsKind",level:3,markdown:`### test.IsKind

Returns whether \`test.Kind\` of the second argument equals the first, where the kind \`number\` matches any integer or floating-point kind.

\`\`\`cel
test.IsKind("string", "a")   // true
test.IsKind("number", 1)     // true
\`\`\`

---

`,html:`<h3 id="testiskind">test.IsKind</h3>
<p>Returns whether <code>test.Kind</code> of the second argument equals the first, where the kind <code>number</code> matches any integer or floating-point kind.</p>
<pre><code class="language-cel">test.IsKind(&quot;string&quot;, &quot;a&quot;)   // true
test.IsKind(&quot;number&quot;, 1)     // true
</code></pre>
<hr>
`},{id:"debugging",title:"debugging",level:2,markdown:`## debugging

`,html:`<h2 id="debugging">debugging</h2>
`},{id:"debug",title:"debug",level:3,markdown:`### debug

Returns its argument unchanged after logging it at debug level on the \`cel\` logger; \`debug(label, value)\` prefixes the log line with a label.

\`\`\`cel
debug({"a": 1})            // {"a": 1}, logged
debug("count", size(xs))   // size(xs), logged as "count: …"
\`\`\`

---

`,html:`<h3 id="debug">debug</h3>
<p>Returns its argument unchanged after logging it at debug level on the <code>cel</code> logger; <code>debug(label, value)</code> prefixes the log line with a label.</p>
<pre><code class="language-cel">debug({&quot;a&quot;: 1})            // {&quot;a&quot;: 1}, logged
debug(&quot;count&quot;, size(xs))   // size(xs), logged as &quot;count: …&quot;
</code></pre>
<hr>
`},{id:"cel-collections",title:"CEL Collections",level:2,markdown:`## CEL Collections

CEL expressions can group, select and join native collections without converting them to JSON or strings.

\`\`\`cel
rows.groupBy(r, r.fund).map(g,
  {"fund": g.key, "amount": g.rows.map(r, r.amount).sum()})
\`\`\`

`,html:`<h2 id="cel-collections">CEL Collections</h2>
<p>CEL expressions can group, select and join native collections without converting them to JSON or strings.</p>
<pre><code class="language-cel">rows.groupBy(r, r.fund).map(g,
  {&quot;fund&quot;: g.key, &quot;amount&quot;: g.rows.map(r, r.amount).sum()})
</code></pre>
`},{id:"groupby",title:".groupBy",level:3,markdown:"### .groupBy\n\n`groupBy(row, key)` returns groups with `key` and `rows`, preserving first occurrence order. Keys must be strings, integers, unsigned integers or booleans. Null and error keys fail evaluation.\n\n",html:`<h3 id="groupby">.groupBy</h3>
<p><code>groupBy(row, key)</code> returns groups with <code>key</code> and <code>rows</code>, preserving first occurrence order. Keys must be strings, integers, unsigned integers or booleans. Null and error keys fail evaluation.</p>
`},{id:"distinctby",title:".distinctBy",level:3,markdown:`### .distinctBy

\`distinctBy(row, key)\` returns the first row for each key.

`,html:`<h3 id="distinctby">.distinctBy</h3>
<p><code>distinctBy(row, key)</code> returns the first row for each key.</p>
`},{id:"latestby",title:".latestBy",level:3,markdown:"### .latestBy\n\n`latestBy(row, key)` returns the row with the greatest comparable key, such as a timestamp. It rejects empty input and tied maximum keys. `one()` requires exactly one row.\n\n```cel\nfunds.groupBy(r, r.fund).map(g, g.rows.latestBy(r, r.created))\n```\n\n",html:`<h3 id="latestby">.latestBy</h3>
<p><code>latestBy(row, key)</code> returns the row with the greatest comparable key, such as a timestamp. It rejects empty input and tied maximum keys. <code>one()</code> requires exactly one row.</p>
<pre><code class="language-cel">funds.groupBy(r, r.fund).map(g, g.rows.latestBy(r, r.created))
</code></pre>
`},{id:"joinby",title:".joinBy",level:3,markdown:'### .joinBy\n\n`left.joinBy(right, leftRow, leftKey, rightRow, rightKey)` is an inner join. It returns `{left, right}` pairs for every matching key, preserving left order and then right order. Unmatched rows are omitted. Duplicate keys produce all matching pairs. Key rules match `groupBy`.\n\nJoins reject results exceeding 10,000 pairs. Decimal `sum()` rejects individual strings longer than 4,096 bytes before parsing them.\n\n```cel\nbefore.joinBy(after, b, b.fund, a, a.fund)\n```\n\nFor a list of plain decimal strings, `sum()` uses exact decimal arithmetic and returns a decimal string. For example, `["0.1", "0.2"].sum()` returns `"0.3"`. Invalid decimal strings fail evaluation. Integer and floating point lists keep their existing overloads.\n\nThe Go API supports `Template{Strict: true}` for expressions that must fail on missing values. Strict and normal expression caches are separate. `CELValue` converts CEL lists and maps to native Go values while preserving integer precision and native host objects.\n\n---\n\n',html:`<h3 id="joinby">.joinBy</h3>
<p><code>left.joinBy(right, leftRow, leftKey, rightRow, rightKey)</code> is an inner join. It returns <code>{left, right}</code> pairs for every matching key, preserving left order and then right order. Unmatched rows are omitted. Duplicate keys produce all matching pairs. Key rules match <code>groupBy</code>.</p>
<p>Joins reject results exceeding 10,000 pairs. Decimal <code>sum()</code> rejects individual strings longer than 4,096 bytes before parsing them.</p>
<pre><code class="language-cel">before.joinBy(after, b, b.fund, a, a.fund)
</code></pre>
<p>For a list of plain decimal strings, <code>sum()</code> uses exact decimal arithmetic and returns a decimal string. For example, <code>[&quot;0.1&quot;, &quot;0.2&quot;].sum()</code> returns <code>&quot;0.3&quot;</code>. Invalid decimal strings fail evaluation. Integer and floating point lists keep their existing overloads.</p>
<p>The Go API supports <code>Template{Strict: true}</code> for expressions that must fail on missing values. Strict and normal expression caches are separate. <code>CELValue</code> converts CEL lists and maps to native Go values while preserving integer precision and native host objects.</p>
<hr>
`},{id:"cel-script",title:"CEL Script",level:2,markdown:"## CEL Script\n\nUse **CEL Script** when you need to keep a running total, stop at the first match or update a nested value. It works anywhere Gomplate evaluates CEL, including `expr:`, `$cel:` strings and `ceval`. Each condition and assignment uses ordinary CEL expressions.\n\n",html:`<h2 id="cel-script">CEL Script</h2>
<p>Use <strong>CEL Script</strong> when you need to keep a running total, stop at the first match or update a nested value. It works anywhere Gomplate evaluates CEL, including <code>expr:</code>, <code>$cel:</code> strings and <code>ceval</code>. Each condition and assignment uses ordinary CEL expressions.</p>
`},{id:"try-the-examples",title:"Try the examples",level:3,markdown:'### Try the examples\n\nSelect **CEL Script** in the [playground](https://flanksource.github.io/gomplate/?playground). Each example uses the same three pods. The API and web pods are running with two and three restarts. The worker failed after six restarts.\n\n| Example | What to look for | Result |\n|---|---|---|\n| Count restarts | `continue` skips the failed worker before the addition. | `5` |\n| Find a failure | `return` exits the loop as soon as a pod fails. Change the worker\'s phase to Running to get `all clear`. | `worker` |\n| Group by team | `counts[?key].orValue(0)` starts a new team at zero. The API and web pods both belong to core. | `2` |\n\nRun the same scripts from a checkout with [ceval](https://github.com/flanksource/gomplate/releases/latest) on your path.\n\n```sh\nceval -f examples/celscript/pods.yaml -e "$(cat examples/celscript/restarts.cel)"\nceval -f examples/celscript/pods.yaml -e "$(cat examples/celscript/failure.cel)"\nceval -f examples/celscript/pods.yaml -e "$(cat examples/celscript/teams.cel)"\n```\n\n',html:`<h3 id="try-the-examples">Try the examples</h3>
<p>Select <strong>CEL Script</strong> in the <a href="https://flanksource.github.io/gomplate/?playground">playground</a>. Each example uses the same three pods. The API and web pods are running with two and three restarts. The worker failed after six restarts.</p>
<table>
<thead>
<tr>
<th>Example</th>
<th>What to look for</th>
<th>Result</th>
</tr>
</thead>
<tbody>
<tr>
<td>Count restarts</td>
<td><code>continue</code> skips the failed worker before the addition.</td>
<td><code>5</code></td>
</tr>
<tr>
<td>Find a failure</td>
<td><code>return</code> exits the loop as soon as a pod fails. Change the worker's phase to Running to get <code>all clear</code>.</td>
<td><code>worker</code></td>
</tr>
<tr>
<td>Group by team</td>
<td><code>counts[?key].orValue(0)</code> starts a new team at zero. The API and web pods both belong to core.</td>
<td><code>2</code></td>
</tr>
</tbody>
</table>
<p>Run the same scripts from a checkout with <a href="https://github.com/flanksource/gomplate/releases/latest">ceval</a> on your path.</p>
<pre><code class="language-sh">ceval -f examples/celscript/pods.yaml -e &quot;$(cat examples/celscript/restarts.cel)&quot;
ceval -f examples/celscript/pods.yaml -e &quot;$(cat examples/celscript/failure.cel)&quot;
ceval -f examples/celscript/pods.yaml -e &quot;$(cat examples/celscript/teams.cel)&quot;
</code></pre>
`},{id:"combine-the-results",title:"Combine the results",level:3,markdown:`### Combine the results

This script counts restarts across all pods, collects failed names and groups the running pods by team. With the sample input it returns eleven restarts, one failed worker and two running pods on the core team.

\`\`\`cel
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
\`\`\`

`,html:`<h3 id="combine-the-results">Combine the results</h3>
<p>This script counts restarts across all pods, collects failed names and groups the running pods by team. With the sample input it returns eleven restarts, one failed worker and two running pods on the core team.</p>
<pre><code class="language-cel">let restarts = 0
let failed = []
let byTeam = {}
for pod in pods {
  restarts += pod.restarts
  if pod.phase != &quot;Running&quot; {
    failed = failed + [pod.name]
    continue
  }
  let team = pod.?team.orValue(&quot;none&quot;)
  byTeam[team] = byTeam[?team].orValue(0) + 1
}
return {&quot;restarts&quot;: restarts, &quot;failed&quot;: failed, &quot;byTeam&quot;: byTeam}
</code></pre>
`},{id:"script-statements",title:"Script statements",level:3,markdown:"### Script statements\n\n| Statement | Meaning |\n|---|---|\n| `let x = expr` | Declare a variable. Redeclaring a visible name, an input variable or a reserved word is an error. Declarations are scoped to their block. |\n| `x = expr`, `x += expr` (also `-=` `*=` `/=` `%=`) | Rebind a declared variable. Input variables cannot be assigned: copy them with `let` first. |\n| `m.a.b = expr`, `m[key].count += expr`, `xs[0].n = expr` | Set a value nested in a map or list, through any mix of fields and indexes. A missing map on the way is created. Other variables holding the same map or list never see the change. |\n| `if cond { … } else if cond { … } else { … }` | Conditional. A map literal in the condition needs parentheses: `if x == ({}) { … }`. |\n| `for x in expr { … }` | Iterate list elements, or the keys of a map in sorted order. |\n| `for k, v in expr { … }` | Iterate index and element of a list, or key and value of a map in key order. |\n| `break`, `continue` | Leave the loop, or skip to its next iteration. |\n| `return expr` | End the script with a value, also from inside loops. |\n| `expr` | A bare expression is the result when it is the last statement. Anywhere else its value would be lost, so it is an error. |\n\nStatements end at a newline or `;`. A `let` or assignment continues onto the next line while brackets are open, when the line ends with an operator, or when the next line starts with `.`, `?`, `:`, `&&` or `||`. A bare expression or `return` continues until a line that starts a statement, so multi-line CEL keeps working unchanged. Comments start with `//`.\n\nEvery path through the script must end in `return` or a final expression. There is no `while`: loops always run over a collection, for example `for i in lists.range(10) { … }`.\n\nA program that embeds Gomplate can also supply an iterator, for example over database rows. `for` reads it one element at a time and stops reading at `break` or `return`. An iterator has no size or index. `map` and `filter` over it return an ordinary list. `for` checks for cancellation between reads and cannot interrupt a read in progress, and Gomplate never closes the iterator, so the program that supplies it must set read deadlines and release its resources.\n\n",html:`<h3 id="script-statements">Script statements</h3>
<table>
<thead>
<tr>
<th>Statement</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>let x = expr</code></td>
<td>Declare a variable. Redeclaring a visible name, an input variable or a reserved word is an error. Declarations are scoped to their block.</td>
</tr>
<tr>
<td><code>x = expr</code>, <code>x += expr</code> (also <code>-=</code> <code>*=</code> <code>/=</code> <code>%=</code>)</td>
<td>Rebind a declared variable. Input variables cannot be assigned: copy them with <code>let</code> first.</td>
</tr>
<tr>
<td><code>m.a.b = expr</code>, <code>m[key].count += expr</code>, <code>xs[0].n = expr</code></td>
<td>Set a value nested in a map or list, through any mix of fields and indexes. A missing map on the way is created. Other variables holding the same map or list never see the change.</td>
</tr>
<tr>
<td><code>if cond { … } else if cond { … } else { … }</code></td>
<td>Conditional. A map literal in the condition needs parentheses: <code>if x == ({}) { … }</code>.</td>
</tr>
<tr>
<td><code>for x in expr { … }</code></td>
<td>Iterate list elements, or the keys of a map in sorted order.</td>
</tr>
<tr>
<td><code>for k, v in expr { … }</code></td>
<td>Iterate index and element of a list, or key and value of a map in key order.</td>
</tr>
<tr>
<td><code>break</code>, <code>continue</code></td>
<td>Leave the loop, or skip to its next iteration.</td>
</tr>
<tr>
<td><code>return expr</code></td>
<td>End the script with a value, also from inside loops.</td>
</tr>
<tr>
<td><code>expr</code></td>
<td>A bare expression is the result when it is the last statement. Anywhere else its value would be lost, so it is an error.</td>
</tr>
</tbody>
</table>
<p>Statements end at a newline or <code>;</code>. A <code>let</code> or assignment continues onto the next line while brackets are open, when the line ends with an operator, or when the next line starts with <code>.</code>, <code>?</code>, <code>:</code>, <code>&amp;&amp;</code> or <code>||</code>. A bare expression or <code>return</code> continues until a line that starts a statement, so multi-line CEL keeps working unchanged. Comments start with <code>//</code>.</p>
<p>Every path through the script must end in <code>return</code> or a final expression. There is no <code>while</code>: loops always run over a collection, for example <code>for i in lists.range(10) { … }</code>.</p>
<p>A program that embeds Gomplate can also supply an iterator, for example over database rows. <code>for</code> reads it one element at a time and stops reading at <code>break</code> or <code>return</code>. An iterator has no size or index. <code>map</code> and <code>filter</code> over it return an ordinary list. <code>for</code> checks for cancellation between reads and cannot interrupt a read in progress, and Gomplate never closes the iterator, so the program that supplies it must set read deadlines and release its resources.</p>
`},{id:"how-it-runs",title:"How it runs",level:3,markdown:"### How it runs\n\nA script is lowered to one CEL expression made of statement markers around its leaf expressions, for example `__cs_set__(\"t\", t + (x))`. When the program is built, a cel-go decorator replaces each marker with a native statement: variables live in a slot array, loops are Go loops, and `break`, `continue` and `return` are Go control flow. Only the leaf expressions are evaluated by cel-go, so nil-safe reads, the program cache and every CEL function work as in a plain expression. Lists and maps a script builds are persistent structures, so appending to a list or setting a key in a loop costs O(log n) instead of a copy.\n\nLeaf expressions are type-checked when the script compiles, and errors point at the script's line and column. Script variables are checked as `dyn`, because a variable can hold values of different types over a run, so a type error that involves one (`let x = 1; return x + 'a'`) is reported when the script runs. `ceval -explain -f env.yaml -e '…'` prints the CEL a script lowers to.\n\n---\n\n",html:`<h3 id="how-it-runs">How it runs</h3>
<p>A script is lowered to one CEL expression made of statement markers around its leaf expressions, for example <code>__cs_set__(&quot;t&quot;, t + (x))</code>. When the program is built, a cel-go decorator replaces each marker with a native statement: variables live in a slot array, loops are Go loops, and <code>break</code>, <code>continue</code> and <code>return</code> are Go control flow. Only the leaf expressions are evaluated by cel-go, so nil-safe reads, the program cache and every CEL function work as in a plain expression. Lists and maps a script builds are persistent structures, so appending to a list or setting a key in a loop costs O(log n) instead of a copy.</p>
<p>Leaf expressions are type-checked when the script compiles, and errors point at the script's line and column. Script variables are checked as <code>dyn</code>, because a variable can hold values of different types over a run, so a type error that involves one (<code>let x = 1; return x + 'a'</code>) is reported when the script runs. <code>ceval -explain -f env.yaml -e '…'</code> prints the CEL a script lowers to.</p>
<hr>
`},{id:"function-index",title:"Function index",level:2,markdown:`## Function index

Every function the expression engine registers in Gomplate, with its typed signatures. **Docs** links to the section above; a dash means it is documented nowhere but here.

`,html:`<h2 id="function-index">Function index</h2>
<p>Every function the expression engine registers in Gomplate, with its typed signatures. <strong>Docs</strong> links to the section above; a dash means it is documented nowhere but here.</p>
`},{id:"global-functions",title:"Global functions",level:3,markdown:'### Global functions\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `Age` | `Age(dyn) -> duration` | Returns the duration elapsed since an RFC 3339 timestamp string; a number is read as a duration in nanoseconds instead. An unparseable string is an error. `age` is an alias. | [docs](#age) |\n| `Append` | `Append(dyn, dyn) -> dyn` | Declared as `Append(value, list)` to return a new list with `value` added at the end, but it currently fails for every CEL list with "expected an array or slice". Use `list + [value]` instead. | [docs](#append) |\n| `CSV` | `CSV(dyn) -> dyn` | Converts a CSV formatted array into a two-dimensional array. | [docs](#csv-1) |\n| `Contains` | `Contains(string, dyn) -> bool` | Checks if a string contains a given substring. | [docs](#contains) |\n| `Dict` | `Dict(dyn) -> dyn` | Builds a map from a list of alternating keys and values; keys are converted to strings, and an odd trailing key maps to `""`. | [docs](#dict) |\n| `Duration` | `Duration(string) -> duration` | Parses a string into a duration. | [docs](#duration) |\n| `GetHealth` | `GetHealth(dyn) -> dyn` | Retrieves the health status of a Kubernetes resource as a map. | [docs](#k8sgethealth) |\n| `GetStatus` | `GetStatus(dyn) -> dyn` | Retrieves the status of a Kubernetes resource as a string. | [docs](#k8sgetstatus) |\n| `Has` | `Has(dyn, string) -> bool` | Tests whether a field is available in a message or map. | [docs](#has) |\n| `HumanDuration` | `HumanDuration(dyn) -> string` | Formats a duration compactly: whole days as `d` and weeks as `w` past a day, sub-second values in `ms`/`µs`/`ns`, and zero units dropped. A non-duration argument returns `""`. Dropping zero units also currently eats a trailing `0` of a unit (`duration("90m")` renders `1h3`), so check values ending in `10s`, `30m` and similar. | [docs](#humanduration) |\n| `HumanSize` | `HumanSize(dyn) -> string` | Formats a byte count with binary (1024-based) units: `B`, `K`, `M`, `G`, `T` and up. It takes an int, a double (truncated) or a string of digits; a string that is not a whole number returns `"NaN"`. | [docs](#humansize) |\n| `IsHealthy` | `IsHealthy(dyn) -> bool` | Determines if a Kubernetes resource is healthy. | [docs](#k8sishealthy) |\n| `IsReady` | `IsReady(dyn) -> bool` | Reports the readiness flag from the Kubernetes health assessment. For example, `k8s.isReady(pod)` returns a boolean. | [docs](#k8sisready) |\n| `JSON` | `string.JSON() -> dyn` | Parses a string into an object. | [docs](#json-1) |\n| `JSONArray` | `string.JSONArray() -> dyn` | Parses a string into an array. | [docs](#jsonarray) |\n| `Prepend` | `Prepend(dyn, dyn) -> dyn` | Declared as `Prepend(value, list)` to return a new list with `value` added at the start, but it currently fails for every CEL list with "expected an array or slice". Use `[value] + list` instead. | [docs](#prepend) |\n| `Semver` | `Semver(string) -> dyn` | Parses a semantic version string into a map of strings: `major`, `minor`, `patch`, `prerelease`, `metadata` and `original`. A string that is not a semantic version is an error. | [docs](#semver) |\n| `SemverCompare` | `SemverCompare(string, string) -> bool` | Returns whether a version satisfies a constraint, `SemverCompare(constraint, version)`, using [Masterminds semver](https://github.com/Masterminds/semver) constraint syntax (`>=1.2.0`, `~1.2`, `^1`, `1.x`, ranges joined with `,` or `\\|\\|`). An invalid constraint or version is an error. | [docs](#semvercompare) |\n| `Sort` | `Sort(string) -> dyn` | Returns a sorted list. | [docs](#sort) |\n| `SplitN` | `SplitN(string, int, dyn) -> dyn` | Declared as `SplitN(sep, n, s)` to split `s` around `sep` into at most `n` substrings, but it currently fails for every call ("interface {} is int64, not int"). Use `s.split(sep, n)` instead. | [docs](#splitn) |\n| `TOML` | `TOML(dyn) -> dyn` | Parses a TOML document into a map. Invalid TOML is an error. | [docs](#toml) |\n| `YAML` | `YAML(dyn) -> dyn` | Parses a YAML string whose top level is a mapping into a map. Invalid YAML is an error. | [docs](#yaml) |\n| `YAMLArray` | `YAMLArray(dyn) -> dyn` | Parses a YAML string whose top level is a sequence into a list. Invalid YAML is an error. | [docs](#yamlarray) |\n| `abbrev` | `string.abbrev(int) -> string`<br>`string.abbrev(int, int) -> string` | Abbreviates a string using ellipses. | [docs](#abbrev) |\n| `age` | `age(dyn) -> duration` | Returns the duration elapsed since an RFC 3339 timestamp string; a number is read as a duration in nanoseconds instead. An unparseable string is an error. `age` is an alias. | [docs](#age) |\n| `arnToMap` | `arnToMap(string) -> map(string, string)` | Takes in an AWS ARN, parses it, and returns a map. | [docs](#awsarntomap) |\n| `bool` | `bool(bool) -> bool`<br>`bool(string) -> bool` | convert a value to a boolean | — |\n| `bytes` | `bytes(bytes) -> bytes`<br>`bytes(string) -> bytes` | convert a value to bytes | — |\n| `camelCase` | `string.camelCase() -> string` | Converts a string to camelCase format. | [docs](#camelcase) |\n| `charAt` | `string.charAt(int) -> string` | Returns the character at the given position. | [docs](#charat) |\n| `coalesce` | `coalesce(dyn) -> dyn`<br>`coalesce(dyn, dyn) -> dyn`<br>`coalesce(dyn, dyn, dyn) -> dyn`<br>`coalesce(dyn, dyn, dyn, dyn) -> dyn`<br>`coalesce(dyn, dyn, dyn, dyn, dyn) -> dyn` | Returns the first of its one to five arguments that is not `null`, an empty string, an empty list, an empty map or an empty optional; optionals are unwrapped. Returns `null` when every argument is empty. | [docs](#coalesce) |\n| `contains` | `list(<A>).contains(<A>) -> bool`<br>`string.contains(string) -> bool` | test whether a string contains a substring | [docs](#contains) |\n| `date` | `date(dyn) -> string`<br>`dyn.date() -> string` | Returns the calendar day of a timestamp or RFC 3339 string as `YYYY-MM-DD`, in UTC. Callable as `date(x)` or `x.date()`; any other string or type is an error. | [docs](#date) |\n| `debug` | `debug(dyn) -> dyn`<br>`debug(string, dyn) -> dyn` | Returns its argument unchanged after logging it at debug level on the `cel` logger; `debug(label, value)` prefixes the log line with a label. | [docs](#debug) |\n| `distinct` | `list(<T>).distinct() -> list(<T>)` | Returns a new list with duplicate elements removed. | [docs](#distinct) |\n| `double` | `double(double) -> double`<br>`double(int) -> double`<br>`double(string) -> double`<br>`double(uint) -> double` | convert a value to a double | — |\n| `duration` | `duration(double) -> duration`<br>`duration(duration) -> duration`<br>`duration(string) -> duration` | convert a value to a google.protobuf.Duration | [docs](#duration) |\n| `dyn` | `dyn(<A>) -> dyn` | indicate that the type is dynamic for type-checking purposes | — |\n| `endsWith` | `string.endsWith(string) -> bool` | test whether a string ends with a substring suffix | [docs](#endswith) |\n| `f` | `f(string, dyn) -> string` | Renders a Go template with its second argument as data, `f(format, data)`. Both `{{ }}` and `$( )` delimiters work. When `data` is a map from the input its keys are the template\'s top-level variables; any other value is bound as `.data`. A template error is an error. | [docs](#f) |\n| `find` | `string.find(string) -> string` | Finds the first occurrence of a pattern within a string. | [docs](#regexpfind) |\n| `findAll` | `string.findAll(string) -> list(string)`<br>`string.findAll(string, int) -> list(string)` | Retrieves all occurrences of a pattern within a string. | [docs](#regexpfindall) |\n| `first` | `dyn.first() -> dyn`<br>`first(dyn) -> dyn` | Returns the first element of a list, or the value under the lexicographically smallest key of a map. Callable as `first(x)` or `x.first()`; an empty list or map, `null`, an empty optional or any other value returns `null`. | [docs](#first) |\n| `flatten` | `list(dyn).flatten(int) -> list(dyn)`<br>`list(list(<T>)).flatten() -> list(<T>)` | Recursively flattens nested lists. | [docs](#flatten) |\n| `float` | `dyn.float() -> double`<br>`float(dyn) -> double` | Returns a random float within a specified range. | [docs](#randomfloat) |\n| `format` | `string.format(list(dyn)) -> string`<br>`timestamp.format() -> string`<br>`timestamp.format(string) -> string`<br>`timestamp.format(string, string) -> string` | Renders a timestamp in UTC: RFC3339 with no argument, otherwise the given Go layout, optionally in a named IANA zone. `string(timestamp)` keeps the zone the value was made in, so `string(time.Now())` renders in the host\'s zone; `format()` does not. An empty layout or an unknown zone is an error. Named zones need a zoneinfo database: `ceval` and the playground embed one, while a program using gomplate as a library must import `time/tzdata` if its host may not have one. | [docs](#format) |\n| `fromAWSMap` | `fromAWSMap(list(map(string, string))) -> map(string, string)` | `aws.fromAWSMap` takes a list of `map[string]string` and merges them into a single map. The input map has the field "Name". | [docs](#awsfromawsmap) |\n| `getDate` | `timestamp.getDate() -> int`<br>`timestamp.getDate(string) -> int` | get the 1-based day of the month from a timestamp, UTC unless an IANA timezone is specified. | [docs](#getdate) |\n| `getDayOfMonth` | `timestamp.getDayOfMonth() -> int`<br>`timestamp.getDayOfMonth(string) -> int` | get the 0-based day of the month from a timestamp, UTC unless an IANA timezone is specified. | — |\n| `getDayOfWeek` | `timestamp.getDayOfWeek() -> int`<br>`timestamp.getDayOfWeek(string) -> int` | get the 0-based day of the week from a timestamp, UTC unless an IANA timezone is specified. | — |\n| `getDayOfYear` | `timestamp.getDayOfYear() -> int`<br>`timestamp.getDayOfYear(string) -> int` | get the 0-based day of the year from a timestamp, UTC unless an IANA timezone is specified. | — |\n| `getEscapedPath` | `kubernetes.URL.getEscapedPath() -> string` | Returns a URL\'s path, percent-escaped, or `""` when it has none. | [docs](#getescapedpath) |\n| `getFullYear` | `timestamp.getFullYear() -> int`<br>`timestamp.getFullYear(string) -> int` | get the 0-based full year from a timestamp, UTC unless an IANA timezone is specified. | — |\n| `getHost` | `kubernetes.URL.getHost() -> string` | Returns a URL\'s host with its port, IPv6 addresses in brackets, or `""` when it has none. | [docs](#gethost) |\n| `getHostname` | `kubernetes.URL.getHostname() -> string` | Returns a URL\'s host without its port, IPv6 addresses without brackets, or `""` when it has none. | [docs](#gethostname) |\n| `getHours` | `duration.getHours() -> int`<br>`timestamp.getHours() -> int`<br>`timestamp.getHours(string) -> int` | get the hours portion from a timestamp, or convert a duration to hours | — |\n| `getMilliseconds` | `duration.getMilliseconds() -> int`<br>`timestamp.getMilliseconds() -> int`<br>`timestamp.getMilliseconds(string) -> int` | get the milliseconds portion from a timestamp | — |\n| `getMinutes` | `duration.getMinutes() -> int`<br>`timestamp.getMinutes() -> int`<br>`timestamp.getMinutes(string) -> int` | get the minutes portion from a timestamp, or convert a duration to minutes | — |\n| `getMonth` | `timestamp.getMonth() -> int`<br>`timestamp.getMonth(string) -> int` | get the 0-based month from a timestamp, UTC unless an IANA timezone is specified. | — |\n| `getPort` | `kubernetes.URL.getPort() -> string` | Returns a URL\'s port as a string, or `""` when it has none. | [docs](#getport) |\n| `getQuery` | `kubernetes.URL.getQuery() -> map(string, list(string))` | Returns a URL\'s query parameters as a map from key to the list of its values, unescaped; a URL without a query returns `{}`. | [docs](#getquery) |\n| `getScheme` | `kubernetes.URL.getScheme() -> string` | Returns a URL\'s scheme, or `""` when it has none. | [docs](#getscheme) |\n| `getSeconds` | `duration.getSeconds() -> int`<br>`timestamp.getSeconds() -> int`<br>`timestamp.getSeconds(string) -> int` | get the seconds portion from a timestamp, or convert a duration to seconds | — |\n| `hasAll` | `list(<T>).hasAll(list(<T>)) -> bool` | Returns whether the target list contains every element of the argument list, i.e. the target is a superset of the argument. An empty argument list returns `true`. | [docs](#hasall) |\n| `hasAny` | `list(<T>).hasAny(list(<T>)) -> bool` | Returns whether the target list shares at least one element with the argument list. If either list is empty the result is `false`. | [docs](#hasany) |\n| `hasExactly` | `list(<T>).hasExactly(list(<T>)) -> bool` | Returns whether the two lists hold the same set of elements; duplicates and list size are ignored. | [docs](#hasexactly) |\n| `hasOnly` | `list(<T>).hasOnly(list(<T>)) -> bool` | Returns whether every element of the target list is in the argument list, i.e. the target is a subset of the argument. An empty target list returns `true`. | [docs](#hasonly) |\n| `hasValue` | `optional_type(<V>).hasValue() -> bool` | determine whether the optional contains a value | — |\n| `in` | `in(<A>, list(<A>)) -> bool`<br>`in(<A>, map(<A>, <B>)) -> bool` | Membership test operator. | [docs](#in) |\n| `in_business_hours` | `in_business_hours(string) -> dyn` | Returns whether a date-time string falls within business hours: the `business_hours` property\'s intervals, by default Monday to Friday 09:00–17:00. Returns `null` when the property configures no intervals, and is an error when the string cannot be parsed as a time. | [docs](#in_business_hours) |\n| `indent` | `string.indent(int, string) -> string`<br>`string.indent(string) -> string` | Indents each line of a string by the specified width and prefix. | [docs](#indent) |\n| `indexOf` | `list(<A>).indexOf(<A>) -> int`<br>`string.indexOf(string) -> int`<br>`string.indexOf(string, int) -> int` | Returns the integer index of the first occurrence of a substring. | [docs](#indexof) |\n| `int` | `dyn.int() -> int`<br>`int(double) -> int`<br>`int(duration) -> int`<br>`int(int) -> int`<br>`int(string) -> int`<br>`int(timestamp) -> int`<br>`int(uint) -> int` | convert a value to an int | — |\n| `isSorted` | `list(bool).isSorted() -> bool`<br>`list(bytes).isSorted() -> bool`<br>`list(double).isSorted() -> bool`<br>`list(duration).isSorted() -> bool`<br>`list(int).isSorted() -> bool`<br>`list(string).isSorted() -> bool`<br>`list(timestamp).isSorted() -> bool`<br>`list(uint).isSorted() -> bool` | Returns whether a list of comparable values is in ascending order; equal neighbours count as sorted, and an empty or one-element list is sorted. | [docs](#issorted) |\n| `isURL` | `isURL(string) -> bool` | Returns whether a string is an absolute URI or an absolute path that `url` would accept. | [docs](#isurl) |\n| `jmespath` | `jmespath(string, dyn) -> dyn` | Evaluates a [JMESPath](https://jmespath.org/) expression against an object. | [docs](#jmespath) |\n| `join` | `list(string).join() -> string`<br>`list(string).join(string) -> string` | Concatenates elements of a string list. | [docs](#join) |\n| `jq` | `jq(string, dyn) -> dyn` | Applies a jq expression to filter or transform data. | [docs](#jq) |\n| `jsonpath` | `jsonpath(string, dyn) -> dyn` | Evaluates a [JSONPath](https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base) expression against an object. | [docs](#jsonpath) |\n| `kebabCase` | `string.kebabCase() -> string` | Converts a string to kebab-case format. | [docs](#kebabcase) |\n| `keyValToMap` | `keyValToMap(dyn) -> map(string, dyn)` | Converts a string in `key=value,key2=value2` format into a map. | [docs](#keyvaltomap) |\n| `keys` | `map(string, dyn).keys() -> list(string)` | Returns a list of keys from a map. | [docs](#keys) |\n| `last` | `dyn.last() -> dyn`<br>`last(dyn) -> dyn` | Returns the last element of a list, or the value under the lexicographically largest key of a map. Callable as `last(x)` or `x.last()`; an empty list or map, `null`, an empty optional or any other value returns `null`. | [docs](#last) |\n| `lastIndexOf` | `list(<A>).lastIndexOf(<A>) -> int`<br>`string.lastIndexOf(string) -> int`<br>`string.lastIndexOf(string, int) -> int` | Returns the index of the last occurrence of a substring. | [docs](#lastindexof) |\n| `lowerAscii` | `string.lowerAscii() -> string` | Returns a new string with all ASCII characters lower-cased. | [docs](#lowerascii) |\n| `mapToKeyVal` | `mapToKeyVal(map(string, dyn)) -> string` | Converts a map into a string in `key=value,key2=value2` format. | [docs](#maptokeyval) |\n| `match` | `string.match(string) -> bool` | Reports whether a name matches the shell file name pattern. | [docs](#filepathmatch) |\n| `matchLabel` | `matchLabel(map(string, dyn), string, string) -> bool` | `matchLabel` matches a map\'s key against one or more patterns. Useful for matching Kubernetes labels. | [docs](#matchlabel) |\n| `matches` | `matches(string, string) -> bool`<br>`string.matches(string) -> bool` | test whether a string matches an RE2 regular expression | [docs](#matches) |\n| `max` | `list(bool).max() -> bool`<br>`list(bytes).max() -> bytes`<br>`list(double).max() -> double`<br>`list(duration).max() -> duration`<br>`list(int).max() -> int`<br>`list(string).max() -> string`<br>`list(timestamp).max() -> timestamp`<br>`list(uint).max() -> uint` | Returns the largest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error. | [docs](#max) |\n| `merge` | `map(string, dyn).merge(map(string, dyn)) -> map(string, dyn)`<br>`merge(map(dyn, dyn), map(dyn, dyn)) -> map(dyn, dyn)` | Merges a second map into the first. | [docs](#merge) |\n| `min` | `list(bool).min() -> bool`<br>`list(bytes).min() -> bytes`<br>`list(double).min() -> double`<br>`list(duration).min() -> duration`<br>`list(int).min() -> int`<br>`list(string).min() -> string`<br>`list(timestamp).min() -> timestamp`<br>`list(uint).min() -> uint` | Returns the smallest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error. | [docs](#min) |\n| `omit` | `map(string, dyn).omit(list(string)) -> map(string, dyn)` | Removes a list of keys from a map. | [docs](#omit) |\n| `one` | `list(dyn).one() -> dyn` | Returns the only element of a list, and is an error unless the list has exactly one element. | [docs](#one) |\n| `or` | `optional_type(<V>).or(optional_type(<V>)) -> optional_type(<V>)` | chain optional expressions together, picking the first valued optional expression | [docs](#or) |\n| `orValue` | `optional_type(<V>).orValue(<V>) -> <V>` | chain optional expressions together picking the first valued optional or the default value | [docs](#orvalue) |\n| `percentile` | `list(dyn).percentile(dyn) -> double` | Returns the nearest-rank percentile `q` of a list of ints and/or doubles as a double: the sample at `sorted[max(ceil(q/100*n)-1, 0)]`. `q` must be in (0, 100]. An empty list, a non-numeric sample (including a bool), a NaN or infinite sample, or a `q` outside (0, 100] is an error. | [docs](#percentile) |\n| `pick` | `dyn.pick(list(string)) -> dyn` | Returns a map holding only the entries of a map whose keys are in the given list (the inverse of `.omit`). | [docs](#pick) |\n| `quote` | `dyn.quote() -> string` | Makes a string safe to print by escaping special characters. | [docs](#quote) |\n| `repeat` | `string.repeat(int) -> string` | Repeats a string a given number of times. | [docs](#repeat) |\n| `replace` | `string.replace(string, string) -> string`<br>`string.replace(string, string, int) -> string` | Replaces occurrences of a substring with a replacement string. | [docs](#replace) |\n| `replaceAll` | `string.replaceAll(string, dyn) -> string` | Replaces all occurrences of a substring. | [docs](#replaceall) |\n| `replaceAllRegex` | `string.replaceAllRegex(string, string) -> string` | Replaces every match of a regular expression with a replacement string, in which `$1` or `${name}` expands to a capture group. An invalid pattern is an error. | [docs](#replaceallregex) |\n| `reverse` | `list(<T>).reverse() -> list(<T>)`<br>`string.reverse() -> string` | Returns a new list with elements in reverse order. | [docs](#reverse) |\n| `runeCount` | `string.runeCount() -> int` | Counts the number of runes in a string. | [docs](#runecount) |\n| `shellQuote` | `string.shellQuote() -> string` | Quotes a string for safe use as a shell token. | [docs](#shellquote) |\n| `size` | `bytes.size() -> int`<br>`list(<A>).size() -> int`<br>`map(<A>, <B>).size() -> int`<br>`size(bytes) -> int`<br>`size(list(<A>)) -> int`<br>`size(map(<A>, <B>)) -> int`<br>`size(string) -> int`<br>`string.size() -> int` | compute the size of a list or map, the number of characters in a string, or the number of bytes in a sequence | [docs](#size) |\n| `slice` | `list(<T>).slice(int, int) -> list(<T>)` | Returns a new sub-list using the given indices. | [docs](#slice) |\n| `slug` | `string.slug() -> string` | Converts a string into a URL-friendly slug. | [docs](#slug) |\n| `snakeCase` | `string.snakeCase() -> string` | Converts a string to snake_case format. | [docs](#snakecase) |\n| `sort` | `list(bool).sort() -> list(bool)`<br>`list(bytes).sort() -> list(bytes)`<br>`list(double).sort() -> list(double)`<br>`list(duration).sort() -> list(duration)`<br>`list(int).sort() -> list(int)`<br>`list(string).sort() -> list(string)`<br>`list(timestamp).sort() -> list(timestamp)`<br>`list(uint).sort() -> list(uint)` | Returns a sorted list. | [docs](#sort) |\n| `sortBy` | `list(dyn).sortBy(string) -> list(dyn)` | Sorts a list by a key computed for each element: `list.sortBy(x, <key expression>)`. The keys must be comparable values of one type. The single-argument form `list.sortBy("field")` is also declared, but currently fails for every list with "expected an array or slice". | [docs](#sortby) |\n| `split` | `string.split(string) -> list(string)`<br>`string.split(string, int) -> list(string)` | Splits a string by a separator. | [docs](#split) |\n| `splitRegex` | `string.splitRegex(string) -> list(string)` | Declared to split a string around matches of a regular expression, but it currently returns `null` for every input (it asks for zero substrings). Use `regexp.Split([pattern, s])` instead. | [docs](#splitregex) |\n| `squote` | `string.squote() -> string` | Adds single quotes around a string. | [docs](#squote) |\n| `startsWith` | `string.startsWith(string) -> bool` | test whether a string starts with a substring prefix | [docs](#startswith) |\n| `stats` | `list(dyn).stats() -> map(string, dyn)` | Summarizes a list of ints and/or doubles as `{min, avg, max, p50, p90, p95, p99, samples}`. `samples` is an int and the rest are doubles. The percentiles use the same nearest-rank rule as `.percentile`, and the same inputs are errors. | [docs](#stats) |\n| `string` | `string(bigdecimal.Money) -> string`<br>`string(bool) -> string`<br>`string(bytes) -> string`<br>`string(decimal.Money) -> string`<br>`string(double) -> string`<br>`string(duration) -> string`<br>`string(gomplate.Date) -> string`<br>`string(int) -> string`<br>`string(string) -> string`<br>`string(timestamp) -> string`<br>`string(uint) -> string` | convert a value to a string | [docs](#randomstring) |\n| `substring` | `string.substring(int) -> string`<br>`string.substring(int, int) -> string` | Returns a substring given a numeric range. | [docs](#substring) |\n| `sum` | `list(double).sum() -> double`<br>`list(duration).sum() -> duration`<br>`list(int).sum() -> int`<br>`list(string).sum() -> string`<br>`list(uint).sum() -> uint` | Returns the sum of a list of ints, uints, doubles or durations; an empty list sums to `0`. A list of decimal strings is summed exactly and returns a string, and any element that is not a plain decimal is an error. | [docs](#sum) |\n| `text` | `dyn.text() -> string`<br>`text(dyn) -> string` | Returns the string form of any value (`fmt.Sprint` of its Go value). Callable as `text(x)` or `x.text()`; a `null` argument is an error, or yields `null` where null-safe evaluation is on. | [docs](#text) |\n| `timestamp` | `timestamp(int) -> timestamp`<br>`timestamp(string) -> timestamp`<br>`timestamp(timestamp) -> timestamp` | convert a value to a google.protobuf.Timestamp | [docs](#timestamp) |\n| `title` | `string.title() -> string` | Converts the first character of each word to uppercase. | [docs](#title) |\n| `toCSV` | `toCSV(dyn) -> string` | Renders a two-dimensional array of rows as RFC 4180 CSV with CRLF line endings. The argument is a list: `[rows]` uses `,`, `[delim, rows]` uses a one-character delimiter. The rows must come from the input data; a list of lists written in the expression is refused with "must be a two-dimensional array". | [docs](#tocsv) |\n| `toJSON` | `dyn.toJSON() -> string` | Converts an object into a JSON formatted string. | [docs](#tojson) |\n| `toJSONPretty` | `dyn.toJSONPretty(string) -> string` | Converts data into a JSON string with indentation. | [docs](#tojsonpretty) |\n| `toLower` | `dyn.toLower() -> string` | Returns the string with every letter lower-cased, using Unicode case rules (unlike `.lowerAscii`). It is a member function only. | [docs](#tolower) |\n| `toTOML` | `toTOML(dyn) -> string` | Renders a map from the input data as a TOML document. A map written in the expression is refused ("cannot encode a map with non-string key type"), as is any value that is not a map. | [docs](#totoml) |\n| `toUpper` | `dyn.toUpper() -> string` | Returns the string with every letter upper-cased, using Unicode case rules (unlike `.upperAscii`). It is a member function only: `x.toUpper()`, not `toUpper(x)`. | [docs](#toupper) |\n| `toYAML` | `toYAML(dyn) -> string` | Renders a value as a YAML string. Maps and lists from the input data render faithfully; a list nested inside a map written in the expression currently renders as `adapter: {}`, so prefer `yaml.encode` for values built in CEL. | [docs](#toyaml) |\n| `trim` | `string.trim() -> string` | Removes leading and trailing whitespace. | [docs](#trim) |\n| `trimPrefix` | `string.trimPrefix(dyn) -> string` | Removes a prefix from a string. | [docs](#trimprefix) |\n| `trimSpace` | `dyn.trimSpace() -> string` | Returns the string with leading and trailing Unicode white space removed. It is a member function only. | [docs](#trimspace) |\n| `trimSuffix` | `string.trimSuffix(dyn) -> string` | Removes a suffix from a string. | [docs](#trimsuffix) |\n| `trunc` | `int.trunc(dyn) -> string` | Returns the integer part of a float, truncating towards zero. | [docs](#mathtrunc) |\n| `truncate` | `timestamp.truncate(duration) -> timestamp` | Rounds a timestamp down to a multiple of a positive duration, in UTC. | [docs](#truncate) |\n| `type` | `type(<A>) -> type(<A>)` | convert a value to its type identifier | — |\n| `uint` | `uint(double) -> uint`<br>`uint(int) -> uint`<br>`uint(string) -> uint`<br>`uint(uint) -> uint` | convert a value to a uint | — |\n| `uniq` | `list(dyn).uniq() -> list(dyn)` | Returns a list of unique items. | [docs](#uniq) |\n| `upperAscii` | `string.upperAscii() -> string` | Returns a new string with all ASCII characters upper-cased. | [docs](#upperascii) |\n| `url` | `url(string) -> kubernetes.URL` | Parses an absolute URI or an absolute path into a URL value for the `get…` accessors. A relative reference or malformed URL is an error. | [docs](#url) |\n| `urldecode` | `urldecode(string) -> string` | Decodes a URL-encoded string. | [docs](#urldecode) |\n| `urlencode` | `urlencode(string) -> string` | Encodes a string as URL-encoded. | [docs](#urlencode) |\n| `utc` | `timestamp.utc() -> timestamp` | Returns the same instant in UTC, so `string()` renders it with a `Z` suffix. | [docs](#utc) |\n| `value` | `optional_type(<V>).value() -> <V>` | obtain the value contained by the optional, error if optional.none() | — |\n| `values` | `map(string, dyn).values() -> list(dyn)` | Returns a list of values from a map. | [docs](#values) |\n| `wordWrap` | `string.wordWrap(int) -> string`<br>`string.wordWrap(int, string) -> string` | Wraps a string at word boundaries so no line exceeds the given width; an optional second argument replaces the `\\n` line break. | [docs](#wordwrap) |\n| `xpath` | `xpath(string, string) -> dyn` | Evaluates an XPath expression against an XML string and returns the text content of every matching node as a list of strings. Malformed XML or an invalid expression is an error; use `.first()` for a single value. | [docs](#xpath) |\n| `xpathUpdate` | `xpathUpdate(string, string, string) -> string` | Replaces the value of each element, attribute, or text node selected by an XPath expression and returns the XML. The replacement is escaped as literal text. Updating an element replaces its children. Invalid XML, invalid XPath, an empty selection, or an unsupported node type returns an error. | [docs](#xpathupdate) |\n\n',html:`<h3 id="global-functions">Global functions</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Age</code></td>
<td><code>Age(dyn) -&gt; duration</code></td>
<td>Returns the duration elapsed since an RFC 3339 timestamp string; a number is read as a duration in nanoseconds instead. An unparseable string is an error. <code>age</code> is an alias.</td>
<td><a href="#age">docs</a></td>
</tr>
<tr>
<td><code>Append</code></td>
<td><code>Append(dyn, dyn) -&gt; dyn</code></td>
<td>Declared as <code>Append(value, list)</code> to return a new list with <code>value</code> added at the end, but it currently fails for every CEL list with &quot;expected an array or slice&quot;. Use <code>list + [value]</code> instead.</td>
<td><a href="#append">docs</a></td>
</tr>
<tr>
<td><code>CSV</code></td>
<td><code>CSV(dyn) -&gt; dyn</code></td>
<td>Converts a CSV formatted array into a two-dimensional array.</td>
<td><a href="#csv-1">docs</a></td>
</tr>
<tr>
<td><code>Contains</code></td>
<td><code>Contains(string, dyn) -&gt; bool</code></td>
<td>Checks if a string contains a given substring.</td>
<td><a href="#contains">docs</a></td>
</tr>
<tr>
<td><code>Dict</code></td>
<td><code>Dict(dyn) -&gt; dyn</code></td>
<td>Builds a map from a list of alternating keys and values; keys are converted to strings, and an odd trailing key maps to <code>&quot;&quot;</code>.</td>
<td><a href="#dict">docs</a></td>
</tr>
<tr>
<td><code>Duration</code></td>
<td><code>Duration(string) -&gt; duration</code></td>
<td>Parses a string into a duration.</td>
<td><a href="#duration">docs</a></td>
</tr>
<tr>
<td><code>GetHealth</code></td>
<td><code>GetHealth(dyn) -&gt; dyn</code></td>
<td>Retrieves the health status of a Kubernetes resource as a map.</td>
<td><a href="#k8sgethealth">docs</a></td>
</tr>
<tr>
<td><code>GetStatus</code></td>
<td><code>GetStatus(dyn) -&gt; dyn</code></td>
<td>Retrieves the status of a Kubernetes resource as a string.</td>
<td><a href="#k8sgetstatus">docs</a></td>
</tr>
<tr>
<td><code>Has</code></td>
<td><code>Has(dyn, string) -&gt; bool</code></td>
<td>Tests whether a field is available in a message or map.</td>
<td><a href="#has">docs</a></td>
</tr>
<tr>
<td><code>HumanDuration</code></td>
<td><code>HumanDuration(dyn) -&gt; string</code></td>
<td>Formats a duration compactly: whole days as <code>d</code> and weeks as <code>w</code> past a day, sub-second values in <code>ms</code>/<code>µs</code>/<code>ns</code>, and zero units dropped. A non-duration argument returns <code>&quot;&quot;</code>. Dropping zero units also currently eats a trailing <code>0</code> of a unit (<code>duration(&quot;90m&quot;)</code> renders <code>1h3</code>), so check values ending in <code>10s</code>, <code>30m</code> and similar.</td>
<td><a href="#humanduration">docs</a></td>
</tr>
<tr>
<td><code>HumanSize</code></td>
<td><code>HumanSize(dyn) -&gt; string</code></td>
<td>Formats a byte count with binary (1024-based) units: <code>B</code>, <code>K</code>, <code>M</code>, <code>G</code>, <code>T</code> and up. It takes an int, a double (truncated) or a string of digits; a string that is not a whole number returns <code>&quot;NaN&quot;</code>.</td>
<td><a href="#humansize">docs</a></td>
</tr>
<tr>
<td><code>IsHealthy</code></td>
<td><code>IsHealthy(dyn) -&gt; bool</code></td>
<td>Determines if a Kubernetes resource is healthy.</td>
<td><a href="#k8sishealthy">docs</a></td>
</tr>
<tr>
<td><code>IsReady</code></td>
<td><code>IsReady(dyn) -&gt; bool</code></td>
<td>Reports the readiness flag from the Kubernetes health assessment. For example, <code>k8s.isReady(pod)</code> returns a boolean.</td>
<td><a href="#k8sisready">docs</a></td>
</tr>
<tr>
<td><code>JSON</code></td>
<td><code>string.JSON() -&gt; dyn</code></td>
<td>Parses a string into an object.</td>
<td><a href="#json-1">docs</a></td>
</tr>
<tr>
<td><code>JSONArray</code></td>
<td><code>string.JSONArray() -&gt; dyn</code></td>
<td>Parses a string into an array.</td>
<td><a href="#jsonarray">docs</a></td>
</tr>
<tr>
<td><code>Prepend</code></td>
<td><code>Prepend(dyn, dyn) -&gt; dyn</code></td>
<td>Declared as <code>Prepend(value, list)</code> to return a new list with <code>value</code> added at the start, but it currently fails for every CEL list with &quot;expected an array or slice&quot;. Use <code>[value] + list</code> instead.</td>
<td><a href="#prepend">docs</a></td>
</tr>
<tr>
<td><code>Semver</code></td>
<td><code>Semver(string) -&gt; dyn</code></td>
<td>Parses a semantic version string into a map of strings: <code>major</code>, <code>minor</code>, <code>patch</code>, <code>prerelease</code>, <code>metadata</code> and <code>original</code>. A string that is not a semantic version is an error.</td>
<td><a href="#semver">docs</a></td>
</tr>
<tr>
<td><code>SemverCompare</code></td>
<td><code>SemverCompare(string, string) -&gt; bool</code></td>
<td>Returns whether a version satisfies a constraint, <code>SemverCompare(constraint, version)</code>, using <a href="https://github.com/Masterminds/semver">Masterminds semver</a> constraint syntax (<code>&gt;=1.2.0</code>, <code>~1.2</code>, <code>^1</code>, <code>1.x</code>, ranges joined with <code>,</code> or <code>||</code>). An invalid constraint or version is an error.</td>
<td><a href="#semvercompare">docs</a></td>
</tr>
<tr>
<td><code>Sort</code></td>
<td><code>Sort(string) -&gt; dyn</code></td>
<td>Returns a sorted list.</td>
<td><a href="#sort">docs</a></td>
</tr>
<tr>
<td><code>SplitN</code></td>
<td><code>SplitN(string, int, dyn) -&gt; dyn</code></td>
<td>Declared as <code>SplitN(sep, n, s)</code> to split <code>s</code> around <code>sep</code> into at most <code>n</code> substrings, but it currently fails for every call (&quot;interface {} is int64, not int&quot;). Use <code>s.split(sep, n)</code> instead.</td>
<td><a href="#splitn">docs</a></td>
</tr>
<tr>
<td><code>TOML</code></td>
<td><code>TOML(dyn) -&gt; dyn</code></td>
<td>Parses a TOML document into a map. Invalid TOML is an error.</td>
<td><a href="#toml">docs</a></td>
</tr>
<tr>
<td><code>YAML</code></td>
<td><code>YAML(dyn) -&gt; dyn</code></td>
<td>Parses a YAML string whose top level is a mapping into a map. Invalid YAML is an error.</td>
<td><a href="#yaml">docs</a></td>
</tr>
<tr>
<td><code>YAMLArray</code></td>
<td><code>YAMLArray(dyn) -&gt; dyn</code></td>
<td>Parses a YAML string whose top level is a sequence into a list. Invalid YAML is an error.</td>
<td><a href="#yamlarray">docs</a></td>
</tr>
<tr>
<td><code>abbrev</code></td>
<td><code>string.abbrev(int) -&gt; string</code><br><code>string.abbrev(int, int) -&gt; string</code></td>
<td>Abbreviates a string using ellipses.</td>
<td><a href="#abbrev">docs</a></td>
</tr>
<tr>
<td><code>age</code></td>
<td><code>age(dyn) -&gt; duration</code></td>
<td>Returns the duration elapsed since an RFC 3339 timestamp string; a number is read as a duration in nanoseconds instead. An unparseable string is an error. <code>age</code> is an alias.</td>
<td><a href="#age">docs</a></td>
</tr>
<tr>
<td><code>arnToMap</code></td>
<td><code>arnToMap(string) -&gt; map(string, string)</code></td>
<td>Takes in an AWS ARN, parses it, and returns a map.</td>
<td><a href="#awsarntomap">docs</a></td>
</tr>
<tr>
<td><code>bool</code></td>
<td><code>bool(bool) -&gt; bool</code><br><code>bool(string) -&gt; bool</code></td>
<td>convert a value to a boolean</td>
<td>—</td>
</tr>
<tr>
<td><code>bytes</code></td>
<td><code>bytes(bytes) -&gt; bytes</code><br><code>bytes(string) -&gt; bytes</code></td>
<td>convert a value to bytes</td>
<td>—</td>
</tr>
<tr>
<td><code>camelCase</code></td>
<td><code>string.camelCase() -&gt; string</code></td>
<td>Converts a string to camelCase format.</td>
<td><a href="#camelcase">docs</a></td>
</tr>
<tr>
<td><code>charAt</code></td>
<td><code>string.charAt(int) -&gt; string</code></td>
<td>Returns the character at the given position.</td>
<td><a href="#charat">docs</a></td>
</tr>
<tr>
<td><code>coalesce</code></td>
<td><code>coalesce(dyn) -&gt; dyn</code><br><code>coalesce(dyn, dyn) -&gt; dyn</code><br><code>coalesce(dyn, dyn, dyn) -&gt; dyn</code><br><code>coalesce(dyn, dyn, dyn, dyn) -&gt; dyn</code><br><code>coalesce(dyn, dyn, dyn, dyn, dyn) -&gt; dyn</code></td>
<td>Returns the first of its one to five arguments that is not <code>null</code>, an empty string, an empty list, an empty map or an empty optional; optionals are unwrapped. Returns <code>null</code> when every argument is empty.</td>
<td><a href="#coalesce">docs</a></td>
</tr>
<tr>
<td><code>contains</code></td>
<td><code>list(&lt;A&gt;).contains(&lt;A&gt;) -&gt; bool</code><br><code>string.contains(string) -&gt; bool</code></td>
<td>test whether a string contains a substring</td>
<td><a href="#contains">docs</a></td>
</tr>
<tr>
<td><code>date</code></td>
<td><code>date(dyn) -&gt; string</code><br><code>dyn.date() -&gt; string</code></td>
<td>Returns the calendar day of a timestamp or RFC 3339 string as <code>YYYY-MM-DD</code>, in UTC. Callable as <code>date(x)</code> or <code>x.date()</code>; any other string or type is an error.</td>
<td><a href="#date">docs</a></td>
</tr>
<tr>
<td><code>debug</code></td>
<td><code>debug(dyn) -&gt; dyn</code><br><code>debug(string, dyn) -&gt; dyn</code></td>
<td>Returns its argument unchanged after logging it at debug level on the <code>cel</code> logger; <code>debug(label, value)</code> prefixes the log line with a label.</td>
<td><a href="#debug">docs</a></td>
</tr>
<tr>
<td><code>distinct</code></td>
<td><code>list(&lt;T&gt;).distinct() -&gt; list(&lt;T&gt;)</code></td>
<td>Returns a new list with duplicate elements removed.</td>
<td><a href="#distinct">docs</a></td>
</tr>
<tr>
<td><code>double</code></td>
<td><code>double(double) -&gt; double</code><br><code>double(int) -&gt; double</code><br><code>double(string) -&gt; double</code><br><code>double(uint) -&gt; double</code></td>
<td>convert a value to a double</td>
<td>—</td>
</tr>
<tr>
<td><code>duration</code></td>
<td><code>duration(double) -&gt; duration</code><br><code>duration(duration) -&gt; duration</code><br><code>duration(string) -&gt; duration</code></td>
<td>convert a value to a google.protobuf.Duration</td>
<td><a href="#duration">docs</a></td>
</tr>
<tr>
<td><code>dyn</code></td>
<td><code>dyn(&lt;A&gt;) -&gt; dyn</code></td>
<td>indicate that the type is dynamic for type-checking purposes</td>
<td>—</td>
</tr>
<tr>
<td><code>endsWith</code></td>
<td><code>string.endsWith(string) -&gt; bool</code></td>
<td>test whether a string ends with a substring suffix</td>
<td><a href="#endswith">docs</a></td>
</tr>
<tr>
<td><code>f</code></td>
<td><code>f(string, dyn) -&gt; string</code></td>
<td>Renders a Go template with its second argument as data, <code>f(format, data)</code>. Both <code>{{ }}</code> and <code>$( )</code> delimiters work. When <code>data</code> is a map from the input its keys are the template's top-level variables; any other value is bound as <code>.data</code>. A template error is an error.</td>
<td><a href="#f">docs</a></td>
</tr>
<tr>
<td><code>find</code></td>
<td><code>string.find(string) -&gt; string</code></td>
<td>Finds the first occurrence of a pattern within a string.</td>
<td><a href="#regexpfind">docs</a></td>
</tr>
<tr>
<td><code>findAll</code></td>
<td><code>string.findAll(string) -&gt; list(string)</code><br><code>string.findAll(string, int) -&gt; list(string)</code></td>
<td>Retrieves all occurrences of a pattern within a string.</td>
<td><a href="#regexpfindall">docs</a></td>
</tr>
<tr>
<td><code>first</code></td>
<td><code>dyn.first() -&gt; dyn</code><br><code>first(dyn) -&gt; dyn</code></td>
<td>Returns the first element of a list, or the value under the lexicographically smallest key of a map. Callable as <code>first(x)</code> or <code>x.first()</code>; an empty list or map, <code>null</code>, an empty optional or any other value returns <code>null</code>.</td>
<td><a href="#first">docs</a></td>
</tr>
<tr>
<td><code>flatten</code></td>
<td><code>list(dyn).flatten(int) -&gt; list(dyn)</code><br><code>list(list(&lt;T&gt;)).flatten() -&gt; list(&lt;T&gt;)</code></td>
<td>Recursively flattens nested lists.</td>
<td><a href="#flatten">docs</a></td>
</tr>
<tr>
<td><code>float</code></td>
<td><code>dyn.float() -&gt; double</code><br><code>float(dyn) -&gt; double</code></td>
<td>Returns a random float within a specified range.</td>
<td><a href="#randomfloat">docs</a></td>
</tr>
<tr>
<td><code>format</code></td>
<td><code>string.format(list(dyn)) -&gt; string</code><br><code>timestamp.format() -&gt; string</code><br><code>timestamp.format(string) -&gt; string</code><br><code>timestamp.format(string, string) -&gt; string</code></td>
<td>Renders a timestamp in UTC: RFC3339 with no argument, otherwise the given Go layout, optionally in a named IANA zone. <code>string(timestamp)</code> keeps the zone the value was made in, so <code>string(time.Now())</code> renders in the host's zone; <code>format()</code> does not. An empty layout or an unknown zone is an error. Named zones need a zoneinfo database: <code>ceval</code> and the playground embed one, while a program using gomplate as a library must import <code>time/tzdata</code> if its host may not have one.</td>
<td><a href="#format">docs</a></td>
</tr>
<tr>
<td><code>fromAWSMap</code></td>
<td><code>fromAWSMap(list(map(string, string))) -&gt; map(string, string)</code></td>
<td><code>aws.fromAWSMap</code> takes a list of <code>map[string]string</code> and merges them into a single map. The input map has the field &quot;Name&quot;.</td>
<td><a href="#awsfromawsmap">docs</a></td>
</tr>
<tr>
<td><code>getDate</code></td>
<td><code>timestamp.getDate() -&gt; int</code><br><code>timestamp.getDate(string) -&gt; int</code></td>
<td>get the 1-based day of the month from a timestamp, UTC unless an IANA timezone is specified.</td>
<td><a href="#getdate">docs</a></td>
</tr>
<tr>
<td><code>getDayOfMonth</code></td>
<td><code>timestamp.getDayOfMonth() -&gt; int</code><br><code>timestamp.getDayOfMonth(string) -&gt; int</code></td>
<td>get the 0-based day of the month from a timestamp, UTC unless an IANA timezone is specified.</td>
<td>—</td>
</tr>
<tr>
<td><code>getDayOfWeek</code></td>
<td><code>timestamp.getDayOfWeek() -&gt; int</code><br><code>timestamp.getDayOfWeek(string) -&gt; int</code></td>
<td>get the 0-based day of the week from a timestamp, UTC unless an IANA timezone is specified.</td>
<td>—</td>
</tr>
<tr>
<td><code>getDayOfYear</code></td>
<td><code>timestamp.getDayOfYear() -&gt; int</code><br><code>timestamp.getDayOfYear(string) -&gt; int</code></td>
<td>get the 0-based day of the year from a timestamp, UTC unless an IANA timezone is specified.</td>
<td>—</td>
</tr>
<tr>
<td><code>getEscapedPath</code></td>
<td><code>kubernetes.URL.getEscapedPath() -&gt; string</code></td>
<td>Returns a URL's path, percent-escaped, or <code>&quot;&quot;</code> when it has none.</td>
<td><a href="#getescapedpath">docs</a></td>
</tr>
<tr>
<td><code>getFullYear</code></td>
<td><code>timestamp.getFullYear() -&gt; int</code><br><code>timestamp.getFullYear(string) -&gt; int</code></td>
<td>get the 0-based full year from a timestamp, UTC unless an IANA timezone is specified.</td>
<td>—</td>
</tr>
<tr>
<td><code>getHost</code></td>
<td><code>kubernetes.URL.getHost() -&gt; string</code></td>
<td>Returns a URL's host with its port, IPv6 addresses in brackets, or <code>&quot;&quot;</code> when it has none.</td>
<td><a href="#gethost">docs</a></td>
</tr>
<tr>
<td><code>getHostname</code></td>
<td><code>kubernetes.URL.getHostname() -&gt; string</code></td>
<td>Returns a URL's host without its port, IPv6 addresses without brackets, or <code>&quot;&quot;</code> when it has none.</td>
<td><a href="#gethostname">docs</a></td>
</tr>
<tr>
<td><code>getHours</code></td>
<td><code>duration.getHours() -&gt; int</code><br><code>timestamp.getHours() -&gt; int</code><br><code>timestamp.getHours(string) -&gt; int</code></td>
<td>get the hours portion from a timestamp, or convert a duration to hours</td>
<td>—</td>
</tr>
<tr>
<td><code>getMilliseconds</code></td>
<td><code>duration.getMilliseconds() -&gt; int</code><br><code>timestamp.getMilliseconds() -&gt; int</code><br><code>timestamp.getMilliseconds(string) -&gt; int</code></td>
<td>get the milliseconds portion from a timestamp</td>
<td>—</td>
</tr>
<tr>
<td><code>getMinutes</code></td>
<td><code>duration.getMinutes() -&gt; int</code><br><code>timestamp.getMinutes() -&gt; int</code><br><code>timestamp.getMinutes(string) -&gt; int</code></td>
<td>get the minutes portion from a timestamp, or convert a duration to minutes</td>
<td>—</td>
</tr>
<tr>
<td><code>getMonth</code></td>
<td><code>timestamp.getMonth() -&gt; int</code><br><code>timestamp.getMonth(string) -&gt; int</code></td>
<td>get the 0-based month from a timestamp, UTC unless an IANA timezone is specified.</td>
<td>—</td>
</tr>
<tr>
<td><code>getPort</code></td>
<td><code>kubernetes.URL.getPort() -&gt; string</code></td>
<td>Returns a URL's port as a string, or <code>&quot;&quot;</code> when it has none.</td>
<td><a href="#getport">docs</a></td>
</tr>
<tr>
<td><code>getQuery</code></td>
<td><code>kubernetes.URL.getQuery() -&gt; map(string, list(string))</code></td>
<td>Returns a URL's query parameters as a map from key to the list of its values, unescaped; a URL without a query returns <code>{}</code>.</td>
<td><a href="#getquery">docs</a></td>
</tr>
<tr>
<td><code>getScheme</code></td>
<td><code>kubernetes.URL.getScheme() -&gt; string</code></td>
<td>Returns a URL's scheme, or <code>&quot;&quot;</code> when it has none.</td>
<td><a href="#getscheme">docs</a></td>
</tr>
<tr>
<td><code>getSeconds</code></td>
<td><code>duration.getSeconds() -&gt; int</code><br><code>timestamp.getSeconds() -&gt; int</code><br><code>timestamp.getSeconds(string) -&gt; int</code></td>
<td>get the seconds portion from a timestamp, or convert a duration to seconds</td>
<td>—</td>
</tr>
<tr>
<td><code>hasAll</code></td>
<td><code>list(&lt;T&gt;).hasAll(list(&lt;T&gt;)) -&gt; bool</code></td>
<td>Returns whether the target list contains every element of the argument list, i.e. the target is a superset of the argument. An empty argument list returns <code>true</code>.</td>
<td><a href="#hasall">docs</a></td>
</tr>
<tr>
<td><code>hasAny</code></td>
<td><code>list(&lt;T&gt;).hasAny(list(&lt;T&gt;)) -&gt; bool</code></td>
<td>Returns whether the target list shares at least one element with the argument list. If either list is empty the result is <code>false</code>.</td>
<td><a href="#hasany">docs</a></td>
</tr>
<tr>
<td><code>hasExactly</code></td>
<td><code>list(&lt;T&gt;).hasExactly(list(&lt;T&gt;)) -&gt; bool</code></td>
<td>Returns whether the two lists hold the same set of elements; duplicates and list size are ignored.</td>
<td><a href="#hasexactly">docs</a></td>
</tr>
<tr>
<td><code>hasOnly</code></td>
<td><code>list(&lt;T&gt;).hasOnly(list(&lt;T&gt;)) -&gt; bool</code></td>
<td>Returns whether every element of the target list is in the argument list, i.e. the target is a subset of the argument. An empty target list returns <code>true</code>.</td>
<td><a href="#hasonly">docs</a></td>
</tr>
<tr>
<td><code>hasValue</code></td>
<td><code>optional_type(&lt;V&gt;).hasValue() -&gt; bool</code></td>
<td>determine whether the optional contains a value</td>
<td>—</td>
</tr>
<tr>
<td><code>in</code></td>
<td><code>in(&lt;A&gt;, list(&lt;A&gt;)) -&gt; bool</code><br><code>in(&lt;A&gt;, map(&lt;A&gt;, &lt;B&gt;)) -&gt; bool</code></td>
<td>Membership test operator.</td>
<td><a href="#in">docs</a></td>
</tr>
<tr>
<td><code>in_business_hours</code></td>
<td><code>in_business_hours(string) -&gt; dyn</code></td>
<td>Returns whether a date-time string falls within business hours: the <code>business_hours</code> property's intervals, by default Monday to Friday 09:00–17:00. Returns <code>null</code> when the property configures no intervals, and is an error when the string cannot be parsed as a time.</td>
<td><a href="#in_business_hours">docs</a></td>
</tr>
<tr>
<td><code>indent</code></td>
<td><code>string.indent(int, string) -&gt; string</code><br><code>string.indent(string) -&gt; string</code></td>
<td>Indents each line of a string by the specified width and prefix.</td>
<td><a href="#indent">docs</a></td>
</tr>
<tr>
<td><code>indexOf</code></td>
<td><code>list(&lt;A&gt;).indexOf(&lt;A&gt;) -&gt; int</code><br><code>string.indexOf(string) -&gt; int</code><br><code>string.indexOf(string, int) -&gt; int</code></td>
<td>Returns the integer index of the first occurrence of a substring.</td>
<td><a href="#indexof">docs</a></td>
</tr>
<tr>
<td><code>int</code></td>
<td><code>dyn.int() -&gt; int</code><br><code>int(double) -&gt; int</code><br><code>int(duration) -&gt; int</code><br><code>int(int) -&gt; int</code><br><code>int(string) -&gt; int</code><br><code>int(timestamp) -&gt; int</code><br><code>int(uint) -&gt; int</code></td>
<td>convert a value to an int</td>
<td>—</td>
</tr>
<tr>
<td><code>isSorted</code></td>
<td><code>list(bool).isSorted() -&gt; bool</code><br><code>list(bytes).isSorted() -&gt; bool</code><br><code>list(double).isSorted() -&gt; bool</code><br><code>list(duration).isSorted() -&gt; bool</code><br><code>list(int).isSorted() -&gt; bool</code><br><code>list(string).isSorted() -&gt; bool</code><br><code>list(timestamp).isSorted() -&gt; bool</code><br><code>list(uint).isSorted() -&gt; bool</code></td>
<td>Returns whether a list of comparable values is in ascending order; equal neighbours count as sorted, and an empty or one-element list is sorted.</td>
<td><a href="#issorted">docs</a></td>
</tr>
<tr>
<td><code>isURL</code></td>
<td><code>isURL(string) -&gt; bool</code></td>
<td>Returns whether a string is an absolute URI or an absolute path that <code>url</code> would accept.</td>
<td><a href="#isurl">docs</a></td>
</tr>
<tr>
<td><code>jmespath</code></td>
<td><code>jmespath(string, dyn) -&gt; dyn</code></td>
<td>Evaluates a <a href="https://jmespath.org/">JMESPath</a> expression against an object.</td>
<td><a href="#jmespath">docs</a></td>
</tr>
<tr>
<td><code>join</code></td>
<td><code>list(string).join() -&gt; string</code><br><code>list(string).join(string) -&gt; string</code></td>
<td>Concatenates elements of a string list.</td>
<td><a href="#join">docs</a></td>
</tr>
<tr>
<td><code>jq</code></td>
<td><code>jq(string, dyn) -&gt; dyn</code></td>
<td>Applies a jq expression to filter or transform data.</td>
<td><a href="#jq">docs</a></td>
</tr>
<tr>
<td><code>jsonpath</code></td>
<td><code>jsonpath(string, dyn) -&gt; dyn</code></td>
<td>Evaluates a <a href="https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base">JSONPath</a> expression against an object.</td>
<td><a href="#jsonpath">docs</a></td>
</tr>
<tr>
<td><code>kebabCase</code></td>
<td><code>string.kebabCase() -&gt; string</code></td>
<td>Converts a string to kebab-case format.</td>
<td><a href="#kebabcase">docs</a></td>
</tr>
<tr>
<td><code>keyValToMap</code></td>
<td><code>keyValToMap(dyn) -&gt; map(string, dyn)</code></td>
<td>Converts a string in <code>key=value,key2=value2</code> format into a map.</td>
<td><a href="#keyvaltomap">docs</a></td>
</tr>
<tr>
<td><code>keys</code></td>
<td><code>map(string, dyn).keys() -&gt; list(string)</code></td>
<td>Returns a list of keys from a map.</td>
<td><a href="#keys">docs</a></td>
</tr>
<tr>
<td><code>last</code></td>
<td><code>dyn.last() -&gt; dyn</code><br><code>last(dyn) -&gt; dyn</code></td>
<td>Returns the last element of a list, or the value under the lexicographically largest key of a map. Callable as <code>last(x)</code> or <code>x.last()</code>; an empty list or map, <code>null</code>, an empty optional or any other value returns <code>null</code>.</td>
<td><a href="#last">docs</a></td>
</tr>
<tr>
<td><code>lastIndexOf</code></td>
<td><code>list(&lt;A&gt;).lastIndexOf(&lt;A&gt;) -&gt; int</code><br><code>string.lastIndexOf(string) -&gt; int</code><br><code>string.lastIndexOf(string, int) -&gt; int</code></td>
<td>Returns the index of the last occurrence of a substring.</td>
<td><a href="#lastindexof">docs</a></td>
</tr>
<tr>
<td><code>lowerAscii</code></td>
<td><code>string.lowerAscii() -&gt; string</code></td>
<td>Returns a new string with all ASCII characters lower-cased.</td>
<td><a href="#lowerascii">docs</a></td>
</tr>
<tr>
<td><code>mapToKeyVal</code></td>
<td><code>mapToKeyVal(map(string, dyn)) -&gt; string</code></td>
<td>Converts a map into a string in <code>key=value,key2=value2</code> format.</td>
<td><a href="#maptokeyval">docs</a></td>
</tr>
<tr>
<td><code>match</code></td>
<td><code>string.match(string) -&gt; bool</code></td>
<td>Reports whether a name matches the shell file name pattern.</td>
<td><a href="#filepathmatch">docs</a></td>
</tr>
<tr>
<td><code>matchLabel</code></td>
<td><code>matchLabel(map(string, dyn), string, string) -&gt; bool</code></td>
<td><code>matchLabel</code> matches a map's key against one or more patterns. Useful for matching Kubernetes labels.</td>
<td><a href="#matchlabel">docs</a></td>
</tr>
<tr>
<td><code>matches</code></td>
<td><code>matches(string, string) -&gt; bool</code><br><code>string.matches(string) -&gt; bool</code></td>
<td>test whether a string matches an RE2 regular expression</td>
<td><a href="#matches">docs</a></td>
</tr>
<tr>
<td><code>max</code></td>
<td><code>list(bool).max() -&gt; bool</code><br><code>list(bytes).max() -&gt; bytes</code><br><code>list(double).max() -&gt; double</code><br><code>list(duration).max() -&gt; duration</code><br><code>list(int).max() -&gt; int</code><br><code>list(string).max() -&gt; string</code><br><code>list(timestamp).max() -&gt; timestamp</code><br><code>list(uint).max() -&gt; uint</code></td>
<td>Returns the largest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.</td>
<td><a href="#max">docs</a></td>
</tr>
<tr>
<td><code>merge</code></td>
<td><code>map(string, dyn).merge(map(string, dyn)) -&gt; map(string, dyn)</code><br><code>merge(map(dyn, dyn), map(dyn, dyn)) -&gt; map(dyn, dyn)</code></td>
<td>Merges a second map into the first.</td>
<td><a href="#merge">docs</a></td>
</tr>
<tr>
<td><code>min</code></td>
<td><code>list(bool).min() -&gt; bool</code><br><code>list(bytes).min() -&gt; bytes</code><br><code>list(double).min() -&gt; double</code><br><code>list(duration).min() -&gt; duration</code><br><code>list(int).min() -&gt; int</code><br><code>list(string).min() -&gt; string</code><br><code>list(timestamp).min() -&gt; timestamp</code><br><code>list(uint).min() -&gt; uint</code></td>
<td>Returns the smallest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.</td>
<td><a href="#min">docs</a></td>
</tr>
<tr>
<td><code>omit</code></td>
<td><code>map(string, dyn).omit(list(string)) -&gt; map(string, dyn)</code></td>
<td>Removes a list of keys from a map.</td>
<td><a href="#omit">docs</a></td>
</tr>
<tr>
<td><code>one</code></td>
<td><code>list(dyn).one() -&gt; dyn</code></td>
<td>Returns the only element of a list, and is an error unless the list has exactly one element.</td>
<td><a href="#one">docs</a></td>
</tr>
<tr>
<td><code>or</code></td>
<td><code>optional_type(&lt;V&gt;).or(optional_type(&lt;V&gt;)) -&gt; optional_type(&lt;V&gt;)</code></td>
<td>chain optional expressions together, picking the first valued optional expression</td>
<td><a href="#or">docs</a></td>
</tr>
<tr>
<td><code>orValue</code></td>
<td><code>optional_type(&lt;V&gt;).orValue(&lt;V&gt;) -&gt; &lt;V&gt;</code></td>
<td>chain optional expressions together picking the first valued optional or the default value</td>
<td><a href="#orvalue">docs</a></td>
</tr>
<tr>
<td><code>percentile</code></td>
<td><code>list(dyn).percentile(dyn) -&gt; double</code></td>
<td>Returns the nearest-rank percentile <code>q</code> of a list of ints and/or doubles as a double: the sample at <code>sorted[max(ceil(q/100*n)-1, 0)]</code>. <code>q</code> must be in (0, 100]. An empty list, a non-numeric sample (including a bool), a NaN or infinite sample, or a <code>q</code> outside (0, 100] is an error.</td>
<td><a href="#percentile">docs</a></td>
</tr>
<tr>
<td><code>pick</code></td>
<td><code>dyn.pick(list(string)) -&gt; dyn</code></td>
<td>Returns a map holding only the entries of a map whose keys are in the given list (the inverse of <code>.omit</code>).</td>
<td><a href="#pick">docs</a></td>
</tr>
<tr>
<td><code>quote</code></td>
<td><code>dyn.quote() -&gt; string</code></td>
<td>Makes a string safe to print by escaping special characters.</td>
<td><a href="#quote">docs</a></td>
</tr>
<tr>
<td><code>repeat</code></td>
<td><code>string.repeat(int) -&gt; string</code></td>
<td>Repeats a string a given number of times.</td>
<td><a href="#repeat">docs</a></td>
</tr>
<tr>
<td><code>replace</code></td>
<td><code>string.replace(string, string) -&gt; string</code><br><code>string.replace(string, string, int) -&gt; string</code></td>
<td>Replaces occurrences of a substring with a replacement string.</td>
<td><a href="#replace">docs</a></td>
</tr>
<tr>
<td><code>replaceAll</code></td>
<td><code>string.replaceAll(string, dyn) -&gt; string</code></td>
<td>Replaces all occurrences of a substring.</td>
<td><a href="#replaceall">docs</a></td>
</tr>
<tr>
<td><code>replaceAllRegex</code></td>
<td><code>string.replaceAllRegex(string, string) -&gt; string</code></td>
<td>Replaces every match of a regular expression with a replacement string, in which <code>$1</code> or <code>\${name}</code> expands to a capture group. An invalid pattern is an error.</td>
<td><a href="#replaceallregex">docs</a></td>
</tr>
<tr>
<td><code>reverse</code></td>
<td><code>list(&lt;T&gt;).reverse() -&gt; list(&lt;T&gt;)</code><br><code>string.reverse() -&gt; string</code></td>
<td>Returns a new list with elements in reverse order.</td>
<td><a href="#reverse">docs</a></td>
</tr>
<tr>
<td><code>runeCount</code></td>
<td><code>string.runeCount() -&gt; int</code></td>
<td>Counts the number of runes in a string.</td>
<td><a href="#runecount">docs</a></td>
</tr>
<tr>
<td><code>shellQuote</code></td>
<td><code>string.shellQuote() -&gt; string</code></td>
<td>Quotes a string for safe use as a shell token.</td>
<td><a href="#shellquote">docs</a></td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>bytes.size() -&gt; int</code><br><code>list(&lt;A&gt;).size() -&gt; int</code><br><code>map(&lt;A&gt;, &lt;B&gt;).size() -&gt; int</code><br><code>size(bytes) -&gt; int</code><br><code>size(list(&lt;A&gt;)) -&gt; int</code><br><code>size(map(&lt;A&gt;, &lt;B&gt;)) -&gt; int</code><br><code>size(string) -&gt; int</code><br><code>string.size() -&gt; int</code></td>
<td>compute the size of a list or map, the number of characters in a string, or the number of bytes in a sequence</td>
<td><a href="#size">docs</a></td>
</tr>
<tr>
<td><code>slice</code></td>
<td><code>list(&lt;T&gt;).slice(int, int) -&gt; list(&lt;T&gt;)</code></td>
<td>Returns a new sub-list using the given indices.</td>
<td><a href="#slice">docs</a></td>
</tr>
<tr>
<td><code>slug</code></td>
<td><code>string.slug() -&gt; string</code></td>
<td>Converts a string into a URL-friendly slug.</td>
<td><a href="#slug">docs</a></td>
</tr>
<tr>
<td><code>snakeCase</code></td>
<td><code>string.snakeCase() -&gt; string</code></td>
<td>Converts a string to snake_case format.</td>
<td><a href="#snakecase">docs</a></td>
</tr>
<tr>
<td><code>sort</code></td>
<td><code>list(bool).sort() -&gt; list(bool)</code><br><code>list(bytes).sort() -&gt; list(bytes)</code><br><code>list(double).sort() -&gt; list(double)</code><br><code>list(duration).sort() -&gt; list(duration)</code><br><code>list(int).sort() -&gt; list(int)</code><br><code>list(string).sort() -&gt; list(string)</code><br><code>list(timestamp).sort() -&gt; list(timestamp)</code><br><code>list(uint).sort() -&gt; list(uint)</code></td>
<td>Returns a sorted list.</td>
<td><a href="#sort">docs</a></td>
</tr>
<tr>
<td><code>sortBy</code></td>
<td><code>list(dyn).sortBy(string) -&gt; list(dyn)</code></td>
<td>Sorts a list by a key computed for each element: <code>list.sortBy(x, &lt;key expression&gt;)</code>. The keys must be comparable values of one type. The single-argument form <code>list.sortBy(&quot;field&quot;)</code> is also declared, but currently fails for every list with &quot;expected an array or slice&quot;.</td>
<td><a href="#sortby">docs</a></td>
</tr>
<tr>
<td><code>split</code></td>
<td><code>string.split(string) -&gt; list(string)</code><br><code>string.split(string, int) -&gt; list(string)</code></td>
<td>Splits a string by a separator.</td>
<td><a href="#split">docs</a></td>
</tr>
<tr>
<td><code>splitRegex</code></td>
<td><code>string.splitRegex(string) -&gt; list(string)</code></td>
<td>Declared to split a string around matches of a regular expression, but it currently returns <code>null</code> for every input (it asks for zero substrings). Use <code>regexp.Split([pattern, s])</code> instead.</td>
<td><a href="#splitregex">docs</a></td>
</tr>
<tr>
<td><code>squote</code></td>
<td><code>string.squote() -&gt; string</code></td>
<td>Adds single quotes around a string.</td>
<td><a href="#squote">docs</a></td>
</tr>
<tr>
<td><code>startsWith</code></td>
<td><code>string.startsWith(string) -&gt; bool</code></td>
<td>test whether a string starts with a substring prefix</td>
<td><a href="#startswith">docs</a></td>
</tr>
<tr>
<td><code>stats</code></td>
<td><code>list(dyn).stats() -&gt; map(string, dyn)</code></td>
<td>Summarizes a list of ints and/or doubles as <code>{min, avg, max, p50, p90, p95, p99, samples}</code>. <code>samples</code> is an int and the rest are doubles. The percentiles use the same nearest-rank rule as <code>.percentile</code>, and the same inputs are errors.</td>
<td><a href="#stats">docs</a></td>
</tr>
<tr>
<td><code>string</code></td>
<td><code>string(bigdecimal.Money) -&gt; string</code><br><code>string(bool) -&gt; string</code><br><code>string(bytes) -&gt; string</code><br><code>string(decimal.Money) -&gt; string</code><br><code>string(double) -&gt; string</code><br><code>string(duration) -&gt; string</code><br><code>string(gomplate.Date) -&gt; string</code><br><code>string(int) -&gt; string</code><br><code>string(string) -&gt; string</code><br><code>string(timestamp) -&gt; string</code><br><code>string(uint) -&gt; string</code></td>
<td>convert a value to a string</td>
<td><a href="#randomstring">docs</a></td>
</tr>
<tr>
<td><code>substring</code></td>
<td><code>string.substring(int) -&gt; string</code><br><code>string.substring(int, int) -&gt; string</code></td>
<td>Returns a substring given a numeric range.</td>
<td><a href="#substring">docs</a></td>
</tr>
<tr>
<td><code>sum</code></td>
<td><code>list(double).sum() -&gt; double</code><br><code>list(duration).sum() -&gt; duration</code><br><code>list(int).sum() -&gt; int</code><br><code>list(string).sum() -&gt; string</code><br><code>list(uint).sum() -&gt; uint</code></td>
<td>Returns the sum of a list of ints, uints, doubles or durations; an empty list sums to <code>0</code>. A list of decimal strings is summed exactly and returns a string, and any element that is not a plain decimal is an error.</td>
<td><a href="#sum">docs</a></td>
</tr>
<tr>
<td><code>text</code></td>
<td><code>dyn.text() -&gt; string</code><br><code>text(dyn) -&gt; string</code></td>
<td>Returns the string form of any value (<code>fmt.Sprint</code> of its Go value). Callable as <code>text(x)</code> or <code>x.text()</code>; a <code>null</code> argument is an error, or yields <code>null</code> where null-safe evaluation is on.</td>
<td><a href="#text">docs</a></td>
</tr>
<tr>
<td><code>timestamp</code></td>
<td><code>timestamp(int) -&gt; timestamp</code><br><code>timestamp(string) -&gt; timestamp</code><br><code>timestamp(timestamp) -&gt; timestamp</code></td>
<td>convert a value to a google.protobuf.Timestamp</td>
<td><a href="#timestamp">docs</a></td>
</tr>
<tr>
<td><code>title</code></td>
<td><code>string.title() -&gt; string</code></td>
<td>Converts the first character of each word to uppercase.</td>
<td><a href="#title">docs</a></td>
</tr>
<tr>
<td><code>toCSV</code></td>
<td><code>toCSV(dyn) -&gt; string</code></td>
<td>Renders a two-dimensional array of rows as RFC 4180 CSV with CRLF line endings. The argument is a list: <code>[rows]</code> uses <code>,</code>, <code>[delim, rows]</code> uses a one-character delimiter. The rows must come from the input data; a list of lists written in the expression is refused with &quot;must be a two-dimensional array&quot;.</td>
<td><a href="#tocsv">docs</a></td>
</tr>
<tr>
<td><code>toJSON</code></td>
<td><code>dyn.toJSON() -&gt; string</code></td>
<td>Converts an object into a JSON formatted string.</td>
<td><a href="#tojson">docs</a></td>
</tr>
<tr>
<td><code>toJSONPretty</code></td>
<td><code>dyn.toJSONPretty(string) -&gt; string</code></td>
<td>Converts data into a JSON string with indentation.</td>
<td><a href="#tojsonpretty">docs</a></td>
</tr>
<tr>
<td><code>toLower</code></td>
<td><code>dyn.toLower() -&gt; string</code></td>
<td>Returns the string with every letter lower-cased, using Unicode case rules (unlike <code>.lowerAscii</code>). It is a member function only.</td>
<td><a href="#tolower">docs</a></td>
</tr>
<tr>
<td><code>toTOML</code></td>
<td><code>toTOML(dyn) -&gt; string</code></td>
<td>Renders a map from the input data as a TOML document. A map written in the expression is refused (&quot;cannot encode a map with non-string key type&quot;), as is any value that is not a map.</td>
<td><a href="#totoml">docs</a></td>
</tr>
<tr>
<td><code>toUpper</code></td>
<td><code>dyn.toUpper() -&gt; string</code></td>
<td>Returns the string with every letter upper-cased, using Unicode case rules (unlike <code>.upperAscii</code>). It is a member function only: <code>x.toUpper()</code>, not <code>toUpper(x)</code>.</td>
<td><a href="#toupper">docs</a></td>
</tr>
<tr>
<td><code>toYAML</code></td>
<td><code>toYAML(dyn) -&gt; string</code></td>
<td>Renders a value as a YAML string. Maps and lists from the input data render faithfully; a list nested inside a map written in the expression currently renders as <code>adapter: {}</code>, so prefer <code>yaml.encode</code> for values built in CEL.</td>
<td><a href="#toyaml">docs</a></td>
</tr>
<tr>
<td><code>trim</code></td>
<td><code>string.trim() -&gt; string</code></td>
<td>Removes leading and trailing whitespace.</td>
<td><a href="#trim">docs</a></td>
</tr>
<tr>
<td><code>trimPrefix</code></td>
<td><code>string.trimPrefix(dyn) -&gt; string</code></td>
<td>Removes a prefix from a string.</td>
<td><a href="#trimprefix">docs</a></td>
</tr>
<tr>
<td><code>trimSpace</code></td>
<td><code>dyn.trimSpace() -&gt; string</code></td>
<td>Returns the string with leading and trailing Unicode white space removed. It is a member function only.</td>
<td><a href="#trimspace">docs</a></td>
</tr>
<tr>
<td><code>trimSuffix</code></td>
<td><code>string.trimSuffix(dyn) -&gt; string</code></td>
<td>Removes a suffix from a string.</td>
<td><a href="#trimsuffix">docs</a></td>
</tr>
<tr>
<td><code>trunc</code></td>
<td><code>int.trunc(dyn) -&gt; string</code></td>
<td>Returns the integer part of a float, truncating towards zero.</td>
<td><a href="#mathtrunc">docs</a></td>
</tr>
<tr>
<td><code>truncate</code></td>
<td><code>timestamp.truncate(duration) -&gt; timestamp</code></td>
<td>Rounds a timestamp down to a multiple of a positive duration, in UTC.</td>
<td><a href="#truncate">docs</a></td>
</tr>
<tr>
<td><code>type</code></td>
<td><code>type(&lt;A&gt;) -&gt; type(&lt;A&gt;)</code></td>
<td>convert a value to its type identifier</td>
<td>—</td>
</tr>
<tr>
<td><code>uint</code></td>
<td><code>uint(double) -&gt; uint</code><br><code>uint(int) -&gt; uint</code><br><code>uint(string) -&gt; uint</code><br><code>uint(uint) -&gt; uint</code></td>
<td>convert a value to a uint</td>
<td>—</td>
</tr>
<tr>
<td><code>uniq</code></td>
<td><code>list(dyn).uniq() -&gt; list(dyn)</code></td>
<td>Returns a list of unique items.</td>
<td><a href="#uniq">docs</a></td>
</tr>
<tr>
<td><code>upperAscii</code></td>
<td><code>string.upperAscii() -&gt; string</code></td>
<td>Returns a new string with all ASCII characters upper-cased.</td>
<td><a href="#upperascii">docs</a></td>
</tr>
<tr>
<td><code>url</code></td>
<td><code>url(string) -&gt; kubernetes.URL</code></td>
<td>Parses an absolute URI or an absolute path into a URL value for the <code>get…</code> accessors. A relative reference or malformed URL is an error.</td>
<td><a href="#url">docs</a></td>
</tr>
<tr>
<td><code>urldecode</code></td>
<td><code>urldecode(string) -&gt; string</code></td>
<td>Decodes a URL-encoded string.</td>
<td><a href="#urldecode">docs</a></td>
</tr>
<tr>
<td><code>urlencode</code></td>
<td><code>urlencode(string) -&gt; string</code></td>
<td>Encodes a string as URL-encoded.</td>
<td><a href="#urlencode">docs</a></td>
</tr>
<tr>
<td><code>utc</code></td>
<td><code>timestamp.utc() -&gt; timestamp</code></td>
<td>Returns the same instant in UTC, so <code>string()</code> renders it with a <code>Z</code> suffix.</td>
<td><a href="#utc">docs</a></td>
</tr>
<tr>
<td><code>value</code></td>
<td><code>optional_type(&lt;V&gt;).value() -&gt; &lt;V&gt;</code></td>
<td>obtain the value contained by the optional, error if optional.none()</td>
<td>—</td>
</tr>
<tr>
<td><code>values</code></td>
<td><code>map(string, dyn).values() -&gt; list(dyn)</code></td>
<td>Returns a list of values from a map.</td>
<td><a href="#values">docs</a></td>
</tr>
<tr>
<td><code>wordWrap</code></td>
<td><code>string.wordWrap(int) -&gt; string</code><br><code>string.wordWrap(int, string) -&gt; string</code></td>
<td>Wraps a string at word boundaries so no line exceeds the given width; an optional second argument replaces the <code>\\n</code> line break.</td>
<td><a href="#wordwrap">docs</a></td>
</tr>
<tr>
<td><code>xpath</code></td>
<td><code>xpath(string, string) -&gt; dyn</code></td>
<td>Evaluates an XPath expression against an XML string and returns the text content of every matching node as a list of strings. Malformed XML or an invalid expression is an error; use <code>.first()</code> for a single value.</td>
<td><a href="#xpath">docs</a></td>
</tr>
<tr>
<td><code>xpathUpdate</code></td>
<td><code>xpathUpdate(string, string, string) -&gt; string</code></td>
<td>Replaces the value of each element, attribute, or text node selected by an XPath expression and returns the XML. The replacement is escaped as literal text. Updating an element replaces its children. Invalid XML, invalid XPath, an empty selection, or an unsupported node type returns an error.</td>
<td><a href="#xpathupdate">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"aws-1",title:"aws",level:3,markdown:'### aws\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `aws.arnToMap` | `aws.arnToMap(string) -> map(string, string)` | Takes in an AWS ARN, parses it, and returns a map. | [docs](#awsarntomap) |\n| `aws.fromAWSMap` | `aws.fromAWSMap(list(map(string, string))) -> map(string, string)` | `aws.fromAWSMap` takes a list of `map[string]string` and merges them into a single map. The input map has the field "Name". | [docs](#awsfromawsmap) |\n\n',html:`<h3 id="aws-1">aws</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>aws.arnToMap</code></td>
<td><code>aws.arnToMap(string) -&gt; map(string, string)</code></td>
<td>Takes in an AWS ARN, parses it, and returns a map.</td>
<td><a href="#awsarntomap">docs</a></td>
</tr>
<tr>
<td><code>aws.fromAWSMap</code></td>
<td><code>aws.fromAWSMap(list(map(string, string))) -&gt; map(string, string)</code></td>
<td><code>aws.fromAWSMap</code> takes a list of <code>map[string]string</code> and merges them into a single map. The input map has the field &quot;Name&quot;.</td>
<td><a href="#awsfromawsmap">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"base64-1",title:"base64",level:3,markdown:"### base64\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `base64.decode` | `base64.decode(string) -> bytes` | Decodes the given base64 encoded string back to its original form. | [docs](#base64decode) |\n| `base64.decodeUrl` | `base64.decodeUrl(string) -> bytes` | Decodes a base64url string, padded or not, to bytes. A string that is not base64url is an error. | [docs](#base64decodeurl) |\n| `base64.encode` | `base64.encode(bytes) -> string` | Encodes the given byte slice to a Base64 encoded string. | [docs](#base64encode) |\n| `base64.encodeUrl` | `base64.encodeUrl(bytes) -> string` | Encodes bytes to a base64url string (the URL- and filename-safe alphabet, `-` and `_` instead of `+` and `/`), with padding. | [docs](#base64encodeurl) |\n\n",html:`<h3 id="base64-1">base64</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>base64.decode</code></td>
<td><code>base64.decode(string) -&gt; bytes</code></td>
<td>Decodes the given base64 encoded string back to its original form.</td>
<td><a href="#base64decode">docs</a></td>
</tr>
<tr>
<td><code>base64.decodeUrl</code></td>
<td><code>base64.decodeUrl(string) -&gt; bytes</code></td>
<td>Decodes a base64url string, padded or not, to bytes. A string that is not base64url is an error.</td>
<td><a href="#base64decodeurl">docs</a></td>
</tr>
<tr>
<td><code>base64.encode</code></td>
<td><code>base64.encode(bytes) -&gt; string</code></td>
<td>Encodes the given byte slice to a Base64 encoded string.</td>
<td><a href="#base64encode">docs</a></td>
</tr>
<tr>
<td><code>base64.encodeUrl</code></td>
<td><code>base64.encodeUrl(bytes) -&gt; string</code></td>
<td>Encodes bytes to a base64url string (the URL- and filename-safe alphabet, <code>-</code> and <code>_</code> instead of <code>+</code> and <code>/</code>), with padding.</td>
<td><a href="#base64encodeurl">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"crypto-1",title:"crypto",level:3,markdown:"### crypto\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `crypto.SHA1` | `crypto.SHA1(dyn) -> string` | Returns the SHA-1 digest of its argument as a hex string. SHA-1 is broken for security purposes; use it only for checksums and identifiers. | [docs](#cryptosha1) |\n| `crypto.SHA1Bytes` | `crypto.SHA1Bytes(dyn) -> dyn` | Returns the SHA-1 digest of its argument as bytes. | [docs](#cryptosha1bytes) |\n| `crypto.SHA224` | `crypto.SHA224(dyn) -> string` | Returns the SHA-224 digest of its argument as a hex string. | [docs](#cryptosha224) |\n| `crypto.SHA224Bytes` | `crypto.SHA224Bytes(dyn) -> dyn` | Returns the SHA-224 digest of its argument as bytes. | [docs](#cryptosha224bytes) |\n| `crypto.SHA256` | `crypto.SHA256(dyn) -> string` | Returns the SHA-256 digest of its argument as a hex string. | [docs](#cryptosha256) |\n| `crypto.SHA256Bytes` | `crypto.SHA256Bytes(dyn) -> dyn` | Returns the SHA-256 digest of its argument as bytes. | [docs](#cryptosha256bytes) |\n| `crypto.SHA384` | `crypto.SHA384(dyn) -> string` | Returns the SHA-384 digest of its argument as a hex string. | [docs](#cryptosha384) |\n| `crypto.SHA384Bytes` | `crypto.SHA384Bytes(dyn) -> dyn` | Returns the SHA-384 digest of its argument as bytes. | [docs](#cryptosha384bytes) |\n| `crypto.SHA512` | `crypto.SHA512(dyn) -> string` | Returns the SHA-512 digest of its argument as a hex string. | [docs](#cryptosha512) |\n| `crypto.SHA512Bytes` | `crypto.SHA512Bytes(dyn) -> dyn` | Returns the SHA-512 digest of its argument as bytes. | [docs](#cryptosha512bytes) |\n| `crypto.SHA512_224` | `crypto.SHA512_224(dyn) -> string` | Returns the SHA-512/224 digest of its argument as a hex string. | [docs](#cryptosha512_224) |\n| `crypto.SHA512_224Bytes` | `crypto.SHA512_224Bytes(dyn) -> dyn` | Returns the SHA-512/224 digest of its argument as bytes. | [docs](#cryptosha512_224bytes) |\n| `crypto.SHA512_256` | `crypto.SHA512_256(dyn) -> string` | Returns the SHA-512/256 digest of its argument as a hex string. | [docs](#cryptosha512_256) |\n| `crypto.SHA512_256Bytes` | `crypto.SHA512_256Bytes(dyn) -> dyn` | Returns the SHA-512/256 digest of its argument as bytes. | [docs](#cryptosha512_256bytes) |\n\n",html:`<h3 id="crypto-1">crypto</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>crypto.SHA1</code></td>
<td><code>crypto.SHA1(dyn) -&gt; string</code></td>
<td>Returns the SHA-1 digest of its argument as a hex string. SHA-1 is broken for security purposes; use it only for checksums and identifiers.</td>
<td><a href="#cryptosha1">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA1Bytes</code></td>
<td><code>crypto.SHA1Bytes(dyn) -&gt; dyn</code></td>
<td>Returns the SHA-1 digest of its argument as bytes.</td>
<td><a href="#cryptosha1bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA224</code></td>
<td><code>crypto.SHA224(dyn) -&gt; string</code></td>
<td>Returns the SHA-224 digest of its argument as a hex string.</td>
<td><a href="#cryptosha224">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA224Bytes</code></td>
<td><code>crypto.SHA224Bytes(dyn) -&gt; dyn</code></td>
<td>Returns the SHA-224 digest of its argument as bytes.</td>
<td><a href="#cryptosha224bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA256</code></td>
<td><code>crypto.SHA256(dyn) -&gt; string</code></td>
<td>Returns the SHA-256 digest of its argument as a hex string.</td>
<td><a href="#cryptosha256">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA256Bytes</code></td>
<td><code>crypto.SHA256Bytes(dyn) -&gt; dyn</code></td>
<td>Returns the SHA-256 digest of its argument as bytes.</td>
<td><a href="#cryptosha256bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA384</code></td>
<td><code>crypto.SHA384(dyn) -&gt; string</code></td>
<td>Returns the SHA-384 digest of its argument as a hex string.</td>
<td><a href="#cryptosha384">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA384Bytes</code></td>
<td><code>crypto.SHA384Bytes(dyn) -&gt; dyn</code></td>
<td>Returns the SHA-384 digest of its argument as bytes.</td>
<td><a href="#cryptosha384bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512</code></td>
<td><code>crypto.SHA512(dyn) -&gt; string</code></td>
<td>Returns the SHA-512 digest of its argument as a hex string.</td>
<td><a href="#cryptosha512">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512Bytes</code></td>
<td><code>crypto.SHA512Bytes(dyn) -&gt; dyn</code></td>
<td>Returns the SHA-512 digest of its argument as bytes.</td>
<td><a href="#cryptosha512bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512_224</code></td>
<td><code>crypto.SHA512_224(dyn) -&gt; string</code></td>
<td>Returns the SHA-512/224 digest of its argument as a hex string.</td>
<td><a href="#cryptosha512_224">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512_224Bytes</code></td>
<td><code>crypto.SHA512_224Bytes(dyn) -&gt; dyn</code></td>
<td>Returns the SHA-512/224 digest of its argument as bytes.</td>
<td><a href="#cryptosha512_224bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512_256</code></td>
<td><code>crypto.SHA512_256(dyn) -&gt; string</code></td>
<td>Returns the SHA-512/256 digest of its argument as a hex string.</td>
<td><a href="#cryptosha512_256">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512_256Bytes</code></td>
<td><code>crypto.SHA512_256Bytes(dyn) -&gt; dyn</code></td>
<td>Returns the SHA-512/256 digest of its argument as bytes.</td>
<td><a href="#cryptosha512_256bytes">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"data",title:"data",level:3,markdown:'### data\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `data.CSVByColumn` | `data.CSVByColumn(dyn) -> dyn` | Parses CSV into a map from column name to the list of that column\'s cells. It takes the same list argument as `data.CSVByRow`. | [docs](#datacsvbycolumn) |\n| `data.CSVByRow` | `data.CSVByRow(dyn) -> dyn` | Parses CSV into a list of rows, each a map from column name to cell string. The argument is a list: `[csv]` takes the column names from the first line, `[delim, csv]` also sets a one-character delimiter, `[header, csv]` names the columns with a comma-separated header (`""` names them `A`, `B`, …), and `[delim, header, csv]` sets both. | [docs](#datacsvbyrow) |\n\n',html:`<h3 id="data">data</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data.CSVByColumn</code></td>
<td><code>data.CSVByColumn(dyn) -&gt; dyn</code></td>
<td>Parses CSV into a map from column name to the list of that column's cells. It takes the same list argument as <code>data.CSVByRow</code>.</td>
<td><a href="#datacsvbycolumn">docs</a></td>
</tr>
<tr>
<td><code>data.CSVByRow</code></td>
<td><code>data.CSVByRow(dyn) -&gt; dyn</code></td>
<td>Parses CSV into a list of rows, each a map from column name to cell string. The argument is a list: <code>[csv]</code> takes the column names from the first line, <code>[delim, csv]</code> also sets a one-character delimiter, <code>[header, csv]</code> names the columns with a comma-separated header (<code>&quot;&quot;</code> names them <code>A</code>, <code>B</code>, …), and <code>[delim, header, csv]</code> sets both.</td>
<td><a href="#datacsvbyrow">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"filepath-1",title:"filepath",level:3,markdown:'### filepath\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `filepath.Base` | `filepath.Base(dyn) -> string` | Returns the last element of path. | [docs](#filepathbase) |\n| `filepath.Clean` | `filepath.Clean(dyn) -> string` | Returns the shortest path equivalent by lexical processing. | [docs](#filepathclean) |\n| `filepath.Dir` | `filepath.Dir(dyn) -> string` | Returns all but the last element of path (the directory). | [docs](#filepathdir) |\n| `filepath.Ext` | `filepath.Ext(dyn) -> string` | Returns the file name extension. | [docs](#filepathext) |\n| `filepath.FromSlash` | `filepath.FromSlash(dyn) -> string` | Returns the path with each `/` replaced by the operating system\'s separator; on Linux and macOS the path is unchanged. | [docs](#filepathfromslash) |\n| `filepath.IsAbs` | `filepath.IsAbs(dyn) -> bool` | Reports whether the path is absolute. | [docs](#filepathisabs) |\n| `filepath.Join` | `filepath.Join(dyn) -> string` | Joins path elements into a single path. | [docs](#filepathjoin) |\n| `filepath.Match` | `filepath.Match(dyn, dyn) -> dyn` | Reports whether a name matches the shell file name pattern. | [docs](#filepathmatch) |\n| `filepath.Rel` | `filepath.Rel(dyn, dyn) -> dyn` | Returns a relative path from basepath to targpath. | [docs](#filepathrel) |\n| `filepath.Split` | `filepath.Split(dyn) -> dyn` | Splits path into directory and file name components. | [docs](#filepathsplit) |\n| `filepath.ToSlash` | `filepath.ToSlash(dyn) -> string` | Returns the path with each operating-system separator replaced by `/`; on Linux and macOS the path is unchanged. | [docs](#filepathtoslash) |\n| `filepath.VolumeName` | `filepath.VolumeName(dyn) -> string` | Returns the leading volume name of a Windows path (`C:` or `\\\\host\\share`), and `""` on other operating systems. | [docs](#filepathvolumename) |\n\n',html:`<h3 id="filepath-1">filepath</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>filepath.Base</code></td>
<td><code>filepath.Base(dyn) -&gt; string</code></td>
<td>Returns the last element of path.</td>
<td><a href="#filepathbase">docs</a></td>
</tr>
<tr>
<td><code>filepath.Clean</code></td>
<td><code>filepath.Clean(dyn) -&gt; string</code></td>
<td>Returns the shortest path equivalent by lexical processing.</td>
<td><a href="#filepathclean">docs</a></td>
</tr>
<tr>
<td><code>filepath.Dir</code></td>
<td><code>filepath.Dir(dyn) -&gt; string</code></td>
<td>Returns all but the last element of path (the directory).</td>
<td><a href="#filepathdir">docs</a></td>
</tr>
<tr>
<td><code>filepath.Ext</code></td>
<td><code>filepath.Ext(dyn) -&gt; string</code></td>
<td>Returns the file name extension.</td>
<td><a href="#filepathext">docs</a></td>
</tr>
<tr>
<td><code>filepath.FromSlash</code></td>
<td><code>filepath.FromSlash(dyn) -&gt; string</code></td>
<td>Returns the path with each <code>/</code> replaced by the operating system's separator; on Linux and macOS the path is unchanged.</td>
<td><a href="#filepathfromslash">docs</a></td>
</tr>
<tr>
<td><code>filepath.IsAbs</code></td>
<td><code>filepath.IsAbs(dyn) -&gt; bool</code></td>
<td>Reports whether the path is absolute.</td>
<td><a href="#filepathisabs">docs</a></td>
</tr>
<tr>
<td><code>filepath.Join</code></td>
<td><code>filepath.Join(dyn) -&gt; string</code></td>
<td>Joins path elements into a single path.</td>
<td><a href="#filepathjoin">docs</a></td>
</tr>
<tr>
<td><code>filepath.Match</code></td>
<td><code>filepath.Match(dyn, dyn) -&gt; dyn</code></td>
<td>Reports whether a name matches the shell file name pattern.</td>
<td><a href="#filepathmatch">docs</a></td>
</tr>
<tr>
<td><code>filepath.Rel</code></td>
<td><code>filepath.Rel(dyn, dyn) -&gt; dyn</code></td>
<td>Returns a relative path from basepath to targpath.</td>
<td><a href="#filepathrel">docs</a></td>
</tr>
<tr>
<td><code>filepath.Split</code></td>
<td><code>filepath.Split(dyn) -&gt; dyn</code></td>
<td>Splits path into directory and file name components.</td>
<td><a href="#filepathsplit">docs</a></td>
</tr>
<tr>
<td><code>filepath.ToSlash</code></td>
<td><code>filepath.ToSlash(dyn) -&gt; string</code></td>
<td>Returns the path with each operating-system separator replaced by <code>/</code>; on Linux and macOS the path is unchanged.</td>
<td><a href="#filepathtoslash">docs</a></td>
</tr>
<tr>
<td><code>filepath.VolumeName</code></td>
<td><code>filepath.VolumeName(dyn) -&gt; string</code></td>
<td>Returns the leading volume name of a Windows path (<code>C:</code> or <code>\\\\host\\share</code>), and <code>&quot;&quot;</code> on other operating systems.</td>
<td><a href="#filepathvolumename">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"json-2",title:"json",level:3,markdown:"### json\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `json.encode` | `json.encode(dyn) -> string` | Encodes a CEL value as a compact JSON string. | [docs](#jsonencode) |\n| `json.parse` | `json.parse(string) -> optional_type(dyn)`<br>`json.parse(string, type(<T>)) -> optional_type(<T>)` | Parses a JSON string into an optional value: `optional.of(value)` on success, `optional.none()` when the string is not valid JSON. With a type as the second argument the value is converted to that type. A string over 10 MB is an error. | [docs](#jsonparse) |\n\n",html:`<h3 id="json-2">json</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>json.encode</code></td>
<td><code>json.encode(dyn) -&gt; string</code></td>
<td>Encodes a CEL value as a compact JSON string.</td>
<td><a href="#jsonencode">docs</a></td>
</tr>
<tr>
<td><code>json.parse</code></td>
<td><code>json.parse(string) -&gt; optional_type(dyn)</code><br><code>json.parse(string, type(&lt;T&gt;)) -&gt; optional_type(&lt;T&gt;)</code></td>
<td>Parses a JSON string into an optional value: <code>optional.of(value)</code> on success, <code>optional.none()</code> when the string is not valid JSON. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.</td>
<td><a href="#jsonparse">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"k8s",title:"k8s",level:3,markdown:'### k8s\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `k8s.cpuAsMillicores` | `k8s.cpuAsMillicores(string) -> int` | Returns the millicores of a Kubernetes CPU resource string. | [docs](#k8scpuasmillicores) |\n| `k8s.getHealth` | `k8s.getHealth(dyn) -> dyn` | Retrieves the health status of a Kubernetes resource as a map. | [docs](#k8sgethealth) |\n| `k8s.getResourcesLimit` | `k8s.getResourcesLimit(dyn, string) -> dyn` | Retrieves the CPU or memory limit of a Kubernetes pod. | [docs](#k8sgetresourceslimit) |\n| `k8s.getResourcesRequests` | `k8s.getResourcesRequests(dyn, string) -> dyn` | Retrieves the CPU or memory requests of a Kubernetes pod. | [docs](#k8sgetresourcesrequests) |\n| `k8s.getStatus` | `k8s.getStatus(dyn) -> dyn` | Retrieves the status of a Kubernetes resource as a string. | [docs](#k8sgetstatus) |\n| `k8s.isHealthy` | `k8s.isHealthy(dyn) -> bool` | Determines if a Kubernetes resource is healthy. | [docs](#k8sishealthy) |\n| `k8s.isReady` | `k8s.isReady(dyn) -> bool` | Reports the readiness flag from the Kubernetes health assessment. For example, `k8s.isReady(pod)` returns a boolean. | [docs](#k8sisready) |\n| `k8s.is_healthy` | `k8s.is_healthy(dyn) -> bool` | Checks whether a resource is healthy. This is an alias for `k8s.isHealthy(pod)`. | [docs](#k8sis_healthy) |\n| `k8s.labels` | `k8s.labels(dyn) -> dyn` | Returns a map of all labels for a Kubernetes object. The namespace is included for namespaced objects, and labels ending with `-hash` are excluded. | [docs](#k8slabels) |\n| `k8s.memoryAsBytes` | `k8s.memoryAsBytes(string) -> int` | Converts a memory string to bytes. | [docs](#k8smemoryasbytes) |\n| `k8s.neat` | `k8s.neat(dyn) -> string`<br>`k8s.neat(dyn, string) -> string` | Removes generated fields and defaults from a serialized Kubernetes manifest. Use `k8s.neat(manifest)` to retain the format or `k8s.neat(manifest, "yaml")` to select the output format. | [docs](#k8sneat) |\n| `k8s.nodeProperties` | `k8s.nodeProperties(dyn) -> dyn` | Returns a map of node properties (CPU, memory, ephemeral-storage, zone). | [docs](#k8snodeproperties) |\n| `k8s.podProperties` | `k8s.podProperties(dyn) -> dyn` | Returns a map of pod properties (image, cpu, memory, node, created-at, namespace). | [docs](#k8spodproperties) |\n\n',html:`<h3 id="k8s">k8s</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>k8s.cpuAsMillicores</code></td>
<td><code>k8s.cpuAsMillicores(string) -&gt; int</code></td>
<td>Returns the millicores of a Kubernetes CPU resource string.</td>
<td><a href="#k8scpuasmillicores">docs</a></td>
</tr>
<tr>
<td><code>k8s.getHealth</code></td>
<td><code>k8s.getHealth(dyn) -&gt; dyn</code></td>
<td>Retrieves the health status of a Kubernetes resource as a map.</td>
<td><a href="#k8sgethealth">docs</a></td>
</tr>
<tr>
<td><code>k8s.getResourcesLimit</code></td>
<td><code>k8s.getResourcesLimit(dyn, string) -&gt; dyn</code></td>
<td>Retrieves the CPU or memory limit of a Kubernetes pod.</td>
<td><a href="#k8sgetresourceslimit">docs</a></td>
</tr>
<tr>
<td><code>k8s.getResourcesRequests</code></td>
<td><code>k8s.getResourcesRequests(dyn, string) -&gt; dyn</code></td>
<td>Retrieves the CPU or memory requests of a Kubernetes pod.</td>
<td><a href="#k8sgetresourcesrequests">docs</a></td>
</tr>
<tr>
<td><code>k8s.getStatus</code></td>
<td><code>k8s.getStatus(dyn) -&gt; dyn</code></td>
<td>Retrieves the status of a Kubernetes resource as a string.</td>
<td><a href="#k8sgetstatus">docs</a></td>
</tr>
<tr>
<td><code>k8s.isHealthy</code></td>
<td><code>k8s.isHealthy(dyn) -&gt; bool</code></td>
<td>Determines if a Kubernetes resource is healthy.</td>
<td><a href="#k8sishealthy">docs</a></td>
</tr>
<tr>
<td><code>k8s.isReady</code></td>
<td><code>k8s.isReady(dyn) -&gt; bool</code></td>
<td>Reports the readiness flag from the Kubernetes health assessment. For example, <code>k8s.isReady(pod)</code> returns a boolean.</td>
<td><a href="#k8sisready">docs</a></td>
</tr>
<tr>
<td><code>k8s.is_healthy</code></td>
<td><code>k8s.is_healthy(dyn) -&gt; bool</code></td>
<td>Checks whether a resource is healthy. This is an alias for <code>k8s.isHealthy(pod)</code>.</td>
<td><a href="#k8sis_healthy">docs</a></td>
</tr>
<tr>
<td><code>k8s.labels</code></td>
<td><code>k8s.labels(dyn) -&gt; dyn</code></td>
<td>Returns a map of all labels for a Kubernetes object. The namespace is included for namespaced objects, and labels ending with <code>-hash</code> are excluded.</td>
<td><a href="#k8slabels">docs</a></td>
</tr>
<tr>
<td><code>k8s.memoryAsBytes</code></td>
<td><code>k8s.memoryAsBytes(string) -&gt; int</code></td>
<td>Converts a memory string to bytes.</td>
<td><a href="#k8smemoryasbytes">docs</a></td>
</tr>
<tr>
<td><code>k8s.neat</code></td>
<td><code>k8s.neat(dyn) -&gt; string</code><br><code>k8s.neat(dyn, string) -&gt; string</code></td>
<td>Removes generated fields and defaults from a serialized Kubernetes manifest. Use <code>k8s.neat(manifest)</code> to retain the format or <code>k8s.neat(manifest, &quot;yaml&quot;)</code> to select the output format.</td>
<td><a href="#k8sneat">docs</a></td>
</tr>
<tr>
<td><code>k8s.nodeProperties</code></td>
<td><code>k8s.nodeProperties(dyn) -&gt; dyn</code></td>
<td>Returns a map of node properties (CPU, memory, ephemeral-storage, zone).</td>
<td><a href="#k8snodeproperties">docs</a></td>
</tr>
<tr>
<td><code>k8s.podProperties</code></td>
<td><code>k8s.podProperties(dyn) -&gt; dyn</code></td>
<td>Returns a map of pod properties (image, cpu, memory, node, created-at, namespace).</td>
<td><a href="#k8spodproperties">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"lists",title:"lists",level:3,markdown:"### lists\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `lists.range` | `lists.range(int) -> list(int)` | Returns the list of ints from `0` up to, but not including, its argument. A negative size is an error. | [docs](#listsrange) |\n\n",html:`<h3 id="lists">lists</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>lists.range</code></td>
<td><code>lists.range(int) -&gt; list(int)</code></td>
<td>Returns the list of ints from <code>0</code> up to, but not including, its argument. A negative size is an error.</td>
<td><a href="#listsrange">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"math-1",title:"math",level:3,markdown:"### math\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `math.Abs` | `math.Abs(dyn) -> dyn` | Returns the absolute value of a number. | [docs](#mathabs) |\n| `math.Add` | `math.Add(dyn) -> dyn` | Sums a list of numbers. | [docs](#mathadd) |\n| `math.Ceil` | `math.Ceil(dyn) -> dyn` | Returns the smallest integer greater than or equal to the input. | [docs](#mathceil) |\n| `math.Div` | `math.Div(dyn, dyn) -> dyn` | Divides the first number by the second. | [docs](#mathdiv) |\n| `math.Floor` | `math.Floor(dyn) -> dyn` | Returns the largest integer less than or equal to the input. | [docs](#mathfloor) |\n| `math.IsFloat` | `math.IsFloat(dyn) -> bool` | Reports whether its argument is a double or a string that parses as a non-integer number. | [docs](#mathisfloat) |\n| `math.IsInt` | `math.IsInt(dyn) -> bool` | Reports whether its argument is an integer or a string that parses as one. | [docs](#mathisint) |\n| `math.IsNum` | `math.IsNum(dyn) -> bool` | Reports whether its argument is an integer or a float (or a string that parses as one). | [docs](#mathisnum) |\n| `math.Mul` | `math.Mul(dyn) -> dyn` | Returns the product of a list of numbers. | [docs](#mathmul) |\n| `math.Pow` | `math.Pow(dyn, dyn) -> dyn` | Returns the result of raising the first number to the power of the second. | [docs](#mathpow) |\n| `math.Rem` | `math.Rem(dyn, dyn) -> dyn` | Returns the remainder of dividing the first number by the second. | [docs](#mathrem) |\n| `math.Round` | `math.Round(dyn) -> dyn` | Returns the nearest integer to the input. | [docs](#mathround) |\n| `math.Seq` | `math.Seq(dyn) -> dyn` | Generates a sequence of numbers. | [docs](#mathseq) |\n| `math.Sub` | `math.Sub(dyn, dyn) -> dyn` | Subtracts the second number from the first. | [docs](#mathsub) |\n| `math.abs` | `math.abs(double) -> double`<br>`math.abs(int) -> int`<br>`math.abs(uint) -> uint` | Returns the absolute value of a number. | [docs](#mathabs) |\n| `math.bitAnd` | `math.bitAnd(int, int) -> int`<br>`math.bitAnd(uint, uint) -> uint` | Returns the bitwise AND of two ints or two uints. | [docs](#mathbitand) |\n| `math.bitNot` | `math.bitNot(int) -> int`<br>`math.bitNot(uint) -> uint` | Returns the bitwise NOT (ones' complement) of an int or uint. | [docs](#mathbitnot) |\n| `math.bitOr` | `math.bitOr(int, int) -> int`<br>`math.bitOr(uint, uint) -> uint` | Returns the bitwise OR of two ints or two uints. | [docs](#mathbitor) |\n| `math.bitShiftLeft` | `math.bitShiftLeft(int, int) -> int`<br>`math.bitShiftLeft(uint, int) -> uint` | Shifts an int or uint left by an int number of bits. A shift of 64 or more returns `0`, and a negative shift is an error. | [docs](#mathbitshiftleft) |\n| `math.bitShiftRight` | `math.bitShiftRight(int, int) -> int`<br>`math.bitShiftRight(uint, int) -> uint` | Shifts an int or uint right by an int number of bits, filling with zeros (the sign is not extended). A shift of 64 or more returns `0`, and a negative shift is an error. | [docs](#mathbitshiftright) |\n| `math.bitXor` | `math.bitXor(int, int) -> int`<br>`math.bitXor(uint, uint) -> uint` | Returns the bitwise XOR of two ints or two uints. | [docs](#mathbitxor) |\n| `math.ceil` | `math.ceil(double) -> double` | Returns the smallest integer greater than or equal to the input. | [docs](#mathceil) |\n| `math.containsFloat` | `math.containsFloat(dyn) -> bool` | Returns whether any element of a list is a double, or a string that parses as a number but not as an integer. | [docs](#mathcontainsfloat) |\n| `math.floor` | `math.floor(double) -> double` | Returns the largest integer less than or equal to the input. | [docs](#mathfloor) |\n| `math.isFinite` | `math.isFinite(double) -> bool` | Checks if a value is finite. | [docs](#mathisfinite) |\n| `math.isInf` | `math.isInf(double) -> bool` | Checks if a value is infinite. | [docs](#mathisinf) |\n| `math.isNaN` | `math.isNaN(double) -> bool` | Checks if a value is Not-a-Number. | [docs](#mathisnan) |\n| `math.round` | `math.round(double) -> double` | Returns the nearest integer to the input. | [docs](#mathround) |\n| `math.sign` | `math.sign(double) -> double`<br>`math.sign(int) -> int`<br>`math.sign(uint) -> uint` | Returns the sign of a number: -1, 0, or 1. | [docs](#mathsign) |\n| `math.sqrt` | `math.sqrt(double) -> double`<br>`math.sqrt(int) -> double`<br>`math.sqrt(uint) -> double` | Returns the square root of a number. | [docs](#mathsqrt) |\n| `math.trunc` | `math.trunc(double) -> double` | Returns the integer part of a float, truncating towards zero. | [docs](#mathtrunc) |\n\n",html:`<h3 id="math-1">math</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>math.Abs</code></td>
<td><code>math.Abs(dyn) -&gt; dyn</code></td>
<td>Returns the absolute value of a number.</td>
<td><a href="#mathabs">docs</a></td>
</tr>
<tr>
<td><code>math.Add</code></td>
<td><code>math.Add(dyn) -&gt; dyn</code></td>
<td>Sums a list of numbers.</td>
<td><a href="#mathadd">docs</a></td>
</tr>
<tr>
<td><code>math.Ceil</code></td>
<td><code>math.Ceil(dyn) -&gt; dyn</code></td>
<td>Returns the smallest integer greater than or equal to the input.</td>
<td><a href="#mathceil">docs</a></td>
</tr>
<tr>
<td><code>math.Div</code></td>
<td><code>math.Div(dyn, dyn) -&gt; dyn</code></td>
<td>Divides the first number by the second.</td>
<td><a href="#mathdiv">docs</a></td>
</tr>
<tr>
<td><code>math.Floor</code></td>
<td><code>math.Floor(dyn) -&gt; dyn</code></td>
<td>Returns the largest integer less than or equal to the input.</td>
<td><a href="#mathfloor">docs</a></td>
</tr>
<tr>
<td><code>math.IsFloat</code></td>
<td><code>math.IsFloat(dyn) -&gt; bool</code></td>
<td>Reports whether its argument is a double or a string that parses as a non-integer number.</td>
<td><a href="#mathisfloat">docs</a></td>
</tr>
<tr>
<td><code>math.IsInt</code></td>
<td><code>math.IsInt(dyn) -&gt; bool</code></td>
<td>Reports whether its argument is an integer or a string that parses as one.</td>
<td><a href="#mathisint">docs</a></td>
</tr>
<tr>
<td><code>math.IsNum</code></td>
<td><code>math.IsNum(dyn) -&gt; bool</code></td>
<td>Reports whether its argument is an integer or a float (or a string that parses as one).</td>
<td><a href="#mathisnum">docs</a></td>
</tr>
<tr>
<td><code>math.Mul</code></td>
<td><code>math.Mul(dyn) -&gt; dyn</code></td>
<td>Returns the product of a list of numbers.</td>
<td><a href="#mathmul">docs</a></td>
</tr>
<tr>
<td><code>math.Pow</code></td>
<td><code>math.Pow(dyn, dyn) -&gt; dyn</code></td>
<td>Returns the result of raising the first number to the power of the second.</td>
<td><a href="#mathpow">docs</a></td>
</tr>
<tr>
<td><code>math.Rem</code></td>
<td><code>math.Rem(dyn, dyn) -&gt; dyn</code></td>
<td>Returns the remainder of dividing the first number by the second.</td>
<td><a href="#mathrem">docs</a></td>
</tr>
<tr>
<td><code>math.Round</code></td>
<td><code>math.Round(dyn) -&gt; dyn</code></td>
<td>Returns the nearest integer to the input.</td>
<td><a href="#mathround">docs</a></td>
</tr>
<tr>
<td><code>math.Seq</code></td>
<td><code>math.Seq(dyn) -&gt; dyn</code></td>
<td>Generates a sequence of numbers.</td>
<td><a href="#mathseq">docs</a></td>
</tr>
<tr>
<td><code>math.Sub</code></td>
<td><code>math.Sub(dyn, dyn) -&gt; dyn</code></td>
<td>Subtracts the second number from the first.</td>
<td><a href="#mathsub">docs</a></td>
</tr>
<tr>
<td><code>math.abs</code></td>
<td><code>math.abs(double) -&gt; double</code><br><code>math.abs(int) -&gt; int</code><br><code>math.abs(uint) -&gt; uint</code></td>
<td>Returns the absolute value of a number.</td>
<td><a href="#mathabs">docs</a></td>
</tr>
<tr>
<td><code>math.bitAnd</code></td>
<td><code>math.bitAnd(int, int) -&gt; int</code><br><code>math.bitAnd(uint, uint) -&gt; uint</code></td>
<td>Returns the bitwise AND of two ints or two uints.</td>
<td><a href="#mathbitand">docs</a></td>
</tr>
<tr>
<td><code>math.bitNot</code></td>
<td><code>math.bitNot(int) -&gt; int</code><br><code>math.bitNot(uint) -&gt; uint</code></td>
<td>Returns the bitwise NOT (ones' complement) of an int or uint.</td>
<td><a href="#mathbitnot">docs</a></td>
</tr>
<tr>
<td><code>math.bitOr</code></td>
<td><code>math.bitOr(int, int) -&gt; int</code><br><code>math.bitOr(uint, uint) -&gt; uint</code></td>
<td>Returns the bitwise OR of two ints or two uints.</td>
<td><a href="#mathbitor">docs</a></td>
</tr>
<tr>
<td><code>math.bitShiftLeft</code></td>
<td><code>math.bitShiftLeft(int, int) -&gt; int</code><br><code>math.bitShiftLeft(uint, int) -&gt; uint</code></td>
<td>Shifts an int or uint left by an int number of bits. A shift of 64 or more returns <code>0</code>, and a negative shift is an error.</td>
<td><a href="#mathbitshiftleft">docs</a></td>
</tr>
<tr>
<td><code>math.bitShiftRight</code></td>
<td><code>math.bitShiftRight(int, int) -&gt; int</code><br><code>math.bitShiftRight(uint, int) -&gt; uint</code></td>
<td>Shifts an int or uint right by an int number of bits, filling with zeros (the sign is not extended). A shift of 64 or more returns <code>0</code>, and a negative shift is an error.</td>
<td><a href="#mathbitshiftright">docs</a></td>
</tr>
<tr>
<td><code>math.bitXor</code></td>
<td><code>math.bitXor(int, int) -&gt; int</code><br><code>math.bitXor(uint, uint) -&gt; uint</code></td>
<td>Returns the bitwise XOR of two ints or two uints.</td>
<td><a href="#mathbitxor">docs</a></td>
</tr>
<tr>
<td><code>math.ceil</code></td>
<td><code>math.ceil(double) -&gt; double</code></td>
<td>Returns the smallest integer greater than or equal to the input.</td>
<td><a href="#mathceil">docs</a></td>
</tr>
<tr>
<td><code>math.containsFloat</code></td>
<td><code>math.containsFloat(dyn) -&gt; bool</code></td>
<td>Returns whether any element of a list is a double, or a string that parses as a number but not as an integer.</td>
<td><a href="#mathcontainsfloat">docs</a></td>
</tr>
<tr>
<td><code>math.floor</code></td>
<td><code>math.floor(double) -&gt; double</code></td>
<td>Returns the largest integer less than or equal to the input.</td>
<td><a href="#mathfloor">docs</a></td>
</tr>
<tr>
<td><code>math.isFinite</code></td>
<td><code>math.isFinite(double) -&gt; bool</code></td>
<td>Checks if a value is finite.</td>
<td><a href="#mathisfinite">docs</a></td>
</tr>
<tr>
<td><code>math.isInf</code></td>
<td><code>math.isInf(double) -&gt; bool</code></td>
<td>Checks if a value is infinite.</td>
<td><a href="#mathisinf">docs</a></td>
</tr>
<tr>
<td><code>math.isNaN</code></td>
<td><code>math.isNaN(double) -&gt; bool</code></td>
<td>Checks if a value is Not-a-Number.</td>
<td><a href="#mathisnan">docs</a></td>
</tr>
<tr>
<td><code>math.round</code></td>
<td><code>math.round(double) -&gt; double</code></td>
<td>Returns the nearest integer to the input.</td>
<td><a href="#mathround">docs</a></td>
</tr>
<tr>
<td><code>math.sign</code></td>
<td><code>math.sign(double) -&gt; double</code><br><code>math.sign(int) -&gt; int</code><br><code>math.sign(uint) -&gt; uint</code></td>
<td>Returns the sign of a number: -1, 0, or 1.</td>
<td><a href="#mathsign">docs</a></td>
</tr>
<tr>
<td><code>math.sqrt</code></td>
<td><code>math.sqrt(double) -&gt; double</code><br><code>math.sqrt(int) -&gt; double</code><br><code>math.sqrt(uint) -&gt; double</code></td>
<td>Returns the square root of a number.</td>
<td><a href="#mathsqrt">docs</a></td>
</tr>
<tr>
<td><code>math.trunc</code></td>
<td><code>math.trunc(double) -&gt; double</code></td>
<td>Returns the integer part of a float, truncating towards zero.</td>
<td><a href="#mathtrunc">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"net-1",title:"net",level:3,markdown:"### net\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `net.ContainsCIDR` | `net.ContainsCIDR(string, string) -> bool` | Returns whether an IP address lies inside a CIDR block, `net.ContainsCIDR(cidr, ip)`. An unparseable CIDR or IP returns `false`. | [docs](#netcontainscidr) |\n| `net.IsValidIP` | `net.IsValidIP(string) -> bool` | Returns whether a string is a valid IPv4 or IPv6 address. | [docs](#netisvalidip) |\n\n",html:`<h3 id="net-1">net</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>net.ContainsCIDR</code></td>
<td><code>net.ContainsCIDR(string, string) -&gt; bool</code></td>
<td>Returns whether an IP address lies inside a CIDR block, <code>net.ContainsCIDR(cidr, ip)</code>. An unparseable CIDR or IP returns <code>false</code>.</td>
<td><a href="#netcontainscidr">docs</a></td>
</tr>
<tr>
<td><code>net.IsValidIP</code></td>
<td><code>net.IsValidIP(string) -&gt; bool</code></td>
<td>Returns whether a string is a valid IPv4 or IPv6 address.</td>
<td><a href="#netisvalidip">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"optional",title:"optional",level:3,markdown:"### optional\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `optional.none` | `optional.none() -> optional_type(<V>)` | singleton value representing an optional without a value | — |\n| `optional.of` | `optional.of(<V>) -> optional_type(<V>)` | create a new optional_type(T) with a value where any value is considered valid | — |\n| `optional.ofNonZeroValue` | `optional.ofNonZeroValue(<V>) -> optional_type(<V>)` | create a new optional_type(T) with a value, if the value is not a zero or empty value | — |\n\n",html:`<h3 id="optional">optional</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>optional.none</code></td>
<td><code>optional.none() -&gt; optional_type(&lt;V&gt;)</code></td>
<td>singleton value representing an optional without a value</td>
<td>—</td>
</tr>
<tr>
<td><code>optional.of</code></td>
<td><code>optional.of(&lt;V&gt;) -&gt; optional_type(&lt;V&gt;)</code></td>
<td>create a new optional_type(T) with a value where any value is considered valid</td>
<td>—</td>
</tr>
<tr>
<td><code>optional.ofNonZeroValue</code></td>
<td><code>optional.ofNonZeroValue(&lt;V&gt;) -&gt; optional_type(&lt;V&gt;)</code></td>
<td>create a new optional_type(T) with a value, if the value is not a zero or empty value</td>
<td>—</td>
</tr>
</tbody>
</table>
`},{id:"random-1",title:"random",level:3,markdown:"### random\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `random.ASCII` | `random.ASCII(dyn) -> dyn` | Generates a random ASCII string of a specified length. | [docs](#randomascii) |\n| `random.Alpha` | `random.Alpha(dyn) -> dyn` | Generates a random alphabetic string of a specified length. | [docs](#randomalpha) |\n| `random.AlphaNum` | `random.AlphaNum(dyn) -> dyn` | Generates a random alphanumeric string of a specified length. | [docs](#randomalphanum) |\n| `random.Float` | `random.Float(dyn) -> dyn` | Returns a random float within a specified range. | [docs](#randomfloat) |\n| `random.Item` | `random.Item(dyn) -> dyn` | Returns a random item from a list. | [docs](#randomitem) |\n| `random.Number` | `random.Number(dyn) -> dyn` | Returns a random integer within a specified range. | [docs](#randomnumber) |\n| `random.String` | `random.String(dyn, dyn) -> dyn` | Generates a random string of a specified length and optional character set. | [docs](#randomstring) |\n\n",html:`<h3 id="random-1">random</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>random.ASCII</code></td>
<td><code>random.ASCII(dyn) -&gt; dyn</code></td>
<td>Generates a random ASCII string of a specified length.</td>
<td><a href="#randomascii">docs</a></td>
</tr>
<tr>
<td><code>random.Alpha</code></td>
<td><code>random.Alpha(dyn) -&gt; dyn</code></td>
<td>Generates a random alphabetic string of a specified length.</td>
<td><a href="#randomalpha">docs</a></td>
</tr>
<tr>
<td><code>random.AlphaNum</code></td>
<td><code>random.AlphaNum(dyn) -&gt; dyn</code></td>
<td>Generates a random alphanumeric string of a specified length.</td>
<td><a href="#randomalphanum">docs</a></td>
</tr>
<tr>
<td><code>random.Float</code></td>
<td><code>random.Float(dyn) -&gt; dyn</code></td>
<td>Returns a random float within a specified range.</td>
<td><a href="#randomfloat">docs</a></td>
</tr>
<tr>
<td><code>random.Item</code></td>
<td><code>random.Item(dyn) -&gt; dyn</code></td>
<td>Returns a random item from a list.</td>
<td><a href="#randomitem">docs</a></td>
</tr>
<tr>
<td><code>random.Number</code></td>
<td><code>random.Number(dyn) -&gt; dyn</code></td>
<td>Returns a random integer within a specified range.</td>
<td><a href="#randomnumber">docs</a></td>
</tr>
<tr>
<td><code>random.String</code></td>
<td><code>random.String(dyn, dyn) -&gt; dyn</code></td>
<td>Generates a random string of a specified length and optional character set.</td>
<td><a href="#randomstring">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"regexp-1",title:"regexp",level:3,markdown:"### regexp\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `regexp.Find` | `regexp.Find(dyn, dyn) -> dyn` | Finds the first occurrence of a pattern within a string. | [docs](#regexpfind) |\n| `regexp.FindAll` | `regexp.FindAll(dyn) -> dyn` | Retrieves all occurrences of a pattern within a string. | [docs](#regexpfindall) |\n| `regexp.Match` | `regexp.Match(dyn, dyn) -> bool` | Checks if a string matches a regular expression pattern. | [docs](#regexpmatch) |\n| `regexp.QuoteMeta` | `regexp.QuoteMeta(dyn) -> string` | Quotes all regular expression metacharacters in a string. | [docs](#regexpquotemeta) |\n| `regexp.Replace` | `regexp.Replace(dyn, dyn, dyn) -> string` | Replaces occurrences of a pattern within a string. | [docs](#regexpreplace) |\n| `regexp.ReplaceLiteral` | `regexp.ReplaceLiteral(dyn, dyn, dyn) -> dyn` | Replaces occurrences of a substring without regex interpretation. | [docs](#regexpreplaceliteral) |\n| `regexp.Split` | `regexp.Split(dyn) -> dyn` | Splits a string into substrings separated by a pattern. | [docs](#regexpsplit) |\n\n",html:`<h3 id="regexp-1">regexp</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>regexp.Find</code></td>
<td><code>regexp.Find(dyn, dyn) -&gt; dyn</code></td>
<td>Finds the first occurrence of a pattern within a string.</td>
<td><a href="#regexpfind">docs</a></td>
</tr>
<tr>
<td><code>regexp.FindAll</code></td>
<td><code>regexp.FindAll(dyn) -&gt; dyn</code></td>
<td>Retrieves all occurrences of a pattern within a string.</td>
<td><a href="#regexpfindall">docs</a></td>
</tr>
<tr>
<td><code>regexp.Match</code></td>
<td><code>regexp.Match(dyn, dyn) -&gt; bool</code></td>
<td>Checks if a string matches a regular expression pattern.</td>
<td><a href="#regexpmatch">docs</a></td>
</tr>
<tr>
<td><code>regexp.QuoteMeta</code></td>
<td><code>regexp.QuoteMeta(dyn) -&gt; string</code></td>
<td>Quotes all regular expression metacharacters in a string.</td>
<td><a href="#regexpquotemeta">docs</a></td>
</tr>
<tr>
<td><code>regexp.Replace</code></td>
<td><code>regexp.Replace(dyn, dyn, dyn) -&gt; string</code></td>
<td>Replaces occurrences of a pattern within a string.</td>
<td><a href="#regexpreplace">docs</a></td>
</tr>
<tr>
<td><code>regexp.ReplaceLiteral</code></td>
<td><code>regexp.ReplaceLiteral(dyn, dyn, dyn) -&gt; dyn</code></td>
<td>Replaces occurrences of a substring without regex interpretation.</td>
<td><a href="#regexpreplaceliteral">docs</a></td>
</tr>
<tr>
<td><code>regexp.Split</code></td>
<td><code>regexp.Split(dyn) -&gt; dyn</code></td>
<td>Splits a string into substrings separated by a pattern.</td>
<td><a href="#regexpsplit">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"sets-1",title:"sets",level:3,markdown:"### sets\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `sets.contains` | `sets.contains(list(<T>), list(<T>)) -> bool` | Returns whether the first list contains all elements of the second list. | [docs](#setscontains) |\n| `sets.equivalent` | `sets.equivalent(list(<T>), list(<T>)) -> bool` | Returns whether two lists are set-equivalent. | [docs](#setsequivalent) |\n| `sets.intersects` | `sets.intersects(list(<T>), list(<T>)) -> bool` | Returns whether the two lists share at least one common element. | [docs](#setsintersects) |\n\n",html:`<h3 id="sets-1">sets</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>sets.contains</code></td>
<td><code>sets.contains(list(&lt;T&gt;), list(&lt;T&gt;)) -&gt; bool</code></td>
<td>Returns whether the first list contains all elements of the second list.</td>
<td><a href="#setscontains">docs</a></td>
</tr>
<tr>
<td><code>sets.equivalent</code></td>
<td><code>sets.equivalent(list(&lt;T&gt;), list(&lt;T&gt;)) -&gt; bool</code></td>
<td>Returns whether two lists are set-equivalent.</td>
<td><a href="#setsequivalent">docs</a></td>
</tr>
<tr>
<td><code>sets.intersects</code></td>
<td><code>sets.intersects(list(&lt;T&gt;), list(&lt;T&gt;)) -&gt; bool</code></td>
<td>Returns whether the two lists share at least one common element.</td>
<td><a href="#setsintersects">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"strings-1",title:"strings",level:3,markdown:`### strings

| Function | Signatures | Description | Docs |
|---|---|---|---|
| \`strings.quote\` | \`strings.quote(string) -> string\` | Makes a string safe to print by escaping special characters. | [docs](#quote) |

`,html:`<h3 id="strings-1">strings</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>strings.quote</code></td>
<td><code>strings.quote(string) -&gt; string</code></td>
<td>Makes a string safe to print by escaping special characters.</td>
<td><a href="#quote">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"test-1",title:"test",level:3,markdown:'### test\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `test.Assert` | `test.Assert(dyn) -> dyn` | Fails the evaluation unless a condition is true; returns `""` when it holds. The argument is a list, `[condition]` or `[message, condition]`, and a failure reads `assertion failed: <message>`. | [docs](#testassert) |\n| `test.Fail` | `test.Fail(dyn) -> dyn` | Always fails the evaluation, with an optional message. The argument is a list, `[]` or `[message]`, and the error reads `template generation failed: <message>`. | [docs](#testfail) |\n| `test.IsKind` | `test.IsKind(string, dyn) -> bool` | Returns whether `test.Kind` of the second argument equals the first, where the kind `number` matches any integer or floating-point kind. | [docs](#testiskind) |\n| `test.Kind` | `test.Kind(dyn) -> string` | Returns the Go kind of the value behind its argument: `int64` for an int, `float64` for a double, `string`, `bool`; lists and maps report `ptr`. | [docs](#testkind) |\n| `test.Required` | `test.Required(dyn) -> dyn` | Returns a value, failing the evaluation when it is `null` or `""`. The argument is a list, `[value]` or `[message, value]`; the default message is "can not render template: a required value was not set". | [docs](#testrequired) |\n| `test.Ternary` | `test.Ternary(dyn, dyn, dyn) -> dyn` | Declared as `test.Ternary(ifTrue, ifFalse, condition)`, but in CEL it currently returns `ifFalse` whatever the condition. Use the `condition ? ifTrue : ifFalse` operator instead. | [docs](#testternary) |\n\n',html:`<h3 id="test-1">test</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>test.Assert</code></td>
<td><code>test.Assert(dyn) -&gt; dyn</code></td>
<td>Fails the evaluation unless a condition is true; returns <code>&quot;&quot;</code> when it holds. The argument is a list, <code>[condition]</code> or <code>[message, condition]</code>, and a failure reads <code>assertion failed: &lt;message&gt;</code>.</td>
<td><a href="#testassert">docs</a></td>
</tr>
<tr>
<td><code>test.Fail</code></td>
<td><code>test.Fail(dyn) -&gt; dyn</code></td>
<td>Always fails the evaluation, with an optional message. The argument is a list, <code>[]</code> or <code>[message]</code>, and the error reads <code>template generation failed: &lt;message&gt;</code>.</td>
<td><a href="#testfail">docs</a></td>
</tr>
<tr>
<td><code>test.IsKind</code></td>
<td><code>test.IsKind(string, dyn) -&gt; bool</code></td>
<td>Returns whether <code>test.Kind</code> of the second argument equals the first, where the kind <code>number</code> matches any integer or floating-point kind.</td>
<td><a href="#testiskind">docs</a></td>
</tr>
<tr>
<td><code>test.Kind</code></td>
<td><code>test.Kind(dyn) -&gt; string</code></td>
<td>Returns the Go kind of the value behind its argument: <code>int64</code> for an int, <code>float64</code> for a double, <code>string</code>, <code>bool</code>; lists and maps report <code>ptr</code>.</td>
<td><a href="#testkind">docs</a></td>
</tr>
<tr>
<td><code>test.Required</code></td>
<td><code>test.Required(dyn) -&gt; dyn</code></td>
<td>Returns a value, failing the evaluation when it is <code>null</code> or <code>&quot;&quot;</code>. The argument is a list, <code>[value]</code> or <code>[message, value]</code>; the default message is &quot;can not render template: a required value was not set&quot;.</td>
<td><a href="#testrequired">docs</a></td>
</tr>
<tr>
<td><code>test.Ternary</code></td>
<td><code>test.Ternary(dyn, dyn, dyn) -&gt; dyn</code></td>
<td>Declared as <code>test.Ternary(ifTrue, ifFalse, condition)</code>, but in CEL it currently returns <code>ifFalse</code> whatever the condition. Use the <code>condition ? ifTrue : ifFalse</code> operator instead.</td>
<td><a href="#testternary">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"time",title:"time",level:3,markdown:'### time\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `time.Hour` | `time.Hour(dyn) -> dyn` | Returns a duration of the given number of hours. | [docs](#timehour) |\n| `time.InTimeRange` | `time.InTimeRange(dyn, string, string) -> bool` | Returns whether the time of day of a timestamp (or RFC 3339 string) lies within `[start, end]`, both inclusive. `start` and `end` are `"HH:MM"` or `"HH:MM:SS"`; the time of day is read in the value\'s own offset, and the range does not wrap past midnight. | [docs](#timeintimerange) |\n| `time.Microsecond` | `time.Microsecond(dyn) -> dyn` | Returns a duration of the given number of microseconds. | [docs](#timemicrosecond) |\n| `time.Millisecond` | `time.Millisecond(dyn) -> dyn` | Returns a duration of the given number of milliseconds. | [docs](#timemillisecond) |\n| `time.Minute` | `time.Minute(dyn) -> dyn` | Returns a duration of the given number of minutes. | [docs](#timeminute) |\n| `time.Nanosecond` | `time.Nanosecond(dyn) -> dyn` | Returns a duration of the given number of nanoseconds. | [docs](#timenanosecond) |\n| `time.Now` | `time.Now() -> dyn` | Returns the current time. | [docs](#timenow) |\n| `time.Parse` | `time.Parse(string, dyn) -> dyn` | Parses a string into a time object using a specified layout. | [docs](#timeparse) |\n| `time.ParseDateTime` | `time.ParseDateTime(string) -> dyn` | Parses a date-time string in any of the common forms and returns a timestamp, or `null` when none applies. It accepts datemath (`now-1h`, `now/d`), Unix seconds (10 digits) and milliseconds (13 digits), RFC 3339 with or without fractional seconds or a zone, an ISO date, and `2006-01-02 15:04:05` with optional fractional seconds or a zone abbreviation. | [docs](#timeparsedatetime) |\n| `time.ParseDuration` | `time.ParseDuration(dyn) -> dyn` | Parses a string into a duration with support for days. | [docs](#timeparseduration) |\n| `time.ParseInLocation` | `time.ParseInLocation(string, string, dyn) -> dyn` | Parses a string into a time object for a specific time zone. | [docs](#timeparseinlocation) |\n| `time.ParseLocal` | `time.ParseLocal(string, dyn) -> dyn` | Parses a string into a time object using the local time zone. | [docs](#timeparselocal) |\n| `time.Second` | `time.Second(dyn) -> dyn` | Returns a duration of the given number of seconds. | [docs](#timesecond) |\n| `time.Since` | `time.Since(dyn) -> dyn` | Calculates the duration elapsed since a given time. | [docs](#timesince) |\n| `time.Unix` | `time.Unix(dyn) -> dyn` | Declared to convert seconds since the Unix epoch to a time, but in CEL it currently returns a two-element list `[time, error]` whose time is always the epoch (`1970-01-01T00:00:00Z` in the local zone), whatever the argument. Use `time.ParseDateTime` with a Unix-seconds string instead. | [docs](#timeunix) |\n| `time.Until` | `time.Until(dyn) -> dyn` | Calculates the duration remaining until a specified future time. | [docs](#timeuntil) |\n| `time.ZoneName` | `time.ZoneName() -> string` | Returns the name of the local system\'s time zone. | [docs](#timezonename) |\n| `time.ZoneOffset` | `time.ZoneOffset() -> int` | Returns the offset of the local system\'s time zone in minutes. | [docs](#timezoneoffset) |\n\n',html:`<h3 id="time">time</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>time.Hour</code></td>
<td><code>time.Hour(dyn) -&gt; dyn</code></td>
<td>Returns a duration of the given number of hours.</td>
<td><a href="#timehour">docs</a></td>
</tr>
<tr>
<td><code>time.InTimeRange</code></td>
<td><code>time.InTimeRange(dyn, string, string) -&gt; bool</code></td>
<td>Returns whether the time of day of a timestamp (or RFC 3339 string) lies within <code>[start, end]</code>, both inclusive. <code>start</code> and <code>end</code> are <code>&quot;HH:MM&quot;</code> or <code>&quot;HH:MM:SS&quot;</code>; the time of day is read in the value's own offset, and the range does not wrap past midnight.</td>
<td><a href="#timeintimerange">docs</a></td>
</tr>
<tr>
<td><code>time.Microsecond</code></td>
<td><code>time.Microsecond(dyn) -&gt; dyn</code></td>
<td>Returns a duration of the given number of microseconds.</td>
<td><a href="#timemicrosecond">docs</a></td>
</tr>
<tr>
<td><code>time.Millisecond</code></td>
<td><code>time.Millisecond(dyn) -&gt; dyn</code></td>
<td>Returns a duration of the given number of milliseconds.</td>
<td><a href="#timemillisecond">docs</a></td>
</tr>
<tr>
<td><code>time.Minute</code></td>
<td><code>time.Minute(dyn) -&gt; dyn</code></td>
<td>Returns a duration of the given number of minutes.</td>
<td><a href="#timeminute">docs</a></td>
</tr>
<tr>
<td><code>time.Nanosecond</code></td>
<td><code>time.Nanosecond(dyn) -&gt; dyn</code></td>
<td>Returns a duration of the given number of nanoseconds.</td>
<td><a href="#timenanosecond">docs</a></td>
</tr>
<tr>
<td><code>time.Now</code></td>
<td><code>time.Now() -&gt; dyn</code></td>
<td>Returns the current time.</td>
<td><a href="#timenow">docs</a></td>
</tr>
<tr>
<td><code>time.Parse</code></td>
<td><code>time.Parse(string, dyn) -&gt; dyn</code></td>
<td>Parses a string into a time object using a specified layout.</td>
<td><a href="#timeparse">docs</a></td>
</tr>
<tr>
<td><code>time.ParseDateTime</code></td>
<td><code>time.ParseDateTime(string) -&gt; dyn</code></td>
<td>Parses a date-time string in any of the common forms and returns a timestamp, or <code>null</code> when none applies. It accepts datemath (<code>now-1h</code>, <code>now/d</code>), Unix seconds (10 digits) and milliseconds (13 digits), RFC 3339 with or without fractional seconds or a zone, an ISO date, and <code>2006-01-02 15:04:05</code> with optional fractional seconds or a zone abbreviation.</td>
<td><a href="#timeparsedatetime">docs</a></td>
</tr>
<tr>
<td><code>time.ParseDuration</code></td>
<td><code>time.ParseDuration(dyn) -&gt; dyn</code></td>
<td>Parses a string into a duration with support for days.</td>
<td><a href="#timeparseduration">docs</a></td>
</tr>
<tr>
<td><code>time.ParseInLocation</code></td>
<td><code>time.ParseInLocation(string, string, dyn) -&gt; dyn</code></td>
<td>Parses a string into a time object for a specific time zone.</td>
<td><a href="#timeparseinlocation">docs</a></td>
</tr>
<tr>
<td><code>time.ParseLocal</code></td>
<td><code>time.ParseLocal(string, dyn) -&gt; dyn</code></td>
<td>Parses a string into a time object using the local time zone.</td>
<td><a href="#timeparselocal">docs</a></td>
</tr>
<tr>
<td><code>time.Second</code></td>
<td><code>time.Second(dyn) -&gt; dyn</code></td>
<td>Returns a duration of the given number of seconds.</td>
<td><a href="#timesecond">docs</a></td>
</tr>
<tr>
<td><code>time.Since</code></td>
<td><code>time.Since(dyn) -&gt; dyn</code></td>
<td>Calculates the duration elapsed since a given time.</td>
<td><a href="#timesince">docs</a></td>
</tr>
<tr>
<td><code>time.Unix</code></td>
<td><code>time.Unix(dyn) -&gt; dyn</code></td>
<td>Declared to convert seconds since the Unix epoch to a time, but in CEL it currently returns a two-element list <code>[time, error]</code> whose time is always the epoch (<code>1970-01-01T00:00:00Z</code> in the local zone), whatever the argument. Use <code>time.ParseDateTime</code> with a Unix-seconds string instead.</td>
<td><a href="#timeunix">docs</a></td>
</tr>
<tr>
<td><code>time.Until</code></td>
<td><code>time.Until(dyn) -&gt; dyn</code></td>
<td>Calculates the duration remaining until a specified future time.</td>
<td><a href="#timeuntil">docs</a></td>
</tr>
<tr>
<td><code>time.ZoneName</code></td>
<td><code>time.ZoneName() -&gt; string</code></td>
<td>Returns the name of the local system's time zone.</td>
<td><a href="#timezonename">docs</a></td>
</tr>
<tr>
<td><code>time.ZoneOffset</code></td>
<td><code>time.ZoneOffset() -&gt; int</code></td>
<td>Returns the offset of the local system's time zone in minutes.</td>
<td><a href="#timezoneoffset">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"uuid-1",title:"uuid",level:3,markdown:"### uuid\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `uuid.HashUUID` | `uuid.HashUUID(list(dyn)) -> string` | Returns a deterministic, version 5 style UUID from the SHA-256 hash of a list of values, concatenated as strings under the nil namespace; the same input always gives the same UUID. | [docs](#uuidhashuuid) |\n| `uuid.IsValid` | `uuid.IsValid(string) -> bool` | Returns whether a string is a UUID in any form `uuid.Parse` accepts; the version and variant are not checked. | [docs](#uuidisvalid) |\n| `uuid.Nil` | `uuid.Nil() -> string` | Returns the nil UUID, all zeros. | [docs](#uuidnil) |\n| `uuid.Parse` | `uuid.Parse(dyn) -> dyn` | Parses a UUID in standard, `urn:uuid:`, braced (`{…}`) or raw hex form and returns it in canonical lowercase form. An invalid UUID is an error. | [docs](#uuidparse) |\n| `uuid.V1` | `uuid.V1() -> string` | Returns a new version 1 (time and node based) UUID string. | [docs](#uuidv1) |\n| `uuid.V4` | `uuid.V4() -> string` | Returns a new version 4 (random) UUID string. | [docs](#uuidv4) |\n\n",html:`<h3 id="uuid-1">uuid</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>uuid.HashUUID</code></td>
<td><code>uuid.HashUUID(list(dyn)) -&gt; string</code></td>
<td>Returns a deterministic, version 5 style UUID from the SHA-256 hash of a list of values, concatenated as strings under the nil namespace; the same input always gives the same UUID.</td>
<td><a href="#uuidhashuuid">docs</a></td>
</tr>
<tr>
<td><code>uuid.IsValid</code></td>
<td><code>uuid.IsValid(string) -&gt; bool</code></td>
<td>Returns whether a string is a UUID in any form <code>uuid.Parse</code> accepts; the version and variant are not checked.</td>
<td><a href="#uuidisvalid">docs</a></td>
</tr>
<tr>
<td><code>uuid.Nil</code></td>
<td><code>uuid.Nil() -&gt; string</code></td>
<td>Returns the nil UUID, all zeros.</td>
<td><a href="#uuidnil">docs</a></td>
</tr>
<tr>
<td><code>uuid.Parse</code></td>
<td><code>uuid.Parse(dyn) -&gt; dyn</code></td>
<td>Parses a UUID in standard, <code>urn:uuid:</code>, braced (<code>{…}</code>) or raw hex form and returns it in canonical lowercase form. An invalid UUID is an error.</td>
<td><a href="#uuidparse">docs</a></td>
</tr>
<tr>
<td><code>uuid.V1</code></td>
<td><code>uuid.V1() -&gt; string</code></td>
<td>Returns a new version 1 (time and node based) UUID string.</td>
<td><a href="#uuidv1">docs</a></td>
</tr>
<tr>
<td><code>uuid.V4</code></td>
<td><code>uuid.V4() -&gt; string</code></td>
<td>Returns a new version 4 (random) UUID string.</td>
<td><a href="#uuidv4">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"yaml-1",title:"yaml",level:3,markdown:"### yaml\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `yaml.encode` | `yaml.encode(dyn) -> string` | Encodes a CEL value as a YAML string, nested lists and maps included. | [docs](#yamlencode) |\n| `yaml.parse` | `yaml.parse(string) -> optional_type(dyn)`<br>`yaml.parse(string, type(<T>)) -> optional_type(<T>)` | Parses a YAML string into an optional value: `optional.of(value)` on success, `optional.none()` when the string is not valid YAML. With a type as the second argument the value is converted to that type. A string over 10 MB is an error. | [docs](#yamlparse) |\n\n",html:`<h3 id="yaml-1">yaml</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>yaml.encode</code></td>
<td><code>yaml.encode(dyn) -&gt; string</code></td>
<td>Encodes a CEL value as a YAML string, nested lists and maps included.</td>
<td><a href="#yamlencode">docs</a></td>
</tr>
<tr>
<td><code>yaml.parse</code></td>
<td><code>yaml.parse(string) -&gt; optional_type(dyn)</code><br><code>yaml.parse(string, type(&lt;T&gt;)) -&gt; optional_type(&lt;T&gt;)</code></td>
<td>Parses a YAML string into an optional value: <code>optional.of(value)</code> on success, <code>optional.none()</code> when the string is not valid YAML. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.</td>
<td><a href="#yamlparse">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"macros",title:"Macros",level:3,markdown:'### Macros\n\nMacros expand when the expression is parsed, so most take an iteration variable and a body rather than values. A receiver macro is called on its target (`list.all(x, p)`, `math.greatest(a, b)`), a global one bare (`has(x.f)`).\n\n| Macro | Arguments | Call | Description | Docs |\n|---|---|---|---|---|\n| `all` | 2 | `<target>.all(…)` | tests whether all elements in the input list or all keys in a map satisfy the given predicate. The all macro behaves in a manner consistent with the Logical AND operator including in how it absorbs errors and short-circuits. | [docs](#all) |\n| `distinctBy` | 2 | `<target>.distinctBy(…)` | `distinctBy(row, key)` returns the first row for each key. | [docs](#distinctby) |\n| `exists` | 2 | `<target>.exists(…)` | tests whether any value in the list or any key in the map satisfies the predicate expression. The exists macro behaves in a manner consistent with the Logical OR operator including in how it absorbs errors and short-circuits. | [docs](#exists) |\n| `exists_one` | 2 | `<target>.exists_one(…)` | tests whether exactly one list element or map key satisfies the predicate expression. This macro does not short-circuit in order to remain consistent with logical operators being the only operators which can absorb errors within CEL. | [docs](#exists_one) |\n| `filter` | 2 | `<target>.filter(…)` | returns a list containing only the elements from the input list that satisfy the given predicate | [docs](#filter) |\n| `fold` | 3 | `<target>.fold(…)` | Folds a list using an element variable, an accumulator variable, and a step expression. | [docs](#fold) |\n| `fold` | 4 | `<target>.fold(…)` | Folds a map using key/value variables, an accumulator variable, and a step expression. | [docs](#fold) |\n| `greatest` | any | `<target>.greatest(…)` | Returns the greatest value in a list. | [docs](#mathgreatest) |\n| `groupBy` | 2 | `<target>.groupBy(…)` | `groupBy(row, key)` returns groups with `key` and `rows`, preserving first occurrence order. Keys must be strings, integers, unsigned integers or booleans. Null and error keys fail evaluation. | [docs](#groupby) |\n| `has` | 1 | `has(…)` | check a protocol buffer message for the presence of a field, or check a map for the presence of a string key. Only map accesses using the select notation are supported. | [docs](#has) |\n| `joinBy` | 5 | `<target>.joinBy(…)` | `left.joinBy(right, leftRow, leftKey, rightRow, rightKey)` is an inner join. It returns `{left, right}` pairs for every matching key, preserving left order and then right order. Unmatched rows are omitted. Duplicate keys produce all matching pairs. Key rules match `groupBy`. | [docs](#joinby) |\n| `latestBy` | 2 | `<target>.latestBy(…)` | `latestBy(row, key)` returns the row with the greatest comparable key, such as a timestamp. It rejects empty input and tied maximum keys. `one()` requires exactly one row. | [docs](#latestby) |\n| `least` | any | `<target>.least(…)` | Returns the least value in a list. | [docs](#mathleast) |\n| `map` | 2 | `<target>.map(…)` | the three-argument form of map transforms all elements in the input range. | [docs](#map) |\n| `map` | 3 | `<target>.map(…)` | the four-argument form of the map transforms only elements which satisfy the predicate which is equivalent to chaining the filter and three-argument map macros together. | [docs](#map) |\n| `optFlatMap` | 2 | `<target>.optFlatMap(…)` | perform computation on the value if present and produce an optional value within the computation | — |\n| `optMap` | 2 | `<target>.optMap(…)` | perform computation on the value if present and return the result as an optional | — |\n| `sortBy` | 2 | `<target>.sortBy(…)` | Sorts a list by a key computed for each element: `list.sortBy(x, <key expression>)`. The keys must be comparable values of one type. The single-argument form `list.sortBy("field")` is also declared, but currently fails for every list with "expected an array or slice". | [docs](#sortby) |\n\n',html:`<h3 id="macros">Macros</h3>
<p>Macros expand when the expression is parsed, so most take an iteration variable and a body rather than values. A receiver macro is called on its target (<code>list.all(x, p)</code>, <code>math.greatest(a, b)</code>), a global one bare (<code>has(x.f)</code>).</p>
<table>
<thead>
<tr>
<th>Macro</th>
<th>Arguments</th>
<th>Call</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>all</code></td>
<td>2</td>
<td><code>&lt;target&gt;.all(…)</code></td>
<td>tests whether all elements in the input list or all keys in a map satisfy the given predicate. The all macro behaves in a manner consistent with the Logical AND operator including in how it absorbs errors and short-circuits.</td>
<td><a href="#all">docs</a></td>
</tr>
<tr>
<td><code>distinctBy</code></td>
<td>2</td>
<td><code>&lt;target&gt;.distinctBy(…)</code></td>
<td><code>distinctBy(row, key)</code> returns the first row for each key.</td>
<td><a href="#distinctby">docs</a></td>
</tr>
<tr>
<td><code>exists</code></td>
<td>2</td>
<td><code>&lt;target&gt;.exists(…)</code></td>
<td>tests whether any value in the list or any key in the map satisfies the predicate expression. The exists macro behaves in a manner consistent with the Logical OR operator including in how it absorbs errors and short-circuits.</td>
<td><a href="#exists">docs</a></td>
</tr>
<tr>
<td><code>exists_one</code></td>
<td>2</td>
<td><code>&lt;target&gt;.exists_one(…)</code></td>
<td>tests whether exactly one list element or map key satisfies the predicate expression. This macro does not short-circuit in order to remain consistent with logical operators being the only operators which can absorb errors within CEL.</td>
<td><a href="#exists_one">docs</a></td>
</tr>
<tr>
<td><code>filter</code></td>
<td>2</td>
<td><code>&lt;target&gt;.filter(…)</code></td>
<td>returns a list containing only the elements from the input list that satisfy the given predicate</td>
<td><a href="#filter">docs</a></td>
</tr>
<tr>
<td><code>fold</code></td>
<td>3</td>
<td><code>&lt;target&gt;.fold(…)</code></td>
<td>Folds a list using an element variable, an accumulator variable, and a step expression.</td>
<td><a href="#fold">docs</a></td>
</tr>
<tr>
<td><code>fold</code></td>
<td>4</td>
<td><code>&lt;target&gt;.fold(…)</code></td>
<td>Folds a map using key/value variables, an accumulator variable, and a step expression.</td>
<td><a href="#fold">docs</a></td>
</tr>
<tr>
<td><code>greatest</code></td>
<td>any</td>
<td><code>&lt;target&gt;.greatest(…)</code></td>
<td>Returns the greatest value in a list.</td>
<td><a href="#mathgreatest">docs</a></td>
</tr>
<tr>
<td><code>groupBy</code></td>
<td>2</td>
<td><code>&lt;target&gt;.groupBy(…)</code></td>
<td><code>groupBy(row, key)</code> returns groups with <code>key</code> and <code>rows</code>, preserving first occurrence order. Keys must be strings, integers, unsigned integers or booleans. Null and error keys fail evaluation.</td>
<td><a href="#groupby">docs</a></td>
</tr>
<tr>
<td><code>has</code></td>
<td>1</td>
<td><code>has(…)</code></td>
<td>check a protocol buffer message for the presence of a field, or check a map for the presence of a string key. Only map accesses using the select notation are supported.</td>
<td><a href="#has">docs</a></td>
</tr>
<tr>
<td><code>joinBy</code></td>
<td>5</td>
<td><code>&lt;target&gt;.joinBy(…)</code></td>
<td><code>left.joinBy(right, leftRow, leftKey, rightRow, rightKey)</code> is an inner join. It returns <code>{left, right}</code> pairs for every matching key, preserving left order and then right order. Unmatched rows are omitted. Duplicate keys produce all matching pairs. Key rules match <code>groupBy</code>.</td>
<td><a href="#joinby">docs</a></td>
</tr>
<tr>
<td><code>latestBy</code></td>
<td>2</td>
<td><code>&lt;target&gt;.latestBy(…)</code></td>
<td><code>latestBy(row, key)</code> returns the row with the greatest comparable key, such as a timestamp. It rejects empty input and tied maximum keys. <code>one()</code> requires exactly one row.</td>
<td><a href="#latestby">docs</a></td>
</tr>
<tr>
<td><code>least</code></td>
<td>any</td>
<td><code>&lt;target&gt;.least(…)</code></td>
<td>Returns the least value in a list.</td>
<td><a href="#mathleast">docs</a></td>
</tr>
<tr>
<td><code>map</code></td>
<td>2</td>
<td><code>&lt;target&gt;.map(…)</code></td>
<td>the three-argument form of map transforms all elements in the input range.</td>
<td><a href="#map">docs</a></td>
</tr>
<tr>
<td><code>map</code></td>
<td>3</td>
<td><code>&lt;target&gt;.map(…)</code></td>
<td>the four-argument form of the map transforms only elements which satisfy the predicate which is equivalent to chaining the filter and three-argument map macros together.</td>
<td><a href="#map">docs</a></td>
</tr>
<tr>
<td><code>optFlatMap</code></td>
<td>2</td>
<td><code>&lt;target&gt;.optFlatMap(…)</code></td>
<td>perform computation on the value if present and produce an optional value within the computation</td>
<td>—</td>
</tr>
<tr>
<td><code>optMap</code></td>
<td>2</td>
<td><code>&lt;target&gt;.optMap(…)</code></td>
<td>perform computation on the value if present and return the result as an optional</td>
<td>—</td>
</tr>
<tr>
<td><code>sortBy</code></td>
<td>2</td>
<td><code>&lt;target&gt;.sortBy(…)</code></td>
<td>Sorts a list by a key computed for each element: <code>list.sortBy(x, &lt;key expression&gt;)</code>. The keys must be comparable values of one type. The single-argument form <code>list.sortBy(&quot;field&quot;)</code> is also declared, but currently fails for every list with &quot;expected an array or slice&quot;.</td>
<td><a href="#sortby">docs</a></td>
</tr>
</tbody>
</table>
`}],concepts:[{id:"concepts",title:"Concepts",level:1,markdown:`# Concepts

An evaluation takes a source expression or template and an input document. Choose the language based on the value you want to produce.

`,html:`<h1 id="concepts">Concepts</h1>
<p>An evaluation takes a source expression or template and an input document. Choose the language based on the value you want to produce.</p>
`},{id:"choosing-a-language",title:"Choosing a language",level:2,markdown:"## Choosing a language\n\n| Language | Use it for | Example |\n|---|---|---|\n| [CEL](?reference=cel) | Conditions and transformations | `replicas > 1` |\n| [CEL Script](?reference=cel#cel-script) | Running totals, grouping and early returns | `let n = replicas * 2; return n` |\n| [Go templates](?reference=gotemplate) | Rendering text, YAML or JSON | `{{ .service.name }}` |\n| JSONPath | Selecting fields from a document | `$.service.name` |\n| JavaScript | ES5 expressions using the Otto interpreter | `service.name.toUpperCase()` |\n\n",html:`<h2 id="choosing-a-language">Choosing a language</h2>
<table>
<thead>
<tr>
<th>Language</th>
<th>Use it for</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="?reference=cel">CEL</a></td>
<td>Conditions and transformations</td>
<td><code>replicas &gt; 1</code></td>
</tr>
<tr>
<td><a href="?reference=cel#cel-script">CEL Script</a></td>
<td>Running totals, grouping and early returns</td>
<td><code>let n = replicas * 2; return n</code></td>
</tr>
<tr>
<td><a href="?reference=gotemplate">Go templates</a></td>
<td>Rendering text, YAML or JSON</td>
<td><code>{{ .service.name }}</code></td>
</tr>
<tr>
<td>JSONPath</td>
<td>Selecting fields from a document</td>
<td><code>$.service.name</code></td>
</tr>
<tr>
<td>JavaScript</td>
<td>ES5 expressions using the Otto interpreter</td>
<td><code>service.name.toUpperCase()</code></td>
</tr>
</tbody>
</table>
`},{id:"inputs-and-results",title:"Inputs and results",level:2,markdown:"## Inputs and results\n\nUse this input to compare the languages.\n\n```yaml\nservice:\n  name: api\nreplicas: 3\n```\n\nCEL exposes `service` and `replicas` as variables. The expression `replicas > 1` returns a boolean. A template starts with the document as dot (`.`). The template below renders the text `API has 3 replicas`. A pipe sends the value on its left to the next function as the last argument.\n\n```gomplate\n{{ .service.name | strings.ToUpper }} has {{ .replicas }} replicas\n```\n\n",html:`<h2 id="inputs-and-results">Inputs and results</h2>
<p>Use this input to compare the languages.</p>
<pre><code class="language-yaml">service:
  name: api
replicas: 3
</code></pre>
<p>CEL exposes <code>service</code> and <code>replicas</code> as variables. The expression <code>replicas &gt; 1</code> returns a boolean. A template starts with the document as dot (<code>.</code>). The template below renders the text <code>API has 3 replicas</code>. A pipe sends the value on its left to the next function as the last argument.</p>
<pre><code class="language-gomplate">{{ .service.name | strings.ToUpper }} has {{ .replicas }} replicas
</code></pre>
`},{id:"missing-fields",title:"Missing fields",level:2,markdown:'## Missing fields\n\nUse `.?` in CEL to read an optional field. The result is an optional value. Call `orValue` to choose what a missing field means for your application.\n\n```cel\nservice.?team.orValue("unassigned")\n```\n\nWith the input above the result is `"unassigned"`. Add `team: core` under `service` to get `"core"`. See [nulls and missing keys](?reference=cel#handling-null-types-and-missing-keys) for more cases.\n\n',html:`<h2 id="missing-fields">Missing fields</h2>
<p>Use <code>.?</code> in CEL to read an optional field. The result is an optional value. Call <code>orValue</code> to choose what a missing field means for your application.</p>
<pre><code class="language-cel">service.?team.orValue(&quot;unassigned&quot;)
</code></pre>
<p>With the input above the result is <code>&quot;unassigned&quot;</code>. Add <code>team: core</code> under <code>service</code> to get <code>&quot;core&quot;</code>. See <a href="?reference=cel#handling-null-types-and-missing-keys">nulls and missing keys</a> for more cases.</p>
`},{id:"expressions-and-scripts",title:"Expressions and scripts",level:2,markdown:"## Expressions and scripts\n\nA single CEL expression returns one value. CEL Script adds local variables, assignment, loops and early returns. Both use the same functions. Use `let` to create a local variable before changing it. Inputs are read-only.\n\n```cel\nlet desired = replicas\nif desired < 4 {\n  desired += 1\n}\nreturn desired\n```\n\nThis returns `4` and leaves `replicas` at `3`. The [CEL Script guide](?reference=cel#cel-script) shows how to collect results across a list.\n\n",html:`<h2 id="expressions-and-scripts">Expressions and scripts</h2>
<p>A single CEL expression returns one value. CEL Script adds local variables, assignment, loops and early returns. Both use the same functions. Use <code>let</code> to create a local variable before changing it. Inputs are read-only.</p>
<pre><code class="language-cel">let desired = replicas
if desired &lt; 4 {
  desired += 1
}
return desired
</code></pre>
<p>This returns <code>4</code> and leaves <code>replicas</code> at <code>3</code>. The <a href="?reference=cel#cel-script">CEL Script guide</a> shows how to collect results across a list.</p>
`},{id:"where-code-runs",title:"Where code runs",level:2,markdown:`## Where code runs

The hosted playground evaluates in a Web Worker using WebAssembly. Input stays in the browser during evaluation. A shared playground URL contains the expression and input, so remove sensitive values before sharing it.

An application embedding Gomplate chooses which functions to register. For example, \`k8s.cpuAsMillicores\` is part of the core library. A Go host that calls \`k8s.isHealthy\` must [register the Kubernetes extension](https://github.com/flanksource/gomplate/blob/main/README.md#optional-function-groups).
`,html:`<h2 id="where-code-runs">Where code runs</h2>
<p>The hosted playground evaluates in a Web Worker using WebAssembly. Input stays in the browser during evaluation. A shared playground URL contains the expression and input, so remove sensitive values before sharing it.</p>
<p>An application embedding Gomplate chooses which functions to register. For example, <code>k8s.cpuAsMillicores</code> is part of the core library. A Go host that calls <code>k8s.isHealthy</code> must <a href="https://github.com/flanksource/gomplate/blob/main/README.md#optional-function-groups">register the Kubernetes extension</a>.</p>
`}],docs:[{id:"get-started-with-gomplate",title:"Get started with Gomplate",level:1,markdown:`# Get started with Gomplate

Gomplate evaluates expressions against structured data and renders text from templates. Start with a YAML document and a question. Which pods need attention?

`,html:`<h1 id="get-started-with-gomplate">Get started with Gomplate</h1>
<p>Gomplate evaluates expressions against structured data and renders text from templates. Start with a YAML document and a question. Which pods need attention?</p>
`},{id:"run-your-first-expression",title:"Run your first expression",level:2,markdown:`## Run your first expression

Save the following input as \`pods.yaml\`. Each top-level key becomes a variable in CEL.

\`\`\`yaml
pods:
  - name: api
    phase: Running
  - name: worker
    phase: Failed
\`\`\`

Filter the list to keep only failed pods, then extract their names.

\`\`\`cel
pods.filter(p, p.phase == "Failed").map(p, p.name)
\`\`\`

The result is \`["worker"]\`. Change the worker's phase to \`Running\` and the result becomes an empty list. Try the same input with [CEL Script](?reference=cel#cel-script) when you want to stop at the first match.

`,html:`<h2 id="run-your-first-expression">Run your first expression</h2>
<p>Save the following input as <code>pods.yaml</code>. Each top-level key becomes a variable in CEL.</p>
<pre><code class="language-yaml">pods:
  - name: api
    phase: Running
  - name: worker
    phase: Failed
</code></pre>
<p>Filter the list to keep only failed pods, then extract their names.</p>
<pre><code class="language-cel">pods.filter(p, p.phase == &quot;Failed&quot;).map(p, p.name)
</code></pre>
<p>The result is <code>[&quot;worker&quot;]</code>. Change the worker's phase to <code>Running</code> and the result becomes an empty list. Try the same input with <a href="?reference=cel#cel-script">CEL Script</a> when you want to stop at the first match.</p>
`},{id:"use-the-command-line",title:"Use the command line",level:2,markdown:"## Use the command line\n\nDownload [ceval for your platform](https://github.com/flanksource/gomplate/releases/latest) and put the executable on your path. Run this command in the directory containing `pods.yaml`.\n\n```sh\nceval -f pods.yaml -e 'pods.filter(p, p.phase == \"Failed\").map(p, p.name)'\n```\n\nThe `-f` flag supplies the input file. The `-e` flag supplies the expression. Run `ceval serve` to open a local editor at [localhost:8321](http://127.0.0.1:8321).\n\n",html:`<h2 id="use-the-command-line">Use the command line</h2>
<p>Download <a href="https://github.com/flanksource/gomplate/releases/latest">ceval for your platform</a> and put the executable on your path. Run this command in the directory containing <code>pods.yaml</code>.</p>
<pre><code class="language-sh">ceval -f pods.yaml -e 'pods.filter(p, p.phase == &quot;Failed&quot;).map(p, p.name)'
</code></pre>
<p>The <code>-f</code> flag supplies the input file. The <code>-e</code> flag supplies the expression. Run <code>ceval serve</code> to open a local editor at <a href="http://127.0.0.1:8321">localhost:8321</a>.</p>
`},{id:"add-gomplate-to-go",title:"Add Gomplate to Go",level:2,markdown:`## Add Gomplate to Go

From a Go module, install the v4 package.

\`\`\`sh
go get github.com/flanksource/gomplate/v4
\`\`\`

Pass your variables as a map. Check the error before using the result.

\`\`\`go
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
\`\`\`

See [Concepts](?concepts) to choose a language or browse the [CEL](?reference=cel#function-index) and [Go template](?reference=gotemplate#function-index) function indexes.
`,html:`<h2 id="add-gomplate-to-go">Add Gomplate to Go</h2>
<p>From a Go module, install the v4 package.</p>
<pre><code class="language-sh">go get github.com/flanksource/gomplate/v4
</code></pre>
<p>Pass your variables as a map. Check the error before using the result.</p>
<pre><code class="language-go">package main

import (
    &quot;fmt&quot;
    &quot;log&quot;

    &quot;github.com/flanksource/gomplate/v4&quot;
)

func main() {
    result, err := gomplate.RunExpression(
        map[string]any{&quot;replicas&quot;: 3},
        gomplate.Template{Expression: &quot;replicas * 2&quot;},
    )
    if err != nil {
        log.Fatal(err)
    }
    fmt.Println(result) // 6
}
</code></pre>
<p>See <a href="?concepts">Concepts</a> to choose a language or browse the <a href="?reference=cel#function-index">CEL</a> and <a href="?reference=gotemplate#function-index">Go template</a> function indexes.</p>
`}],gotemplate:[{id:"go-templates-reference",title:"Go Templates Reference",level:1,markdown:`# Go Templates Reference

\`template\` expressions use the [Go Text Template](https://pkg.go.dev/text/template) library with additional functions provided by the [gomplate](https://docs.gomplate.ca/) library.

`,html:`<h1 id="go-templates-reference">Go Templates Reference</h1>
<p><code>template</code> expressions use the <a href="https://pkg.go.dev/text/template">Go Text Template</a> library with additional functions provided by the <a href="https://docs.gomplate.ca/">gomplate</a> library.</p>
`},{id:"escaping",title:"Escaping",level:2,markdown:`## Escaping

If you need to pass a template through a Helm Chart and prevent Helm from processing it, escape it:

\`\`\`gomplate
{{\`{{ .secret }}\`}}
\`\`\`

Alternatively, [change the templating delimiters](#delimiters).

`,html:`<h2 id="escaping">Escaping</h2>
<p>If you need to pass a template through a Helm Chart and prevent Helm from processing it, escape it:</p>
<pre><code class="language-gomplate">{{\`{{ .secret }}\`}}
</code></pre>
<p>Alternatively, <a href="#delimiters">change the templating delimiters</a>.</p>
`},{id:"multiline-yaml",title:"Multiline YAML",level:2,markdown:`## Multiline YAML

When using a YAML multiline string, use \`|\` and not \`>\` (which strips newlines):

\`\`\`yaml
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
\`\`\`

`,html:`<h2 id="multiline-yaml">Multiline YAML</h2>
<p>When using a YAML multiline string, use <code>|</code> and not <code>&gt;</code> (which strips newlines):</p>
<pre><code class="language-yaml"># Wrong - strips newlines
exec:
  script: &gt;
    #! pwsh
    Get-Items | ConvertTo-JSON

# Correct - preserves newlines
exec:
  script: |
    #! pwsh
    Get-Items | ConvertTo-JSON
</code></pre>
`},{id:"delimiters",title:"Delimiters",level:2,markdown:'## Delimiters\n\nThe template delimiters can be changed from the defaults (`{{` and `}}`) using `gotemplate` comments:\n\n```gomplate\n# gotemplate: left-delim=$[[ right-delim=]]\n$message = "$[[.config.name]]"\nWrite-Host "{{ $message }}"\n```\n\n',html:`<h2 id="delimiters">Delimiters</h2>
<p>The template delimiters can be changed from the defaults (<code>{{</code> and <code>}}</code>) using <code>gotemplate</code> comments:</p>
<pre><code class="language-gomplate"># gotemplate: left-delim=$[[ right-delim=]]
$message = &quot;$[[.config.name]]&quot;
Write-Host &quot;{{ $message }}&quot;
</code></pre>
`},{id:"reading-the-environment",title:"Reading the environment",level:2,markdown:'## Reading the environment\n\nTemplates run on gomplate\'s fork of `text/template` ([`texttemplate`](https://github.com/flanksource/gomplate/blob/main/texttemplate/README.md)), which reads the environment lazily: a template pays only for the values it touches, however large the environment is.\n\n- Struct fields are addressed by their `encoding/json` key (`{{ .config.metadata.name }}` for a `json:"name"` tag). Untagged fields use their Go name, `json:"-"` and unexported fields are absent, embedded struct fields are promoted. A key that matches no field falls back to methods and Go field names, then is missing.\n- A value that is printed, ranged over, tested by `if`/`with` or passed to a function is converted exactly as before: structs become `map[string]interface{}`, UUIDs strings, `AsMap()` values their map. Dates, durations and Money stay native, at any depth.\n\n',html:`<h2 id="reading-the-environment">Reading the environment</h2>
<p>Templates run on gomplate's fork of <code>text/template</code> (<a href="https://github.com/flanksource/gomplate/blob/main/texttemplate/README.md"><code>texttemplate</code></a>), which reads the environment lazily: a template pays only for the values it touches, however large the environment is.</p>
<ul>
<li>Struct fields are addressed by their <code>encoding/json</code> key (<code>{{ .config.metadata.name }}</code> for a <code>json:&quot;name&quot;</code> tag). Untagged fields use their Go name, <code>json:&quot;-&quot;</code> and unexported fields are absent, embedded struct fields are promoted. A key that matches no field falls back to methods and Go field names, then is missing.</li>
<li>A value that is printed, ranged over, tested by <code>if</code>/<code>with</code> or passed to a function is converted exactly as before: structs become <code>map[string]interface{}</code>, UUIDs strings, <code>AsMap()</code> values their map. Dates, durations and Money stay native, at any depth.</li>
</ul>
`},{id:"nil-safe-access",title:"Nil-safe access",level:3,markdown:"### Nil-safe access\n\nA missing key or nil value renders as empty text. Field access through `nil`, and `index` of a nil value, a missing key or an out-of-range position, are missing too instead of failing:\n\n```gomplate\n{{ .check.status.lastRun.time }}   {{/* empty when status is nil */}}\n{{ index .results 5 }}             {{/* empty when there are fewer results */}}\n```\n\nType errors, such as indexing a list with a string, still fail. Set `Strict: true` on the `Template` to restore `text/template` behaviour, as it does for CEL: those accesses fail, and a missing key renders `<no value>`.\n\n",html:`<h3 id="nil-safe-access">Nil-safe access</h3>
<p>A missing key or nil value renders as empty text. Field access through <code>nil</code>, and <code>index</code> of a nil value, a missing key or an out-of-range position, are missing too instead of failing:</p>
<pre><code class="language-gomplate">{{ .check.status.lastRun.time }}   {{/* empty when status is nil */}}
{{ index .results 5 }}             {{/* empty when there are fewer results */}}
</code></pre>
<p>Type errors, such as indexing a list with a string, still fail. Set <code>Strict: true</code> on the <code>Template</code> to restore <code>text/template</code> behaviour, as it does for CEL: those accesses fail, and a missing key renders <code>&lt;no value&gt;</code>.</p>
`},{id:"strict-and-on-missing-rendering-in-structtemplater",title:"Strict and on-missing rendering in StructTemplater",level:3,markdown:'### Strict and on-missing rendering in `StructTemplater`\n\n`StructTemplater` renders every string it walks and is lenient by default. Set `Strict: true` to render each string with `Template.Strict` (the same as `RunTemplate`): a nil pointer or out-of-range index is an error and a missing key renders `<no value>`. Set `OnMissing` to decide per reference instead. It is called for every lookup that finds nothing (a missing map key or struct field, a field through nil, an `index` past the end) and wins over `Strict`; the same field exists on `Template`.\n\n```go\nw := gomplate.StructTemplater{\n	Values: env,\n	OnMissing: func(ref gomplate.MissingRef) (any, error) {\n		switch ref.Key {\n		case "later":\n			return gomplate.KeepAction, nil // leave "{{ .later.value }}" for a second pass\n		case "optional":\n			return "", nil // substitute empty text\n		}\n		return nil, fmt.Errorf("%s is not defined", ref.Path) // abort, wrapped in *gomplate.MissingError\n	},\n}\n```\n\nThe hook\'s value replaces the whole reference (a chain such as `.a.b.c` reports once, at the segment that missed, and `{{ .a.b.c | upper }}` pipes the replacement on). `ref.Action` is the enclosing action\'s source, and `KeepAction` writes it back unchanged; it is an error for an action that prints nothing (`if`, `with`, `range`, `template`, or a `$x :=` declaration). The hook also sees references the template guards itself, such as `{{ .a.b | default "x" }}` or `{{ if .a.b }}`, before the guard runs.\n\n',html:`<h3 id="strict-and-on-missing-rendering-in-structtemplater">Strict and on-missing rendering in <code>StructTemplater</code></h3>
<p><code>StructTemplater</code> renders every string it walks and is lenient by default. Set <code>Strict: true</code> to render each string with <code>Template.Strict</code> (the same as <code>RunTemplate</code>): a nil pointer or out-of-range index is an error and a missing key renders <code>&lt;no value&gt;</code>. Set <code>OnMissing</code> to decide per reference instead. It is called for every lookup that finds nothing (a missing map key or struct field, a field through nil, an <code>index</code> past the end) and wins over <code>Strict</code>; the same field exists on <code>Template</code>.</p>
<pre><code class="language-go">w := gomplate.StructTemplater{
	Values: env,
	OnMissing: func(ref gomplate.MissingRef) (any, error) {
		switch ref.Key {
		case &quot;later&quot;:
			return gomplate.KeepAction, nil // leave &quot;{{ .later.value }}&quot; for a second pass
		case &quot;optional&quot;:
			return &quot;&quot;, nil // substitute empty text
		}
		return nil, fmt.Errorf(&quot;%s is not defined&quot;, ref.Path) // abort, wrapped in *gomplate.MissingError
	},
}
</code></pre>
<p>The hook's value replaces the whole reference (a chain such as <code>.a.b.c</code> reports once, at the segment that missed, and <code>{{ .a.b.c | upper }}</code> pipes the replacement on). <code>ref.Action</code> is the enclosing action's source, and <code>KeepAction</code> writes it back unchanged; it is an error for an action that prints nothing (<code>if</code>, <code>with</code>, <code>range</code>, <code>template</code>, or a <code>$x :=</code> declaration). The hook also sees references the template guards itself, such as <code>{{ .a.b | default &quot;x&quot; }}</code> or <code>{{ if .a.b }}</code>, before the guard runs.</p>
`},{id:"cel-and-js-strings-in-structtemplater",title:"$cel: and $js: strings in StructTemplater",level:3,markdown:'### `$cel:` and `$js:` strings in `StructTemplater`\n\nA string `StructTemplater` walks that starts with `$cel:` is evaluated as a CEL expression over the same values instead of as a Go template, and one that starts with `$js:` as JavaScript (which needs `gomplate.Register(js.Extension())`). Only a prefix at the start of the value counts; leading and trailing space is ignored.\n\n```yaml\ntotal: "$cel: amount * 12"\nname: "$js: first.toUpperCase() + \' \' + last"\nnote: "{{ .first }} pays $cel: nothing"   # a Go template: the prefix is not at the start\n```\n\nThe result replaces the whole string: a string as is, a number or bool as its text, a timestamp as RFC 3339 and a list or map as JSON. A `map[string]any` value, and any value of a nested map, keeps the native result instead, so `rows: "$cel: items.filter(i, i.active)"` holds a list. `StructTemplater.CelEnvs` adds functions to every `$cel:` expression.\n\nCEL reads a missing map key as null, which renders empty. CEL cannot report a missing reference to `OnMissing`, so with `OnMissing` or `Strict` set a `$cel:` string is evaluated strictly and a missing key fails the walk, naming the expression. Guard an optional key with `has(a.b)`.\n\n',html:`<h3 id="cel-and-js-strings-in-structtemplater"><code>$cel:</code> and <code>$js:</code> strings in <code>StructTemplater</code></h3>
<p>A string <code>StructTemplater</code> walks that starts with <code>$cel:</code> is evaluated as a CEL expression over the same values instead of as a Go template, and one that starts with <code>$js:</code> as JavaScript (which needs <code>gomplate.Register(js.Extension())</code>). Only a prefix at the start of the value counts; leading and trailing space is ignored.</p>
<pre><code class="language-yaml">total: &quot;$cel: amount * 12&quot;
name: &quot;$js: first.toUpperCase() + ' ' + last&quot;
note: &quot;{{ .first }} pays $cel: nothing&quot;   # a Go template: the prefix is not at the start
</code></pre>
<p>The result replaces the whole string: a string as is, a number or bool as its text, a timestamp as RFC 3339 and a list or map as JSON. A <code>map[string]any</code> value, and any value of a nested map, keeps the native result instead, so <code>rows: &quot;$cel: items.filter(i, i.active)&quot;</code> holds a list. <code>StructTemplater.CelEnvs</code> adds functions to every <code>$cel:</code> expression.</p>
<p>CEL reads a missing map key as null, which renders empty. CEL cannot report a missing reference to <code>OnMissing</code>, so with <code>OnMissing</code> or <code>Strict</code> set a <code>$cel:</code> string is evaluated strictly and a missing key fails the walk, naming the expression. Guard an optional key with <code>has(a.b)</code>.</p>
`},{id:"custom-values-providers",title:"Custom values providers",level:3,markdown:`### Custom values providers

Go callers can replace how fields are resolved and values converted by setting \`Template.ValuesProvider\` to a \`texttemplate.ValuesProvider\`. Embedding \`gomplate.DefaultValuesProvider\` keeps the default behaviour for everything the custom provider does not handle:

\`\`\`go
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
\`\`\`

---

`,html:`<h3 id="custom-values-providers">Custom values providers</h3>
<p>Go callers can replace how fields are resolved and values converted by setting <code>Template.ValuesProvider</code> to a <code>texttemplate.ValuesProvider</code>. Embedding <code>gomplate.DefaultValuesProvider</code> keeps the default behaviour for everything the custom provider does not handle:</p>
<pre><code class="language-go">type redacting struct{ gomplate.DefaultValuesProvider }

func (p redacting) Field(receiver reflect.Value, name string) (reflect.Value, bool, error) {
	if name == &quot;password&quot; {
		return reflect.ValueOf(&quot;****&quot;), true, nil
	}
	return p.DefaultValuesProvider.Field(receiver, name)
}

out, err := gomplate.RunTemplate(env, gomplate.Template{
	Template:       &quot;{{ .db.user }}:{{ .db.password }}&quot;,
	ValuesProvider: redacting{},
})
</code></pre>
<hr>
`},{id:"base64",title:"base64",level:2,markdown:`## base64

`,html:`<h2 id="base64">base64</h2>
`},{id:"encode",title:"Encode",level:3,markdown:`### Encode

Encodes data as a Base64 string (standard Base64 encoding, [RFC4648 §4](https://tools.ietf.org/html/rfc4648#section-4)).

\`\`\`gomplate
{{ base64.Encode "hello world" }}      // aGVsbG8gd29ybGQ=
{{ "hello world" | base64.Encode }}    // aGVsbG8gd29ybGQ=
\`\`\`

`,html:`<h3 id="encode">Encode</h3>
<p>Encodes data as a Base64 string (standard Base64 encoding, <a href="https://tools.ietf.org/html/rfc4648#section-4">RFC4648 §4</a>).</p>
<pre><code class="language-gomplate">{{ base64.Encode &quot;hello world&quot; }}      // aGVsbG8gd29ybGQ=
{{ &quot;hello world&quot; | base64.Encode }}    // aGVsbG8gd29ybGQ=
</code></pre>
`},{id:"decode",title:"Decode",level:3,markdown:`### Decode

Decodes a Base64 string. Supports both standard and URL-safe encodings.

\`\`\`gomplate
{{ base64.Decode "aGVsbG8gd29ybGQ=" }}         // hello world
{{ "aGVsbG8gd29ybGQ=" | base64.Decode }}        // hello world
\`\`\`

`,html:`<h3 id="decode">Decode</h3>
<p>Decodes a Base64 string. Supports both standard and URL-safe encodings.</p>
<pre><code class="language-gomplate">{{ base64.Decode &quot;aGVsbG8gd29ybGQ=&quot; }}         // hello world
{{ &quot;aGVsbG8gd29ybGQ=&quot; | base64.Decode }}        // hello world
</code></pre>
`},{id:"decodebytes",title:"DecodeBytes",level:3,markdown:`### DecodeBytes

Decodes a Base64 string (standard, else URL-safe encoding) and returns the raw bytes instead of a string; the input is converted to a string first. Fails when the input is neither encoding.

\`\`\`gomplate
{{ base64.DecodeBytes "aGVsbG8=" | conv.ToString }}   // hello
\`\`\`

---

`,html:`<h3 id="decodebytes">DecodeBytes</h3>
<p>Decodes a Base64 string (standard, else URL-safe encoding) and returns the raw bytes instead of a string; the input is converted to a string first. Fails when the input is neither encoding.</p>
<pre><code class="language-gomplate">{{ base64.DecodeBytes &quot;aGVsbG8=&quot; | conv.ToString }}   // hello
</code></pre>
<hr>
`},{id:"collection",title:"Collection",level:2,markdown:`## Collection

`,html:`<h2 id="collection">Collection</h2>
`},{id:"dict",title:"dict",level:3,markdown:`### dict

Creates a map with string keys from key/value pairs.

\`\`\`gomplate
{{ coll.Dict "name" "Frank" "age" 42 | data.ToYAML }}
// age: 42
// name: Frank

{{ dict 1 2 3 | toJSON }}   // {"1":2,"3":""}

{{ define "T1" }}Hello {{ .thing }}!{{ end -}}
{{ template "T1" (dict "thing" "world")}}
{{ template "T1" (dict "thing" "everybody")}}
// Hello world!
// Hello everybody!
\`\`\`

`,html:`<h3 id="dict">dict</h3>
<p>Creates a map with string keys from key/value pairs.</p>
<pre><code class="language-gomplate">{{ coll.Dict &quot;name&quot; &quot;Frank&quot; &quot;age&quot; 42 | data.ToYAML }}
// age: 42
// name: Frank

{{ dict 1 2 3 | toJSON }}   // {&quot;1&quot;:2,&quot;3&quot;:&quot;&quot;}

{{ define &quot;T1&quot; }}Hello {{ .thing }}!{{ end -}}
{{ template &quot;T1&quot; (dict &quot;thing&quot; &quot;world&quot;)}}
{{ template &quot;T1&quot; (dict &quot;thing&quot; &quot;everybody&quot;)}}
// Hello world!
// Hello everybody!
</code></pre>
`},{id:"slice",title:"slice",level:3,markdown:`### slice

Creates a slice (array). Useful when ranging over variables.

\`\`\`gomplate
{{ range slice "Bart" "Lisa" "Maggie" }}Hello, {{ . }}{{ end }}
// Hello, Bart
// Hello, Lisa
// Hello, Maggie
\`\`\`

`,html:`<h3 id="slice">slice</h3>
<p>Creates a slice (array). Useful when ranging over variables.</p>
<pre><code class="language-gomplate">{{ range slice &quot;Bart&quot; &quot;Lisa&quot; &quot;Maggie&quot; }}Hello, {{ . }}{{ end }}
// Hello, Bart
// Hello, Lisa
// Hello, Maggie
</code></pre>
`},{id:"has",title:"has",level:3,markdown:`### has

Reports whether a given object has a property with the given key, or whether a slice contains the given value.

\`\`\`gomplate
{{ $l := slice "foo" "bar" "baz" }}there is {{ if has $l "bar" }}a{{else}}no{{end}} bar
// there is a bar

{{ $o := dict "foo" "bar" "baz" "qux" }}
{{ if has $o "foo" }}{{ $o.foo }}{{ else }}THERE IS NO FOO{{ end }}   // bar
\`\`\`

`,html:`<h3 id="has">has</h3>
<p>Reports whether a given object has a property with the given key, or whether a slice contains the given value.</p>
<pre><code class="language-gomplate">{{ $l := slice &quot;foo&quot; &quot;bar&quot; &quot;baz&quot; }}there is {{ if has $l &quot;bar&quot; }}a{{else}}no{{end}} bar
// there is a bar

{{ $o := dict &quot;foo&quot; &quot;bar&quot; &quot;baz&quot; &quot;qux&quot; }}
{{ if has $o &quot;foo&quot; }}{{ $o.foo }}{{ else }}THERE IS NO FOO{{ end }}   // bar
</code></pre>
`},{id:"jmespath",title:"jmespath",level:3,markdown:`### jmespath

Evaluates a [JMESPath](https://jmespath.org/) expression against an object or JSON string.

\`\`\`gomplate
{{ $data := dict "foo" 1 "bar" 2 "baz" 3 }}
{{ $data | jmespath "foo" }}   // 1

{{ $data | toJSON | jmespath "foo" }}   // 1
\`\`\`

`,html:`<h3 id="jmespath">jmespath</h3>
<p>Evaluates a <a href="https://jmespath.org/">JMESPath</a> expression against an object or JSON string.</p>
<pre><code class="language-gomplate">{{ $data := dict &quot;foo&quot; 1 &quot;bar&quot; 2 &quot;baz&quot; 3 }}
{{ $data | jmespath &quot;foo&quot; }}   // 1

{{ $data | toJSON | jmespath &quot;foo&quot; }}   // 1
</code></pre>
`},{id:"jsonpath",title:"jsonpath",level:3,markdown:`### jsonpath

Evaluates a [JSONPath](https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base) expression against an object or JSON string.

\`\`\`gomplate
{{ $data := dict "foo" 1 "bar" 2 "baz" 3 }}
{{ $data | jsonpath "$.foo" }}   // 1

{{ $data | toJSON | jsonpath "$.foo" }}   // 1
\`\`\`

`,html:`<h3 id="jsonpath">jsonpath</h3>
<p>Evaluates a <a href="https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base">JSONPath</a> expression against an object or JSON string.</p>
<pre><code class="language-gomplate">{{ $data := dict &quot;foo&quot; 1 &quot;bar&quot; 2 &quot;baz&quot; 3 }}
{{ $data | jsonpath &quot;$.foo&quot; }}   // 1

{{ $data | toJSON | jsonpath &quot;$.foo&quot; }}   // 1
</code></pre>
`},{id:"jq",title:"jq",level:3,markdown:`### jq

Filters input using the [jq query language](https://stedolan.github.io/jq/), implemented via [gojq](https://github.com/itchyny/gojq).

Returns a single value for single results, or an array for multiple results.

\`\`\`gomplate
{{ .books | jq \`[.works[]|{"title":.title,"authors":[.authors[].name],"published":.first_publish_year}][0]\` }}
// map[authors:[Lewis Carroll] published:1865 title:Alice's Adventures in Wonderland]
\`\`\`

`,html:`<h3 id="jq">jq</h3>
<p>Filters input using the <a href="https://stedolan.github.io/jq/">jq query language</a>, implemented via <a href="https://github.com/itchyny/gojq">gojq</a>.</p>
<p>Returns a single value for single results, or an array for multiple results.</p>
<pre><code class="language-gomplate">{{ .books | jq \`[.works[]|{&quot;title&quot;:.title,&quot;authors&quot;:[.authors[].name],&quot;published&quot;:.first_publish_year}][0]\` }}
// map[authors:[Lewis Carroll] published:1865 title:Alice's Adventures in Wonderland]
</code></pre>
`},{id:"keys",title:"Keys",level:3,markdown:`### Keys

Returns a list of keys from one or more maps (ordered by map position then alphabetically).

\`\`\`gomplate
{{ coll.Keys (dict "foo" 1 "bar" 2) }}   // [bar foo]
\`\`\`

`,html:`<h3 id="keys">Keys</h3>
<p>Returns a list of keys from one or more maps (ordered by map position then alphabetically).</p>
<pre><code class="language-gomplate">{{ coll.Keys (dict &quot;foo&quot; 1 &quot;bar&quot; 2) }}   // [bar foo]
</code></pre>
`},{id:"values",title:"Values",level:3,markdown:`### Values

Returns a list of values from one or more maps (ordered by map position then key alphabetically).

\`\`\`gomplate
{{ coll.Values (dict "foo" 1 "bar" 2) }}   // [2 1]
\`\`\`

`,html:`<h3 id="values">Values</h3>
<p>Returns a list of values from one or more maps (ordered by map position then key alphabetically).</p>
<pre><code class="language-gomplate">{{ coll.Values (dict &quot;foo&quot; 1 &quot;bar&quot; 2) }}   // [2 1]
</code></pre>
`},{id:"append",title:"append",level:3,markdown:`### append

Appends a value to the end of a list (produces a new list).

\`\`\`gomplate
{{ slice 1 1 2 3 | append 5 }}   // [1 1 2 3 5]
\`\`\`

`,html:`<h3 id="append">append</h3>
<p>Appends a value to the end of a list (produces a new list).</p>
<pre><code class="language-gomplate">{{ slice 1 1 2 3 | append 5 }}   // [1 1 2 3 5]
</code></pre>
`},{id:"prepend",title:"prepend",level:3,markdown:`### prepend

Prepends a value to the beginning of a list (produces a new list).

\`\`\`gomplate
{{ slice 4 3 2 1 | prepend 5 }}   // [5 4 3 2 1]
\`\`\`

`,html:`<h3 id="prepend">prepend</h3>
<p>Prepends a value to the beginning of a list (produces a new list).</p>
<pre><code class="language-gomplate">{{ slice 4 3 2 1 | prepend 5 }}   // [5 4 3 2 1]
</code></pre>
`},{id:"uniq",title:"uniq",level:3,markdown:`### uniq

Removes duplicate values from a list, without changing order (produces a new list).

\`\`\`gomplate
{{ slice 1 2 3 2 3 4 1 5 | uniq }}   // [1 2 3 4 5]
\`\`\`

`,html:`<h3 id="uniq">uniq</h3>
<p>Removes duplicate values from a list, without changing order (produces a new list).</p>
<pre><code class="language-gomplate">{{ slice 1 2 3 2 3 4 1 5 | uniq }}   // [1 2 3 4 5]
</code></pre>
`},{id:"flatten",title:"flatten",level:3,markdown:`### flatten

Flattens a nested list. Defaults to complete flattening; can be limited with \`depth\`.

\`\`\`gomplate
{{ "[[1,2],[],[3,4],[[[5],6],7]]" | jsonArray | flatten }}         // [1 2 3 4 5 6 7]
{{ coll.Flatten 2 ("[[1,2],[],[3,4],[[[5],6],7]]" | jsonArray) }}  // [1 2 3 4 [[5] 6] 7]
\`\`\`

`,html:`<h3 id="flatten">flatten</h3>
<p>Flattens a nested list. Defaults to complete flattening; can be limited with <code>depth</code>.</p>
<pre><code class="language-gomplate">{{ &quot;[[1,2],[],[3,4],[[[5],6],7]]&quot; | jsonArray | flatten }}         // [1 2 3 4 5 6 7]
{{ coll.Flatten 2 (&quot;[[1,2],[],[3,4],[[[5],6],7]]&quot; | jsonArray) }}  // [1 2 3 4 [[5] 6] 7]
</code></pre>
`},{id:"reverse",title:"reverse",level:3,markdown:`### reverse

Reverses a list (produces a new list).

\`\`\`gomplate
{{ slice 4 3 2 1 | reverse }}   // [1 2 3 4]
\`\`\`

`,html:`<h3 id="reverse">reverse</h3>
<p>Reverses a list (produces a new list).</p>
<pre><code class="language-gomplate">{{ slice 4 3 2 1 | reverse }}   // [1 2 3 4]
</code></pre>
`},{id:"sort",title:"Sort",level:3,markdown:`### Sort

Sorts a list using natural sort order. Maps and structs can be sorted by a named key.

\`\`\`gomplate
{{ slice "foo" "bar" "baz" | coll.Sort }}    // [bar baz foo]
{{ sort (slice 3 4 1 2 5) }}                 // [1 2 3 4 5]
\`\`\`

`,html:`<h3 id="sort">Sort</h3>
<p>Sorts a list using natural sort order. Maps and structs can be sorted by a named key.</p>
<pre><code class="language-gomplate">{{ slice &quot;foo&quot; &quot;bar&quot; &quot;baz&quot; | coll.Sort }}    // [bar baz foo]
{{ sort (slice 3 4 1 2 5) }}                 // [1 2 3 4 5]
</code></pre>
`},{id:"merge",title:"Merge",level:3,markdown:`### Merge

Combines multiple maps. The first map is the base; subsequent maps provide overrides (left-to-right precedence).

\`\`\`gomplate
{{ $default := dict "foo" 1 "bar" 2}}
{{ $config := dict "foo" 8 }}
{{ merge $config $default }}
// map[bar:2 foo:8]
\`\`\`

`,html:`<h3 id="merge">Merge</h3>
<p>Combines multiple maps. The first map is the base; subsequent maps provide overrides (left-to-right precedence).</p>
<pre><code class="language-gomplate">{{ $default := dict &quot;foo&quot; 1 &quot;bar&quot; 2}}
{{ $config := dict &quot;foo&quot; 8 }}
{{ merge $config $default }}
// map[bar:2 foo:8]
</code></pre>
`},{id:"pick",title:"Pick",level:3,markdown:`### Pick

Returns a new map containing only the specified keys.

\`\`\`gomplate
{{ $data := dict "foo" 1 "bar" 2 "baz" 3 }}
{{ coll.Pick "foo" "baz" $data }}   // map[baz:3 foo:1]
\`\`\`

`,html:`<h3 id="pick">Pick</h3>
<p>Returns a new map containing only the specified keys.</p>
<pre><code class="language-gomplate">{{ $data := dict &quot;foo&quot; 1 &quot;bar&quot; 2 &quot;baz&quot; 3 }}
{{ coll.Pick &quot;foo&quot; &quot;baz&quot; $data }}   // map[baz:3 foo:1]
</code></pre>
`},{id:"omit",title:"Omit",level:3,markdown:`### Omit

Returns a new map without the specified keys.

\`\`\`gomplate
{{ $data := dict "foo" 1 "bar" 2 "baz" 3 }}
{{ coll.Omit "foo" "baz" $data }}   // map[bar:2]
\`\`\`

`,html:`<h3 id="omit">Omit</h3>
<p>Returns a new map without the specified keys.</p>
<pre><code class="language-gomplate">{{ $data := dict &quot;foo&quot; 1 &quot;bar&quot; 2 &quot;baz&quot; 3 }}
{{ coll.Omit &quot;foo&quot; &quot;baz&quot; $data }}   // map[bar:2]
</code></pre>
`},{id:"coalesce",title:"Coalesce",level:3,markdown:'### Coalesce\n\nReturns the first argument that is neither nil nor empty (an empty string, list, map, or a nil pointer counts as empty; `0` and `false` do not), or nil when every argument is empty. `coll.Coalesce` and `coalesce` are the same function.\n\n```gomplate\n{{ coll.Coalesce "" nil "fallback" }}   // fallback\n{{ coalesce (slice) "" 0 }}             // 0\n```\n\n',html:`<h3 id="coalesce">Coalesce</h3>
<p>Returns the first argument that is neither nil nor empty (an empty string, list, map, or a nil pointer counts as empty; <code>0</code> and <code>false</code> do not), or nil when every argument is empty. <code>coll.Coalesce</code> and <code>coalesce</code> are the same function.</p>
<pre><code class="language-gomplate">{{ coll.Coalesce &quot;&quot; nil &quot;fallback&quot; }}   // fallback
{{ coalesce (slice) &quot;&quot; 0 }}             // 0
</code></pre>
`},{id:"first",title:"First",level:3,markdown:'### First\n\nReturns the first element of a list, the first character of a string, or the value at the lexicographically smallest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.First` and `first` are the same function.\n\n```gomplate\n{{ coll.First (slice "a" "b" "c") }}   // a\n{{ first "hello" }}                    // h\n{{ first (dict "b" 2 "a" 1) }}         // 1\n```\n\n',html:`<h3 id="first">First</h3>
<p>Returns the first element of a list, the first character of a string, or the value at the lexicographically smallest key of a <code>map[string]any</code>. Returns nil for nil input or an empty list or map, and <code>&quot;&quot;</code> for an empty string. <code>coll.First</code> and <code>first</code> are the same function.</p>
<pre><code class="language-gomplate">{{ coll.First (slice &quot;a&quot; &quot;b&quot; &quot;c&quot;) }}   // a
{{ first &quot;hello&quot; }}                    // h
{{ first (dict &quot;b&quot; 2 &quot;a&quot; 1) }}         // 1
</code></pre>
`},{id:"last",title:"Last",level:3,markdown:'### Last\n\nReturns the last element of a list, the last character of a string, or the value at the lexicographically largest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.Last` and `last` are the same function.\n\n```gomplate\n{{ coll.Last (slice "a" "b" "c") }}   // c\n{{ last "hello" }}                    // o\n```\n\n',html:`<h3 id="last">Last</h3>
<p>Returns the last element of a list, the last character of a string, or the value at the lexicographically largest key of a <code>map[string]any</code>. Returns nil for nil input or an empty list or map, and <code>&quot;&quot;</code> for an empty string. <code>coll.Last</code> and <code>last</code> are the same function.</p>
<pre><code class="language-gomplate">{{ coll.Last (slice &quot;a&quot; &quot;b&quot; &quot;c&quot;) }}   // c
{{ last &quot;hello&quot; }}                    // o
</code></pre>
`},{id:"matchlabel",title:"matchLabel",level:3,markdown:'### matchLabel\n\nReports whether the value of `key` in a labels map matches any of the patterns. Patterns are case-insensitive, may be comma-separated, use `*` as a prefix/suffix wildcard and `!` to exclude; a missing key (or a non-string value) matches only when every pattern is an exclusion.\n\n```gomplate\n{{ matchLabel (dict "env" "prod-eu") "env" "prod-*" }}   // true\n{{ matchLabel (dict "env" "dev") "env" "!dev" }}         // false\n{{ matchLabel (dict "app" "web") "env" "!dev" }}         // true\n```\n\n',html:`<h3 id="matchlabel">matchLabel</h3>
<p>Reports whether the value of <code>key</code> in a labels map matches any of the patterns. Patterns are case-insensitive, may be comma-separated, use <code>*</code> as a prefix/suffix wildcard and <code>!</code> to exclude; a missing key (or a non-string value) matches only when every pattern is an exclusion.</p>
<pre><code class="language-gomplate">{{ matchLabel (dict &quot;env&quot; &quot;prod-eu&quot;) &quot;env&quot; &quot;prod-*&quot; }}   // true
{{ matchLabel (dict &quot;env&quot; &quot;dev&quot;) &quot;env&quot; &quot;!dev&quot; }}         // false
{{ matchLabel (dict &quot;app&quot; &quot;web&quot;) &quot;env&quot; &quot;!dev&quot; }}         // true
</code></pre>
`},{id:"maptokeyval",title:"mapToKeyVal",level:3,markdown:'### mapToKeyVal\n\nFormats a map as comma-separated `key=value` pairs, in map iteration order (unordered for more than one key).\n\n```gomplate\n{{ mapToKeyVal (dict "app" "web") }}   // app=web\n```\n\n',html:`<h3 id="maptokeyval">mapToKeyVal</h3>
<p>Formats a map as comma-separated <code>key=value</code> pairs, in map iteration order (unordered for more than one key).</p>
<pre><code class="language-gomplate">{{ mapToKeyVal (dict &quot;app&quot; &quot;web&quot;) }}   // app=web
</code></pre>
`},{id:"keyvaltomap",title:"keyValToMap",level:3,markdown:'### keyValToMap\n\nParses comma-separated `key=value` pairs into a map of strings, trimming whitespace around each pair. Fails when a pair does not contain exactly one `=`.\n\n```gomplate\n{{ keyValToMap "app=web, tier=frontend" }}   // map[app:web tier:frontend]\n```\n\n',html:`<h3 id="keyvaltomap">keyValToMap</h3>
<p>Parses comma-separated <code>key=value</code> pairs into a map of strings, trimming whitespace around each pair. Fails when a pair does not contain exactly one <code>=</code>.</p>
<pre><code class="language-gomplate">{{ keyValToMap &quot;app=web, tier=frontend&quot; }}   // map[app:web tier:frontend]
</code></pre>
`},{id:"xpath",title:"xpath",level:3,markdown:`### xpath

Evaluates an XPath expression against an XML string and returns the inner text of every matching node as a list of strings. Fails when the XML cannot be parsed or the expression is invalid.

\`\`\`gomplate
{{ xpath "//item" "<list><item>a</item><item>b</item></list>" }}   // [a b]
\`\`\`

`,html:`<h3 id="xpath">xpath</h3>
<p>Evaluates an XPath expression against an XML string and returns the inner text of every matching node as a list of strings. Fails when the XML cannot be parsed or the expression is invalid.</p>
<pre><code class="language-gomplate">{{ xpath &quot;//item&quot; &quot;&lt;list&gt;&lt;item&gt;a&lt;/item&gt;&lt;item&gt;b&lt;/item&gt;&lt;/list&gt;&quot; }}   // [a b]
</code></pre>
`},{id:"xpathupdate",title:"xpathUpdate",level:3,markdown:`### xpathUpdate

Replaces the value of every matching element, attribute, or text node with escaped literal text and returns the XML. Updating an element replaces its children. The function returns an error when the input or selection is invalid or no nodes match.

\`\`\`gomplate
{{ xpathUpdate "//id" "<order><id>old</id></order>" "new" }}   // <order><id>new</id></order>
\`\`\`

---

`,html:`<h3 id="xpathupdate">xpathUpdate</h3>
<p>Replaces the value of every matching element, attribute, or text node with escaped literal text and returns the XML. Updating an element replaces its children. The function returns an error when the input or selection is invalid or no nodes match.</p>
<pre><code class="language-gomplate">{{ xpathUpdate &quot;//id&quot; &quot;&lt;order&gt;&lt;id&gt;old&lt;/id&gt;&lt;/order&gt;&quot; &quot;new&quot; }}   // &lt;order&gt;&lt;id&gt;new&lt;/id&gt;&lt;/order&gt;
</code></pre>
<hr>
`},{id:"convert",title:"Convert",level:2,markdown:`## Convert

`,html:`<h2 id="convert">Convert</h2>
`},{id:"bool",title:"bool",level:3,markdown:`### bool

Converts a true-ish string to a boolean.

\`\`\`gomplate
{{ $FOO := true }}
{{ if $FOO }}foo{{ else }}bar{{ end }}   // foo
\`\`\`

`,html:`<h3 id="bool">bool</h3>
<p>Converts a true-ish string to a boolean.</p>
<pre><code class="language-gomplate">{{ $FOO := true }}
{{ if $FOO }}foo{{ else }}bar{{ end }}   // foo
</code></pre>
`},{id:"default",title:"default",level:3,markdown:`### default

Provides a default value for empty inputs.

\`\`\`gomplate
{{ "" | default "foo" }}      // foo
{{ "bar" | default "baz" }}   // bar
\`\`\`

`,html:`<h3 id="default">default</h3>
<p>Provides a default value for empty inputs.</p>
<pre><code class="language-gomplate">{{ &quot;&quot; | default &quot;foo&quot; }}      // foo
{{ &quot;bar&quot; | default &quot;baz&quot; }}   // bar
</code></pre>
`},{id:"dict-1",title:"Dict",level:3,markdown:`### Dict

Same as [\`coll.Dict\`](#dict) — creates a map with string keys.

\`\`\`gomplate
{{ $dict := conv.Dict "name" "Frank" "age" 42 }}
{{ $dict | data.ToYAML }}
// age: 42
// name: Frank
\`\`\`

`,html:`<h3 id="dict-1">Dict</h3>
<p>Same as <a href="#dict"><code>coll.Dict</code></a> — creates a map with string keys.</p>
<pre><code class="language-gomplate">{{ $dict := conv.Dict &quot;name&quot; &quot;Frank&quot; &quot;age&quot; 42 }}
{{ $dict | data.ToYAML }}
// age: 42
// name: Frank
</code></pre>
`},{id:"slice-1",title:"slice",level:3,markdown:'### slice\n\nCreates a slice. Same as [`coll.slice`](#slice).\n\n```gomplate\n{{ range slice "Bart" "Lisa" "Maggie" }}Hello, {{ . }}{{ end }}\n```\n\n',html:`<h3 id="slice-1">slice</h3>
<p>Creates a slice. Same as <a href="#slice"><code>coll.slice</code></a>.</p>
<pre><code class="language-gomplate">{{ range slice &quot;Bart&quot; &quot;Lisa&quot; &quot;Maggie&quot; }}Hello, {{ . }}{{ end }}
</code></pre>
`},{id:"has-1",title:"has",level:3,markdown:`### has

Same as [\`coll.has\`](#has).

`,html:`<h3 id="has-1">has</h3>
<p>Same as <a href="#has"><code>coll.has</code></a>.</p>
`},{id:"join",title:"join",level:3,markdown:`### join

Concatenates array elements into a string with a separator.

\`\`\`gomplate
{{ $a := slice 1 2 3 }}{{ join $a "-" }}   // 1-2-3
\`\`\`

`,html:`<h3 id="join">join</h3>
<p>Concatenates array elements into a string with a separator.</p>
<pre><code class="language-gomplate">{{ $a := slice 1 2 3 }}{{ join $a &quot;-&quot; }}   // 1-2-3
</code></pre>
`},{id:"urlparse",title:"urlParse",level:3,markdown:`### urlParse

Parses a URL string.

\`\`\`gomplate
{{ ($u := conv.URL "https://example.com:443/foo/bar").Host }}   // example.com:443
{{ (conv.URL "https://user:supersecret@example.com").Redacted }}  // https://user:xxxxx@example.com
\`\`\`

`,html:`<h3 id="urlparse">urlParse</h3>
<p>Parses a URL string.</p>
<pre><code class="language-gomplate">{{ ($u := conv.URL &quot;https://example.com:443/foo/bar&quot;).Host }}   // example.com:443
{{ (conv.URL &quot;https://user:supersecret@example.com&quot;).Redacted }}  // https://user:xxxxx@example.com
</code></pre>
`},{id:"url",title:"URL",level:3,markdown:'### URL\n\nParses the input (converted to a string) as a URL and returns a Go `*url.URL`, whose fields such as `.Host`, `.Port`, `.Path` and `.Query` can be read. Fails when the string is not a valid URL. `urlParse` is an alias.\n\n```gomplate\n{{ (conv.URL "https://example.com:8443/path?q=1").Port }}   // 8443\n```\n\n',html:`<h3 id="url">URL</h3>
<p>Parses the input (converted to a string) as a URL and returns a Go <code>*url.URL</code>, whose fields such as <code>.Host</code>, <code>.Port</code>, <code>.Path</code> and <code>.Query</code> can be read. Fails when the string is not a valid URL. <code>urlParse</code> is an alias.</p>
<pre><code class="language-gomplate">{{ (conv.URL &quot;https://example.com:8443/path?q=1&quot;).Port }}   // 8443
</code></pre>
`},{id:"atoi",title:"Atoi",level:3,markdown:'### Atoi\n\nConverts the input to a string and parses it as a base-10 `int`, returning `0` when it is not a whole number (no whitespace, decimals or hex).\n\n```gomplate\n{{ conv.Atoi "42" }}    // 42\n{{ conv.Atoi "4.2" }}   // 0\n```\n\n',html:`<h3 id="atoi">Atoi</h3>
<p>Converts the input to a string and parses it as a base-10 <code>int</code>, returning <code>0</code> when it is not a whole number (no whitespace, decimals or hex).</p>
<pre><code class="language-gomplate">{{ conv.Atoi &quot;42&quot; }}    // 42
{{ conv.Atoi &quot;4.2&quot; }}   // 0
</code></pre>
`},{id:"parseint",title:"ParseInt",level:3,markdown:'### ParseInt\n\nParses a string as an `int64` with a given base.\n\n```gomplate\n{{ $val := conv.ParseInt "7C0" 16 32 }}   // 1984\n```\n\n',html:`<h3 id="parseint">ParseInt</h3>
<p>Parses a string as an <code>int64</code> with a given base.</p>
<pre><code class="language-gomplate">{{ $val := conv.ParseInt &quot;7C0&quot; 16 32 }}   // 1984
</code></pre>
`},{id:"parsefloat",title:"ParseFloat",level:3,markdown:'### ParseFloat\n\nParses a string as a `float64`.\n\n```gomplate\n{{ $pi := conv.ParseFloat "3.14159265359" 64 }}\n```\n\n',html:`<h3 id="parsefloat">ParseFloat</h3>
<p>Parses a string as a <code>float64</code>.</p>
<pre><code class="language-gomplate">{{ $pi := conv.ParseFloat &quot;3.14159265359&quot; 64 }}
</code></pre>
`},{id:"parseuint",title:"ParseUint",level:3,markdown:'### ParseUint\n\nParses a string as a `uint64`.\n\n```gomplate\n{{ conv.ParseUint "FFFFFFFFFFFFFFFF" 16 64 }}   // 18446744073709551615\n```\n\n',html:`<h3 id="parseuint">ParseUint</h3>
<p>Parses a string as a <code>uint64</code>.</p>
<pre><code class="language-gomplate">{{ conv.ParseUint &quot;FFFFFFFFFFFFFFFF&quot; 16 64 }}   // 18446744073709551615
</code></pre>
`},{id:"tobool",title:"ToBool",level:3,markdown:'### ToBool\n\nConverts input to a boolean. `true` values: `1`, `"t"`, `"true"`, `"yes"` (any case).\n\n```gomplate\n{{ conv.ToBool "yes" }}    // true\n{{ conv.ToBool true }}     // true\n{{ conv.ToBool false }}    // false\n{{ conv.ToBool "blah" }}   // false\n```\n\n',html:`<h3 id="tobool">ToBool</h3>
<p>Converts input to a boolean. <code>true</code> values: <code>1</code>, <code>&quot;t&quot;</code>, <code>&quot;true&quot;</code>, <code>&quot;yes&quot;</code> (any case).</p>
<pre><code class="language-gomplate">{{ conv.ToBool &quot;yes&quot; }}    // true
{{ conv.ToBool true }}     // true
{{ conv.ToBool false }}    // false
{{ conv.ToBool &quot;blah&quot; }}   // false
</code></pre>
`},{id:"tobools",title:"ToBools",level:3,markdown:`### ToBools

Converts a list of inputs to an array of booleans.

\`\`\`gomplate
{{ conv.ToBools "yes" true "0x01" }}   // [true true true]
\`\`\`

`,html:`<h3 id="tobools">ToBools</h3>
<p>Converts a list of inputs to an array of booleans.</p>
<pre><code class="language-gomplate">{{ conv.ToBools &quot;yes&quot; true &quot;0x01&quot; }}   // [true true true]
</code></pre>
`},{id:"toint64",title:"ToInt64",level:3,markdown:`### ToInt64

Converts input to an \`int64\`.

\`\`\`gomplate
{{ conv.ToInt64 "9223372036854775807" }}   // 9223372036854775807
{{ conv.ToInt64 "0x42" }}                 // 66
{{ conv.ToInt64 true }}                   // 1
\`\`\`

`,html:`<h3 id="toint64">ToInt64</h3>
<p>Converts input to an <code>int64</code>.</p>
<pre><code class="language-gomplate">{{ conv.ToInt64 &quot;9223372036854775807&quot; }}   // 9223372036854775807
{{ conv.ToInt64 &quot;0x42&quot; }}                 // 66
{{ conv.ToInt64 true }}                   // 1
</code></pre>
`},{id:"toint",title:"ToInt",level:3,markdown:'### ToInt\n\nConverts input to an `int`.\n\n```gomplate\n{{ conv.ToInt "0x42" }}   // 66\n```\n\n',html:`<h3 id="toint">ToInt</h3>
<p>Converts input to an <code>int</code>.</p>
<pre><code class="language-gomplate">{{ conv.ToInt &quot;0x42&quot; }}   // 66
</code></pre>
`},{id:"toint64s",title:"ToInt64s",level:3,markdown:'### ToInt64s\n\nConverts each argument to an `int64` (as `conv.ToInt64` does) and returns them as a list; an unconvertible value becomes `0`.\n\n```gomplate\n{{ conv.ToInt64s true 0x42 "123,456.99" "1.2345e+3" }}   // [1 66 123456 1234]\n```\n\n',html:`<h3 id="toint64s">ToInt64s</h3>
<p>Converts each argument to an <code>int64</code> (as <code>conv.ToInt64</code> does) and returns them as a list; an unconvertible value becomes <code>0</code>.</p>
<pre><code class="language-gomplate">{{ conv.ToInt64s true 0x42 &quot;123,456.99&quot; &quot;1.2345e+3&quot; }}   // [1 66 123456 1234]
</code></pre>
`},{id:"toints",title:"ToInts",level:3,markdown:'### ToInts\n\nConverts each argument to an `int` (as `conv.ToInt` does) and returns them as a list; an unconvertible value becomes `0`.\n\n```gomplate\n{{ conv.ToInts "1" 2.9 false }}   // [1 2 0]\n```\n\n',html:`<h3 id="toints">ToInts</h3>
<p>Converts each argument to an <code>int</code> (as <code>conv.ToInt</code> does) and returns them as a list; an unconvertible value becomes <code>0</code>.</p>
<pre><code class="language-gomplate">{{ conv.ToInts &quot;1&quot; 2.9 false }}   // [1 2 0]
</code></pre>
`},{id:"tofloat64",title:"ToFloat64",level:3,markdown:`### ToFloat64

Converts input to a \`float64\`.

\`\`\`gomplate
{{ conv.ToFloat64 "8.233e-1" }}   // 0.8233
{{ conv.ToFloat64 "9,000.09" }}   // 9000.09
\`\`\`

`,html:`<h3 id="tofloat64">ToFloat64</h3>
<p>Converts input to a <code>float64</code>.</p>
<pre><code class="language-gomplate">{{ conv.ToFloat64 &quot;8.233e-1&quot; }}   // 0.8233
{{ conv.ToFloat64 &quot;9,000.09&quot; }}   // 9000.09
</code></pre>
`},{id:"tofloat64s",title:"ToFloat64s",level:3,markdown:'### ToFloat64s\n\nConverts multiple inputs to an array of `float64`s.\n\n```gomplate\n{{ conv.ToFloat64s true 0x42 "123,456.99" "1.2345e+3" }}   // [1 66 123456.99 1234.5]\n```\n\n',html:`<h3 id="tofloat64s">ToFloat64s</h3>
<p>Converts multiple inputs to an array of <code>float64</code>s.</p>
<pre><code class="language-gomplate">{{ conv.ToFloat64s true 0x42 &quot;123,456.99&quot; &quot;1.2345e+3&quot; }}   // [1 66 123456.99 1234.5]
</code></pre>
`},{id:"tostring",title:"ToString",level:3,markdown:`### ToString

Converts any input to a \`string\`.

\`\`\`gomplate
{{ conv.ToString 0xFF }}             // 255
{{ dict "foo" "bar" | conv.ToString }} // map[foo:bar]
\`\`\`

`,html:`<h3 id="tostring">ToString</h3>
<p>Converts any input to a <code>string</code>.</p>
<pre><code class="language-gomplate">{{ conv.ToString 0xFF }}             // 255
{{ dict &quot;foo&quot; &quot;bar&quot; | conv.ToString }} // map[foo:bar]
</code></pre>
`},{id:"tostrings",title:"ToStrings",level:3,markdown:`### ToStrings

Converts multiple inputs to an array of \`string\`s.

\`\`\`gomplate
{{ conv.ToStrings nil 42 true 0xF (slice 1 2 3) }}   // [nil 42 true 15 [1 2 3]]
\`\`\`

---

`,html:`<h3 id="tostrings">ToStrings</h3>
<p>Converts multiple inputs to an array of <code>string</code>s.</p>
<pre><code class="language-gomplate">{{ conv.ToStrings nil 42 true 0xF (slice 1 2 3) }}   // [nil 42 true 15 [1 2 3]]
</code></pre>
<hr>
`},{id:"cryptography",title:"Cryptography",level:2,markdown:"## Cryptography\n\nEvery hash function takes one input: a string or byte slice is hashed as-is, `nil` as empty input, and anything else as its string form. The plain functions return the digest as a lower-case hexadecimal string; the `…Bytes` variants return the raw digest bytes.\n\n",html:`<h2 id="cryptography">Cryptography</h2>
<p>Every hash function takes one input: a string or byte slice is hashed as-is, <code>nil</code> as empty input, and anything else as its string form. The plain functions return the digest as a lower-case hexadecimal string; the <code>…Bytes</code> variants return the raw digest bytes.</p>
`},{id:"sha1",title:"SHA1",level:3,markdown:`### SHA1

Returns the SHA-1 digest of the input as a hexadecimal string. SHA-1 is cryptographically broken; use it only for non-security checksums.

\`\`\`gomplate
{{ crypto.SHA1 "foo" }}   // 0beec7b5ea3f0fdbc95d0dd47f3c5bc275da8a33
\`\`\`

`,html:`<h3 id="sha1">SHA1</h3>
<p>Returns the SHA-1 digest of the input as a hexadecimal string. SHA-1 is cryptographically broken; use it only for non-security checksums.</p>
<pre><code class="language-gomplate">{{ crypto.SHA1 &quot;foo&quot; }}   // 0beec7b5ea3f0fdbc95d0dd47f3c5bc275da8a33
</code></pre>
`},{id:"sha1bytes",title:"SHA1Bytes",level:3,markdown:`### SHA1Bytes

Returns the 20-byte SHA-1 digest of the input as raw bytes. SHA-1 is cryptographically broken; use it only for non-security checksums.

\`\`\`gomplate
{{ crypto.SHA1Bytes "foo" | base64.Encode }}   // C+7Hteo/D9vJXQ3UfzxbwnXaijM=
\`\`\`

`,html:`<h3 id="sha1bytes">SHA1Bytes</h3>
<p>Returns the 20-byte SHA-1 digest of the input as raw bytes. SHA-1 is cryptographically broken; use it only for non-security checksums.</p>
<pre><code class="language-gomplate">{{ crypto.SHA1Bytes &quot;foo&quot; | base64.Encode }}   // C+7Hteo/D9vJXQ3UfzxbwnXaijM=
</code></pre>
`},{id:"sha224",title:"SHA224",level:3,markdown:`### SHA224

Returns the SHA-224 digest of the input as a hexadecimal string.

\`\`\`gomplate
{{ crypto.SHA224 "foo" }}   // 0808f64e60d58979fcb676c96ec938270dea42445aeefcd3a4e6f8db
\`\`\`

`,html:`<h3 id="sha224">SHA224</h3>
<p>Returns the SHA-224 digest of the input as a hexadecimal string.</p>
<pre><code class="language-gomplate">{{ crypto.SHA224 &quot;foo&quot; }}   // 0808f64e60d58979fcb676c96ec938270dea42445aeefcd3a4e6f8db
</code></pre>
`},{id:"sha224bytes",title:"SHA224Bytes",level:3,markdown:`### SHA224Bytes

Returns the 28-byte SHA-224 digest of the input as raw bytes.

\`\`\`gomplate
{{ crypto.SHA224Bytes "foo" | base64.Encode }}
\`\`\`

`,html:`<h3 id="sha224bytes">SHA224Bytes</h3>
<p>Returns the 28-byte SHA-224 digest of the input as raw bytes.</p>
<pre><code class="language-gomplate">{{ crypto.SHA224Bytes &quot;foo&quot; | base64.Encode }}
</code></pre>
`},{id:"sha256",title:"SHA256",level:3,markdown:`### SHA256

Returns the SHA-256 digest of the input as a hexadecimal string.

\`\`\`gomplate
{{ crypto.SHA256 "foo" }}   // 2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae
\`\`\`

`,html:`<h3 id="sha256">SHA256</h3>
<p>Returns the SHA-256 digest of the input as a hexadecimal string.</p>
<pre><code class="language-gomplate">{{ crypto.SHA256 &quot;foo&quot; }}   // 2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae
</code></pre>
`},{id:"sha256bytes",title:"SHA256Bytes",level:3,markdown:`### SHA256Bytes

Returns the 32-byte SHA-256 digest of the input as raw bytes.

\`\`\`gomplate
{{ crypto.SHA256Bytes "foo" | len }}   // 32
\`\`\`

`,html:`<h3 id="sha256bytes">SHA256Bytes</h3>
<p>Returns the 32-byte SHA-256 digest of the input as raw bytes.</p>
<pre><code class="language-gomplate">{{ crypto.SHA256Bytes &quot;foo&quot; | len }}   // 32
</code></pre>
`},{id:"sha384",title:"SHA384",level:3,markdown:`### SHA384

Returns the SHA-384 digest of the input as a hexadecimal string.

\`\`\`gomplate
{{ crypto.SHA384 "foo" }}   // 98c11ffdfdd540676b1a137cb1a22b2a70350c9a44171d6b1180c6be5cbb2ee3f79d532c8a1dd9ef2e8e08e752a3babb
\`\`\`

`,html:`<h3 id="sha384">SHA384</h3>
<p>Returns the SHA-384 digest of the input as a hexadecimal string.</p>
<pre><code class="language-gomplate">{{ crypto.SHA384 &quot;foo&quot; }}   // 98c11ffdfdd540676b1a137cb1a22b2a70350c9a44171d6b1180c6be5cbb2ee3f79d532c8a1dd9ef2e8e08e752a3babb
</code></pre>
`},{id:"sha384bytes",title:"SHA384Bytes",level:3,markdown:`### SHA384Bytes

Returns the 48-byte SHA-384 digest of the input as raw bytes.

\`\`\`gomplate
{{ crypto.SHA384Bytes "foo" | base64.Encode }}
\`\`\`

`,html:`<h3 id="sha384bytes">SHA384Bytes</h3>
<p>Returns the 48-byte SHA-384 digest of the input as raw bytes.</p>
<pre><code class="language-gomplate">{{ crypto.SHA384Bytes &quot;foo&quot; | base64.Encode }}
</code></pre>
`},{id:"sha512",title:"SHA512",level:3,markdown:`### SHA512

Returns the SHA-512 digest of the input as a hexadecimal string.

\`\`\`gomplate
{{ crypto.SHA512 "foo" }}   // f7fbba6e0636f890e56fbbf3283e524c6fa3204ae298382d624741d0dc6638326e282c41be5e4254d8820772c5518a2c5a8c0c7f7eda19594a7eb539453e1ed7
\`\`\`

`,html:`<h3 id="sha512">SHA512</h3>
<p>Returns the SHA-512 digest of the input as a hexadecimal string.</p>
<pre><code class="language-gomplate">{{ crypto.SHA512 &quot;foo&quot; }}   // f7fbba6e0636f890e56fbbf3283e524c6fa3204ae298382d624741d0dc6638326e282c41be5e4254d8820772c5518a2c5a8c0c7f7eda19594a7eb539453e1ed7
</code></pre>
`},{id:"sha512bytes",title:"SHA512Bytes",level:3,markdown:`### SHA512Bytes

Returns the 64-byte SHA-512 digest of the input as raw bytes.

\`\`\`gomplate
{{ crypto.SHA512Bytes "foo" | base64.Encode }}
\`\`\`

`,html:`<h3 id="sha512bytes">SHA512Bytes</h3>
<p>Returns the 64-byte SHA-512 digest of the input as raw bytes.</p>
<pre><code class="language-gomplate">{{ crypto.SHA512Bytes &quot;foo&quot; | base64.Encode }}
</code></pre>
`},{id:"sha512_224",title:"SHA512_224",level:3,markdown:`### SHA512_224

Returns the SHA-512/224 digest (SHA-512 truncated to 224 bits) of the input as a hexadecimal string.

\`\`\`gomplate
{{ crypto.SHA512_224 "foo" }}   // d68f258d37d670cfc1ec1001a0394784233f88f056994f9a7e5e99be
\`\`\`

`,html:`<h3 id="sha512_224">SHA512_224</h3>
<p>Returns the SHA-512/224 digest (SHA-512 truncated to 224 bits) of the input as a hexadecimal string.</p>
<pre><code class="language-gomplate">{{ crypto.SHA512_224 &quot;foo&quot; }}   // d68f258d37d670cfc1ec1001a0394784233f88f056994f9a7e5e99be
</code></pre>
`},{id:"sha512_224bytes",title:"SHA512_224Bytes",level:3,markdown:`### SHA512_224Bytes

Returns the 28-byte SHA-512/224 digest of the input as raw bytes.

\`\`\`gomplate
{{ crypto.SHA512_224Bytes "foo" | base64.Encode }}
\`\`\`

`,html:`<h3 id="sha512_224bytes">SHA512_224Bytes</h3>
<p>Returns the 28-byte SHA-512/224 digest of the input as raw bytes.</p>
<pre><code class="language-gomplate">{{ crypto.SHA512_224Bytes &quot;foo&quot; | base64.Encode }}
</code></pre>
`},{id:"sha512_256",title:"SHA512_256",level:3,markdown:`### SHA512_256

Returns the SHA-512/256 digest (SHA-512 truncated to 256 bits) of the input as a hexadecimal string.

\`\`\`gomplate
{{ crypto.SHA512_256 "foo" }}   // d58042e6aa5a335e03ad576c6a9e43b41591bfd2077f72dec9df7930e492055d
\`\`\`

`,html:`<h3 id="sha512_256">SHA512_256</h3>
<p>Returns the SHA-512/256 digest (SHA-512 truncated to 256 bits) of the input as a hexadecimal string.</p>
<pre><code class="language-gomplate">{{ crypto.SHA512_256 &quot;foo&quot; }}   // d58042e6aa5a335e03ad576c6a9e43b41591bfd2077f72dec9df7930e492055d
</code></pre>
`},{id:"sha512_256bytes",title:"SHA512_256Bytes",level:3,markdown:`### SHA512_256Bytes

Returns the 32-byte SHA-512/256 digest of the input as raw bytes.

\`\`\`gomplate
{{ crypto.SHA512_256Bytes "foo" | base64.Encode }}
\`\`\`

---

`,html:`<h3 id="sha512_256bytes">SHA512_256Bytes</h3>
<p>Returns the 32-byte SHA-512/256 digest of the input as raw bytes.</p>
<pre><code class="language-gomplate">{{ crypto.SHA512_256Bytes &quot;foo&quot; | base64.Encode }}
</code></pre>
<hr>
`},{id:"data",title:"Data",level:2,markdown:`## Data

`,html:`<h2 id="data">Data</h2>
`},{id:"json",title:"json",level:3,markdown:`### json

Converts a JSON string into an object.

\`\`\`gomplate
{{ ('{"hello":"world"}' | json).hello }}   // world
\`\`\`

`,html:`<h3 id="json">json</h3>
<p>Converts a JSON string into an object.</p>
<pre><code class="language-gomplate">{{ ('{&quot;hello&quot;:&quot;world&quot;}' | json).hello }}   // world
</code></pre>
`},{id:"jsonarray",title:"jsonArray",level:3,markdown:`### jsonArray

Converts a JSON string into a slice. Only works for JSON Arrays.

\`\`\`gomplate
{{ ('[ "you", "world" ]' | jsonArray) 1 }}   // world
\`\`\`

`,html:`<h3 id="jsonarray">jsonArray</h3>
<p>Converts a JSON string into a slice. Only works for JSON Arrays.</p>
<pre><code class="language-gomplate">{{ ('[ &quot;you&quot;, &quot;world&quot; ]' | jsonArray) 1 }}   // world
</code></pre>
`},{id:"yaml",title:"yaml",level:3,markdown:`### yaml

Converts a YAML string into an object.

\`\`\`gomplate
{{ $FOO := "hello: world" }}
Hello {{ (yaml $FOO).hello }}   // Hello world
\`\`\`

`,html:`<h3 id="yaml">yaml</h3>
<p>Converts a YAML string into an object.</p>
<pre><code class="language-gomplate">{{ $FOO := &quot;hello: world&quot; }}
Hello {{ (yaml $FOO).hello }}   // Hello world
</code></pre>
`},{id:"yamlarray",title:"yamlArray",level:3,markdown:`### yamlArray

Converts a YAML string into a slice.

\`\`\`gomplate
{{ $FOO := "- hello\\n- world" }}
{{ (yamlArray $FOO) 0 }}   // hello
\`\`\`

`,html:`<h3 id="yamlarray">yamlArray</h3>
<p>Converts a YAML string into a slice.</p>
<pre><code class="language-gomplate">{{ $FOO := &quot;- hello\\n- world&quot; }}
{{ (yamlArray $FOO) 0 }}   // hello
</code></pre>
`},{id:"toml",title:"toml",level:3,markdown:`### toml

Converts a TOML document into an object.

\`\`\`gomplate
{{ $t := \`[data]
hello = "world"\` }}
Hello {{ (toml $t).data.hello }}   // Hello world
\`\`\`

`,html:`<h3 id="toml">toml</h3>
<p>Converts a TOML document into an object.</p>
<pre><code class="language-gomplate">{{ $t := \`[data]
hello = &quot;world&quot;\` }}
Hello {{ (toml $t).data.hello }}   // Hello world
</code></pre>
`},{id:"csv",title:"csv",level:3,markdown:`### csv

Converts a CSV-format string into a 2-dimensional string array.

\`\`\`gomplate
{{ $c := \`C,32
Go,25
COBOL,357\` }}
{{ range ($c | csv) }}
{{ index . 0 }} has {{ index . 1 }} keywords.
{{ end }}
// C has 32 keywords.
// Go has 25 keywords.
// COBOL has 357 keywords.
\`\`\`

`,html:`<h3 id="csv">csv</h3>
<p>Converts a CSV-format string into a 2-dimensional string array.</p>
<pre><code class="language-gomplate">{{ $c := \`C,32
Go,25
COBOL,357\` }}
{{ range ($c | csv) }}
{{ index . 0 }} has {{ index . 1 }} keywords.
{{ end }}
// C has 32 keywords.
// Go has 25 keywords.
// COBOL has 357 keywords.
</code></pre>
`},{id:"csvbyrow",title:"csvByRow",level:3,markdown:`### csvByRow

Converts a CSV-format string into a slice of maps.

\`\`\`gomplate
{{ $c := \`lang,keywords
C,32
Go,25\` }}
{{ range ($c | csvByRow) }}
{{ .lang }} has {{ .keywords }} keywords.
{{ end }}
\`\`\`

`,html:`<h3 id="csvbyrow">csvByRow</h3>
<p>Converts a CSV-format string into a slice of maps.</p>
<pre><code class="language-gomplate">{{ $c := \`lang,keywords
C,32
Go,25\` }}
{{ range ($c | csvByRow) }}
{{ .lang }} has {{ .keywords }} keywords.
{{ end }}
</code></pre>
`},{id:"csvbycolumn",title:"csvByColumn",level:3,markdown:'### csvByColumn\n\nLike `csvByRow`, but returns a columnar map.\n\n```gomplate\n{{ $langs := ($c | csvByColumn ";" "lang,keywords").lang }}\n```\n\n',html:`<h3 id="csvbycolumn">csvByColumn</h3>
<p>Like <code>csvByRow</code>, but returns a columnar map.</p>
<pre><code class="language-gomplate">{{ $langs := ($c | csvByColumn &quot;;&quot; &quot;lang,keywords&quot;).lang }}
</code></pre>
`},{id:"tojson",title:"toJSON",level:3,markdown:'### toJSON\n\nConverts an object to a JSON document.\n\n```gomplate\n{{ (`{"foo":{"hello":"world"}}` | json).foo | toJSON }}   // {"hello":"world"}\n```\n\n',html:`<h3 id="tojson">toJSON</h3>
<p>Converts an object to a JSON document.</p>
<pre><code class="language-gomplate">{{ (\`{&quot;foo&quot;:{&quot;hello&quot;:&quot;world&quot;}}\` | json).foo | toJSON }}   // {&quot;hello&quot;:&quot;world&quot;}
</code></pre>
`},{id:"tojsonpretty",title:"toJSONPretty",level:3,markdown:`### toJSONPretty

Converts an object to a pretty-printed JSON document.

\`\`\`gomplate
{{ \`{"hello":"world"}\` | data.JSON | data.ToJSONPretty "  " }}
// {
//   "hello": "world"
// }
\`\`\`

`,html:`<h3 id="tojsonpretty">toJSONPretty</h3>
<p>Converts an object to a pretty-printed JSON document.</p>
<pre><code class="language-gomplate">{{ \`{&quot;hello&quot;:&quot;world&quot;}\` | data.JSON | data.ToJSONPretty &quot;  &quot; }}
// {
//   &quot;hello&quot;: &quot;world&quot;
// }
</code></pre>
`},{id:"toyaml",title:"toYAML",level:3,markdown:'### toYAML\n\nConverts an object to a YAML document.\n\n```gomplate\n{{ (`{"foo":{"hello":"world"}}` | data.JSON).foo | data.ToYAML }}   // hello: world\n```\n\n',html:`<h3 id="toyaml">toYAML</h3>
<p>Converts an object to a YAML document.</p>
<pre><code class="language-gomplate">{{ (\`{&quot;foo&quot;:{&quot;hello&quot;:&quot;world&quot;}}\` | data.JSON).foo | data.ToYAML }}   // hello: world
</code></pre>
`},{id:"totoml",title:"toTOML",level:3,markdown:'### toTOML\n\nConverts an object to a TOML document.\n\n```gomplate\n{{ `{"foo":"bar"}` | data.JSON | data.ToTOML }}   // foo = "bar"\n```\n\n',html:`<h3 id="totoml">toTOML</h3>
<p>Converts an object to a TOML document.</p>
<pre><code class="language-gomplate">{{ \`{&quot;foo&quot;:&quot;bar&quot;}\` | data.JSON | data.ToTOML }}   // foo = &quot;bar&quot;
</code></pre>
`},{id:"tocsv",title:"toCSV",level:3,markdown:`### toCSV

Converts a \`[][]string\` to a CSV document.

\`\`\`gomplate
{{ $rows := (jsonArray \`[["first","second"],["1","2"],["3","4"]]\`) -}}
{{ data.ToCSV ";" $rows }}
\`\`\`

---

`,html:`<h3 id="tocsv">toCSV</h3>
<p>Converts a <code>[][]string</code> to a CSV document.</p>
<pre><code class="language-gomplate">{{ $rows := (jsonArray \`[[&quot;first&quot;,&quot;second&quot;],[&quot;1&quot;,&quot;2&quot;],[&quot;3&quot;,&quot;4&quot;]]\`) -}}
{{ data.ToCSV &quot;;&quot; $rows }}
</code></pre>
<hr>
`},{id:"filepath",title:"filepath",level:2,markdown:`## filepath

`,html:`<h2 id="filepath">filepath</h2>
`},{id:"base",title:"Base",level:3,markdown:`### Base

Returns the last element of path.

\`\`\`gomplate
{{ filepath.Base "/tmp/foo" }}   // foo
\`\`\`

`,html:`<h3 id="base">Base</h3>
<p>Returns the last element of path.</p>
<pre><code class="language-gomplate">{{ filepath.Base &quot;/tmp/foo&quot; }}   // foo
</code></pre>
`},{id:"clean",title:"Clean",level:3,markdown:`### Clean

Returns the shortest equivalent path by lexical processing.

\`\`\`gomplate
{{ filepath.Clean "/tmp//foo/../" }}   // /tmp
\`\`\`

`,html:`<h3 id="clean">Clean</h3>
<p>Returns the shortest equivalent path by lexical processing.</p>
<pre><code class="language-gomplate">{{ filepath.Clean &quot;/tmp//foo/../&quot; }}   // /tmp
</code></pre>
`},{id:"dir",title:"Dir",level:3,markdown:`### Dir

Returns all but the last element of path.

\`\`\`gomplate
{{ filepath.Dir "/tmp/foo" }}   // /tmp
\`\`\`

`,html:`<h3 id="dir">Dir</h3>
<p>Returns all but the last element of path.</p>
<pre><code class="language-gomplate">{{ filepath.Dir &quot;/tmp/foo&quot; }}   // /tmp
</code></pre>
`},{id:"ext",title:"Ext",level:3,markdown:`### Ext

Returns the file name extension.

\`\`\`gomplate
{{ filepath.Ext "/tmp/foo.csv" }}   // .csv
\`\`\`

`,html:`<h3 id="ext">Ext</h3>
<p>Returns the file name extension.</p>
<pre><code class="language-gomplate">{{ filepath.Ext &quot;/tmp/foo.csv&quot; }}   // .csv
</code></pre>
`},{id:"isabs",title:"IsAbs",level:3,markdown:`### IsAbs

Reports whether the path is absolute.

\`\`\`gomplate
{{ filepath.IsAbs "/tmp/foo.csv" }}   // true
\`\`\`

`,html:`<h3 id="isabs">IsAbs</h3>
<p>Reports whether the path is absolute.</p>
<pre><code class="language-gomplate">{{ filepath.IsAbs &quot;/tmp/foo.csv&quot; }}   // true
</code></pre>
`},{id:"join-1",title:"Join",level:3,markdown:`### Join

Joins path elements into a single path.

\`\`\`gomplate
{{ filepath.Join "/tmp" "foo" "bar" }}   // /tmp/foo/bar
\`\`\`

`,html:`<h3 id="join-1">Join</h3>
<p>Joins path elements into a single path.</p>
<pre><code class="language-gomplate">{{ filepath.Join &quot;/tmp&quot; &quot;foo&quot; &quot;bar&quot; }}   // /tmp/foo/bar
</code></pre>
`},{id:"match",title:"Match",level:3,markdown:`### Match

Reports whether name matches the shell file name pattern.

\`\`\`gomplate
{{ filepath.Match "*.csv" "foo.csv" }}   // true
\`\`\`

`,html:`<h3 id="match">Match</h3>
<p>Reports whether name matches the shell file name pattern.</p>
<pre><code class="language-gomplate">{{ filepath.Match &quot;*.csv&quot; &quot;foo.csv&quot; }}   // true
</code></pre>
`},{id:"rel",title:"Rel",level:3,markdown:`### Rel

Returns a relative path from basepath to targetpath.

\`\`\`gomplate
{{ filepath.Rel "/a" "/a/b/c" }}   // b/c
\`\`\`

`,html:`<h3 id="rel">Rel</h3>
<p>Returns a relative path from basepath to targetpath.</p>
<pre><code class="language-gomplate">{{ filepath.Rel &quot;/a&quot; &quot;/a/b/c&quot; }}   // b/c
</code></pre>
`},{id:"split",title:"Split",level:3,markdown:`### Split

Splits path into directory and file name.

\`\`\`gomplate
{{ $p := filepath.Split "/tmp/foo" }}{{ index $p 0 }} / {{ index $p 1 }}
// /tmp/ / foo
\`\`\`

`,html:`<h3 id="split">Split</h3>
<p>Splits path into directory and file name.</p>
<pre><code class="language-gomplate">{{ $p := filepath.Split &quot;/tmp/foo&quot; }}{{ index $p 0 }} / {{ index $p 1 }}
// /tmp/ / foo
</code></pre>
`},{id:"toslash",title:"ToSlash",level:3,markdown:'### ToSlash\n\nReturns the path with each OS-specific separator replaced by `/`. On Unix, where the separator already is `/`, the path is returned unchanged.\n\n```gomplate\n{{ filepath.ToSlash "/foo/bar" }}   // /foo/bar   (C:\\foo\\bar → C:/foo/bar on Windows)\n```\n\n',html:`<h3 id="toslash">ToSlash</h3>
<p>Returns the path with each OS-specific separator replaced by <code>/</code>. On Unix, where the separator already is <code>/</code>, the path is returned unchanged.</p>
<pre><code class="language-gomplate">{{ filepath.ToSlash &quot;/foo/bar&quot; }}   // /foo/bar   (C:\\foo\\bar → C:/foo/bar on Windows)
</code></pre>
`},{id:"fromslash",title:"FromSlash",level:3,markdown:'### FromSlash\n\nReturns the path with each `/` replaced by the OS-specific separator. On Unix, where the separator already is `/`, the path is returned unchanged.\n\n```gomplate\n{{ filepath.FromSlash "/foo/bar" }}   // /foo/bar   (\\foo\\bar on Windows)\n```\n\n',html:`<h3 id="fromslash">FromSlash</h3>
<p>Returns the path with each <code>/</code> replaced by the OS-specific separator. On Unix, where the separator already is <code>/</code>, the path is returned unchanged.</p>
<pre><code class="language-gomplate">{{ filepath.FromSlash &quot;/foo/bar&quot; }}   // /foo/bar   (\\foo\\bar on Windows)
</code></pre>
`},{id:"volumename",title:"VolumeName",level:3,markdown:`### VolumeName

Returns the leading volume name (Windows).

\`\`\`gomplate
{{ filepath.VolumeName "C:/foo/bar" }}   // C:
\`\`\`

---

`,html:`<h3 id="volumename">VolumeName</h3>
<p>Returns the leading volume name (Windows).</p>
<pre><code class="language-gomplate">{{ filepath.VolumeName &quot;C:/foo/bar&quot; }}   // C:
</code></pre>
<hr>
`},{id:"math",title:"math",level:2,markdown:`## math

`,html:`<h2 id="math">math</h2>
`},{id:"abs",title:"Abs",level:3,markdown:`### Abs

Returns the absolute value.

\`\`\`gomplate
{{ math.Abs -3.5 }}   // 3.5
{{ math.Abs -42 }}    // 42
\`\`\`

`,html:`<h3 id="abs">Abs</h3>
<p>Returns the absolute value.</p>
<pre><code class="language-gomplate">{{ math.Abs -3.5 }}   // 3.5
{{ math.Abs -42 }}    // 42
</code></pre>
`},{id:"add",title:"Add",level:3,markdown:`### Add

Adds all given operands.

\`\`\`gomplate
{{ math.Add 1 2 3 4 }}     // 10
{{ math.Add 1.5 2 3 }}     // 6.5
\`\`\`

`,html:`<h3 id="add">Add</h3>
<p>Adds all given operands.</p>
<pre><code class="language-gomplate">{{ math.Add 1 2 3 4 }}     // 10
{{ math.Add 1.5 2 3 }}     // 6.5
</code></pre>
`},{id:"ceil",title:"Ceil",level:3,markdown:`### Ceil

Returns the least integer ≥ the given value.

\`\`\`gomplate
{{ math.Ceil 5.1 }}   // 6
{{ math.Ceil 42 }}    // 42
\`\`\`

`,html:`<h3 id="ceil">Ceil</h3>
<p>Returns the least integer ≥ the given value.</p>
<pre><code class="language-gomplate">{{ math.Ceil 5.1 }}   // 6
{{ math.Ceil 42 }}    // 42
</code></pre>
`},{id:"div",title:"Div",level:3,markdown:`### Div

Divides the first number by the second (result is \`float64\`).

\`\`\`gomplate
{{ math.Div 8 2 }}   // 4
{{ math.Div 3 2 }}   // 1.5
\`\`\`

`,html:`<h3 id="div">Div</h3>
<p>Divides the first number by the second (result is <code>float64</code>).</p>
<pre><code class="language-gomplate">{{ math.Div 8 2 }}   // 4
{{ math.Div 3 2 }}   // 1.5
</code></pre>
`},{id:"floor",title:"Floor",level:3,markdown:`### Floor

Returns the greatest integer ≤ the given value.

\`\`\`gomplate
{{ math.Floor 5.1 }}   // 4
{{ math.Floor 42 }}    // 42
\`\`\`

`,html:`<h3 id="floor">Floor</h3>
<p>Returns the greatest integer ≤ the given value.</p>
<pre><code class="language-gomplate">{{ math.Floor 5.1 }}   // 4
{{ math.Floor 42 }}    // 42
</code></pre>
`},{id:"isfloat",title:"IsFloat",level:3,markdown:`### IsFloat

Returns whether the given number is a floating-point literal.

\`\`\`gomplate
{{ math.IsFloat 1.0 }}    // true
{{ math.IsFloat 42 }}     // false
\`\`\`

`,html:`<h3 id="isfloat">IsFloat</h3>
<p>Returns whether the given number is a floating-point literal.</p>
<pre><code class="language-gomplate">{{ math.IsFloat 1.0 }}    // true
{{ math.IsFloat 42 }}     // false
</code></pre>
`},{id:"isint",title:"IsInt",level:3,markdown:`### IsInt

Returns whether the given number is an integer.

\`\`\`gomplate
{{ math.IsInt 42 }}     // true
{{ math.IsInt 3.14 }}   // false
\`\`\`

`,html:`<h3 id="isint">IsInt</h3>
<p>Returns whether the given number is an integer.</p>
<pre><code class="language-gomplate">{{ math.IsInt 42 }}     // true
{{ math.IsInt 3.14 }}   // false
</code></pre>
`},{id:"isnum",title:"IsNum",level:3,markdown:`### IsNum

Returns whether the given input is a number.

\`\`\`gomplate
{{ math.IsNum "foo" }}       // false
{{ math.IsNum 0xDeadBeef }}  // true
\`\`\`

`,html:`<h3 id="isnum">IsNum</h3>
<p>Returns whether the given input is a number.</p>
<pre><code class="language-gomplate">{{ math.IsNum &quot;foo&quot; }}       // false
{{ math.IsNum 0xDeadBeef }}  // true
</code></pre>
`},{id:"max",title:"Max",level:3,markdown:`### Max

Returns the largest number provided.

\`\`\`gomplate
{{ math.Max 0 8.0 4.5 "-1.5e-11" }}   // 8
\`\`\`

`,html:`<h3 id="max">Max</h3>
<p>Returns the largest number provided.</p>
<pre><code class="language-gomplate">{{ math.Max 0 8.0 4.5 &quot;-1.5e-11&quot; }}   // 8
</code></pre>
`},{id:"min",title:"Min",level:3,markdown:`### Min

Returns the smallest number provided.

\`\`\`gomplate
{{ math.Min 0 8 4.5 "-1.5e-11" }}   // -1.5e-11
\`\`\`

`,html:`<h3 id="min">Min</h3>
<p>Returns the smallest number provided.</p>
<pre><code class="language-gomplate">{{ math.Min 0 8 4.5 &quot;-1.5e-11&quot; }}   // -1.5e-11
</code></pre>
`},{id:"mul",title:"Mul",level:3,markdown:`### Mul

Multiplies all given operands.

\`\`\`gomplate
{{ math.Mul 8 8 2 }}   // 128
\`\`\`

`,html:`<h3 id="mul">Mul</h3>
<p>Multiplies all given operands.</p>
<pre><code class="language-gomplate">{{ math.Mul 8 8 2 }}   // 128
</code></pre>
`},{id:"pow",title:"Pow",level:3,markdown:`### Pow

Calculates an exponent.

\`\`\`gomplate
{{ math.Pow 10 2 }}    // 100
{{ math.Pow 2 32 }}    // 4294967296
{{ math.Pow 1.5 2 }}   // 2.25
\`\`\`

`,html:`<h3 id="pow">Pow</h3>
<p>Calculates an exponent.</p>
<pre><code class="language-gomplate">{{ math.Pow 10 2 }}    // 100
{{ math.Pow 2 32 }}    // 4294967296
{{ math.Pow 1.5 2 }}   // 2.25
</code></pre>
`},{id:"rem",title:"Rem",level:3,markdown:`### Rem

Returns the remainder from integer division.

\`\`\`gomplate
{{ math.Rem 5 3 }}    // 2
{{ math.Rem -5 3 }}   // -2
\`\`\`

`,html:`<h3 id="rem">Rem</h3>
<p>Returns the remainder from integer division.</p>
<pre><code class="language-gomplate">{{ math.Rem 5 3 }}    // 2
{{ math.Rem -5 3 }}   // -2
</code></pre>
`},{id:"round",title:"Round",level:3,markdown:`### Round

Returns the nearest integer, rounding half away from zero.

\`\`\`gomplate
{{ math.Round 5.1 }}    // 5
{{ math.Round 42.9 }}   // 43
{{ math.Round 6.5 }}    // 7
\`\`\`

`,html:`<h3 id="round">Round</h3>
<p>Returns the nearest integer, rounding half away from zero.</p>
<pre><code class="language-gomplate">{{ math.Round 5.1 }}    // 5
{{ math.Round 42.9 }}   // 43
{{ math.Round 6.5 }}    // 7
</code></pre>
`},{id:"seq",title:"Seq",level:3,markdown:'### Seq\n\nReturns a sequence from `start` to `end` in steps of `step`.\n\n```gomplate\n{{ range (math.Seq 5) }}{{.}} {{end}}                   // 1 2 3 4 5\n{{ conv.Join (math.Seq 10 -3 2) ", " }}                 // 10, 8, 6, 4, 2, 0, -2\n```\n\n',html:`<h3 id="seq">Seq</h3>
<p>Returns a sequence from <code>start</code> to <code>end</code> in steps of <code>step</code>.</p>
<pre><code class="language-gomplate">{{ range (math.Seq 5) }}{{.}} {{end}}                   // 1 2 3 4 5
{{ conv.Join (math.Seq 10 -3 2) &quot;, &quot; }}                 // 10, 8, 6, 4, 2, 0, -2
</code></pre>
`},{id:"sub",title:"Sub",level:3,markdown:`### Sub

Subtracts the second from the first operand.

\`\`\`gomplate
{{ math.Sub 3 1 }}   // 2
\`\`\`

---

`,html:`<h3 id="sub">Sub</h3>
<p>Subtracts the second from the first operand.</p>
<pre><code class="language-gomplate">{{ math.Sub 3 1 }}   // 2
</code></pre>
<hr>
`},{id:"path",title:"Path",level:2,markdown:`## Path

`,html:`<h2 id="path">Path</h2>
`},{id:"base-1",title:"Base",level:3,markdown:`### Base

Returns the last element of path.

\`\`\`gomplate
{{ path.Base "/tmp/foo" }}   // foo
\`\`\`

`,html:`<h3 id="base-1">Base</h3>
<p>Returns the last element of path.</p>
<pre><code class="language-gomplate">{{ path.Base &quot;/tmp/foo&quot; }}   // foo
</code></pre>
`},{id:"clean-1",title:"Clean",level:3,markdown:`### Clean

Returns the shortest equivalent path.

\`\`\`gomplate
{{ path.Clean "/tmp//foo/../" }}   // /tmp
\`\`\`

`,html:`<h3 id="clean-1">Clean</h3>
<p>Returns the shortest equivalent path.</p>
<pre><code class="language-gomplate">{{ path.Clean &quot;/tmp//foo/../&quot; }}   // /tmp
</code></pre>
`},{id:"dir-1",title:"Dir",level:3,markdown:`### Dir

Returns the directory component of path.

\`\`\`gomplate
{{ path.Dir "/tmp/foo" }}   // /tmp
\`\`\`

`,html:`<h3 id="dir-1">Dir</h3>
<p>Returns the directory component of path.</p>
<pre><code class="language-gomplate">{{ path.Dir &quot;/tmp/foo&quot; }}   // /tmp
</code></pre>
`},{id:"ext-1",title:"Ext",level:3,markdown:`### Ext

Returns the file name extension.

\`\`\`gomplate
{{ path.Ext "/tmp/foo.csv" }}   // .csv
\`\`\`

`,html:`<h3 id="ext-1">Ext</h3>
<p>Returns the file name extension.</p>
<pre><code class="language-gomplate">{{ path.Ext &quot;/tmp/foo.csv&quot; }}   // .csv
</code></pre>
`},{id:"isabs-1",title:"IsAbs",level:3,markdown:`### IsAbs

Reports whether the path is absolute.

\`\`\`gomplate
{{ path.IsAbs "/tmp/foo.csv" }}    // true
{{ path.IsAbs "../foo.csv" }}      // false
\`\`\`

`,html:`<h3 id="isabs-1">IsAbs</h3>
<p>Reports whether the path is absolute.</p>
<pre><code class="language-gomplate">{{ path.IsAbs &quot;/tmp/foo.csv&quot; }}    // true
{{ path.IsAbs &quot;../foo.csv&quot; }}      // false
</code></pre>
`},{id:"join-2",title:"Join",level:3,markdown:`### Join

Joins path elements.

\`\`\`gomplate
{{ path.Join "/tmp" "foo" "bar" }}   // /tmp/foo/bar
\`\`\`

`,html:`<h3 id="join-2">Join</h3>
<p>Joins path elements.</p>
<pre><code class="language-gomplate">{{ path.Join &quot;/tmp&quot; &quot;foo&quot; &quot;bar&quot; }}   // /tmp/foo/bar
</code></pre>
`},{id:"match-1",title:"Match",level:3,markdown:`### Match

Reports whether name matches the shell file name pattern.

\`\`\`gomplate
{{ path.Match "*.csv" "foo.csv" }}   // true
\`\`\`

`,html:`<h3 id="match-1">Match</h3>
<p>Reports whether name matches the shell file name pattern.</p>
<pre><code class="language-gomplate">{{ path.Match &quot;*.csv&quot; &quot;foo.csv&quot; }}   // true
</code></pre>
`},{id:"split-1",title:"Split",level:3,markdown:`### Split

Splits path into directory and file name.

\`\`\`gomplate
{{ index (path.Split "/tmp/foo") 0 }}   // /tmp/
\`\`\`

---

`,html:`<h3 id="split-1">Split</h3>
<p>Splits path into directory and file name.</p>
<pre><code class="language-gomplate">{{ index (path.Split &quot;/tmp/foo&quot;) 0 }}   // /tmp/
</code></pre>
<hr>
`},{id:"random",title:"Random",level:2,markdown:`## Random

`,html:`<h2 id="random">Random</h2>
`},{id:"ascii",title:"ASCII",level:3,markdown:`### ASCII

Generates a random string from the printable 7-bit ASCII set.

\`\`\`gomplate
{{ random.ASCII 8 }}   // _woJ%D&K
\`\`\`

`,html:`<h3 id="ascii">ASCII</h3>
<p>Generates a random string from the printable 7-bit ASCII set.</p>
<pre><code class="language-gomplate">{{ random.ASCII 8 }}   // _woJ%D&amp;K
</code></pre>
`},{id:"alpha",title:"Alpha",level:3,markdown:`### Alpha

Generates a random alphabetical string.

\`\`\`gomplate
{{ random.Alpha 42 }}   // oAqHKxHiytYicMxTMGHnUnAfltPVZDhFkVkgDvatJK
\`\`\`

`,html:`<h3 id="alpha">Alpha</h3>
<p>Generates a random alphabetical string.</p>
<pre><code class="language-gomplate">{{ random.Alpha 42 }}   // oAqHKxHiytYicMxTMGHnUnAfltPVZDhFkVkgDvatJK
</code></pre>
`},{id:"alphanum",title:"AlphaNum",level:3,markdown:`### AlphaNum

Generates a random alphanumeric string.

\`\`\`gomplate
{{ random.AlphaNum 16 }}   // 4olRl9mRmVp1nqSm
\`\`\`

`,html:`<h3 id="alphanum">AlphaNum</h3>
<p>Generates a random alphanumeric string.</p>
<pre><code class="language-gomplate">{{ random.AlphaNum 16 }}   // 4olRl9mRmVp1nqSm
</code></pre>
`},{id:"string",title:"String",level:3,markdown:`### String

Generates a random string of a desired length with an optional character set.

\`\`\`gomplate
{{ random.String 8 }}                      // FODZ01u_
{{ random.String 16 \`[[:xdigit:]]\` }}      // B9e0527C3e45E1f3
{{ random.String 8 "c" "m" }}              // ffmidgjc
\`\`\`

`,html:`<h3 id="string">String</h3>
<p>Generates a random string of a desired length with an optional character set.</p>
<pre><code class="language-gomplate">{{ random.String 8 }}                      // FODZ01u_
{{ random.String 16 \`[[:xdigit:]]\` }}      // B9e0527C3e45E1f3
{{ random.String 8 &quot;c&quot; &quot;m&quot; }}              // ffmidgjc
</code></pre>
`},{id:"item",title:"Item",level:3,markdown:`### Item

Picks an element at random from a slice.

\`\`\`gomplate
{{ random.Item (slice "red" "green" "blue") }}   // blue
\`\`\`

`,html:`<h3 id="item">Item</h3>
<p>Picks an element at random from a slice.</p>
<pre><code class="language-gomplate">{{ random.Item (slice &quot;red&quot; &quot;green&quot; &quot;blue&quot;) }}   // blue
</code></pre>
`},{id:"number",title:"Number",level:3,markdown:`### Number

Picks a random integer (default: 0–100).

\`\`\`gomplate
{{ random.Number }}          // 55
{{ random.Number -10 10 }}   // -3
{{ random.Number 5 }}        // 2
\`\`\`

`,html:`<h3 id="number">Number</h3>
<p>Picks a random integer (default: 0–100).</p>
<pre><code class="language-gomplate">{{ random.Number }}          // 55
{{ random.Number -10 10 }}   // -3
{{ random.Number 5 }}        // 2
</code></pre>
`},{id:"float",title:"Float",level:3,markdown:`### Float

Picks a random floating-point number.

\`\`\`gomplate
{{ random.Float }}           // 0.2029946480303966
{{ random.Float 100 }}       // 71.28595374161743
{{ random.Float -100 200 }}  // 105.59119437834909
\`\`\`

---

`,html:`<h3 id="float">Float</h3>
<p>Picks a random floating-point number.</p>
<pre><code class="language-gomplate">{{ random.Float }}           // 0.2029946480303966
{{ random.Float 100 }}       // 71.28595374161743
{{ random.Float -100 200 }}  // 105.59119437834909
</code></pre>
<hr>
`},{id:"regexp",title:"regexp",level:2,markdown:`## regexp

`,html:`<h2 id="regexp">regexp</h2>
`},{id:"find",title:"Find",level:3,markdown:`### Find

Returns the leftmost match in \`input\` for the given regular expression.

\`\`\`gomplate
{{ regexp.Find "[a-z]{3}" "foobar" }}          // foo
{{ "will not match" | regexp.Find "[0-9]" }}   // (empty)
\`\`\`

`,html:`<h3 id="find">Find</h3>
<p>Returns the leftmost match in <code>input</code> for the given regular expression.</p>
<pre><code class="language-gomplate">{{ regexp.Find &quot;[a-z]{3}&quot; &quot;foobar&quot; }}          // foo
{{ &quot;will not match&quot; | regexp.Find &quot;[0-9]&quot; }}   // (empty)
</code></pre>
`},{id:"findall",title:"FindAll",level:3,markdown:`### FindAll

Returns all successive matches of a regular expression.

\`\`\`gomplate
{{ regexp.FindAll "[a-z]{3}" "foobar" | toJSON }}          // ["foo","bar"]
{{ "foo bar baz qux" | regexp.FindAll "[a-z]{3}" 3 | toJSON }}  // ["foo","bar","baz"]
\`\`\`

`,html:`<h3 id="findall">FindAll</h3>
<p>Returns all successive matches of a regular expression.</p>
<pre><code class="language-gomplate">{{ regexp.FindAll &quot;[a-z]{3}&quot; &quot;foobar&quot; | toJSON }}          // [&quot;foo&quot;,&quot;bar&quot;]
{{ &quot;foo bar baz qux&quot; | regexp.FindAll &quot;[a-z]{3}&quot; 3 | toJSON }}  // [&quot;foo&quot;,&quot;bar&quot;,&quot;baz&quot;]
</code></pre>
`},{id:"match-2",title:"Match",level:3,markdown:'### Match\n\nReturns `true` if the regular expression matches the input.\n\n```gomplate\n{{ "hairyhenderson" | regexp.Match `^h` }}   // true\n```\n\n',html:`<h3 id="match-2">Match</h3>
<p>Returns <code>true</code> if the regular expression matches the input.</p>
<pre><code class="language-gomplate">{{ &quot;hairyhenderson&quot; | regexp.Match \`^h\` }}   // true
</code></pre>
`},{id:"quotemeta",title:"QuoteMeta",level:3,markdown:"### QuoteMeta\n\nEscapes all regular expression metacharacters in the input.\n\n```gomplate\n{{ `{hello}` | regexp.QuoteMeta }}   // \\{hello\\}\n```\n\n",html:`<h3 id="quotemeta">QuoteMeta</h3>
<p>Escapes all regular expression metacharacters in the input.</p>
<pre><code class="language-gomplate">{{ \`{hello}\` | regexp.QuoteMeta }}   // \\{hello\\}
</code></pre>
`},{id:"replace",title:"Replace",level:3,markdown:'### Replace\n\nReplaces matches of a regular expression with a replacement string (with `$` variable expansion).\n\n```gomplate\n{{ regexp.Replace "(foo)bar" "$1" "foobar" }}   // foo\n{{ regexp.Replace "(?P<first>[a-zA-Z]+) (?P<last>[a-zA-Z]+)" "${last}, ${first}" "Alan Turing" }}   // Turing, Alan\n```\n\n',html:`<h3 id="replace">Replace</h3>
<p>Replaces matches of a regular expression with a replacement string (with <code>$</code> variable expansion).</p>
<pre><code class="language-gomplate">{{ regexp.Replace &quot;(foo)bar&quot; &quot;$1&quot; &quot;foobar&quot; }}   // foo
{{ regexp.Replace &quot;(?P&lt;first&gt;[a-zA-Z]+) (?P&lt;last&gt;[a-zA-Z]+)&quot; &quot;\${last}, \${first}&quot; &quot;Alan Turing&quot; }}   // Turing, Alan
</code></pre>
`},{id:"replaceliteral",title:"ReplaceLiteral",level:3,markdown:'### ReplaceLiteral\n\nReplaces matches with a literal replacement string (no `$` expansion).\n\n```gomplate\n{{ regexp.ReplaceLiteral "(foo)bar" "$1" "foobar" }}   // $1\n```\n\n',html:`<h3 id="replaceliteral">ReplaceLiteral</h3>
<p>Replaces matches with a literal replacement string (no <code>$</code> expansion).</p>
<pre><code class="language-gomplate">{{ regexp.ReplaceLiteral &quot;(foo)bar&quot; &quot;$1&quot; &quot;foobar&quot; }}   // $1
</code></pre>
`},{id:"split-2",title:"Split",level:3,markdown:`### Split

Splits a string into sub-strings separated by the expression.

\`\`\`gomplate
{{ regexp.Split \`[\\s,.]\` "foo bar,baz.qux" | toJSON }}   // ["foo","bar","baz","qux"]
\`\`\`

---

`,html:`<h3 id="split-2">Split</h3>
<p>Splits a string into sub-strings separated by the expression.</p>
<pre><code class="language-gomplate">{{ regexp.Split \`[\\s,.]\` &quot;foo bar,baz.qux&quot; | toJSON }}   // [&quot;foo&quot;,&quot;bar&quot;,&quot;baz&quot;,&quot;qux&quot;]
</code></pre>
<hr>
`},{id:"strings",title:"Strings",level:2,markdown:`## Strings

`,html:`<h2 id="strings">Strings</h2>
`},{id:"abbrev",title:"Abbrev",level:3,markdown:`### Abbrev

Abbreviates a string using \`...\`.

\`\`\`gomplate
{{ "foobarbazquxquux" | strings.Abbrev 9 }}        // foobar...
{{ "foobarbazquxquux" | strings.Abbrev 6 9 }}      // ...baz...
\`\`\`

`,html:`<h3 id="abbrev">Abbrev</h3>
<p>Abbreviates a string using <code>...</code>.</p>
<pre><code class="language-gomplate">{{ &quot;foobarbazquxquux&quot; | strings.Abbrev 9 }}        // foobar...
{{ &quot;foobarbazquxquux&quot; | strings.Abbrev 6 9 }}      // ...baz...
</code></pre>
`},{id:"contains",title:"Contains",level:3,markdown:`### Contains

Reports whether a substring is contained within a string.

\`\`\`gomplate
{{ "foo" | strings.Contains "f" }}   // true
\`\`\`

`,html:`<h3 id="contains">Contains</h3>
<p>Reports whether a substring is contained within a string.</p>
<pre><code class="language-gomplate">{{ &quot;foo&quot; | strings.Contains &quot;f&quot; }}   // true
</code></pre>
`},{id:"hasprefix",title:"HasPrefix",level:3,markdown:`### HasPrefix

Tests whether a string begins with a certain prefix.

\`\`\`gomplate
{{ "http://example.com" | strings.HasPrefix "http://" }}   // true
\`\`\`

`,html:`<h3 id="hasprefix">HasPrefix</h3>
<p>Tests whether a string begins with a certain prefix.</p>
<pre><code class="language-gomplate">{{ &quot;http://example.com&quot; | strings.HasPrefix &quot;http://&quot; }}   // true
</code></pre>
`},{id:"hassuffix",title:"HasSuffix",level:3,markdown:`### HasSuffix

Tests whether a string ends with a certain suffix.

\`\`\`gomplate
{{ if not ("http://example.com" | strings.HasSuffix ":80") }}:80{{ end }}
// :80
\`\`\`

`,html:`<h3 id="hassuffix">HasSuffix</h3>
<p>Tests whether a string ends with a certain suffix.</p>
<pre><code class="language-gomplate">{{ if not (&quot;http://example.com&quot; | strings.HasSuffix &quot;:80&quot;) }}:80{{ end }}
// :80
</code></pre>
`},{id:"indent",title:"Indent",level:3,markdown:`### Indent

Indents each line of a string.

\`\`\`gomplate
{{ \`{"bar": {"baz": 2}}\` | json | toYAML | strings.Indent "  " }}
//   bar:
//     baz: 2
\`\`\`

`,html:`<h3 id="indent">Indent</h3>
<p>Indents each line of a string.</p>
<pre><code class="language-gomplate">{{ \`{&quot;bar&quot;: {&quot;baz&quot;: 2}}\` | json | toYAML | strings.Indent &quot;  &quot; }}
//   bar:
//     baz: 2
</code></pre>
`},{id:"split-3",title:"Split",level:3,markdown:`### Split

Creates a slice by splitting a string on a delimiter.

\`\`\`gomplate
{{ "Bart,Lisa,Maggie" | strings.Split "," }}   // [Bart Lisa Maggie]

{{ range ("Bart,Lisa,Maggie" | strings.Split ",") }}Hello, {{.}}{{ end }}
// Hello, Bart
// Hello, Lisa
// Hello, Maggie

{{ index ("Bart,Lisa,Maggie" | strings.Split ",") 0 }}   // Bart
\`\`\`

`,html:`<h3 id="split-3">Split</h3>
<p>Creates a slice by splitting a string on a delimiter.</p>
<pre><code class="language-gomplate">{{ &quot;Bart,Lisa,Maggie&quot; | strings.Split &quot;,&quot; }}   // [Bart Lisa Maggie]

{{ range (&quot;Bart,Lisa,Maggie&quot; | strings.Split &quot;,&quot;) }}Hello, {{.}}{{ end }}
// Hello, Bart
// Hello, Lisa
// Hello, Maggie

{{ index (&quot;Bart,Lisa,Maggie&quot; | strings.Split &quot;,&quot;) 0 }}   // Bart
</code></pre>
`},{id:"splitn",title:"SplitN",level:3,markdown:`### SplitN

Creates a slice by splitting a string on a delimiter with a count limit.

\`\`\`gomplate
{{ range ("foo:bar:baz" | strings.SplitN ":" 2) }}{{.}}{{ end }}
// foo
// bar:baz
\`\`\`

`,html:`<h3 id="splitn">SplitN</h3>
<p>Creates a slice by splitting a string on a delimiter with a count limit.</p>
<pre><code class="language-gomplate">{{ range (&quot;foo:bar:baz&quot; | strings.SplitN &quot;:&quot; 2) }}{{.}}{{ end }}
// foo
// bar:baz
</code></pre>
`},{id:"quote",title:"Quote",level:3,markdown:`### Quote

Surrounds a string with double-quote characters.

\`\`\`gomplate
{{ "in" | quote }}          // "in"
{{ strings.Quote 500 }}     // "500"
\`\`\`

`,html:`<h3 id="quote">Quote</h3>
<p>Surrounds a string with double-quote characters.</p>
<pre><code class="language-gomplate">{{ &quot;in&quot; | quote }}          // &quot;in&quot;
{{ strings.Quote 500 }}     // &quot;500&quot;
</code></pre>
`},{id:"repeat",title:"Repeat",level:3,markdown:'### Repeat\n\nReturns `count` copies of the input string.\n\n```gomplate\n{{ "hello " | strings.Repeat 5 }}   // hello hello hello hello hello\n```\n\n',html:`<h3 id="repeat">Repeat</h3>
<p>Returns <code>count</code> copies of the input string.</p>
<pre><code class="language-gomplate">{{ &quot;hello &quot; | strings.Repeat 5 }}   // hello hello hello hello hello
</code></pre>
`},{id:"replaceall",title:"ReplaceAll",level:3,markdown:`### ReplaceAll

Replaces all occurrences of a substring.

\`\`\`gomplate
{{ strings.ReplaceAll "." "-" "172.21.1.42" }}   // 172-21-1-42
{{ "172.21.1.42" | strings.ReplaceAll "." "-" }}  // 172-21-1-42
\`\`\`

`,html:`<h3 id="replaceall">ReplaceAll</h3>
<p>Replaces all occurrences of a substring.</p>
<pre><code class="language-gomplate">{{ strings.ReplaceAll &quot;.&quot; &quot;-&quot; &quot;172.21.1.42&quot; }}   // 172-21-1-42
{{ &quot;172.21.1.42&quot; | strings.ReplaceAll &quot;.&quot; &quot;-&quot; }}  // 172-21-1-42
</code></pre>
`},{id:"slug",title:"Slug",level:3,markdown:`### Slug

Creates a URL-friendly slug from a string.

\`\`\`gomplate
{{ "Hello, world!" | strings.Slug }}   // hello-world
\`\`\`

`,html:`<h3 id="slug">Slug</h3>
<p>Creates a URL-friendly slug from a string.</p>
<pre><code class="language-gomplate">{{ &quot;Hello, world!&quot; | strings.Slug }}   // hello-world
</code></pre>
`},{id:"shellquote",title:"shellQuote",level:3,markdown:`### shellQuote

Quotes a string for safe use in a POSIX shell.

\`\`\`gomplate
{{ slice "one word" "foo='bar baz'" | shellQuote }}
// 'one word' 'foo='"'"'bar baz'"'"''
\`\`\`

`,html:`<h3 id="shellquote">shellQuote</h3>
<p>Quotes a string for safe use in a POSIX shell.</p>
<pre><code class="language-gomplate">{{ slice &quot;one word&quot; &quot;foo='bar baz'&quot; | shellQuote }}
// 'one word' 'foo='&quot;'&quot;'bar baz'&quot;'&quot;''
</code></pre>
`},{id:"squote",title:"squote",level:3,markdown:`### squote

Surrounds a string with single-quote characters.

\`\`\`gomplate
{{ "in" | squote }}                // 'in'
{{ "it's a banana" | squote }}     // 'it''s a banana'
\`\`\`

`,html:`<h3 id="squote">squote</h3>
<p>Surrounds a string with single-quote characters.</p>
<pre><code class="language-gomplate">{{ &quot;in&quot; | squote }}                // 'in'
{{ &quot;it's a banana&quot; | squote }}     // 'it''s a banana'
</code></pre>
`},{id:"title",title:"Title",level:3,markdown:`### Title

Converts a string to title-case.

\`\`\`gomplate
{{ strings.Title "hello, world!" }}   // Hello, World!
\`\`\`

`,html:`<h3 id="title">Title</h3>
<p>Converts a string to title-case.</p>
<pre><code class="language-gomplate">{{ strings.Title &quot;hello, world!&quot; }}   // Hello, World!
</code></pre>
`},{id:"tolower",title:"ToLower",level:3,markdown:`### ToLower

Converts to lower-case.

\`\`\`gomplate
{{ strings.ToLower "HELLO, WORLD!" }}   // hello, world!
\`\`\`

`,html:`<h3 id="tolower">ToLower</h3>
<p>Converts to lower-case.</p>
<pre><code class="language-gomplate">{{ strings.ToLower &quot;HELLO, WORLD!&quot; }}   // hello, world!
</code></pre>
`},{id:"toupper",title:"ToUpper",level:3,markdown:`### ToUpper

Converts to upper-case.

\`\`\`gomplate
{{ strings.ToUpper "hello, world!" }}   // HELLO, WORLD!
\`\`\`

`,html:`<h3 id="toupper">ToUpper</h3>
<p>Converts to upper-case.</p>
<pre><code class="language-gomplate">{{ strings.ToUpper &quot;hello, world!&quot; }}   // HELLO, WORLD!
</code></pre>
`},{id:"trim",title:"Trim",level:3,markdown:`### Trim

Removes the given characters from the beginning and end of a string.

\`\`\`gomplate
{{ "_-foo-_" | strings.Trim "_-" }}   // foo
\`\`\`

`,html:`<h3 id="trim">Trim</h3>
<p>Removes the given characters from the beginning and end of a string.</p>
<pre><code class="language-gomplate">{{ &quot;_-foo-_&quot; | strings.Trim &quot;_-&quot; }}   // foo
</code></pre>
`},{id:"trimprefix",title:"TrimPrefix",level:3,markdown:`### TrimPrefix

Removes a leading prefix from a string.

\`\`\`gomplate
{{ "hello, world" | strings.TrimPrefix "hello, " }}   // world
\`\`\`

`,html:`<h3 id="trimprefix">TrimPrefix</h3>
<p>Removes a leading prefix from a string.</p>
<pre><code class="language-gomplate">{{ &quot;hello, world&quot; | strings.TrimPrefix &quot;hello, &quot; }}   // world
</code></pre>
`},{id:"trimspace",title:"TrimSpace",level:3,markdown:`### TrimSpace

Removes leading and trailing whitespace.

\`\`\`gomplate
{{ "  \\n\\t foo" | strings.TrimSpace }}   // foo
\`\`\`

`,html:`<h3 id="trimspace">TrimSpace</h3>
<p>Removes leading and trailing whitespace.</p>
<pre><code class="language-gomplate">{{ &quot;  \\n\\t foo&quot; | strings.TrimSpace }}   // foo
</code></pre>
`},{id:"trimsuffix",title:"TrimSuffix",level:3,markdown:`### TrimSuffix

Removes a trailing suffix from a string.

\`\`\`gomplate
{{ "hello, world" | strings.TrimSuffix "world" }}   // hello, 
\`\`\`

`,html:`<h3 id="trimsuffix">TrimSuffix</h3>
<p>Removes a trailing suffix from a string.</p>
<pre><code class="language-gomplate">{{ &quot;hello, world&quot; | strings.TrimSuffix &quot;world&quot; }}   // hello, 
</code></pre>
`},{id:"trunc",title:"Trunc",level:3,markdown:`### Trunc

Truncates a string to the given length.

\`\`\`gomplate
{{ "hello, world" | strings.Trunc 5 }}   // hello
\`\`\`

`,html:`<h3 id="trunc">Trunc</h3>
<p>Truncates a string to the given length.</p>
<pre><code class="language-gomplate">{{ &quot;hello, world&quot; | strings.Trunc 5 }}   // hello
</code></pre>
`},{id:"camelcase",title:"CamelCase",level:3,markdown:`### CamelCase

Converts a sentence to CamelCase.

\`\`\`gomplate
{{ "Hello, World!" | strings.CamelCase }}   // HelloWorld
{{ "hello jello" | strings.CamelCase }}     // helloJello
\`\`\`

`,html:`<h3 id="camelcase">CamelCase</h3>
<p>Converts a sentence to CamelCase.</p>
<pre><code class="language-gomplate">{{ &quot;Hello, World!&quot; | strings.CamelCase }}   // HelloWorld
{{ &quot;hello jello&quot; | strings.CamelCase }}     // helloJello
</code></pre>
`},{id:"snakecase",title:"SnakeCase",level:3,markdown:`### SnakeCase

Converts a sentence to snake_case.

\`\`\`gomplate
{{ "Hello, World!" | strings.SnakeCase }}   // Hello_world
{{ "hello jello" | strings.SnakeCase }}     // hello_jello
\`\`\`

`,html:`<h3 id="snakecase">SnakeCase</h3>
<p>Converts a sentence to snake_case.</p>
<pre><code class="language-gomplate">{{ &quot;Hello, World!&quot; | strings.SnakeCase }}   // Hello_world
{{ &quot;hello jello&quot; | strings.SnakeCase }}     // hello_jello
</code></pre>
`},{id:"kebabcase",title:"KebabCase",level:3,markdown:`### KebabCase

Converts a sentence to kebab-case.

\`\`\`gomplate
{{ "Hello, World!" | strings.KebabCase }}   // Hello-world
{{ "hello jello" | strings.KebabCase }}     // hello-jello
\`\`\`

`,html:`<h3 id="kebabcase">KebabCase</h3>
<p>Converts a sentence to kebab-case.</p>
<pre><code class="language-gomplate">{{ &quot;Hello, World!&quot; | strings.KebabCase }}   // Hello-world
{{ &quot;hello jello&quot; | strings.KebabCase }}     // hello-jello
</code></pre>
`},{id:"wordwrap",title:"WordWrap",level:3,markdown:`### WordWrap

Inserts line breaks so that lines are at most \`width\` characters wide.

\`\`\`gomplate
{{ "Hello, World!" | strings.WordWrap 7 }}
// Hello,
// World!
\`\`\`

`,html:`<h3 id="wordwrap">WordWrap</h3>
<p>Inserts line breaks so that lines are at most <code>width</code> characters wide.</p>
<pre><code class="language-gomplate">{{ &quot;Hello, World!&quot; | strings.WordWrap 7 }}
// Hello,
// World!
</code></pre>
`},{id:"runecount",title:"RuneCount",level:3,markdown:`### RuneCount

Returns the number of Unicode code-points in the input.

\`\`\`gomplate
{{ strings.RuneCount "Ω" }}   // 1
\`\`\`

`,html:`<h3 id="runecount">RuneCount</h3>
<p>Returns the number of Unicode code-points in the input.</p>
<pre><code class="language-gomplate">{{ strings.RuneCount &quot;Ω&quot; }}   // 1
</code></pre>
`},{id:"contains-alias",title:"contains (alias)",level:3,markdown:`### contains (alias)

Reports whether the second string is contained within the first.

\`\`\`gomplate
{{ if contains "foo" "f" }}yes{{ else }}no{{ end }}   // yes
\`\`\`

`,html:`<h3 id="contains-alias">contains (alias)</h3>
<p>Reports whether the second string is contained within the first.</p>
<pre><code class="language-gomplate">{{ if contains &quot;foo&quot; &quot;f&quot; }}yes{{ else }}no{{ end }}   // yes
</code></pre>
`},{id:"hasprefix-alias",title:"HasPrefix (alias)",level:3,markdown:`### HasPrefix (alias)

Tests whether the string begins with a certain substring.

\`\`\`gomplate
{{ if hasPrefix "http://example.com" "https" }}foo{{ else }}bar{{ end }}   // bar
\`\`\`

`,html:`<h3 id="hasprefix-alias">HasPrefix (alias)</h3>
<p>Tests whether the string begins with a certain substring.</p>
<pre><code class="language-gomplate">{{ if hasPrefix &quot;http://example.com&quot; &quot;https&quot; }}foo{{ else }}bar{{ end }}   // bar
</code></pre>
`},{id:"hassuffix-alias",title:"HasSuffix (alias)",level:3,markdown:`### HasSuffix (alias)

Tests whether the string ends with a certain substring.

\`\`\`gomplate
{{ if not (hasSuffix "http://example.com" ":80") }}:80{{ end }}   // :80
\`\`\`

`,html:`<h3 id="hassuffix-alias">HasSuffix (alias)</h3>
<p>Tests whether the string ends with a certain substring.</p>
<pre><code class="language-gomplate">{{ if not (hasSuffix &quot;http://example.com&quot; &quot;:80&quot;) }}:80{{ end }}   // :80
</code></pre>
`},{id:"split-alias",title:"split (alias)",level:3,markdown:'### split (alias)\n\nSame as `strings.Split`.\n\n```gomplate\n{{ range split "Bart,Lisa,Maggie" "," }}Hello, {{ . }}{{ end }}\n```\n\n',html:`<h3 id="split-alias">split (alias)</h3>
<p>Same as <code>strings.Split</code>.</p>
<pre><code class="language-gomplate">{{ range split &quot;Bart,Lisa,Maggie&quot; &quot;,&quot; }}Hello, {{ . }}{{ end }}
</code></pre>
`},{id:"splitn-alias",title:"splitN (alias)",level:3,markdown:`### splitN (alias)

Same as \`strings.SplitN\`.

\`\`\`gomplate
{{ range splitN "foo:bar:baz" ":" 2 }}{{ . }}{{ end }}
// foo
// bar:baz
\`\`\`

`,html:`<h3 id="splitn-alias">splitN (alias)</h3>
<p>Same as <code>strings.SplitN</code>.</p>
<pre><code class="language-gomplate">{{ range splitN &quot;foo:bar:baz&quot; &quot;:&quot; 2 }}{{ . }}{{ end }}
// foo
// bar:baz
</code></pre>
`},{id:"trim-alias",title:"Trim (alias)",level:3,markdown:'### Trim (alias)\n\n```gomplate\n{{ trim "  world " " " }}   // world\n```\n\n',html:`<h3 id="trim-alias">Trim (alias)</h3>
<pre><code class="language-gomplate">{{ trim &quot;  world &quot; &quot; &quot; }}   // world
</code></pre>
`},{id:"startswith",title:"startsWith",level:3,markdown:'### startsWith\n\nReports whether the first string begins with the second. Same as `hasPrefix`.\n\n```gomplate\n{{ startsWith "example.com" "https" }}   // false\n```\n\n',html:`<h3 id="startswith">startsWith</h3>
<p>Reports whether the first string begins with the second. Same as <code>hasPrefix</code>.</p>
<pre><code class="language-gomplate">{{ startsWith &quot;example.com&quot; &quot;https&quot; }}   // false
</code></pre>
`},{id:"endswith",title:"endsWith",level:3,markdown:'### endsWith\n\nReports whether the first string ends with the second. Same as `hasSuffix`.\n\n```gomplate\n{{ endsWith "example.com" ".com" }}   // true\n```\n\n',html:`<h3 id="endswith">endsWith</h3>
<p>Reports whether the first string ends with the second. Same as <code>hasSuffix</code>.</p>
<pre><code class="language-gomplate">{{ endsWith &quot;example.com&quot; &quot;.com&quot; }}   // true
</code></pre>
`},{id:"sort-1",title:"Sort",level:3,markdown:`### Sort

Sorts a list of strings in ascending lexical order and returns it; elements of a \`[]any\` list are converted to strings first, so numbers sort as text. Fails for any input that is not a list.

\`\`\`gomplate
{{ strings.Sort (slice "b" "c" "a") }}   // [a b c]
{{ strings.Sort (slice 10 9 1) }}        // [1 10 9]
\`\`\`

`,html:`<h3 id="sort-1">Sort</h3>
<p>Sorts a list of strings in ascending lexical order and returns it; elements of a <code>[]any</code> list are converted to strings first, so numbers sort as text. Fails for any input that is not a list.</p>
<pre><code class="language-gomplate">{{ strings.Sort (slice &quot;b&quot; &quot;c&quot; &quot;a&quot;) }}   // [a b c]
{{ strings.Sort (slice 10 9 1) }}        // [1 10 9]
</code></pre>
`},{id:"humanduration",title:"HumanDuration",level:3,markdown:'### HumanDuration\n\nFormats a duration compactly: under a second in `ns`/`µs`/`ms`, over a day as days, hours and minutes (`1d2h`), over a week as weeks, days and hours (`1w1d8h`). Accepts a `time.Duration`, an `int64` or a `float64` number of nanoseconds; any other type (including a plain template integer literal) gives `""`. `humanDuration` is an alias.\n\n```gomplate\n{{ strings.HumanDuration (time.Millisecond 1500) }}   // 1.5s\n{{ humanDuration (time.Hour 26) }}                     // 1d2h\n{{ humanDuration (time.ParseDuration "200h") }}        // 1w1d8h\n```\n\n',html:`<h3 id="humanduration">HumanDuration</h3>
<p>Formats a duration compactly: under a second in <code>ns</code>/<code>µs</code>/<code>ms</code>, over a day as days, hours and minutes (<code>1d2h</code>), over a week as weeks, days and hours (<code>1w1d8h</code>). Accepts a <code>time.Duration</code>, an <code>int64</code> or a <code>float64</code> number of nanoseconds; any other type (including a plain template integer literal) gives <code>&quot;&quot;</code>. <code>humanDuration</code> is an alias.</p>
<pre><code class="language-gomplate">{{ strings.HumanDuration (time.Millisecond 1500) }}   // 1.5s
{{ humanDuration (time.Hour 26) }}                     // 1d2h
{{ humanDuration (time.ParseDuration &quot;200h&quot;) }}        // 1w1d8h
</code></pre>
`},{id:"humansize",title:"HumanSize",level:3,markdown:'### HumanSize\n\nFormats a byte count with a binary (1024-based) unit suffix `B`, `K`, `M`, `G`, `T`, `P` or `E` and at most one decimal. Accepts integers, floats or a base-10 string (`"NaN"` when the string is not a number). `humanSize` is an alias.\n\n```gomplate\n{{ humanSize 1536 }}                    // 1.5K\n{{ strings.HumanSize 1073741824 }}      // 1G\n```\n\n',html:`<h3 id="humansize">HumanSize</h3>
<p>Formats a byte count with a binary (1024-based) unit suffix <code>B</code>, <code>K</code>, <code>M</code>, <code>G</code>, <code>T</code>, <code>P</code> or <code>E</code> and at most one decimal. Accepts integers, floats or a base-10 string (<code>&quot;NaN&quot;</code> when the string is not a number). <code>humanSize</code> is an alias.</p>
<pre><code class="language-gomplate">{{ humanSize 1536 }}                    // 1.5K
{{ strings.HumanSize 1073741824 }}      // 1G
</code></pre>
`},{id:"semver",title:"Semver",level:3,markdown:'### Semver\n\nParses a semantic version (a leading `v` and missing minor/patch parts are allowed) and returns a `*semver.Version` with methods such as `.Major`, `.Minor`, `.Patch`, `.Prerelease` and `.Metadata`. Fails on an invalid version. `semver` is an alias.\n\n```gomplate\n{{ (semver "1.2.3-beta.1").Minor }}         // 2\n{{ (strings.Semver "v1.2.3").Major }}       // 1\n```\n\n',html:`<h3 id="semver">Semver</h3>
<p>Parses a semantic version (a leading <code>v</code> and missing minor/patch parts are allowed) and returns a <code>*semver.Version</code> with methods such as <code>.Major</code>, <code>.Minor</code>, <code>.Patch</code>, <code>.Prerelease</code> and <code>.Metadata</code>. Fails on an invalid version. <code>semver</code> is an alias.</p>
<pre><code class="language-gomplate">{{ (semver &quot;1.2.3-beta.1&quot;).Minor }}         // 2
{{ (strings.Semver &quot;v1.2.3&quot;).Major }}       // 1
</code></pre>
`},{id:"semvercompare",title:"SemverCompare",level:3,markdown:'### SemverCompare\n\nReports whether a version satisfies a semver constraint; the constraint comes first (`>=1.2.0`, `~1.2`, `^1.0`, ranges), the version second. Fails when either cannot be parsed. `semverCompare` is an alias.\n\n```gomplate\n{{ semverCompare ">=1.2.0" "1.4.1" }}        // true\n{{ strings.SemverCompare "~1.2" "1.3.0" }}   // false\n```\n\n',html:`<h3 id="semvercompare">SemverCompare</h3>
<p>Reports whether a version satisfies a semver constraint; the constraint comes first (<code>&gt;=1.2.0</code>, <code>~1.2</code>, <code>^1.0</code>, ranges), the version second. Fails when either cannot be parsed. <code>semverCompare</code> is an alias.</p>
<pre><code class="language-gomplate">{{ semverCompare &quot;&gt;=1.2.0&quot; &quot;1.4.1&quot; }}        // true
{{ strings.SemverCompare &quot;~1.2&quot; &quot;1.3.0&quot; }}   // false
</code></pre>
`},{id:"semvermap",title:"SemverMap",level:3,markdown:'### SemverMap\n\nParses a semantic version and returns its parts as a map of strings with keys `major`, `minor`, `patch`, `prerelease`, `metadata` and `original`. Fails on an invalid version.\n\n```gomplate\n{{ (strings.SemverMap "1.2.3-rc.1+build.5").prerelease }}   // rc.1\n```\n\n---\n\n',html:`<h3 id="semvermap">SemverMap</h3>
<p>Parses a semantic version and returns its parts as a map of strings with keys <code>major</code>, <code>minor</code>, <code>patch</code>, <code>prerelease</code>, <code>metadata</code> and <code>original</code>. Fails on an invalid version.</p>
<pre><code class="language-gomplate">{{ (strings.SemverMap &quot;1.2.3-rc.1+build.5&quot;).prerelease }}   // rc.1
</code></pre>
<hr>
`},{id:"test",title:"Test",level:2,markdown:`## Test

`,html:`<h2 id="test">Test</h2>
`},{id:"assert",title:"Assert",level:3,markdown:'### Assert\n\nFails template rendering with `assertion failed` (plus the optional message) unless the last argument is truthy; otherwise renders nothing. Takes the value alone, or a message string followed by the value. `assert` is an alias.\n\n```gomplate\n{{ test.Assert (eq 1 1) }}                       // (renders nothing)\n{{ assert "port must be set" (ne .port "") }}    // when .port is "": error assertion failed: port must be set\n```\n\n',html:`<h3 id="assert">Assert</h3>
<p>Fails template rendering with <code>assertion failed</code> (plus the optional message) unless the last argument is truthy; otherwise renders nothing. Takes the value alone, or a message string followed by the value. <code>assert</code> is an alias.</p>
<pre><code class="language-gomplate">{{ test.Assert (eq 1 1) }}                       // (renders nothing)
{{ assert &quot;port must be set&quot; (ne .port &quot;&quot;) }}    // when .port is &quot;&quot;: error assertion failed: port must be set
</code></pre>
`},{id:"required",title:"Required",level:3,markdown:'### Required\n\nReturns the value unchanged, or fails template rendering when it is nil or an empty string. Takes the value alone, or a custom error message followed by the value; the default message is `can not render template: a required value was not set`. `required` is an alias.\n\n```gomplate\n{{ required "name is required" .name }}   // the value of .name, or error: name is required\n{{ test.Required "a value" }}             // a value\n```\n\n',html:`<h3 id="required">Required</h3>
<p>Returns the value unchanged, or fails template rendering when it is nil or an empty string. Takes the value alone, or a custom error message followed by the value; the default message is <code>can not render template: a required value was not set</code>. <code>required</code> is an alias.</p>
<pre><code class="language-gomplate">{{ required &quot;name is required&quot; .name }}   // the value of .name, or error: name is required
{{ test.Required &quot;a value&quot; }}             // a value
</code></pre>
`},{id:"fail",title:"Fail",level:3,markdown:`### Fail

Causes template generation to fail immediately, with an optional message.

\`\`\`gomplate
{{ fail }}
{{ test.Fail "something is wrong!" }}
\`\`\`

`,html:`<h3 id="fail">Fail</h3>
<p>Causes template generation to fail immediately, with an optional message.</p>
<pre><code class="language-gomplate">{{ fail }}
{{ test.Fail &quot;something is wrong!&quot; }}
</code></pre>
`},{id:"iskind",title:"IsKind",level:3,markdown:`### IsKind

Reports whether the argument is of the given Kind.

\`\`\`gomplate
{{ $data := "hello world" }}
{{ if isKind "string" $data }}{{ $data }} is a string{{ end }}
// hello world is a string
\`\`\`

`,html:`<h3 id="iskind">IsKind</h3>
<p>Reports whether the argument is of the given Kind.</p>
<pre><code class="language-gomplate">{{ $data := &quot;hello world&quot; }}
{{ if isKind &quot;string&quot; $data }}{{ $data }} is a string{{ end }}
// hello world is a string
</code></pre>
`},{id:"kind",title:"Kind",level:3,markdown:`### Kind

Reports the _kind_ of the given argument.

\`\`\`gomplate
{{ kind "hello world" }}                   // string
{{ dict "key1" true | test.Kind }}         // map
\`\`\`

`,html:`<h3 id="kind">Kind</h3>
<p>Reports the <em>kind</em> of the given argument.</p>
<pre><code class="language-gomplate">{{ kind &quot;hello world&quot; }}                   // string
{{ dict &quot;key1&quot; true | test.Kind }}         // map
</code></pre>
`},{id:"ternary",title:"ternary",level:3,markdown:`### ternary

Returns one of two values depending on whether the third is truthy.

\`\`\`gomplate
{{ ternary "FOO" "BAR" false }}    // BAR
{{ ternary "FOO" "BAR" "yes" }}    // FOO
\`\`\`

---

`,html:`<h3 id="ternary">ternary</h3>
<p>Returns one of two values depending on whether the third is truthy.</p>
<pre><code class="language-gomplate">{{ ternary &quot;FOO&quot; &quot;BAR&quot; false }}    // BAR
{{ ternary &quot;FOO&quot; &quot;BAR&quot; &quot;yes&quot; }}    // FOO
</code></pre>
<hr>
`},{id:"time",title:"Time",level:2,markdown:`## Time

`,html:`<h2 id="time">Time</h2>
`},{id:"now",title:"Now",level:3,markdown:`### Now

Returns the current local time as \`time.Time\`.

\`\`\`gomplate
{{ (time.Now).UTC.Format "Day 2 of month 1 in year 2006 (timezone MST)" }}
// Day 14 of month 10 in year 2017 (timezone UTC)

{{ ((time.Now).AddDate 0 1 0).Format "Mon Jan 2 15:04:05 MST 2006" }}
// Tue Nov 14 09:57:02 EST 2017
\`\`\`

`,html:`<h3 id="now">Now</h3>
<p>Returns the current local time as <code>time.Time</code>.</p>
<pre><code class="language-gomplate">{{ (time.Now).UTC.Format &quot;Day 2 of month 1 in year 2006 (timezone MST)&quot; }}
// Day 14 of month 10 in year 2017 (timezone UTC)

{{ ((time.Now).AddDate 0 1 0).Format &quot;Mon Jan 2 15:04:05 MST 2006&quot; }}
// Tue Nov 14 09:57:02 EST 2017
</code></pre>
`},{id:"parse",title:"Parse",level:3,markdown:`### Parse

Parses a timestamp string using a given layout.

\`\`\`gomplate
{{ (time.Parse "2006-01-02" "1993-10-23").Format "Monday January 2, 2006 MST" }}
// Saturday October 23, 1993 UTC
\`\`\`

`,html:`<h3 id="parse">Parse</h3>
<p>Parses a timestamp string using a given layout.</p>
<pre><code class="language-gomplate">{{ (time.Parse &quot;2006-01-02&quot; &quot;1993-10-23&quot;).Format &quot;Monday January 2, 2006 MST&quot; }}
// Saturday October 23, 1993 UTC
</code></pre>
`},{id:"parseduration",title:"ParseDuration",level:3,markdown:'### ParseDuration\n\nParses a duration string. Valid units: `ns`, `us`, `ms`, `s`, `m`, `h`.\n\n```gomplate\n{{ ((time.Now).Add (time.ParseDuration "2h30m")).Format time.Kitchen }}   // 3:13AM\n```\n\n',html:`<h3 id="parseduration">ParseDuration</h3>
<p>Parses a duration string. Valid units: <code>ns</code>, <code>us</code>, <code>ms</code>, <code>s</code>, <code>m</code>, <code>h</code>.</p>
<pre><code class="language-gomplate">{{ ((time.Now).Add (time.ParseDuration &quot;2h30m&quot;)).Format time.Kitchen }}   // 3:13AM
</code></pre>
`},{id:"parselocal",title:"ParseLocal",level:3,markdown:'### ParseLocal\n\nSame as `time.Parse`, but interprets the time in the local time zone.\n\n```gomplate\n{{ (time.ParseLocal time.Kitchen "6:00AM").Format "15:04 MST" }}   // 06:00 EST\n```\n\n',html:`<h3 id="parselocal">ParseLocal</h3>
<p>Same as <code>time.Parse</code>, but interprets the time in the local time zone.</p>
<pre><code class="language-gomplate">{{ (time.ParseLocal time.Kitchen &quot;6:00AM&quot;).Format &quot;15:04 MST&quot; }}   // 06:00 EST
</code></pre>
`},{id:"parseinlocation",title:"ParseInLocation",level:3,markdown:`### ParseInLocation

Same as \`time.Parse\`, but interprets the time in the given location's time zone.

\`\`\`gomplate
{{ (time.ParseInLocation time.Kitchen "Africa/Luanda" "6:00AM").Format "15:04 MST" }}   // 06:00 LMT
\`\`\`

`,html:`<h3 id="parseinlocation">ParseInLocation</h3>
<p>Same as <code>time.Parse</code>, but interprets the time in the given location's time zone.</p>
<pre><code class="language-gomplate">{{ (time.ParseInLocation time.Kitchen &quot;Africa/Luanda&quot; &quot;6:00AM&quot;).Format &quot;15:04 MST&quot; }}   // 06:00 LMT
</code></pre>
`},{id:"since",title:"Since",level:3,markdown:`### Since

Returns the time elapsed since a given time.

\`\`\`gomplate
{{ $t := time.Parse time.RFC3339 "1970-01-01T00:00:00Z" }}
{{ time.Since $t }}   // 423365h0m24.353828924s
\`\`\`

`,html:`<h3 id="since">Since</h3>
<p>Returns the time elapsed since a given time.</p>
<pre><code class="language-gomplate">{{ $t := time.Parse time.RFC3339 &quot;1970-01-01T00:00:00Z&quot; }}
{{ time.Since $t }}   // 423365h0m24.353828924s
</code></pre>
`},{id:"unix",title:"Unix",level:3,markdown:"### Unix\n\nReturns the `time.Time` corresponding to a Unix timestamp (seconds since epoch).\n\n```gomplate\n{{ (time.Unix 42).UTC.Format time.Stamp }}   // Jan  1, 00:00:42\n```\n\n",html:`<h3 id="unix">Unix</h3>
<p>Returns the <code>time.Time</code> corresponding to a Unix timestamp (seconds since epoch).</p>
<pre><code class="language-gomplate">{{ (time.Unix 42).UTC.Format time.Stamp }}   // Jan  1, 00:00:42
</code></pre>
`},{id:"until",title:"Until",level:3,markdown:`### Until

Returns the duration until a given time.

\`\`\`gomplate
{{ $t := time.Parse time.RFC3339 "2020-01-01T00:00:00Z" }}
{{ time.Until $t }}   // 14922h56m46.578625891s
\`\`\`

`,html:`<h3 id="until">Until</h3>
<p>Returns the duration until a given time.</p>
<pre><code class="language-gomplate">{{ $t := time.Parse time.RFC3339 &quot;2020-01-01T00:00:00Z&quot; }}
{{ time.Until $t }}   // 14922h56m46.578625891s
</code></pre>
`},{id:"zonename",title:"ZoneName",level:3,markdown:`### ZoneName

Returns the local system's time zone name.

\`\`\`gomplate
{{ time.ZoneName }}   // UTC
\`\`\`

`,html:`<h3 id="zonename">ZoneName</h3>
<p>Returns the local system's time zone name.</p>
<pre><code class="language-gomplate">{{ time.ZoneName }}   // UTC
</code></pre>
`},{id:"zoneoffset",title:"ZoneOffset",level:3,markdown:`### ZoneOffset

Returns the local system's time zone offset in seconds.

\`\`\`gomplate
{{ time.ZoneOffset }}   // 0
\`\`\`

`,html:`<h3 id="zoneoffset">ZoneOffset</h3>
<p>Returns the local system's time zone offset in seconds.</p>
<pre><code class="language-gomplate">{{ time.ZoneOffset }}   // 0
</code></pre>
`},{id:"hour",title:"Hour",level:3,markdown:"### Hour\n\nReturns a `time.Duration` of the given number of hours; the number is converted to an integer first.\n\n```gomplate\n{{ time.Hour 2 }}   // 2h0m0s\n```\n\n",html:`<h3 id="hour">Hour</h3>
<p>Returns a <code>time.Duration</code> of the given number of hours; the number is converted to an integer first.</p>
<pre><code class="language-gomplate">{{ time.Hour 2 }}   // 2h0m0s
</code></pre>
`},{id:"minute",title:"Minute",level:3,markdown:"### Minute\n\nReturns a `time.Duration` of the given number of minutes; the number is converted to an integer first.\n\n```gomplate\n{{ time.Minute 90 }}   // 1h30m0s\n```\n\n",html:`<h3 id="minute">Minute</h3>
<p>Returns a <code>time.Duration</code> of the given number of minutes; the number is converted to an integer first.</p>
<pre><code class="language-gomplate">{{ time.Minute 90 }}   // 1h30m0s
</code></pre>
`},{id:"second",title:"Second",level:3,markdown:'### Second\n\nReturns a `time.Duration` of the given number of seconds; the number (or numeric string) is converted to an integer first.\n\n```gomplate\n{{ time.Second "30" }}   // 30s\n```\n\n',html:`<h3 id="second">Second</h3>
<p>Returns a <code>time.Duration</code> of the given number of seconds; the number (or numeric string) is converted to an integer first.</p>
<pre><code class="language-gomplate">{{ time.Second &quot;30&quot; }}   // 30s
</code></pre>
`},{id:"millisecond",title:"Millisecond",level:3,markdown:"### Millisecond\n\nReturns a `time.Duration` of the given number of milliseconds; the number is converted to an integer first.\n\n```gomplate\n{{ time.Millisecond 1500 }}   // 1.5s\n```\n\n",html:`<h3 id="millisecond">Millisecond</h3>
<p>Returns a <code>time.Duration</code> of the given number of milliseconds; the number is converted to an integer first.</p>
<pre><code class="language-gomplate">{{ time.Millisecond 1500 }}   // 1.5s
</code></pre>
`},{id:"microsecond",title:"Microsecond",level:3,markdown:"### Microsecond\n\nReturns a `time.Duration` of the given number of microseconds; the number is converted to an integer first.\n\n```gomplate\n{{ time.Microsecond 250 }}   // 250µs\n```\n\n",html:`<h3 id="microsecond">Microsecond</h3>
<p>Returns a <code>time.Duration</code> of the given number of microseconds; the number is converted to an integer first.</p>
<pre><code class="language-gomplate">{{ time.Microsecond 250 }}   // 250µs
</code></pre>
`},{id:"nanosecond",title:"Nanosecond",level:3,markdown:"### Nanosecond\n\nReturns a `time.Duration` of the given number of nanoseconds; the number is converted to an integer first.\n\n```gomplate\n{{ time.Nanosecond 42 }}   // 42ns\n```\n\n",html:`<h3 id="nanosecond">Nanosecond</h3>
<p>Returns a <code>time.Duration</code> of the given number of nanoseconds; the number is converted to an integer first.</p>
<pre><code class="language-gomplate">{{ time.Nanosecond 42 }}   // 42ns
</code></pre>
`},{id:"intimerange",title:"InTimeRange",level:3,markdown:'### InTimeRange\n\nReports whether the time of day of a timestamp lies between `start` and `end` (`HH:MM` or `HH:MM:SS`, both inclusive to the second; the date is ignored). The timestamp is a `time.Time` or an RFC 3339, `2006-01-02T15:04:05` or `2006-01-02 15:04:05` string. Fails on an unparseable timestamp or time of day.\n\n```gomplate\n{{ time.InTimeRange "2024-05-01T10:30:00Z" "09:00" "17:00" }}   // true\n{{ time.InTimeRange "2024-05-01T17:00:30Z" "09:00" "17:00" }}   // false\n```\n\n',html:`<h3 id="intimerange">InTimeRange</h3>
<p>Reports whether the time of day of a timestamp lies between <code>start</code> and <code>end</code> (<code>HH:MM</code> or <code>HH:MM:SS</code>, both inclusive to the second; the date is ignored). The timestamp is a <code>time.Time</code> or an RFC 3339, <code>2006-01-02T15:04:05</code> or <code>2006-01-02 15:04:05</code> string. Fails on an unparseable timestamp or time of day.</p>
<pre><code class="language-gomplate">{{ time.InTimeRange &quot;2024-05-01T10:30:00Z&quot; &quot;09:00&quot; &quot;17:00&quot; }}   // true
{{ time.InTimeRange &quot;2024-05-01T17:00:30Z&quot; &quot;09:00&quot; &quot;17:00&quot; }}   // false
</code></pre>
`},{id:"inbusinesshour",title:"InBusinessHour",level:3,markdown:'### InBusinessHour\n\nReports whether a timestamp string falls within business hours: the time intervals of the `business_hours` property, or Monday to Friday 09:00–17:00 when none is set. Accepts RFC 3339, ANSI C, `2006-01-02 15:04:05`, `2006-01-02T15:04:05` and date-only strings, and fails on any other. `in_business_hours` is an alias.\n\n```gomplate\n{{ time.InBusinessHour "2024-05-01T10:30:00Z" }}   // true  (a Wednesday)\n```\n\n',html:`<h3 id="inbusinesshour">InBusinessHour</h3>
<p>Reports whether a timestamp string falls within business hours: the time intervals of the <code>business_hours</code> property, or Monday to Friday 09:00–17:00 when none is set. Accepts RFC 3339, ANSI C, <code>2006-01-02 15:04:05</code>, <code>2006-01-02T15:04:05</code> and date-only strings, and fails on any other. <code>in_business_hours</code> is an alias.</p>
<pre><code class="language-gomplate">{{ time.InBusinessHour &quot;2024-05-01T10:30:00Z&quot; }}   // true  (a Wednesday)
</code></pre>
`},{id:"in_business_hours",title:"in_business_hours",level:3,markdown:'### in_business_hours\n\nAlias of `time.InBusinessHour`: reports whether a timestamp string falls within business hours (the `business_hours` property, or Monday to Friday 09:00–17:00 by default).\n\n```gomplate\n{{ in_business_hours "2024-05-04T10:30:00Z" }}   // false  (a Saturday)\n```\n\n',html:`<h3 id="in_business_hours">in_business_hours</h3>
<p>Alias of <code>time.InBusinessHour</code>: reports whether a timestamp string falls within business hours (the <code>business_hours</code> property, or Monday to Friday 09:00–17:00 by default).</p>
<pre><code class="language-gomplate">{{ in_business_hours &quot;2024-05-04T10:30:00Z&quot; }}   // false  (a Saturday)
</code></pre>
`},{id:"parsedatetime",title:"parseDateTime",level:3,markdown:'### parseDateTime\n\nParses a timestamp string into a `*time.Time`, trying in order: a datemath expression (starting with `now`, or containing `/`, such as `now-1h` or `now/d`), Unix seconds or milliseconds, RFC 3339 (with or without fractional seconds or zone), `2006-01-02`, `2006-01-02 15:04:05[.fff]` and `2006-01-02 15:04:05 MST`. Returns nil for an empty or unrecognised string instead of failing.\n\n```gomplate\n{{ (parseDateTime "2024-05-01 10:30:00").Format "2006-01-02T15:04" }}   // 2024-05-01T10:30\n{{ (parseDateTime "1714559400").UTC.Format "2006-01-02T15:04" }}         // 2024-05-01T10:30\n```\n\n---\n\n',html:`<h3 id="parsedatetime">parseDateTime</h3>
<p>Parses a timestamp string into a <code>*time.Time</code>, trying in order: a datemath expression (starting with <code>now</code>, or containing <code>/</code>, such as <code>now-1h</code> or <code>now/d</code>), Unix seconds or milliseconds, RFC 3339 (with or without fractional seconds or zone), <code>2006-01-02</code>, <code>2006-01-02 15:04:05[.fff]</code> and <code>2006-01-02 15:04:05 MST</code>. Returns nil for an empty or unrecognised string instead of failing.</p>
<pre><code class="language-gomplate">{{ (parseDateTime &quot;2024-05-01 10:30:00&quot;).Format &quot;2006-01-02T15:04&quot; }}   // 2024-05-01T10:30
{{ (parseDateTime &quot;1714559400&quot;).UTC.Format &quot;2006-01-02T15:04&quot; }}         // 2024-05-01T10:30
</code></pre>
<hr>
`},{id:"net",title:"net",level:2,markdown:`## net

`,html:`<h2 id="net">net</h2>
`},{id:"containscidr",title:"ContainsCIDR",level:3,markdown:`### ContainsCIDR

Reports whether an IP address lies within a CIDR block; the CIDR comes first. Returns false when either the CIDR or the IP is invalid.

\`\`\`gomplate
{{ net.ContainsCIDR "10.0.0.0/8" "10.1.2.3" }}    // true
{{ net.ContainsCIDR "10.0.0.0/8" "not-an-ip" }}   // false
\`\`\`

`,html:`<h3 id="containscidr">ContainsCIDR</h3>
<p>Reports whether an IP address lies within a CIDR block; the CIDR comes first. Returns false when either the CIDR or the IP is invalid.</p>
<pre><code class="language-gomplate">{{ net.ContainsCIDR &quot;10.0.0.0/8&quot; &quot;10.1.2.3&quot; }}    // true
{{ net.ContainsCIDR &quot;10.0.0.0/8&quot; &quot;not-an-ip&quot; }}   // false
</code></pre>
`},{id:"isvalidip",title:"IsValidIP",level:3,markdown:`### IsValidIP

Reports whether a string is a valid IPv4 or IPv6 address.

\`\`\`gomplate
{{ net.IsValidIP "2001:db8::1" }}   // true
{{ net.IsValidIP "10.0.0.256" }}    // false
\`\`\`

---

`,html:`<h3 id="isvalidip">IsValidIP</h3>
<p>Reports whether a string is a valid IPv4 or IPv6 address.</p>
<pre><code class="language-gomplate">{{ net.IsValidIP &quot;2001:db8::1&quot; }}   // true
{{ net.IsValidIP &quot;10.0.0.256&quot; }}    // false
</code></pre>
<hr>
`},{id:"uuid",title:"uuid",level:2,markdown:`## uuid

`,html:`<h2 id="uuid">uuid</h2>
`},{id:"v1",title:"V1",level:3,markdown:"### V1\n\nReturns a new version 1 UUID, built from the current time and the host's MAC address. Prefer `uuid.V4` unless time ordering is needed.\n\n```gomplate\n{{ uuid.V1 }}   // 2ccdee86-ef4e-11f1-b368-224cb20fe711\n```\n\n",html:`<h3 id="v1">V1</h3>
<p>Returns a new version 1 UUID, built from the current time and the host's MAC address. Prefer <code>uuid.V4</code> unless time ordering is needed.</p>
<pre><code class="language-gomplate">{{ uuid.V1 }}   // 2ccdee86-ef4e-11f1-b368-224cb20fe711
</code></pre>
`},{id:"v4",title:"V4",level:3,markdown:`### V4

Returns a new random (version 4) UUID.

\`\`\`gomplate
{{ uuid.V4 }}   // f8dd0fe4-aa69-44f2-9f6d-2761934345df
\`\`\`

`,html:`<h3 id="v4">V4</h3>
<p>Returns a new random (version 4) UUID.</p>
<pre><code class="language-gomplate">{{ uuid.V4 }}   // f8dd0fe4-aa69-44f2-9f6d-2761934345df
</code></pre>
`},{id:"nil",title:"Nil",level:3,markdown:`### Nil

Returns the nil UUID, all zeros.

\`\`\`gomplate
{{ uuid.Nil }}   // 00000000-0000-0000-0000-000000000000
\`\`\`

`,html:`<h3 id="nil">Nil</h3>
<p>Returns the nil UUID, all zeros.</p>
<pre><code class="language-gomplate">{{ uuid.Nil }}   // 00000000-0000-0000-0000-000000000000
</code></pre>
`},{id:"parse-1",title:"Parse",level:3,markdown:'### Parse\n\nParses a UUID in the standard, `urn:uuid:`, braced `{…}` or raw 32-hex-digit form and returns it in the canonical lower-case hyphenated form. Fails when the input is not a UUID.\n\n```gomplate\n{{ uuid.Parse "urn:uuid:6BA7B810-9DAD-11D1-80B4-00C04FD430C8" }}   // 6ba7b810-9dad-11d1-80b4-00c04fd430c8\n```\n\n',html:`<h3 id="parse-1">Parse</h3>
<p>Parses a UUID in the standard, <code>urn:uuid:</code>, braced <code>{…}</code> or raw 32-hex-digit form and returns it in the canonical lower-case hyphenated form. Fails when the input is not a UUID.</p>
<pre><code class="language-gomplate">{{ uuid.Parse &quot;urn:uuid:6BA7B810-9DAD-11D1-80B4-00C04FD430C8&quot; }}   // 6ba7b810-9dad-11d1-80b4-00c04fd430c8
</code></pre>
`},{id:"isvalid",title:"IsValid",level:3,markdown:`### IsValid

Reports whether the input is a UUID in any form \`uuid.Parse\` accepts; the version and variant are not checked.

\`\`\`gomplate
{{ uuid.IsValid "{6ba7b810-9dad-11d1-80b4-00c04fd430c8}" }}   // true
{{ uuid.IsValid "not-a-uuid" }}                               // false
\`\`\`

`,html:`<h3 id="isvalid">IsValid</h3>
<p>Reports whether the input is a UUID in any form <code>uuid.Parse</code> accepts; the version and variant are not checked.</p>
<pre><code class="language-gomplate">{{ uuid.IsValid &quot;{6ba7b810-9dad-11d1-80b4-00c04fd430c8}&quot; }}   // true
{{ uuid.IsValid &quot;not-a-uuid&quot; }}                               // false
</code></pre>
`},{id:"hashuuid",title:"HashUUID",level:3,markdown:'### HashUUID\n\nReturns a deterministic UUID derived from the SHA-256 hash of its arguments, concatenated as strings under the nil-UUID namespace, so the same input always yields the same UUID. Arguments are joined without a separator, so `"acme" "web"` and `"acmeweb"` give the same UUID.\n\n```gomplate\n{{ uuid.HashUUID "acme" "web" }}   // 87a45101-50d5-5d08-acce-bb7d71ec8677\n```\n\n---\n\n',html:`<h3 id="hashuuid">HashUUID</h3>
<p>Returns a deterministic UUID derived from the SHA-256 hash of its arguments, concatenated as strings under the nil-UUID namespace, so the same input always yields the same UUID. Arguments are joined without a separator, so <code>&quot;acme&quot; &quot;web&quot;</code> and <code>&quot;acmeweb&quot;</code> give the same UUID.</p>
<pre><code class="language-gomplate">{{ uuid.HashUUID &quot;acme&quot; &quot;web&quot; }}   // 87a45101-50d5-5d08-acce-bb7d71ec8677
</code></pre>
<hr>
`},{id:"kubernetes",title:"Kubernetes",level:2,markdown:`## Kubernetes

`,html:`<h2 id="kubernetes">Kubernetes</h2>
`},{id:"k8sgethealth",title:"k8s.GetHealth",level:3,markdown:"### k8s.GetHealth\n\nReturns the health assessment of a resource. Read its message with `{{ (k8s.GetHealth .pod).Message }}`. The global alias is `getHealth`.\n\n",html:`<h3 id="k8sgethealth">k8s.GetHealth</h3>
<p>Returns the health assessment of a resource. Read its message with <code>{{ (k8s.GetHealth .pod).Message }}</code>. The global alias is <code>getHealth</code>.</p>
`},{id:"k8sgethealthmap",title:"k8s.GetHealthMap",level:3,markdown:`### k8s.GetHealthMap

Returns health details as a string map. For example, \`{{ (k8s.GetHealthMap .pod).status }}\` reads the status.

`,html:`<h3 id="k8sgethealthmap">k8s.GetHealthMap</h3>
<p>Returns health details as a string map. For example, <code>{{ (k8s.GetHealthMap .pod).status }}</code> reads the status.</p>
`},{id:"k8sgetstatus",title:"k8s.GetStatus",level:3,markdown:"### k8s.GetStatus\n\nReturns the resource status and message as a single string. Use `{{ k8s.GetStatus .pod }}` or `{{ getStatus .pod }}`.\n\n",html:`<h3 id="k8sgetstatus">k8s.GetStatus</h3>
<p>Returns the resource status and message as a single string. Use <code>{{ k8s.GetStatus .pod }}</code> or <code>{{ getStatus .pod }}</code>.</p>
`},{id:"k8sishealthy",title:"k8s.IsHealthy",level:3,markdown:"### k8s.IsHealthy\n\nReports whether the resource is healthy. Use `{{ k8s.IsHealthy .pod }}` or `{{ isHealthy .pod }}`.\n\n",html:`<h3 id="k8sishealthy">k8s.IsHealthy</h3>
<p>Reports whether the resource is healthy. Use <code>{{ k8s.IsHealthy .pod }}</code> or <code>{{ isHealthy .pod }}</code>.</p>
`},{id:"k8sisready",title:"k8s.IsReady",level:3,markdown:"### k8s.IsReady\n\nReports the readiness flag from the resource health assessment. Use `{{ k8s.IsReady .pod }}` or `{{ isReady .pod }}`.\n\n",html:`<h3 id="k8sisready">k8s.IsReady</h3>
<p>Reports the readiness flag from the resource health assessment. Use <code>{{ k8s.IsReady .pod }}</code> or <code>{{ isReady .pod }}</code>.</p>
`},{id:"k8sneat",title:"k8s.Neat",level:3,markdown:"### k8s.Neat\n\nRemoves generated fields and defaults from a YAML or JSON manifest string, preserving its format. Use `{{ k8s.Neat .manifest }}` or `{{ neat .manifest }}`.\n\n",html:`<h3 id="k8sneat">k8s.Neat</h3>
<p>Removes generated fields and defaults from a YAML or JSON manifest string, preserving its format. Use <code>{{ k8s.Neat .manifest }}</code> or <code>{{ neat .manifest }}</code>.</p>
`},{id:"url-encoding",title:"URL encoding",level:2,markdown:`## URL encoding

`,html:`<h2 id="url-encoding">URL encoding</h2>
`},{id:"urlencode",title:"urlencode",level:3,markdown:'### urlencode\n\nEscapes a string for safe use in a URL query, encoding spaces as `+` and other reserved characters as `%XX`.\n\n```gomplate\n{{ urlencode "a b&c" }}   // a+b%26c\n```\n\n',html:`<h3 id="urlencode">urlencode</h3>
<p>Escapes a string for safe use in a URL query, encoding spaces as <code>+</code> and other reserved characters as <code>%XX</code>.</p>
<pre><code class="language-gomplate">{{ urlencode &quot;a b&amp;c&quot; }}   // a+b%26c
</code></pre>
`},{id:"urldecode",title:"urldecode",level:3,markdown:'### urldecode\n\nReverses `urlencode`: decodes `%XX` escapes and turns `+` into a space. Fails on a malformed escape.\n\n```gomplate\n{{ urldecode "a+b%26c" }}   // a b&c\n```\n\n---\n\n',html:`<h3 id="urldecode">urldecode</h3>
<p>Reverses <code>urlencode</code>: decodes <code>%XX</code> escapes and turns <code>+</code> into a space. Fails on a malformed escape.</p>
<pre><code class="language-gomplate">{{ urldecode &quot;a+b%26c&quot; }}   // a b&amp;c
</code></pre>
<hr>
`},{id:"function-index",title:"Function index",level:2,markdown:`## Function index

Every function the expression engine registers in Gomplate, with its typed signatures. **Docs** links to the section above; a dash means it is documented nowhere but here.

`,html:`<h2 id="function-index">Function index</h2>
<p>Every function the expression engine registers in Gomplate, with its typed signatures. <strong>Docs</strong> links to the section above; a dash means it is documented nowhere but here.</p>
`},{id:"global-functions",title:"Global functions",level:3,markdown:'### Global functions\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `add` | `add(n ...any) any` | Adds all given operands. | [docs](#add) |\n| `append` | `append(v any, list any) ([]any, error)` | Appends a value to the end of a list (produces a new list). | [docs](#append) |\n| `assert` | `assert(args ...any) (string, error)` | Fails template rendering with `assertion failed` (plus the optional message) unless the last argument is truthy; otherwise renders nothing. Takes the value alone, or a message string followed by the value. `assert` is an alias. | [docs](#assert) |\n| `bool` | `bool(s any) bool` | Converts a true-ish string to a boolean. | [docs](#bool) |\n| `coalesce` | `coalesce(args ...any) any` | Returns the first argument that is neither nil nor empty (an empty string, list, map, or a nil pointer counts as empty; `0` and `false` do not), or nil when every argument is empty. `coll.Coalesce` and `coalesce` are the same function. | [docs](#coalesce) |\n| `contains` | `contains(s string, substr string) bool` | Reports whether a substring is contained within a string. | [docs](#contains) |\n| `csv` | `csv(args ...string) ([][]string, error)` | Converts a CSV-format string into a 2-dimensional string array. | [docs](#csv) |\n| `csvByColumn` | `csvByColumn(args ...string) (map[string][]string, error)` | Like `csvByRow`, but returns a columnar map. | [docs](#csvbycolumn) |\n| `csvByRow` | `csvByRow(args ...string) ([]map[string]string, error)` | Converts a CSV-format string into a slice of maps. | [docs](#csvbyrow) |\n| `default` | `default(def any, in any) any` | Provides a default value for empty inputs. | [docs](#default) |\n| `dict` | `dict(in ...any) (map[string]any, error)` | Creates a map with string keys from key/value pairs. | [docs](#dict) |\n| `div` | `div(a any, b any) (any, error)` | Divides the first number by the second (result is `float64`). | [docs](#div) |\n| `endsWith` | `endsWith(s string, suffix string) bool` | Reports whether the first string ends with the second. Same as `hasSuffix`. | [docs](#endswith) |\n| `fail` | `fail(args ...any) (string, error)` | Causes template generation to fail immediately, with an optional message. | [docs](#fail) |\n| `first` | `first(in any) any` | Returns the first element of a list, the first character of a string, or the value at the lexicographically smallest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.First` and `first` are the same function. | [docs](#first) |\n| `flatten` | `flatten(args ...any) ([]any, error)` | Flattens a nested list. Defaults to complete flattening; can be limited with `depth`. | [docs](#flatten) |\n| `getHealth` | `getHealth(in any) kubernetes.HealthStatus` | Returns the health assessment of a resource. Read its message with `{{ (k8s.GetHealth .pod).Message }}`. The global alias is `getHealth`. | [docs](#k8sgethealth) |\n| `getStatus` | `getStatus(in any) string` | Returns the resource status and message as a single string. Use `{{ k8s.GetStatus .pod }}` or `{{ getStatus .pod }}`. | [docs](#k8sgetstatus) |\n| `has` | `has(in any, key string) bool` | Reports whether a given object has a property with the given key, or whether a slice contains the given value. | [docs](#has) |\n| `hasPrefix` | `hasPrefix(s string, prefix string) bool` | Tests whether a string begins with a certain prefix. | [docs](#hasprefix) |\n| `hasSuffix` | `hasSuffix(s string, suffix string) bool` | Tests whether a string ends with a certain suffix. | [docs](#hassuffix) |\n| `humanDuration` | `humanDuration(duration any) string` | Formats a duration compactly: under a second in `ns`/`µs`/`ms`, over a day as days, hours and minutes (`1d2h`), over a week as weeks, days and hours (`1w1d8h`). Accepts a `time.Duration`, an `int64` or a `float64` number of nanoseconds; any other type (including a plain template integer literal) gives `""`. `humanDuration` is an alias. | [docs](#humanduration) |\n| `humanSize` | `humanSize(size any) string` | Formats a byte count with a binary (1024-based) unit suffix `B`, `K`, `M`, `G`, `T`, `P` or `E` and at most one decimal. Accepts integers, floats or a base-10 string (`"NaN"` when the string is not a number). `humanSize` is an alias. | [docs](#humansize) |\n| `in_business_hours` | `in_business_hours(value string) (any, error)` | Alias of `time.InBusinessHour`: reports whether a timestamp string falls within business hours (the `business_hours` property, or Monday to Friday 09:00–17:00 by default). | [docs](#in_business_hours) |\n| `indent` | `indent(args ...any) (string, error)` | Indents each line of a string. | [docs](#indent) |\n| `isHealthy` | `isHealthy(in any) bool` | Reports whether the resource is healthy. Use `{{ k8s.IsHealthy .pod }}` or `{{ isHealthy .pod }}`. | [docs](#k8sishealthy) |\n| `isKind` | `isKind(kind string, arg any) bool` | Reports whether the argument is of the given Kind. | [docs](#iskind) |\n| `isReady` | `isReady(in any) bool` | Reports the readiness flag from the resource health assessment. Use `{{ k8s.IsReady .pod }}` or `{{ isReady .pod }}`. | [docs](#k8sisready) |\n| `jmespath` | `jmespath(jmesPath string, in any) (any, error)` | Evaluates a [JMESPath](https://jmespath.org/) expression against an object or JSON string. | [docs](#jmespath) |\n| `join` | `join(in any, sep string) (string, error)` | Concatenates array elements into a string with a separator. | [docs](#join) |\n| `jq` | `jq(jqExpr string, in any) (any, error)` | Filters input using the [jq query language](https://stedolan.github.io/jq/), implemented via [gojq](https://github.com/itchyny/gojq). | [docs](#jq) |\n| `json` | `json(in any) (map[string]any, error)` | Converts a JSON string into an object. | [docs](#json) |\n| `jsonArray` | `jsonArray(in any) ([]any, error)` | Converts a JSON string into a slice. Only works for JSON Arrays. | [docs](#jsonarray) |\n| `jsonpath` | `jsonpath(jsonPath string, in any) (any, error)` | Evaluates a [JSONPath](https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base) expression against an object or JSON string. | [docs](#jsonpath) |\n| `keyValToMap` | `keyValToMap(s string) (map[string]string, error)` | Parses comma-separated `key=value` pairs into a map of strings, trimming whitespace around each pair. Fails when a pair does not contain exactly one `=`. | [docs](#keyvaltomap) |\n| `keys` | `keys(in map[string]any) []string` | Returns a list of keys from one or more maps (ordered by map position then alphabetically). | [docs](#keys) |\n| `kind` | `kind(arg any) string` | Reports the _kind_ of the given argument. | [docs](#kind) |\n| `last` | `last(in any) any` | Returns the last element of a list, the last character of a string, or the value at the lexicographically largest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.Last` and `last` are the same function. | [docs](#last) |\n| `mapToKeyVal` | `mapToKeyVal(m map[string]any) string` | Formats a map as comma-separated `key=value` pairs, in map iteration order (unordered for more than one key). | [docs](#maptokeyval) |\n| `matchLabel` | `matchLabel(labels map[string]any, key string, valuePatterns ...string) bool` | Reports whether the value of `key` in a labels map matches any of the patterns. Patterns are case-insensitive, may be comma-separated, use `*` as a prefix/suffix wildcard and `!` to exclude; a missing key (or a non-string value) matches only when every pattern is an exclusion. | [docs](#matchlabel) |\n| `merge` | `merge(dst map[string]any, src ...map[string]any) (map[string]any, error)` | Combines multiple maps. The first map is the base; subsequent maps provide overrides (left-to-right precedence). | [docs](#merge) |\n| `mul` | `mul(n ...any) any` | Multiplies all given operands. | [docs](#mul) |\n| `neat` | `neat(in string) (string, error)` | Removes generated fields and defaults from a YAML or JSON manifest string, preserving its format. Use `{{ k8s.Neat .manifest }}` or `{{ neat .manifest }}`. | [docs](#k8sneat) |\n| `parseDateTime` | `parseDateTime(timeStr string) *time.Time` | Parses a timestamp string into a `*time.Time`, trying in order: a datemath expression (starting with `now`, or containing `/`, such as `now-1h` or `now/d`), Unix seconds or milliseconds, RFC 3339 (with or without fractional seconds or zone), `2006-01-02`, `2006-01-02 15:04:05[.fff]` and `2006-01-02 15:04:05 MST`. Returns nil for an empty or unrecognised string instead of failing. | [docs](#parsedatetime) |\n| `pow` | `pow(a any, b any) any` | Calculates an exponent. | [docs](#pow) |\n| `prepend` | `prepend(v any, list any) ([]any, error)` | Prepends a value to the beginning of a list (produces a new list). | [docs](#prepend) |\n| `quote` | `quote(in any) string` | Surrounds a string with double-quote characters. | [docs](#quote) |\n| `rem` | `rem(a any, b any) any` | Returns the remainder from integer division. | [docs](#rem) |\n| `replaceAll` | `replaceAll(old string, new string, s any) string` | Replaces all occurrences of a substring. | [docs](#replaceall) |\n| `required` | `required(args ...any) (any, error)` | Returns the value unchanged, or fails template rendering when it is nil or an empty string. Takes the value alone, or a custom error message followed by the value; the default message is `can not render template: a required value was not set`. `required` is an alias. | [docs](#required) |\n| `reverse` | `reverse(in any) ([]any, error)` | Reverses a list (produces a new list). | [docs](#reverse) |\n| `semver` | `semver(version string) (*semver.Version, error)` | Parses a semantic version (a leading `v` and missing minor/patch parts are allowed) and returns a `*semver.Version` with methods such as `.Major`, `.Minor`, `.Patch`, `.Prerelease` and `.Metadata`. Fails on an invalid version. `semver` is an alias. | [docs](#semver) |\n| `semverCompare` | `semverCompare(constraint string, version string) (bool, error)` | Reports whether a version satisfies a semver constraint; the constraint comes first (`>=1.2.0`, `~1.2`, `^1.0`, ranges), the version second. Fails when either cannot be parsed. `semverCompare` is an alias. | [docs](#semvercompare) |\n| `seq` | `seq(n ...any) ([]int64, error)` | Returns a sequence from `start` to `end` in steps of `step`. | [docs](#seq) |\n| `shellQuote` | `shellQuote(in any) string` | Quotes a string for safe use in a POSIX shell. | [docs](#shellquote) |\n| `slice` | `slice(args ...any) []any` | Creates a slice (array). Useful when ranging over variables. | [docs](#slice) |\n| `sort` | `sort(args ...any) ([]any, error)` | Sorts a list using natural sort order. Maps and structs can be sorted by a named key. | [docs](#sort) |\n| `split` | `split(s string, sep string) []string` | Splits path into directory and file name. | [docs](#split) |\n| `splitN` | `splitN(s string, sep string, n int) []string` | Creates a slice by splitting a string on a delimiter with a count limit. | [docs](#splitn) |\n| `squote` | `squote(in any) string` | Surrounds a string with single-quote characters. | [docs](#squote) |\n| `startsWith` | `startsWith(s string, prefix string) bool` | Reports whether the first string begins with the second. Same as `hasPrefix`. | [docs](#startswith) |\n| `sub` | `sub(a any, b any) any` | Subtracts the second from the first operand. | [docs](#sub) |\n| `ternary` | `ternary(tval any, fval any, b any) any` | Returns one of two values depending on whether the third is truthy. | [docs](#ternary) |\n| `title` | `title(s any) string` | Converts a string to title-case. | [docs](#title) |\n| `toCSV` | `toCSV(args ...any) (string, error)` | Converts a `[][]string` to a CSV document. | [docs](#tocsv) |\n| `toJSON` | `toJSON(in any) (string, error)` | Converts an object to a JSON document. | [docs](#tojson) |\n| `toJSONPretty` | `toJSONPretty(indent string, in any) (string, error)` | Converts an object to a pretty-printed JSON document. | [docs](#tojsonpretty) |\n| `toLower` | `toLower(s any) string` | Converts to lower-case. | [docs](#tolower) |\n| `toTOML` | `toTOML(in any) (string, error)` | Converts an object to a TOML document. | [docs](#totoml) |\n| `toUpper` | `toUpper(s any) string` | Converts to upper-case. | [docs](#toupper) |\n| `toYAML` | `toYAML(in any) (string, error)` | Converts an object to a YAML document. | [docs](#toyaml) |\n| `toml` | `toml(in any) (any, error)` | Converts a TOML document into an object. | [docs](#toml) |\n| `trim` | `trim(s string, cutset string) string` | Removes the given characters from the beginning and end of a string. | [docs](#trim) |\n| `uniq` | `uniq(in any) ([]any, error)` | Removes duplicate values from a list, without changing order (produces a new list). | [docs](#uniq) |\n| `urlParse` | `urlParse(s any) (*url.URL, error)` | Parses a URL string. | [docs](#urlparse) |\n| `urldecode` | `urldecode(input string) (string, error)` | Reverses `urlencode`: decodes `%XX` escapes and turns `+` into a space. Fails on a malformed escape. | [docs](#urldecode) |\n| `urlencode` | `urlencode(input string) string` | Escapes a string for safe use in a URL query, encoding spaces as `+` and other reserved characters as `%XX`. | [docs](#urlencode) |\n| `values` | `values(in map[string]any) []any` | Returns a list of values from one or more maps (ordered by map position then key alphabetically). | [docs](#values) |\n| `xpath` | `xpath(xpathStr string, xmlStr string) ([]string, error)` | Evaluates an XPath expression against an XML string and returns the inner text of every matching node as a list of strings. Fails when the XML cannot be parsed or the expression is invalid. | [docs](#xpath) |\n| `xpathUpdate` | `xpathUpdate(expression string, document string, value string) (string, error)` | Replaces the value of every matching element, attribute, or text node with escaped literal text and returns the XML. Updating an element replaces its children. The function returns an error when the input or selection is invalid or no nodes match. | [docs](#xpathupdate) |\n| `yaml` | `yaml(in any) (map[string]any, error)` | Converts a YAML string into an object. | [docs](#yaml) |\n| `yamlArray` | `yamlArray(in any) ([]any, error)` | Converts a YAML string into a slice. | [docs](#yamlarray) |\n\n',html:`<h3 id="global-functions">Global functions</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>add</code></td>
<td><code>add(n ...any) any</code></td>
<td>Adds all given operands.</td>
<td><a href="#add">docs</a></td>
</tr>
<tr>
<td><code>append</code></td>
<td><code>append(v any, list any) ([]any, error)</code></td>
<td>Appends a value to the end of a list (produces a new list).</td>
<td><a href="#append">docs</a></td>
</tr>
<tr>
<td><code>assert</code></td>
<td><code>assert(args ...any) (string, error)</code></td>
<td>Fails template rendering with <code>assertion failed</code> (plus the optional message) unless the last argument is truthy; otherwise renders nothing. Takes the value alone, or a message string followed by the value. <code>assert</code> is an alias.</td>
<td><a href="#assert">docs</a></td>
</tr>
<tr>
<td><code>bool</code></td>
<td><code>bool(s any) bool</code></td>
<td>Converts a true-ish string to a boolean.</td>
<td><a href="#bool">docs</a></td>
</tr>
<tr>
<td><code>coalesce</code></td>
<td><code>coalesce(args ...any) any</code></td>
<td>Returns the first argument that is neither nil nor empty (an empty string, list, map, or a nil pointer counts as empty; <code>0</code> and <code>false</code> do not), or nil when every argument is empty. <code>coll.Coalesce</code> and <code>coalesce</code> are the same function.</td>
<td><a href="#coalesce">docs</a></td>
</tr>
<tr>
<td><code>contains</code></td>
<td><code>contains(s string, substr string) bool</code></td>
<td>Reports whether a substring is contained within a string.</td>
<td><a href="#contains">docs</a></td>
</tr>
<tr>
<td><code>csv</code></td>
<td><code>csv(args ...string) ([][]string, error)</code></td>
<td>Converts a CSV-format string into a 2-dimensional string array.</td>
<td><a href="#csv">docs</a></td>
</tr>
<tr>
<td><code>csvByColumn</code></td>
<td><code>csvByColumn(args ...string) (map[string][]string, error)</code></td>
<td>Like <code>csvByRow</code>, but returns a columnar map.</td>
<td><a href="#csvbycolumn">docs</a></td>
</tr>
<tr>
<td><code>csvByRow</code></td>
<td><code>csvByRow(args ...string) ([]map[string]string, error)</code></td>
<td>Converts a CSV-format string into a slice of maps.</td>
<td><a href="#csvbyrow">docs</a></td>
</tr>
<tr>
<td><code>default</code></td>
<td><code>default(def any, in any) any</code></td>
<td>Provides a default value for empty inputs.</td>
<td><a href="#default">docs</a></td>
</tr>
<tr>
<td><code>dict</code></td>
<td><code>dict(in ...any) (map[string]any, error)</code></td>
<td>Creates a map with string keys from key/value pairs.</td>
<td><a href="#dict">docs</a></td>
</tr>
<tr>
<td><code>div</code></td>
<td><code>div(a any, b any) (any, error)</code></td>
<td>Divides the first number by the second (result is <code>float64</code>).</td>
<td><a href="#div">docs</a></td>
</tr>
<tr>
<td><code>endsWith</code></td>
<td><code>endsWith(s string, suffix string) bool</code></td>
<td>Reports whether the first string ends with the second. Same as <code>hasSuffix</code>.</td>
<td><a href="#endswith">docs</a></td>
</tr>
<tr>
<td><code>fail</code></td>
<td><code>fail(args ...any) (string, error)</code></td>
<td>Causes template generation to fail immediately, with an optional message.</td>
<td><a href="#fail">docs</a></td>
</tr>
<tr>
<td><code>first</code></td>
<td><code>first(in any) any</code></td>
<td>Returns the first element of a list, the first character of a string, or the value at the lexicographically smallest key of a <code>map[string]any</code>. Returns nil for nil input or an empty list or map, and <code>&quot;&quot;</code> for an empty string. <code>coll.First</code> and <code>first</code> are the same function.</td>
<td><a href="#first">docs</a></td>
</tr>
<tr>
<td><code>flatten</code></td>
<td><code>flatten(args ...any) ([]any, error)</code></td>
<td>Flattens a nested list. Defaults to complete flattening; can be limited with <code>depth</code>.</td>
<td><a href="#flatten">docs</a></td>
</tr>
<tr>
<td><code>getHealth</code></td>
<td><code>getHealth(in any) kubernetes.HealthStatus</code></td>
<td>Returns the health assessment of a resource. Read its message with <code>{{ (k8s.GetHealth .pod).Message }}</code>. The global alias is <code>getHealth</code>.</td>
<td><a href="#k8sgethealth">docs</a></td>
</tr>
<tr>
<td><code>getStatus</code></td>
<td><code>getStatus(in any) string</code></td>
<td>Returns the resource status and message as a single string. Use <code>{{ k8s.GetStatus .pod }}</code> or <code>{{ getStatus .pod }}</code>.</td>
<td><a href="#k8sgetstatus">docs</a></td>
</tr>
<tr>
<td><code>has</code></td>
<td><code>has(in any, key string) bool</code></td>
<td>Reports whether a given object has a property with the given key, or whether a slice contains the given value.</td>
<td><a href="#has">docs</a></td>
</tr>
<tr>
<td><code>hasPrefix</code></td>
<td><code>hasPrefix(s string, prefix string) bool</code></td>
<td>Tests whether a string begins with a certain prefix.</td>
<td><a href="#hasprefix">docs</a></td>
</tr>
<tr>
<td><code>hasSuffix</code></td>
<td><code>hasSuffix(s string, suffix string) bool</code></td>
<td>Tests whether a string ends with a certain suffix.</td>
<td><a href="#hassuffix">docs</a></td>
</tr>
<tr>
<td><code>humanDuration</code></td>
<td><code>humanDuration(duration any) string</code></td>
<td>Formats a duration compactly: under a second in <code>ns</code>/<code>µs</code>/<code>ms</code>, over a day as days, hours and minutes (<code>1d2h</code>), over a week as weeks, days and hours (<code>1w1d8h</code>). Accepts a <code>time.Duration</code>, an <code>int64</code> or a <code>float64</code> number of nanoseconds; any other type (including a plain template integer literal) gives <code>&quot;&quot;</code>. <code>humanDuration</code> is an alias.</td>
<td><a href="#humanduration">docs</a></td>
</tr>
<tr>
<td><code>humanSize</code></td>
<td><code>humanSize(size any) string</code></td>
<td>Formats a byte count with a binary (1024-based) unit suffix <code>B</code>, <code>K</code>, <code>M</code>, <code>G</code>, <code>T</code>, <code>P</code> or <code>E</code> and at most one decimal. Accepts integers, floats or a base-10 string (<code>&quot;NaN&quot;</code> when the string is not a number). <code>humanSize</code> is an alias.</td>
<td><a href="#humansize">docs</a></td>
</tr>
<tr>
<td><code>in_business_hours</code></td>
<td><code>in_business_hours(value string) (any, error)</code></td>
<td>Alias of <code>time.InBusinessHour</code>: reports whether a timestamp string falls within business hours (the <code>business_hours</code> property, or Monday to Friday 09:00–17:00 by default).</td>
<td><a href="#in_business_hours">docs</a></td>
</tr>
<tr>
<td><code>indent</code></td>
<td><code>indent(args ...any) (string, error)</code></td>
<td>Indents each line of a string.</td>
<td><a href="#indent">docs</a></td>
</tr>
<tr>
<td><code>isHealthy</code></td>
<td><code>isHealthy(in any) bool</code></td>
<td>Reports whether the resource is healthy. Use <code>{{ k8s.IsHealthy .pod }}</code> or <code>{{ isHealthy .pod }}</code>.</td>
<td><a href="#k8sishealthy">docs</a></td>
</tr>
<tr>
<td><code>isKind</code></td>
<td><code>isKind(kind string, arg any) bool</code></td>
<td>Reports whether the argument is of the given Kind.</td>
<td><a href="#iskind">docs</a></td>
</tr>
<tr>
<td><code>isReady</code></td>
<td><code>isReady(in any) bool</code></td>
<td>Reports the readiness flag from the resource health assessment. Use <code>{{ k8s.IsReady .pod }}</code> or <code>{{ isReady .pod }}</code>.</td>
<td><a href="#k8sisready">docs</a></td>
</tr>
<tr>
<td><code>jmespath</code></td>
<td><code>jmespath(jmesPath string, in any) (any, error)</code></td>
<td>Evaluates a <a href="https://jmespath.org/">JMESPath</a> expression against an object or JSON string.</td>
<td><a href="#jmespath">docs</a></td>
</tr>
<tr>
<td><code>join</code></td>
<td><code>join(in any, sep string) (string, error)</code></td>
<td>Concatenates array elements into a string with a separator.</td>
<td><a href="#join">docs</a></td>
</tr>
<tr>
<td><code>jq</code></td>
<td><code>jq(jqExpr string, in any) (any, error)</code></td>
<td>Filters input using the <a href="https://stedolan.github.io/jq/">jq query language</a>, implemented via <a href="https://github.com/itchyny/gojq">gojq</a>.</td>
<td><a href="#jq">docs</a></td>
</tr>
<tr>
<td><code>json</code></td>
<td><code>json(in any) (map[string]any, error)</code></td>
<td>Converts a JSON string into an object.</td>
<td><a href="#json">docs</a></td>
</tr>
<tr>
<td><code>jsonArray</code></td>
<td><code>jsonArray(in any) ([]any, error)</code></td>
<td>Converts a JSON string into a slice. Only works for JSON Arrays.</td>
<td><a href="#jsonarray">docs</a></td>
</tr>
<tr>
<td><code>jsonpath</code></td>
<td><code>jsonpath(jsonPath string, in any) (any, error)</code></td>
<td>Evaluates a <a href="https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base">JSONPath</a> expression against an object or JSON string.</td>
<td><a href="#jsonpath">docs</a></td>
</tr>
<tr>
<td><code>keyValToMap</code></td>
<td><code>keyValToMap(s string) (map[string]string, error)</code></td>
<td>Parses comma-separated <code>key=value</code> pairs into a map of strings, trimming whitespace around each pair. Fails when a pair does not contain exactly one <code>=</code>.</td>
<td><a href="#keyvaltomap">docs</a></td>
</tr>
<tr>
<td><code>keys</code></td>
<td><code>keys(in map[string]any) []string</code></td>
<td>Returns a list of keys from one or more maps (ordered by map position then alphabetically).</td>
<td><a href="#keys">docs</a></td>
</tr>
<tr>
<td><code>kind</code></td>
<td><code>kind(arg any) string</code></td>
<td>Reports the <em>kind</em> of the given argument.</td>
<td><a href="#kind">docs</a></td>
</tr>
<tr>
<td><code>last</code></td>
<td><code>last(in any) any</code></td>
<td>Returns the last element of a list, the last character of a string, or the value at the lexicographically largest key of a <code>map[string]any</code>. Returns nil for nil input or an empty list or map, and <code>&quot;&quot;</code> for an empty string. <code>coll.Last</code> and <code>last</code> are the same function.</td>
<td><a href="#last">docs</a></td>
</tr>
<tr>
<td><code>mapToKeyVal</code></td>
<td><code>mapToKeyVal(m map[string]any) string</code></td>
<td>Formats a map as comma-separated <code>key=value</code> pairs, in map iteration order (unordered for more than one key).</td>
<td><a href="#maptokeyval">docs</a></td>
</tr>
<tr>
<td><code>matchLabel</code></td>
<td><code>matchLabel(labels map[string]any, key string, valuePatterns ...string) bool</code></td>
<td>Reports whether the value of <code>key</code> in a labels map matches any of the patterns. Patterns are case-insensitive, may be comma-separated, use <code>*</code> as a prefix/suffix wildcard and <code>!</code> to exclude; a missing key (or a non-string value) matches only when every pattern is an exclusion.</td>
<td><a href="#matchlabel">docs</a></td>
</tr>
<tr>
<td><code>merge</code></td>
<td><code>merge(dst map[string]any, src ...map[string]any) (map[string]any, error)</code></td>
<td>Combines multiple maps. The first map is the base; subsequent maps provide overrides (left-to-right precedence).</td>
<td><a href="#merge">docs</a></td>
</tr>
<tr>
<td><code>mul</code></td>
<td><code>mul(n ...any) any</code></td>
<td>Multiplies all given operands.</td>
<td><a href="#mul">docs</a></td>
</tr>
<tr>
<td><code>neat</code></td>
<td><code>neat(in string) (string, error)</code></td>
<td>Removes generated fields and defaults from a YAML or JSON manifest string, preserving its format. Use <code>{{ k8s.Neat .manifest }}</code> or <code>{{ neat .manifest }}</code>.</td>
<td><a href="#k8sneat">docs</a></td>
</tr>
<tr>
<td><code>parseDateTime</code></td>
<td><code>parseDateTime(timeStr string) *time.Time</code></td>
<td>Parses a timestamp string into a <code>*time.Time</code>, trying in order: a datemath expression (starting with <code>now</code>, or containing <code>/</code>, such as <code>now-1h</code> or <code>now/d</code>), Unix seconds or milliseconds, RFC 3339 (with or without fractional seconds or zone), <code>2006-01-02</code>, <code>2006-01-02 15:04:05[.fff]</code> and <code>2006-01-02 15:04:05 MST</code>. Returns nil for an empty or unrecognised string instead of failing.</td>
<td><a href="#parsedatetime">docs</a></td>
</tr>
<tr>
<td><code>pow</code></td>
<td><code>pow(a any, b any) any</code></td>
<td>Calculates an exponent.</td>
<td><a href="#pow">docs</a></td>
</tr>
<tr>
<td><code>prepend</code></td>
<td><code>prepend(v any, list any) ([]any, error)</code></td>
<td>Prepends a value to the beginning of a list (produces a new list).</td>
<td><a href="#prepend">docs</a></td>
</tr>
<tr>
<td><code>quote</code></td>
<td><code>quote(in any) string</code></td>
<td>Surrounds a string with double-quote characters.</td>
<td><a href="#quote">docs</a></td>
</tr>
<tr>
<td><code>rem</code></td>
<td><code>rem(a any, b any) any</code></td>
<td>Returns the remainder from integer division.</td>
<td><a href="#rem">docs</a></td>
</tr>
<tr>
<td><code>replaceAll</code></td>
<td><code>replaceAll(old string, new string, s any) string</code></td>
<td>Replaces all occurrences of a substring.</td>
<td><a href="#replaceall">docs</a></td>
</tr>
<tr>
<td><code>required</code></td>
<td><code>required(args ...any) (any, error)</code></td>
<td>Returns the value unchanged, or fails template rendering when it is nil or an empty string. Takes the value alone, or a custom error message followed by the value; the default message is <code>can not render template: a required value was not set</code>. <code>required</code> is an alias.</td>
<td><a href="#required">docs</a></td>
</tr>
<tr>
<td><code>reverse</code></td>
<td><code>reverse(in any) ([]any, error)</code></td>
<td>Reverses a list (produces a new list).</td>
<td><a href="#reverse">docs</a></td>
</tr>
<tr>
<td><code>semver</code></td>
<td><code>semver(version string) (*semver.Version, error)</code></td>
<td>Parses a semantic version (a leading <code>v</code> and missing minor/patch parts are allowed) and returns a <code>*semver.Version</code> with methods such as <code>.Major</code>, <code>.Minor</code>, <code>.Patch</code>, <code>.Prerelease</code> and <code>.Metadata</code>. Fails on an invalid version. <code>semver</code> is an alias.</td>
<td><a href="#semver">docs</a></td>
</tr>
<tr>
<td><code>semverCompare</code></td>
<td><code>semverCompare(constraint string, version string) (bool, error)</code></td>
<td>Reports whether a version satisfies a semver constraint; the constraint comes first (<code>&gt;=1.2.0</code>, <code>~1.2</code>, <code>^1.0</code>, ranges), the version second. Fails when either cannot be parsed. <code>semverCompare</code> is an alias.</td>
<td><a href="#semvercompare">docs</a></td>
</tr>
<tr>
<td><code>seq</code></td>
<td><code>seq(n ...any) ([]int64, error)</code></td>
<td>Returns a sequence from <code>start</code> to <code>end</code> in steps of <code>step</code>.</td>
<td><a href="#seq">docs</a></td>
</tr>
<tr>
<td><code>shellQuote</code></td>
<td><code>shellQuote(in any) string</code></td>
<td>Quotes a string for safe use in a POSIX shell.</td>
<td><a href="#shellquote">docs</a></td>
</tr>
<tr>
<td><code>slice</code></td>
<td><code>slice(args ...any) []any</code></td>
<td>Creates a slice (array). Useful when ranging over variables.</td>
<td><a href="#slice">docs</a></td>
</tr>
<tr>
<td><code>sort</code></td>
<td><code>sort(args ...any) ([]any, error)</code></td>
<td>Sorts a list using natural sort order. Maps and structs can be sorted by a named key.</td>
<td><a href="#sort">docs</a></td>
</tr>
<tr>
<td><code>split</code></td>
<td><code>split(s string, sep string) []string</code></td>
<td>Splits path into directory and file name.</td>
<td><a href="#split">docs</a></td>
</tr>
<tr>
<td><code>splitN</code></td>
<td><code>splitN(s string, sep string, n int) []string</code></td>
<td>Creates a slice by splitting a string on a delimiter with a count limit.</td>
<td><a href="#splitn">docs</a></td>
</tr>
<tr>
<td><code>squote</code></td>
<td><code>squote(in any) string</code></td>
<td>Surrounds a string with single-quote characters.</td>
<td><a href="#squote">docs</a></td>
</tr>
<tr>
<td><code>startsWith</code></td>
<td><code>startsWith(s string, prefix string) bool</code></td>
<td>Reports whether the first string begins with the second. Same as <code>hasPrefix</code>.</td>
<td><a href="#startswith">docs</a></td>
</tr>
<tr>
<td><code>sub</code></td>
<td><code>sub(a any, b any) any</code></td>
<td>Subtracts the second from the first operand.</td>
<td><a href="#sub">docs</a></td>
</tr>
<tr>
<td><code>ternary</code></td>
<td><code>ternary(tval any, fval any, b any) any</code></td>
<td>Returns one of two values depending on whether the third is truthy.</td>
<td><a href="#ternary">docs</a></td>
</tr>
<tr>
<td><code>title</code></td>
<td><code>title(s any) string</code></td>
<td>Converts a string to title-case.</td>
<td><a href="#title">docs</a></td>
</tr>
<tr>
<td><code>toCSV</code></td>
<td><code>toCSV(args ...any) (string, error)</code></td>
<td>Converts a <code>[][]string</code> to a CSV document.</td>
<td><a href="#tocsv">docs</a></td>
</tr>
<tr>
<td><code>toJSON</code></td>
<td><code>toJSON(in any) (string, error)</code></td>
<td>Converts an object to a JSON document.</td>
<td><a href="#tojson">docs</a></td>
</tr>
<tr>
<td><code>toJSONPretty</code></td>
<td><code>toJSONPretty(indent string, in any) (string, error)</code></td>
<td>Converts an object to a pretty-printed JSON document.</td>
<td><a href="#tojsonpretty">docs</a></td>
</tr>
<tr>
<td><code>toLower</code></td>
<td><code>toLower(s any) string</code></td>
<td>Converts to lower-case.</td>
<td><a href="#tolower">docs</a></td>
</tr>
<tr>
<td><code>toTOML</code></td>
<td><code>toTOML(in any) (string, error)</code></td>
<td>Converts an object to a TOML document.</td>
<td><a href="#totoml">docs</a></td>
</tr>
<tr>
<td><code>toUpper</code></td>
<td><code>toUpper(s any) string</code></td>
<td>Converts to upper-case.</td>
<td><a href="#toupper">docs</a></td>
</tr>
<tr>
<td><code>toYAML</code></td>
<td><code>toYAML(in any) (string, error)</code></td>
<td>Converts an object to a YAML document.</td>
<td><a href="#toyaml">docs</a></td>
</tr>
<tr>
<td><code>toml</code></td>
<td><code>toml(in any) (any, error)</code></td>
<td>Converts a TOML document into an object.</td>
<td><a href="#toml">docs</a></td>
</tr>
<tr>
<td><code>trim</code></td>
<td><code>trim(s string, cutset string) string</code></td>
<td>Removes the given characters from the beginning and end of a string.</td>
<td><a href="#trim">docs</a></td>
</tr>
<tr>
<td><code>uniq</code></td>
<td><code>uniq(in any) ([]any, error)</code></td>
<td>Removes duplicate values from a list, without changing order (produces a new list).</td>
<td><a href="#uniq">docs</a></td>
</tr>
<tr>
<td><code>urlParse</code></td>
<td><code>urlParse(s any) (*url.URL, error)</code></td>
<td>Parses a URL string.</td>
<td><a href="#urlparse">docs</a></td>
</tr>
<tr>
<td><code>urldecode</code></td>
<td><code>urldecode(input string) (string, error)</code></td>
<td>Reverses <code>urlencode</code>: decodes <code>%XX</code> escapes and turns <code>+</code> into a space. Fails on a malformed escape.</td>
<td><a href="#urldecode">docs</a></td>
</tr>
<tr>
<td><code>urlencode</code></td>
<td><code>urlencode(input string) string</code></td>
<td>Escapes a string for safe use in a URL query, encoding spaces as <code>+</code> and other reserved characters as <code>%XX</code>.</td>
<td><a href="#urlencode">docs</a></td>
</tr>
<tr>
<td><code>values</code></td>
<td><code>values(in map[string]any) []any</code></td>
<td>Returns a list of values from one or more maps (ordered by map position then key alphabetically).</td>
<td><a href="#values">docs</a></td>
</tr>
<tr>
<td><code>xpath</code></td>
<td><code>xpath(xpathStr string, xmlStr string) ([]string, error)</code></td>
<td>Evaluates an XPath expression against an XML string and returns the inner text of every matching node as a list of strings. Fails when the XML cannot be parsed or the expression is invalid.</td>
<td><a href="#xpath">docs</a></td>
</tr>
<tr>
<td><code>xpathUpdate</code></td>
<td><code>xpathUpdate(expression string, document string, value string) (string, error)</code></td>
<td>Replaces the value of every matching element, attribute, or text node with escaped literal text and returns the XML. Updating an element replaces its children. The function returns an error when the input or selection is invalid or no nodes match.</td>
<td><a href="#xpathupdate">docs</a></td>
</tr>
<tr>
<td><code>yaml</code></td>
<td><code>yaml(in any) (map[string]any, error)</code></td>
<td>Converts a YAML string into an object.</td>
<td><a href="#yaml">docs</a></td>
</tr>
<tr>
<td><code>yamlArray</code></td>
<td><code>yamlArray(in any) ([]any, error)</code></td>
<td>Converts a YAML string into a slice.</td>
<td><a href="#yamlarray">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"base64-1",title:"base64",level:3,markdown:"### base64\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `base64.Decode` | `base64.Decode(in any) (string, error)` | Decodes a Base64 string. Supports both standard and URL-safe encodings. | [docs](#decode) |\n| `base64.DecodeBytes` | `base64.DecodeBytes(in any) ([]byte, error)` | Decodes a Base64 string (standard, else URL-safe encoding) and returns the raw bytes instead of a string; the input is converted to a string first. Fails when the input is neither encoding. | [docs](#decodebytes) |\n| `base64.Encode` | `base64.Encode(in any) (string, error)` | Encodes data as a Base64 string (standard Base64 encoding, [RFC4648 §4](https://tools.ietf.org/html/rfc4648#section-4)). | [docs](#encode) |\n\n",html:`<h3 id="base64-1">base64</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>base64.Decode</code></td>
<td><code>base64.Decode(in any) (string, error)</code></td>
<td>Decodes a Base64 string. Supports both standard and URL-safe encodings.</td>
<td><a href="#decode">docs</a></td>
</tr>
<tr>
<td><code>base64.DecodeBytes</code></td>
<td><code>base64.DecodeBytes(in any) ([]byte, error)</code></td>
<td>Decodes a Base64 string (standard, else URL-safe encoding) and returns the raw bytes instead of a string; the input is converted to a string first. Fails when the input is neither encoding.</td>
<td><a href="#decodebytes">docs</a></td>
</tr>
<tr>
<td><code>base64.Encode</code></td>
<td><code>base64.Encode(in any) (string, error)</code></td>
<td>Encodes data as a Base64 string (standard Base64 encoding, <a href="https://tools.ietf.org/html/rfc4648#section-4">RFC4648 §4</a>).</td>
<td><a href="#encode">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"coll",title:"coll",level:3,markdown:'### coll\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `coll.Append` | `coll.Append(v any, list any) ([]any, error)` | Appends a value to the end of a list (produces a new list). | [docs](#append) |\n| `coll.Coalesce` | `coll.Coalesce(args ...any) any` | Returns the first argument that is neither nil nor empty (an empty string, list, map, or a nil pointer counts as empty; `0` and `false` do not), or nil when every argument is empty. `coll.Coalesce` and `coalesce` are the same function. | [docs](#coalesce) |\n| `coll.Dict` | `coll.Dict(in ...any) (map[string]any, error)` | Creates a map with string keys from key/value pairs. | [docs](#dict) |\n| `coll.First` | `coll.First(in any) any` | Returns the first element of a list, the first character of a string, or the value at the lexicographically smallest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.First` and `first` are the same function. | [docs](#first) |\n| `coll.Flatten` | `coll.Flatten(args ...any) ([]any, error)` | Flattens a nested list. Defaults to complete flattening; can be limited with `depth`. | [docs](#flatten) |\n| `coll.Has` | `coll.Has(in any, key string) bool` | Reports whether a given object has a property with the given key, or whether a slice contains the given value. | [docs](#has) |\n| `coll.JQ` | `coll.JQ(jqExpr string, in any) (any, error)` | Filters input using the [jq query language](https://stedolan.github.io/jq/), implemented via [gojq](https://github.com/itchyny/gojq). | [docs](#jq) |\n| `coll.Keys` | `coll.Keys(in map[string]any) []string` | Returns a list of keys from one or more maps (ordered by map position then alphabetically). | [docs](#keys) |\n| `coll.Last` | `coll.Last(in any) any` | Returns the last element of a list, the last character of a string, or the value at the lexicographically largest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.Last` and `last` are the same function. | [docs](#last) |\n| `coll.Merge` | `coll.Merge(dst map[string]any, src ...map[string]any) (map[string]any, error)` | Combines multiple maps. The first map is the base; subsequent maps provide overrides (left-to-right precedence). | [docs](#merge) |\n| `coll.Omit` | `coll.Omit(args ...any) (map[string]any, error)` | Returns a new map without the specified keys. | [docs](#omit) |\n| `coll.Pick` | `coll.Pick(args ...any) (map[string]any, error)` | Returns a new map containing only the specified keys. | [docs](#pick) |\n| `coll.Prepend` | `coll.Prepend(v any, list any) ([]any, error)` | Prepends a value to the beginning of a list (produces a new list). | [docs](#prepend) |\n| `coll.Reverse` | `coll.Reverse(in any) ([]any, error)` | Reverses a list (produces a new list). | [docs](#reverse) |\n| `coll.Slice` | `coll.Slice(args ...any) []any` | Creates a slice (array). Useful when ranging over variables. | [docs](#slice) |\n| `coll.Sort` | `coll.Sort(args ...any) ([]any, error)` | Sorts a list using natural sort order. Maps and structs can be sorted by a named key. | [docs](#sort) |\n| `coll.Uniq` | `coll.Uniq(in any) ([]any, error)` | Removes duplicate values from a list, without changing order (produces a new list). | [docs](#uniq) |\n| `coll.Values` | `coll.Values(in map[string]any) []any` | Returns a list of values from one or more maps (ordered by map position then key alphabetically). | [docs](#values) |\n\n',html:`<h3 id="coll">coll</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>coll.Append</code></td>
<td><code>coll.Append(v any, list any) ([]any, error)</code></td>
<td>Appends a value to the end of a list (produces a new list).</td>
<td><a href="#append">docs</a></td>
</tr>
<tr>
<td><code>coll.Coalesce</code></td>
<td><code>coll.Coalesce(args ...any) any</code></td>
<td>Returns the first argument that is neither nil nor empty (an empty string, list, map, or a nil pointer counts as empty; <code>0</code> and <code>false</code> do not), or nil when every argument is empty. <code>coll.Coalesce</code> and <code>coalesce</code> are the same function.</td>
<td><a href="#coalesce">docs</a></td>
</tr>
<tr>
<td><code>coll.Dict</code></td>
<td><code>coll.Dict(in ...any) (map[string]any, error)</code></td>
<td>Creates a map with string keys from key/value pairs.</td>
<td><a href="#dict">docs</a></td>
</tr>
<tr>
<td><code>coll.First</code></td>
<td><code>coll.First(in any) any</code></td>
<td>Returns the first element of a list, the first character of a string, or the value at the lexicographically smallest key of a <code>map[string]any</code>. Returns nil for nil input or an empty list or map, and <code>&quot;&quot;</code> for an empty string. <code>coll.First</code> and <code>first</code> are the same function.</td>
<td><a href="#first">docs</a></td>
</tr>
<tr>
<td><code>coll.Flatten</code></td>
<td><code>coll.Flatten(args ...any) ([]any, error)</code></td>
<td>Flattens a nested list. Defaults to complete flattening; can be limited with <code>depth</code>.</td>
<td><a href="#flatten">docs</a></td>
</tr>
<tr>
<td><code>coll.Has</code></td>
<td><code>coll.Has(in any, key string) bool</code></td>
<td>Reports whether a given object has a property with the given key, or whether a slice contains the given value.</td>
<td><a href="#has">docs</a></td>
</tr>
<tr>
<td><code>coll.JQ</code></td>
<td><code>coll.JQ(jqExpr string, in any) (any, error)</code></td>
<td>Filters input using the <a href="https://stedolan.github.io/jq/">jq query language</a>, implemented via <a href="https://github.com/itchyny/gojq">gojq</a>.</td>
<td><a href="#jq">docs</a></td>
</tr>
<tr>
<td><code>coll.Keys</code></td>
<td><code>coll.Keys(in map[string]any) []string</code></td>
<td>Returns a list of keys from one or more maps (ordered by map position then alphabetically).</td>
<td><a href="#keys">docs</a></td>
</tr>
<tr>
<td><code>coll.Last</code></td>
<td><code>coll.Last(in any) any</code></td>
<td>Returns the last element of a list, the last character of a string, or the value at the lexicographically largest key of a <code>map[string]any</code>. Returns nil for nil input or an empty list or map, and <code>&quot;&quot;</code> for an empty string. <code>coll.Last</code> and <code>last</code> are the same function.</td>
<td><a href="#last">docs</a></td>
</tr>
<tr>
<td><code>coll.Merge</code></td>
<td><code>coll.Merge(dst map[string]any, src ...map[string]any) (map[string]any, error)</code></td>
<td>Combines multiple maps. The first map is the base; subsequent maps provide overrides (left-to-right precedence).</td>
<td><a href="#merge">docs</a></td>
</tr>
<tr>
<td><code>coll.Omit</code></td>
<td><code>coll.Omit(args ...any) (map[string]any, error)</code></td>
<td>Returns a new map without the specified keys.</td>
<td><a href="#omit">docs</a></td>
</tr>
<tr>
<td><code>coll.Pick</code></td>
<td><code>coll.Pick(args ...any) (map[string]any, error)</code></td>
<td>Returns a new map containing only the specified keys.</td>
<td><a href="#pick">docs</a></td>
</tr>
<tr>
<td><code>coll.Prepend</code></td>
<td><code>coll.Prepend(v any, list any) ([]any, error)</code></td>
<td>Prepends a value to the beginning of a list (produces a new list).</td>
<td><a href="#prepend">docs</a></td>
</tr>
<tr>
<td><code>coll.Reverse</code></td>
<td><code>coll.Reverse(in any) ([]any, error)</code></td>
<td>Reverses a list (produces a new list).</td>
<td><a href="#reverse">docs</a></td>
</tr>
<tr>
<td><code>coll.Slice</code></td>
<td><code>coll.Slice(args ...any) []any</code></td>
<td>Creates a slice (array). Useful when ranging over variables.</td>
<td><a href="#slice">docs</a></td>
</tr>
<tr>
<td><code>coll.Sort</code></td>
<td><code>coll.Sort(args ...any) ([]any, error)</code></td>
<td>Sorts a list using natural sort order. Maps and structs can be sorted by a named key.</td>
<td><a href="#sort">docs</a></td>
</tr>
<tr>
<td><code>coll.Uniq</code></td>
<td><code>coll.Uniq(in any) ([]any, error)</code></td>
<td>Removes duplicate values from a list, without changing order (produces a new list).</td>
<td><a href="#uniq">docs</a></td>
</tr>
<tr>
<td><code>coll.Values</code></td>
<td><code>coll.Values(in map[string]any) []any</code></td>
<td>Returns a list of values from one or more maps (ordered by map position then key alphabetically).</td>
<td><a href="#values">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"conv",title:"conv",level:3,markdown:'### conv\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `conv.Atoi` | `conv.Atoi(s any) int` | Converts the input to a string and parses it as a base-10 `int`, returning `0` when it is not a whole number (no whitespace, decimals or hex). | [docs](#atoi) |\n| `conv.Bool` | `conv.Bool(s any) bool` | Converts a true-ish string to a boolean. | [docs](#bool) |\n| `conv.Default` | `conv.Default(def any, in any) any` | Provides a default value for empty inputs. | [docs](#default) |\n| `conv.Dict` | `conv.Dict(in ...any) (map[string]any, error)` | Same as [`coll.Dict`](#dict) — creates a map with string keys. | [docs](#dict-1) |\n| `conv.Has` | `conv.Has(in any, key string) bool` | Same as [`coll.has`](#has). | [docs](#has-1) |\n| `conv.Join` | `conv.Join(in any, sep string) (string, error)` | Concatenates array elements into a string with a separator. | [docs](#join) |\n| `conv.ParseFloat` | `conv.ParseFloat(s any, bitSize int) float64` | Parses a string as a `float64`. | [docs](#parsefloat) |\n| `conv.ParseInt` | `conv.ParseInt(s any, base int, bitSize int) int64` | Parses a string as an `int64` with a given base. | [docs](#parseint) |\n| `conv.ParseUint` | `conv.ParseUint(s any, base int, bitSize int) uint64` | Parses a string as a `uint64`. | [docs](#parseuint) |\n| `conv.Slice` | `conv.Slice(args ...any) []any` | Creates a slice. Same as [`coll.slice`](#slice). | [docs](#slice-1) |\n| `conv.ToBool` | `conv.ToBool(in any) bool` | Converts input to a boolean. `true` values: `1`, `"t"`, `"true"`, `"yes"` (any case). | [docs](#tobool) |\n| `conv.ToBools` | `conv.ToBools(in ...any) []bool` | Converts a list of inputs to an array of booleans. | [docs](#tobools) |\n| `conv.ToFloat64` | `conv.ToFloat64(in any) float64` | Converts input to a `float64`. | [docs](#tofloat64) |\n| `conv.ToFloat64s` | `conv.ToFloat64s(in ...any) []float64` | Converts multiple inputs to an array of `float64`s. | [docs](#tofloat64s) |\n| `conv.ToInt` | `conv.ToInt(in any) int` | Converts input to an `int`. | [docs](#toint) |\n| `conv.ToInt64` | `conv.ToInt64(in any) int64` | Converts input to an `int64`. | [docs](#toint64) |\n| `conv.ToInt64s` | `conv.ToInt64s(in ...any) []int64` | Converts each argument to an `int64` (as `conv.ToInt64` does) and returns them as a list; an unconvertible value becomes `0`. | [docs](#toint64s) |\n| `conv.ToInts` | `conv.ToInts(in ...any) []int` | Converts each argument to an `int` (as `conv.ToInt` does) and returns them as a list; an unconvertible value becomes `0`. | [docs](#toints) |\n| `conv.ToString` | `conv.ToString(in any) string` | Converts any input to a `string`. | [docs](#tostring) |\n| `conv.ToStrings` | `conv.ToStrings(in ...any) []string` | Converts multiple inputs to an array of `string`s. | [docs](#tostrings) |\n| `conv.URL` | `conv.URL(s any) (*url.URL, error)` | Parses the input (converted to a string) as a URL and returns a Go `*url.URL`, whose fields such as `.Host`, `.Port`, `.Path` and `.Query` can be read. Fails when the string is not a valid URL. `urlParse` is an alias. | [docs](#url) |\n\n',html:`<h3 id="conv">conv</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>conv.Atoi</code></td>
<td><code>conv.Atoi(s any) int</code></td>
<td>Converts the input to a string and parses it as a base-10 <code>int</code>, returning <code>0</code> when it is not a whole number (no whitespace, decimals or hex).</td>
<td><a href="#atoi">docs</a></td>
</tr>
<tr>
<td><code>conv.Bool</code></td>
<td><code>conv.Bool(s any) bool</code></td>
<td>Converts a true-ish string to a boolean.</td>
<td><a href="#bool">docs</a></td>
</tr>
<tr>
<td><code>conv.Default</code></td>
<td><code>conv.Default(def any, in any) any</code></td>
<td>Provides a default value for empty inputs.</td>
<td><a href="#default">docs</a></td>
</tr>
<tr>
<td><code>conv.Dict</code></td>
<td><code>conv.Dict(in ...any) (map[string]any, error)</code></td>
<td>Same as <a href="#dict"><code>coll.Dict</code></a> — creates a map with string keys.</td>
<td><a href="#dict-1">docs</a></td>
</tr>
<tr>
<td><code>conv.Has</code></td>
<td><code>conv.Has(in any, key string) bool</code></td>
<td>Same as <a href="#has"><code>coll.has</code></a>.</td>
<td><a href="#has-1">docs</a></td>
</tr>
<tr>
<td><code>conv.Join</code></td>
<td><code>conv.Join(in any, sep string) (string, error)</code></td>
<td>Concatenates array elements into a string with a separator.</td>
<td><a href="#join">docs</a></td>
</tr>
<tr>
<td><code>conv.ParseFloat</code></td>
<td><code>conv.ParseFloat(s any, bitSize int) float64</code></td>
<td>Parses a string as a <code>float64</code>.</td>
<td><a href="#parsefloat">docs</a></td>
</tr>
<tr>
<td><code>conv.ParseInt</code></td>
<td><code>conv.ParseInt(s any, base int, bitSize int) int64</code></td>
<td>Parses a string as an <code>int64</code> with a given base.</td>
<td><a href="#parseint">docs</a></td>
</tr>
<tr>
<td><code>conv.ParseUint</code></td>
<td><code>conv.ParseUint(s any, base int, bitSize int) uint64</code></td>
<td>Parses a string as a <code>uint64</code>.</td>
<td><a href="#parseuint">docs</a></td>
</tr>
<tr>
<td><code>conv.Slice</code></td>
<td><code>conv.Slice(args ...any) []any</code></td>
<td>Creates a slice. Same as <a href="#slice"><code>coll.slice</code></a>.</td>
<td><a href="#slice-1">docs</a></td>
</tr>
<tr>
<td><code>conv.ToBool</code></td>
<td><code>conv.ToBool(in any) bool</code></td>
<td>Converts input to a boolean. <code>true</code> values: <code>1</code>, <code>&quot;t&quot;</code>, <code>&quot;true&quot;</code>, <code>&quot;yes&quot;</code> (any case).</td>
<td><a href="#tobool">docs</a></td>
</tr>
<tr>
<td><code>conv.ToBools</code></td>
<td><code>conv.ToBools(in ...any) []bool</code></td>
<td>Converts a list of inputs to an array of booleans.</td>
<td><a href="#tobools">docs</a></td>
</tr>
<tr>
<td><code>conv.ToFloat64</code></td>
<td><code>conv.ToFloat64(in any) float64</code></td>
<td>Converts input to a <code>float64</code>.</td>
<td><a href="#tofloat64">docs</a></td>
</tr>
<tr>
<td><code>conv.ToFloat64s</code></td>
<td><code>conv.ToFloat64s(in ...any) []float64</code></td>
<td>Converts multiple inputs to an array of <code>float64</code>s.</td>
<td><a href="#tofloat64s">docs</a></td>
</tr>
<tr>
<td><code>conv.ToInt</code></td>
<td><code>conv.ToInt(in any) int</code></td>
<td>Converts input to an <code>int</code>.</td>
<td><a href="#toint">docs</a></td>
</tr>
<tr>
<td><code>conv.ToInt64</code></td>
<td><code>conv.ToInt64(in any) int64</code></td>
<td>Converts input to an <code>int64</code>.</td>
<td><a href="#toint64">docs</a></td>
</tr>
<tr>
<td><code>conv.ToInt64s</code></td>
<td><code>conv.ToInt64s(in ...any) []int64</code></td>
<td>Converts each argument to an <code>int64</code> (as <code>conv.ToInt64</code> does) and returns them as a list; an unconvertible value becomes <code>0</code>.</td>
<td><a href="#toint64s">docs</a></td>
</tr>
<tr>
<td><code>conv.ToInts</code></td>
<td><code>conv.ToInts(in ...any) []int</code></td>
<td>Converts each argument to an <code>int</code> (as <code>conv.ToInt</code> does) and returns them as a list; an unconvertible value becomes <code>0</code>.</td>
<td><a href="#toints">docs</a></td>
</tr>
<tr>
<td><code>conv.ToString</code></td>
<td><code>conv.ToString(in any) string</code></td>
<td>Converts any input to a <code>string</code>.</td>
<td><a href="#tostring">docs</a></td>
</tr>
<tr>
<td><code>conv.ToStrings</code></td>
<td><code>conv.ToStrings(in ...any) []string</code></td>
<td>Converts multiple inputs to an array of <code>string</code>s.</td>
<td><a href="#tostrings">docs</a></td>
</tr>
<tr>
<td><code>conv.URL</code></td>
<td><code>conv.URL(s any) (*url.URL, error)</code></td>
<td>Parses the input (converted to a string) as a URL and returns a Go <code>*url.URL</code>, whose fields such as <code>.Host</code>, <code>.Port</code>, <code>.Path</code> and <code>.Query</code> can be read. Fails when the string is not a valid URL. <code>urlParse</code> is an alias.</td>
<td><a href="#url">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"crypto",title:"crypto",level:3,markdown:"### crypto\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `crypto.SHA1` | `crypto.SHA1(input any) string` | Returns the SHA-1 digest of the input as a hexadecimal string. SHA-1 is cryptographically broken; use it only for non-security checksums. | [docs](#sha1) |\n| `crypto.SHA1Bytes` | `crypto.SHA1Bytes(input any) ([]byte, error)` | Returns the 20-byte SHA-1 digest of the input as raw bytes. SHA-1 is cryptographically broken; use it only for non-security checksums. | [docs](#sha1bytes) |\n| `crypto.SHA224` | `crypto.SHA224(input any) string` | Returns the SHA-224 digest of the input as a hexadecimal string. | [docs](#sha224) |\n| `crypto.SHA224Bytes` | `crypto.SHA224Bytes(input any) ([]byte, error)` | Returns the 28-byte SHA-224 digest of the input as raw bytes. | [docs](#sha224bytes) |\n| `crypto.SHA256` | `crypto.SHA256(input any) string` | Returns the SHA-256 digest of the input as a hexadecimal string. | [docs](#sha256) |\n| `crypto.SHA256Bytes` | `crypto.SHA256Bytes(input any) ([]byte, error)` | Returns the 32-byte SHA-256 digest of the input as raw bytes. | [docs](#sha256bytes) |\n| `crypto.SHA384` | `crypto.SHA384(input any) string` | Returns the SHA-384 digest of the input as a hexadecimal string. | [docs](#sha384) |\n| `crypto.SHA384Bytes` | `crypto.SHA384Bytes(input any) ([]byte, error)` | Returns the 48-byte SHA-384 digest of the input as raw bytes. | [docs](#sha384bytes) |\n| `crypto.SHA512` | `crypto.SHA512(input any) string` | Returns the SHA-512 digest of the input as a hexadecimal string. | [docs](#sha512) |\n| `crypto.SHA512Bytes` | `crypto.SHA512Bytes(input any) ([]byte, error)` | Returns the 64-byte SHA-512 digest of the input as raw bytes. | [docs](#sha512bytes) |\n| `crypto.SHA512_224` | `crypto.SHA512_224(input any) string` | Returns the SHA-512/224 digest (SHA-512 truncated to 224 bits) of the input as a hexadecimal string. | [docs](#sha512_224) |\n| `crypto.SHA512_224Bytes` | `crypto.SHA512_224Bytes(input any) ([]byte, error)` | Returns the 28-byte SHA-512/224 digest of the input as raw bytes. | [docs](#sha512_224bytes) |\n| `crypto.SHA512_256` | `crypto.SHA512_256(input any) string` | Returns the SHA-512/256 digest (SHA-512 truncated to 256 bits) of the input as a hexadecimal string. | [docs](#sha512_256) |\n| `crypto.SHA512_256Bytes` | `crypto.SHA512_256Bytes(input any) ([]byte, error)` | Returns the 32-byte SHA-512/256 digest of the input as raw bytes. | [docs](#sha512_256bytes) |\n\n",html:`<h3 id="crypto">crypto</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>crypto.SHA1</code></td>
<td><code>crypto.SHA1(input any) string</code></td>
<td>Returns the SHA-1 digest of the input as a hexadecimal string. SHA-1 is cryptographically broken; use it only for non-security checksums.</td>
<td><a href="#sha1">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA1Bytes</code></td>
<td><code>crypto.SHA1Bytes(input any) ([]byte, error)</code></td>
<td>Returns the 20-byte SHA-1 digest of the input as raw bytes. SHA-1 is cryptographically broken; use it only for non-security checksums.</td>
<td><a href="#sha1bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA224</code></td>
<td><code>crypto.SHA224(input any) string</code></td>
<td>Returns the SHA-224 digest of the input as a hexadecimal string.</td>
<td><a href="#sha224">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA224Bytes</code></td>
<td><code>crypto.SHA224Bytes(input any) ([]byte, error)</code></td>
<td>Returns the 28-byte SHA-224 digest of the input as raw bytes.</td>
<td><a href="#sha224bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA256</code></td>
<td><code>crypto.SHA256(input any) string</code></td>
<td>Returns the SHA-256 digest of the input as a hexadecimal string.</td>
<td><a href="#sha256">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA256Bytes</code></td>
<td><code>crypto.SHA256Bytes(input any) ([]byte, error)</code></td>
<td>Returns the 32-byte SHA-256 digest of the input as raw bytes.</td>
<td><a href="#sha256bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA384</code></td>
<td><code>crypto.SHA384(input any) string</code></td>
<td>Returns the SHA-384 digest of the input as a hexadecimal string.</td>
<td><a href="#sha384">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA384Bytes</code></td>
<td><code>crypto.SHA384Bytes(input any) ([]byte, error)</code></td>
<td>Returns the 48-byte SHA-384 digest of the input as raw bytes.</td>
<td><a href="#sha384bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512</code></td>
<td><code>crypto.SHA512(input any) string</code></td>
<td>Returns the SHA-512 digest of the input as a hexadecimal string.</td>
<td><a href="#sha512">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512Bytes</code></td>
<td><code>crypto.SHA512Bytes(input any) ([]byte, error)</code></td>
<td>Returns the 64-byte SHA-512 digest of the input as raw bytes.</td>
<td><a href="#sha512bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512_224</code></td>
<td><code>crypto.SHA512_224(input any) string</code></td>
<td>Returns the SHA-512/224 digest (SHA-512 truncated to 224 bits) of the input as a hexadecimal string.</td>
<td><a href="#sha512_224">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512_224Bytes</code></td>
<td><code>crypto.SHA512_224Bytes(input any) ([]byte, error)</code></td>
<td>Returns the 28-byte SHA-512/224 digest of the input as raw bytes.</td>
<td><a href="#sha512_224bytes">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512_256</code></td>
<td><code>crypto.SHA512_256(input any) string</code></td>
<td>Returns the SHA-512/256 digest (SHA-512 truncated to 256 bits) of the input as a hexadecimal string.</td>
<td><a href="#sha512_256">docs</a></td>
</tr>
<tr>
<td><code>crypto.SHA512_256Bytes</code></td>
<td><code>crypto.SHA512_256Bytes(input any) ([]byte, error)</code></td>
<td>Returns the 32-byte SHA-512/256 digest of the input as raw bytes.</td>
<td><a href="#sha512_256bytes">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"data-1",title:"data",level:3,markdown:"### data\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `data.CSV` | `data.CSV(args ...string) ([][]string, error)` | Converts a CSV-format string into a 2-dimensional string array. | [docs](#csv) |\n| `data.CSVByColumn` | `data.CSVByColumn(args ...string) (map[string][]string, error)` | Like `csvByRow`, but returns a columnar map. | [docs](#csvbycolumn) |\n| `data.CSVByRow` | `data.CSVByRow(args ...string) ([]map[string]string, error)` | Converts a CSV-format string into a slice of maps. | [docs](#csvbyrow) |\n| `data.JSON` | `data.JSON(in any) (map[string]any, error)` | Converts a JSON string into an object. | [docs](#json) |\n| `data.JSONArray` | `data.JSONArray(in any) ([]any, error)` | Converts a JSON string into a slice. Only works for JSON Arrays. | [docs](#jsonarray) |\n| `data.TOML` | `data.TOML(in any) (any, error)` | Converts a TOML document into an object. | [docs](#toml) |\n| `data.ToCSV` | `data.ToCSV(args ...any) (string, error)` | Converts a `[][]string` to a CSV document. | [docs](#tocsv) |\n| `data.ToJSON` | `data.ToJSON(in any) (string, error)` | Converts an object to a JSON document. | [docs](#tojson) |\n| `data.ToJSONPretty` | `data.ToJSONPretty(indent string, in any) (string, error)` | Converts an object to a pretty-printed JSON document. | [docs](#tojsonpretty) |\n| `data.ToTOML` | `data.ToTOML(in any) (string, error)` | Converts an object to a TOML document. | [docs](#totoml) |\n| `data.ToYAML` | `data.ToYAML(in any) (string, error)` | Converts an object to a YAML document. | [docs](#toyaml) |\n| `data.YAML` | `data.YAML(in any) (map[string]any, error)` | Converts a YAML string into an object. | [docs](#yaml) |\n| `data.YAMLArray` | `data.YAMLArray(in any) ([]any, error)` | Converts a YAML string into a slice. | [docs](#yamlarray) |\n\n",html:`<h3 id="data-1">data</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data.CSV</code></td>
<td><code>data.CSV(args ...string) ([][]string, error)</code></td>
<td>Converts a CSV-format string into a 2-dimensional string array.</td>
<td><a href="#csv">docs</a></td>
</tr>
<tr>
<td><code>data.CSVByColumn</code></td>
<td><code>data.CSVByColumn(args ...string) (map[string][]string, error)</code></td>
<td>Like <code>csvByRow</code>, but returns a columnar map.</td>
<td><a href="#csvbycolumn">docs</a></td>
</tr>
<tr>
<td><code>data.CSVByRow</code></td>
<td><code>data.CSVByRow(args ...string) ([]map[string]string, error)</code></td>
<td>Converts a CSV-format string into a slice of maps.</td>
<td><a href="#csvbyrow">docs</a></td>
</tr>
<tr>
<td><code>data.JSON</code></td>
<td><code>data.JSON(in any) (map[string]any, error)</code></td>
<td>Converts a JSON string into an object.</td>
<td><a href="#json">docs</a></td>
</tr>
<tr>
<td><code>data.JSONArray</code></td>
<td><code>data.JSONArray(in any) ([]any, error)</code></td>
<td>Converts a JSON string into a slice. Only works for JSON Arrays.</td>
<td><a href="#jsonarray">docs</a></td>
</tr>
<tr>
<td><code>data.TOML</code></td>
<td><code>data.TOML(in any) (any, error)</code></td>
<td>Converts a TOML document into an object.</td>
<td><a href="#toml">docs</a></td>
</tr>
<tr>
<td><code>data.ToCSV</code></td>
<td><code>data.ToCSV(args ...any) (string, error)</code></td>
<td>Converts a <code>[][]string</code> to a CSV document.</td>
<td><a href="#tocsv">docs</a></td>
</tr>
<tr>
<td><code>data.ToJSON</code></td>
<td><code>data.ToJSON(in any) (string, error)</code></td>
<td>Converts an object to a JSON document.</td>
<td><a href="#tojson">docs</a></td>
</tr>
<tr>
<td><code>data.ToJSONPretty</code></td>
<td><code>data.ToJSONPretty(indent string, in any) (string, error)</code></td>
<td>Converts an object to a pretty-printed JSON document.</td>
<td><a href="#tojsonpretty">docs</a></td>
</tr>
<tr>
<td><code>data.ToTOML</code></td>
<td><code>data.ToTOML(in any) (string, error)</code></td>
<td>Converts an object to a TOML document.</td>
<td><a href="#totoml">docs</a></td>
</tr>
<tr>
<td><code>data.ToYAML</code></td>
<td><code>data.ToYAML(in any) (string, error)</code></td>
<td>Converts an object to a YAML document.</td>
<td><a href="#toyaml">docs</a></td>
</tr>
<tr>
<td><code>data.YAML</code></td>
<td><code>data.YAML(in any) (map[string]any, error)</code></td>
<td>Converts a YAML string into an object.</td>
<td><a href="#yaml">docs</a></td>
</tr>
<tr>
<td><code>data.YAMLArray</code></td>
<td><code>data.YAMLArray(in any) ([]any, error)</code></td>
<td>Converts a YAML string into a slice.</td>
<td><a href="#yamlarray">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"filepath-1",title:"filepath",level:3,markdown:"### filepath\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `filepath.Base` | `filepath.Base(in any) string` | Returns the last element of path. | [docs](#base) |\n| `filepath.Clean` | `filepath.Clean(in any) string` | Returns the shortest equivalent path by lexical processing. | [docs](#clean) |\n| `filepath.Dir` | `filepath.Dir(in any) string` | Returns all but the last element of path. | [docs](#dir) |\n| `filepath.Ext` | `filepath.Ext(in any) string` | Returns the file name extension. | [docs](#ext) |\n| `filepath.FromSlash` | `filepath.FromSlash(in any) string` | Returns the path with each `/` replaced by the OS-specific separator. On Unix, where the separator already is `/`, the path is returned unchanged. | [docs](#fromslash) |\n| `filepath.IsAbs` | `filepath.IsAbs(in any) bool` | Reports whether the path is absolute. | [docs](#isabs) |\n| `filepath.Join` | `filepath.Join(elem ...any) string` | Joins path elements into a single path. | [docs](#join-1) |\n| `filepath.Match` | `filepath.Match(pattern any, name any) (bool, error)` | Reports whether name matches the shell file name pattern. | [docs](#match) |\n| `filepath.Rel` | `filepath.Rel(basepath any, targpath any) (string, error)` | Returns a relative path from basepath to targetpath. | [docs](#rel) |\n| `filepath.Split` | `filepath.Split(in any) []string` | Splits path into directory and file name. | [docs](#split) |\n| `filepath.ToSlash` | `filepath.ToSlash(in any) string` | Returns the path with each OS-specific separator replaced by `/`. On Unix, where the separator already is `/`, the path is returned unchanged. | [docs](#toslash) |\n| `filepath.VolumeName` | `filepath.VolumeName(in any) string` | Returns the leading volume name (Windows). | [docs](#volumename) |\n\n",html:`<h3 id="filepath-1">filepath</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>filepath.Base</code></td>
<td><code>filepath.Base(in any) string</code></td>
<td>Returns the last element of path.</td>
<td><a href="#base">docs</a></td>
</tr>
<tr>
<td><code>filepath.Clean</code></td>
<td><code>filepath.Clean(in any) string</code></td>
<td>Returns the shortest equivalent path by lexical processing.</td>
<td><a href="#clean">docs</a></td>
</tr>
<tr>
<td><code>filepath.Dir</code></td>
<td><code>filepath.Dir(in any) string</code></td>
<td>Returns all but the last element of path.</td>
<td><a href="#dir">docs</a></td>
</tr>
<tr>
<td><code>filepath.Ext</code></td>
<td><code>filepath.Ext(in any) string</code></td>
<td>Returns the file name extension.</td>
<td><a href="#ext">docs</a></td>
</tr>
<tr>
<td><code>filepath.FromSlash</code></td>
<td><code>filepath.FromSlash(in any) string</code></td>
<td>Returns the path with each <code>/</code> replaced by the OS-specific separator. On Unix, where the separator already is <code>/</code>, the path is returned unchanged.</td>
<td><a href="#fromslash">docs</a></td>
</tr>
<tr>
<td><code>filepath.IsAbs</code></td>
<td><code>filepath.IsAbs(in any) bool</code></td>
<td>Reports whether the path is absolute.</td>
<td><a href="#isabs">docs</a></td>
</tr>
<tr>
<td><code>filepath.Join</code></td>
<td><code>filepath.Join(elem ...any) string</code></td>
<td>Joins path elements into a single path.</td>
<td><a href="#join-1">docs</a></td>
</tr>
<tr>
<td><code>filepath.Match</code></td>
<td><code>filepath.Match(pattern any, name any) (bool, error)</code></td>
<td>Reports whether name matches the shell file name pattern.</td>
<td><a href="#match">docs</a></td>
</tr>
<tr>
<td><code>filepath.Rel</code></td>
<td><code>filepath.Rel(basepath any, targpath any) (string, error)</code></td>
<td>Returns a relative path from basepath to targetpath.</td>
<td><a href="#rel">docs</a></td>
</tr>
<tr>
<td><code>filepath.Split</code></td>
<td><code>filepath.Split(in any) []string</code></td>
<td>Splits path into directory and file name.</td>
<td><a href="#split">docs</a></td>
</tr>
<tr>
<td><code>filepath.ToSlash</code></td>
<td><code>filepath.ToSlash(in any) string</code></td>
<td>Returns the path with each OS-specific separator replaced by <code>/</code>. On Unix, where the separator already is <code>/</code>, the path is returned unchanged.</td>
<td><a href="#toslash">docs</a></td>
</tr>
<tr>
<td><code>filepath.VolumeName</code></td>
<td><code>filepath.VolumeName(in any) string</code></td>
<td>Returns the leading volume name (Windows).</td>
<td><a href="#volumename">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"k8s",title:"k8s",level:3,markdown:"### k8s\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `k8s.GetHealth` | `k8s.GetHealth(in any) kubernetes.HealthStatus` | Returns the health assessment of a resource. Read its message with `{{ (k8s.GetHealth .pod).Message }}`. The global alias is `getHealth`. | [docs](#k8sgethealth) |\n| `k8s.GetHealthMap` | `k8s.GetHealthMap(in any) map[string]string` | Returns health details as a string map. For example, `{{ (k8s.GetHealthMap .pod).status }}` reads the status. | [docs](#k8sgethealthmap) |\n| `k8s.GetStatus` | `k8s.GetStatus(in any) string` | Returns the resource status and message as a single string. Use `{{ k8s.GetStatus .pod }}` or `{{ getStatus .pod }}`. | [docs](#k8sgetstatus) |\n| `k8s.IsHealthy` | `k8s.IsHealthy(in any) bool` | Reports whether the resource is healthy. Use `{{ k8s.IsHealthy .pod }}` or `{{ isHealthy .pod }}`. | [docs](#k8sishealthy) |\n| `k8s.IsReady` | `k8s.IsReady(in any) bool` | Reports the readiness flag from the resource health assessment. Use `{{ k8s.IsReady .pod }}` or `{{ isReady .pod }}`. | [docs](#k8sisready) |\n| `k8s.Neat` | `k8s.Neat(in string) (string, error)` | Removes generated fields and defaults from a YAML or JSON manifest string, preserving its format. Use `{{ k8s.Neat .manifest }}` or `{{ neat .manifest }}`. | [docs](#k8sneat) |\n\n",html:`<h3 id="k8s">k8s</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>k8s.GetHealth</code></td>
<td><code>k8s.GetHealth(in any) kubernetes.HealthStatus</code></td>
<td>Returns the health assessment of a resource. Read its message with <code>{{ (k8s.GetHealth .pod).Message }}</code>. The global alias is <code>getHealth</code>.</td>
<td><a href="#k8sgethealth">docs</a></td>
</tr>
<tr>
<td><code>k8s.GetHealthMap</code></td>
<td><code>k8s.GetHealthMap(in any) map[string]string</code></td>
<td>Returns health details as a string map. For example, <code>{{ (k8s.GetHealthMap .pod).status }}</code> reads the status.</td>
<td><a href="#k8sgethealthmap">docs</a></td>
</tr>
<tr>
<td><code>k8s.GetStatus</code></td>
<td><code>k8s.GetStatus(in any) string</code></td>
<td>Returns the resource status and message as a single string. Use <code>{{ k8s.GetStatus .pod }}</code> or <code>{{ getStatus .pod }}</code>.</td>
<td><a href="#k8sgetstatus">docs</a></td>
</tr>
<tr>
<td><code>k8s.IsHealthy</code></td>
<td><code>k8s.IsHealthy(in any) bool</code></td>
<td>Reports whether the resource is healthy. Use <code>{{ k8s.IsHealthy .pod }}</code> or <code>{{ isHealthy .pod }}</code>.</td>
<td><a href="#k8sishealthy">docs</a></td>
</tr>
<tr>
<td><code>k8s.IsReady</code></td>
<td><code>k8s.IsReady(in any) bool</code></td>
<td>Reports the readiness flag from the resource health assessment. Use <code>{{ k8s.IsReady .pod }}</code> or <code>{{ isReady .pod }}</code>.</td>
<td><a href="#k8sisready">docs</a></td>
</tr>
<tr>
<td><code>k8s.Neat</code></td>
<td><code>k8s.Neat(in string) (string, error)</code></td>
<td>Removes generated fields and defaults from a YAML or JSON manifest string, preserving its format. Use <code>{{ k8s.Neat .manifest }}</code> or <code>{{ neat .manifest }}</code>.</td>
<td><a href="#k8sneat">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"math-1",title:"math",level:3,markdown:"### math\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `math.Abs` | `math.Abs(n any) any` | Returns the absolute value. | [docs](#abs) |\n| `math.Add` | `math.Add(n ...any) any` | Adds all given operands. | [docs](#add) |\n| `math.Ceil` | `math.Ceil(n any) any` | Returns the least integer ≥ the given value. | [docs](#ceil) |\n| `math.Div` | `math.Div(a any, b any) (any, error)` | Divides the first number by the second (result is `float64`). | [docs](#div) |\n| `math.Floor` | `math.Floor(n any) any` | Returns the greatest integer ≤ the given value. | [docs](#floor) |\n| `math.IsFloat` | `math.IsFloat(n any) bool` | Returns whether the given number is a floating-point literal. | [docs](#isfloat) |\n| `math.IsInt` | `math.IsInt(n any) bool` | Returns whether the given number is an integer. | [docs](#isint) |\n| `math.IsNum` | `math.IsNum(n any) bool` | Returns whether the given input is a number. | [docs](#isnum) |\n| `math.Max` | `math.Max(a any, b ...any) (any, error)` | Returns the largest number provided. | [docs](#max) |\n| `math.Min` | `math.Min(a any, b ...any) (any, error)` | Returns the smallest number provided. | [docs](#min) |\n| `math.Mul` | `math.Mul(n ...any) any` | Multiplies all given operands. | [docs](#mul) |\n| `math.Pow` | `math.Pow(a any, b any) any` | Calculates an exponent. | [docs](#pow) |\n| `math.Rem` | `math.Rem(a any, b any) any` | Returns the remainder from integer division. | [docs](#rem) |\n| `math.Round` | `math.Round(n any) any` | Returns the nearest integer, rounding half away from zero. | [docs](#round) |\n| `math.Seq` | `math.Seq(n ...any) ([]int64, error)` | Returns a sequence from `start` to `end` in steps of `step`. | [docs](#seq) |\n| `math.Sub` | `math.Sub(a any, b any) any` | Subtracts the second from the first operand. | [docs](#sub) |\n\n",html:`<h3 id="math-1">math</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>math.Abs</code></td>
<td><code>math.Abs(n any) any</code></td>
<td>Returns the absolute value.</td>
<td><a href="#abs">docs</a></td>
</tr>
<tr>
<td><code>math.Add</code></td>
<td><code>math.Add(n ...any) any</code></td>
<td>Adds all given operands.</td>
<td><a href="#add">docs</a></td>
</tr>
<tr>
<td><code>math.Ceil</code></td>
<td><code>math.Ceil(n any) any</code></td>
<td>Returns the least integer ≥ the given value.</td>
<td><a href="#ceil">docs</a></td>
</tr>
<tr>
<td><code>math.Div</code></td>
<td><code>math.Div(a any, b any) (any, error)</code></td>
<td>Divides the first number by the second (result is <code>float64</code>).</td>
<td><a href="#div">docs</a></td>
</tr>
<tr>
<td><code>math.Floor</code></td>
<td><code>math.Floor(n any) any</code></td>
<td>Returns the greatest integer ≤ the given value.</td>
<td><a href="#floor">docs</a></td>
</tr>
<tr>
<td><code>math.IsFloat</code></td>
<td><code>math.IsFloat(n any) bool</code></td>
<td>Returns whether the given number is a floating-point literal.</td>
<td><a href="#isfloat">docs</a></td>
</tr>
<tr>
<td><code>math.IsInt</code></td>
<td><code>math.IsInt(n any) bool</code></td>
<td>Returns whether the given number is an integer.</td>
<td><a href="#isint">docs</a></td>
</tr>
<tr>
<td><code>math.IsNum</code></td>
<td><code>math.IsNum(n any) bool</code></td>
<td>Returns whether the given input is a number.</td>
<td><a href="#isnum">docs</a></td>
</tr>
<tr>
<td><code>math.Max</code></td>
<td><code>math.Max(a any, b ...any) (any, error)</code></td>
<td>Returns the largest number provided.</td>
<td><a href="#max">docs</a></td>
</tr>
<tr>
<td><code>math.Min</code></td>
<td><code>math.Min(a any, b ...any) (any, error)</code></td>
<td>Returns the smallest number provided.</td>
<td><a href="#min">docs</a></td>
</tr>
<tr>
<td><code>math.Mul</code></td>
<td><code>math.Mul(n ...any) any</code></td>
<td>Multiplies all given operands.</td>
<td><a href="#mul">docs</a></td>
</tr>
<tr>
<td><code>math.Pow</code></td>
<td><code>math.Pow(a any, b any) any</code></td>
<td>Calculates an exponent.</td>
<td><a href="#pow">docs</a></td>
</tr>
<tr>
<td><code>math.Rem</code></td>
<td><code>math.Rem(a any, b any) any</code></td>
<td>Returns the remainder from integer division.</td>
<td><a href="#rem">docs</a></td>
</tr>
<tr>
<td><code>math.Round</code></td>
<td><code>math.Round(n any) any</code></td>
<td>Returns the nearest integer, rounding half away from zero.</td>
<td><a href="#round">docs</a></td>
</tr>
<tr>
<td><code>math.Seq</code></td>
<td><code>math.Seq(n ...any) ([]int64, error)</code></td>
<td>Returns a sequence from <code>start</code> to <code>end</code> in steps of <code>step</code>.</td>
<td><a href="#seq">docs</a></td>
</tr>
<tr>
<td><code>math.Sub</code></td>
<td><code>math.Sub(a any, b any) any</code></td>
<td>Subtracts the second from the first operand.</td>
<td><a href="#sub">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"net-1",title:"net",level:3,markdown:"### net\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `net.ContainsCIDR` | `net.ContainsCIDR(cidr string, ip string) bool` | Reports whether an IP address lies within a CIDR block; the CIDR comes first. Returns false when either the CIDR or the IP is invalid. | [docs](#containscidr) |\n| `net.IsValidIP` | `net.IsValidIP(ip string) bool` | Reports whether a string is a valid IPv4 or IPv6 address. | [docs](#isvalidip) |\n\n",html:`<h3 id="net-1">net</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>net.ContainsCIDR</code></td>
<td><code>net.ContainsCIDR(cidr string, ip string) bool</code></td>
<td>Reports whether an IP address lies within a CIDR block; the CIDR comes first. Returns false when either the CIDR or the IP is invalid.</td>
<td><a href="#containscidr">docs</a></td>
</tr>
<tr>
<td><code>net.IsValidIP</code></td>
<td><code>net.IsValidIP(ip string) bool</code></td>
<td>Reports whether a string is a valid IPv4 or IPv6 address.</td>
<td><a href="#isvalidip">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"path-1",title:"path",level:3,markdown:"### path\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `path.Base` | `path.Base(in any) string` | Returns the last element of path. | [docs](#base-1) |\n| `path.Clean` | `path.Clean(in any) string` | Returns the shortest equivalent path. | [docs](#clean-1) |\n| `path.Dir` | `path.Dir(in any) string` | Returns the directory component of path. | [docs](#dir-1) |\n| `path.Ext` | `path.Ext(in any) string` | Returns the file name extension. | [docs](#ext-1) |\n| `path.IsAbs` | `path.IsAbs(in any) bool` | Reports whether the path is absolute. | [docs](#isabs-1) |\n| `path.Join` | `path.Join(elem ...any) string` | Joins path elements. | [docs](#join-2) |\n| `path.Match` | `path.Match(pattern any, name any) (bool, error)` | Reports whether name matches the shell file name pattern. | [docs](#match-1) |\n| `path.Split` | `path.Split(in any) []string` | Splits path into directory and file name. | [docs](#split-1) |\n\n",html:`<h3 id="path-1">path</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>path.Base</code></td>
<td><code>path.Base(in any) string</code></td>
<td>Returns the last element of path.</td>
<td><a href="#base-1">docs</a></td>
</tr>
<tr>
<td><code>path.Clean</code></td>
<td><code>path.Clean(in any) string</code></td>
<td>Returns the shortest equivalent path.</td>
<td><a href="#clean-1">docs</a></td>
</tr>
<tr>
<td><code>path.Dir</code></td>
<td><code>path.Dir(in any) string</code></td>
<td>Returns the directory component of path.</td>
<td><a href="#dir-1">docs</a></td>
</tr>
<tr>
<td><code>path.Ext</code></td>
<td><code>path.Ext(in any) string</code></td>
<td>Returns the file name extension.</td>
<td><a href="#ext-1">docs</a></td>
</tr>
<tr>
<td><code>path.IsAbs</code></td>
<td><code>path.IsAbs(in any) bool</code></td>
<td>Reports whether the path is absolute.</td>
<td><a href="#isabs-1">docs</a></td>
</tr>
<tr>
<td><code>path.Join</code></td>
<td><code>path.Join(elem ...any) string</code></td>
<td>Joins path elements.</td>
<td><a href="#join-2">docs</a></td>
</tr>
<tr>
<td><code>path.Match</code></td>
<td><code>path.Match(pattern any, name any) (bool, error)</code></td>
<td>Reports whether name matches the shell file name pattern.</td>
<td><a href="#match-1">docs</a></td>
</tr>
<tr>
<td><code>path.Split</code></td>
<td><code>path.Split(in any) []string</code></td>
<td>Splits path into directory and file name.</td>
<td><a href="#split-1">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"random-1",title:"random",level:3,markdown:"### random\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `random.ASCII` | `random.ASCII(count any) (string, error)` | Generates a random string from the printable 7-bit ASCII set. | [docs](#ascii) |\n| `random.Alpha` | `random.Alpha(count any) (string, error)` | Generates a random alphabetical string. | [docs](#alpha) |\n| `random.AlphaNum` | `random.AlphaNum(count any) (string, error)` | Generates a random alphanumeric string. | [docs](#alphanum) |\n| `random.Float` | `random.Float(args ...any) (float64, error)` | Picks a random floating-point number. | [docs](#float) |\n| `random.Item` | `random.Item(items any) (any, error)` | Picks an element at random from a slice. | [docs](#item) |\n| `random.Number` | `random.Number(args ...any) (int64, error)` | Picks a random integer (default: 0–100). | [docs](#number) |\n| `random.String` | `random.String(count any, args ...any) (string, error)` | Generates a random string of a desired length with an optional character set. | [docs](#string) |\n\n",html:`<h3 id="random-1">random</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>random.ASCII</code></td>
<td><code>random.ASCII(count any) (string, error)</code></td>
<td>Generates a random string from the printable 7-bit ASCII set.</td>
<td><a href="#ascii">docs</a></td>
</tr>
<tr>
<td><code>random.Alpha</code></td>
<td><code>random.Alpha(count any) (string, error)</code></td>
<td>Generates a random alphabetical string.</td>
<td><a href="#alpha">docs</a></td>
</tr>
<tr>
<td><code>random.AlphaNum</code></td>
<td><code>random.AlphaNum(count any) (string, error)</code></td>
<td>Generates a random alphanumeric string.</td>
<td><a href="#alphanum">docs</a></td>
</tr>
<tr>
<td><code>random.Float</code></td>
<td><code>random.Float(args ...any) (float64, error)</code></td>
<td>Picks a random floating-point number.</td>
<td><a href="#float">docs</a></td>
</tr>
<tr>
<td><code>random.Item</code></td>
<td><code>random.Item(items any) (any, error)</code></td>
<td>Picks an element at random from a slice.</td>
<td><a href="#item">docs</a></td>
</tr>
<tr>
<td><code>random.Number</code></td>
<td><code>random.Number(args ...any) (int64, error)</code></td>
<td>Picks a random integer (default: 0–100).</td>
<td><a href="#number">docs</a></td>
</tr>
<tr>
<td><code>random.String</code></td>
<td><code>random.String(count any, args ...any) (string, error)</code></td>
<td>Generates a random string of a desired length with an optional character set.</td>
<td><a href="#string">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"regexp-1",title:"regexp",level:3,markdown:"### regexp\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `regexp.Find` | `regexp.Find(re any, input any) (string, error)` | Returns the leftmost match in `input` for the given regular expression. | [docs](#find) |\n| `regexp.FindAll` | `regexp.FindAll(args ...any) ([]string, error)` | Returns all successive matches of a regular expression. | [docs](#findall) |\n| `regexp.Match` | `regexp.Match(re any, input any) bool` | Returns `true` if the regular expression matches the input. | [docs](#match-2) |\n| `regexp.QuoteMeta` | `regexp.QuoteMeta(in any) string` | Escapes all regular expression metacharacters in the input. | [docs](#quotemeta) |\n| `regexp.Replace` | `regexp.Replace(re any, replacement any, input any) string` | Replaces matches of a regular expression with a replacement string (with `$` variable expansion). | [docs](#replace) |\n| `regexp.ReplaceLiteral` | `regexp.ReplaceLiteral(re any, replacement any, input any) (string, error)` | Replaces matches with a literal replacement string (no `$` expansion). | [docs](#replaceliteral) |\n| `regexp.Split` | `regexp.Split(args ...any) ([]string, error)` | Splits a string into sub-strings separated by the expression. | [docs](#split-2) |\n\n",html:`<h3 id="regexp-1">regexp</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>regexp.Find</code></td>
<td><code>regexp.Find(re any, input any) (string, error)</code></td>
<td>Returns the leftmost match in <code>input</code> for the given regular expression.</td>
<td><a href="#find">docs</a></td>
</tr>
<tr>
<td><code>regexp.FindAll</code></td>
<td><code>regexp.FindAll(args ...any) ([]string, error)</code></td>
<td>Returns all successive matches of a regular expression.</td>
<td><a href="#findall">docs</a></td>
</tr>
<tr>
<td><code>regexp.Match</code></td>
<td><code>regexp.Match(re any, input any) bool</code></td>
<td>Returns <code>true</code> if the regular expression matches the input.</td>
<td><a href="#match-2">docs</a></td>
</tr>
<tr>
<td><code>regexp.QuoteMeta</code></td>
<td><code>regexp.QuoteMeta(in any) string</code></td>
<td>Escapes all regular expression metacharacters in the input.</td>
<td><a href="#quotemeta">docs</a></td>
</tr>
<tr>
<td><code>regexp.Replace</code></td>
<td><code>regexp.Replace(re any, replacement any, input any) string</code></td>
<td>Replaces matches of a regular expression with a replacement string (with <code>$</code> variable expansion).</td>
<td><a href="#replace">docs</a></td>
</tr>
<tr>
<td><code>regexp.ReplaceLiteral</code></td>
<td><code>regexp.ReplaceLiteral(re any, replacement any, input any) (string, error)</code></td>
<td>Replaces matches with a literal replacement string (no <code>$</code> expansion).</td>
<td><a href="#replaceliteral">docs</a></td>
</tr>
<tr>
<td><code>regexp.Split</code></td>
<td><code>regexp.Split(args ...any) ([]string, error)</code></td>
<td>Splits a string into sub-strings separated by the expression.</td>
<td><a href="#split-2">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"strings-1",title:"strings",level:3,markdown:'### strings\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `strings.Abbrev` | `strings.Abbrev(args ...any) (string, error)` | Abbreviates a string using `...`. | [docs](#abbrev) |\n| `strings.CamelCase` | `strings.CamelCase(in any) (string, error)` | Converts a sentence to CamelCase. | [docs](#camelcase) |\n| `strings.Contains` | `strings.Contains(substr string, s any) bool` | Reports whether a substring is contained within a string. | [docs](#contains) |\n| `strings.HasPrefix` | `strings.HasPrefix(prefix string, s any) bool` | Tests whether a string begins with a certain prefix. | [docs](#hasprefix) |\n| `strings.HasSuffix` | `strings.HasSuffix(suffix string, s any) bool` | Tests whether a string ends with a certain suffix. | [docs](#hassuffix) |\n| `strings.HumanDuration` | `strings.HumanDuration(in any) (string, error)` | Formats a duration compactly: under a second in `ns`/`µs`/`ms`, over a day as days, hours and minutes (`1d2h`), over a week as weeks, days and hours (`1w1d8h`). Accepts a `time.Duration`, an `int64` or a `float64` number of nanoseconds; any other type (including a plain template integer literal) gives `""`. `humanDuration` is an alias. | [docs](#humanduration) |\n| `strings.HumanSize` | `strings.HumanSize(in any) (string, error)` | Formats a byte count with a binary (1024-based) unit suffix `B`, `K`, `M`, `G`, `T`, `P` or `E` and at most one decimal. Accepts integers, floats or a base-10 string (`"NaN"` when the string is not a number). `humanSize` is an alias. | [docs](#humansize) |\n| `strings.Indent` | `strings.Indent(args ...any) (string, error)` | Indents each line of a string. | [docs](#indent) |\n| `strings.KebabCase` | `strings.KebabCase(in any) (string, error)` | Converts a sentence to kebab-case. | [docs](#kebabcase) |\n| `strings.Quote` | `strings.Quote(in any) string` | Surrounds a string with double-quote characters. | [docs](#quote) |\n| `strings.Repeat` | `strings.Repeat(count int, s any) (string, error)` | Returns `count` copies of the input string. | [docs](#repeat) |\n| `strings.ReplaceAll` | `strings.ReplaceAll(old string, new string, s any) string` | Replaces all occurrences of a substring. | [docs](#replaceall) |\n| `strings.RuneCount` | `strings.RuneCount(args ...any) (int, error)` | Returns the number of Unicode code-points in the input. | [docs](#runecount) |\n| `strings.Semver` | `strings.Semver(in string) (*semver.Version, error)` | Parses a semantic version (a leading `v` and missing minor/patch parts are allowed) and returns a `*semver.Version` with methods such as `.Major`, `.Minor`, `.Patch`, `.Prerelease` and `.Metadata`. Fails on an invalid version. `semver` is an alias. | [docs](#semver) |\n| `strings.SemverCompare` | `strings.SemverCompare(v1 string, v2 string) (bool, error)` | Reports whether a version satisfies a semver constraint; the constraint comes first (`>=1.2.0`, `~1.2`, `^1.0`, ranges), the version second. Fails when either cannot be parsed. `semverCompare` is an alias. | [docs](#semvercompare) |\n| `strings.SemverMap` | `strings.SemverMap(in string) (map[string]string, error)` | Parses a semantic version and returns its parts as a map of strings with keys `major`, `minor`, `patch`, `prerelease`, `metadata` and `original`. Fails on an invalid version. | [docs](#semvermap) |\n| `strings.ShellQuote` | `strings.ShellQuote(in any) string` | Quotes a string for safe use in a POSIX shell. | [docs](#shellquote) |\n| `strings.Slug` | `strings.Slug(in any) string` | Creates a URL-friendly slug from a string. | [docs](#slug) |\n| `strings.SnakeCase` | `strings.SnakeCase(in any) (string, error)` | Converts a sentence to snake_case. | [docs](#snakecase) |\n| `strings.Sort` | `strings.Sort(list any) ([]string, error)` | Sorts a list of strings in ascending lexical order and returns it; elements of a `[]any` list are converted to strings first, so numbers sort as text. Fails for any input that is not a list. | [docs](#sort-1) |\n| `strings.Split` | `strings.Split(sep string, s any) []string` | Creates a slice by splitting a string on a delimiter. | [docs](#split-3) |\n| `strings.SplitN` | `strings.SplitN(sep string, n int, s any) []string` | Creates a slice by splitting a string on a delimiter with a count limit. | [docs](#splitn) |\n| `strings.Squote` | `strings.Squote(in any) string` | Surrounds a string with single-quote characters. | [docs](#squote) |\n| `strings.Title` | `strings.Title(s any) string` | Converts a string to title-case. | [docs](#title) |\n| `strings.ToLower` | `strings.ToLower(s any) string` | Converts to lower-case. | [docs](#tolower) |\n| `strings.ToUpper` | `strings.ToUpper(s any) string` | Converts to upper-case. | [docs](#toupper) |\n| `strings.Trim` | `strings.Trim(cutset string, s any) string` | Removes the given characters from the beginning and end of a string. | [docs](#trim) |\n| `strings.TrimPrefix` | `strings.TrimPrefix(cutset string, s any) string` | Removes a leading prefix from a string. | [docs](#trimprefix) |\n| `strings.TrimSpace` | `strings.TrimSpace(s any) string` | Removes leading and trailing whitespace. | [docs](#trimspace) |\n| `strings.TrimSuffix` | `strings.TrimSuffix(cutset string, s any) string` | Removes a trailing suffix from a string. | [docs](#trimsuffix) |\n| `strings.Trunc` | `strings.Trunc(length int, s any) string` | Truncates a string to the given length. | [docs](#trunc) |\n| `strings.WordWrap` | `strings.WordWrap(args ...any) (string, error)` | Inserts line breaks so that lines are at most `width` characters wide. | [docs](#wordwrap) |\n\n',html:`<h3 id="strings-1">strings</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>strings.Abbrev</code></td>
<td><code>strings.Abbrev(args ...any) (string, error)</code></td>
<td>Abbreviates a string using <code>...</code>.</td>
<td><a href="#abbrev">docs</a></td>
</tr>
<tr>
<td><code>strings.CamelCase</code></td>
<td><code>strings.CamelCase(in any) (string, error)</code></td>
<td>Converts a sentence to CamelCase.</td>
<td><a href="#camelcase">docs</a></td>
</tr>
<tr>
<td><code>strings.Contains</code></td>
<td><code>strings.Contains(substr string, s any) bool</code></td>
<td>Reports whether a substring is contained within a string.</td>
<td><a href="#contains">docs</a></td>
</tr>
<tr>
<td><code>strings.HasPrefix</code></td>
<td><code>strings.HasPrefix(prefix string, s any) bool</code></td>
<td>Tests whether a string begins with a certain prefix.</td>
<td><a href="#hasprefix">docs</a></td>
</tr>
<tr>
<td><code>strings.HasSuffix</code></td>
<td><code>strings.HasSuffix(suffix string, s any) bool</code></td>
<td>Tests whether a string ends with a certain suffix.</td>
<td><a href="#hassuffix">docs</a></td>
</tr>
<tr>
<td><code>strings.HumanDuration</code></td>
<td><code>strings.HumanDuration(in any) (string, error)</code></td>
<td>Formats a duration compactly: under a second in <code>ns</code>/<code>µs</code>/<code>ms</code>, over a day as days, hours and minutes (<code>1d2h</code>), over a week as weeks, days and hours (<code>1w1d8h</code>). Accepts a <code>time.Duration</code>, an <code>int64</code> or a <code>float64</code> number of nanoseconds; any other type (including a plain template integer literal) gives <code>&quot;&quot;</code>. <code>humanDuration</code> is an alias.</td>
<td><a href="#humanduration">docs</a></td>
</tr>
<tr>
<td><code>strings.HumanSize</code></td>
<td><code>strings.HumanSize(in any) (string, error)</code></td>
<td>Formats a byte count with a binary (1024-based) unit suffix <code>B</code>, <code>K</code>, <code>M</code>, <code>G</code>, <code>T</code>, <code>P</code> or <code>E</code> and at most one decimal. Accepts integers, floats or a base-10 string (<code>&quot;NaN&quot;</code> when the string is not a number). <code>humanSize</code> is an alias.</td>
<td><a href="#humansize">docs</a></td>
</tr>
<tr>
<td><code>strings.Indent</code></td>
<td><code>strings.Indent(args ...any) (string, error)</code></td>
<td>Indents each line of a string.</td>
<td><a href="#indent">docs</a></td>
</tr>
<tr>
<td><code>strings.KebabCase</code></td>
<td><code>strings.KebabCase(in any) (string, error)</code></td>
<td>Converts a sentence to kebab-case.</td>
<td><a href="#kebabcase">docs</a></td>
</tr>
<tr>
<td><code>strings.Quote</code></td>
<td><code>strings.Quote(in any) string</code></td>
<td>Surrounds a string with double-quote characters.</td>
<td><a href="#quote">docs</a></td>
</tr>
<tr>
<td><code>strings.Repeat</code></td>
<td><code>strings.Repeat(count int, s any) (string, error)</code></td>
<td>Returns <code>count</code> copies of the input string.</td>
<td><a href="#repeat">docs</a></td>
</tr>
<tr>
<td><code>strings.ReplaceAll</code></td>
<td><code>strings.ReplaceAll(old string, new string, s any) string</code></td>
<td>Replaces all occurrences of a substring.</td>
<td><a href="#replaceall">docs</a></td>
</tr>
<tr>
<td><code>strings.RuneCount</code></td>
<td><code>strings.RuneCount(args ...any) (int, error)</code></td>
<td>Returns the number of Unicode code-points in the input.</td>
<td><a href="#runecount">docs</a></td>
</tr>
<tr>
<td><code>strings.Semver</code></td>
<td><code>strings.Semver(in string) (*semver.Version, error)</code></td>
<td>Parses a semantic version (a leading <code>v</code> and missing minor/patch parts are allowed) and returns a <code>*semver.Version</code> with methods such as <code>.Major</code>, <code>.Minor</code>, <code>.Patch</code>, <code>.Prerelease</code> and <code>.Metadata</code>. Fails on an invalid version. <code>semver</code> is an alias.</td>
<td><a href="#semver">docs</a></td>
</tr>
<tr>
<td><code>strings.SemverCompare</code></td>
<td><code>strings.SemverCompare(v1 string, v2 string) (bool, error)</code></td>
<td>Reports whether a version satisfies a semver constraint; the constraint comes first (<code>&gt;=1.2.0</code>, <code>~1.2</code>, <code>^1.0</code>, ranges), the version second. Fails when either cannot be parsed. <code>semverCompare</code> is an alias.</td>
<td><a href="#semvercompare">docs</a></td>
</tr>
<tr>
<td><code>strings.SemverMap</code></td>
<td><code>strings.SemverMap(in string) (map[string]string, error)</code></td>
<td>Parses a semantic version and returns its parts as a map of strings with keys <code>major</code>, <code>minor</code>, <code>patch</code>, <code>prerelease</code>, <code>metadata</code> and <code>original</code>. Fails on an invalid version.</td>
<td><a href="#semvermap">docs</a></td>
</tr>
<tr>
<td><code>strings.ShellQuote</code></td>
<td><code>strings.ShellQuote(in any) string</code></td>
<td>Quotes a string for safe use in a POSIX shell.</td>
<td><a href="#shellquote">docs</a></td>
</tr>
<tr>
<td><code>strings.Slug</code></td>
<td><code>strings.Slug(in any) string</code></td>
<td>Creates a URL-friendly slug from a string.</td>
<td><a href="#slug">docs</a></td>
</tr>
<tr>
<td><code>strings.SnakeCase</code></td>
<td><code>strings.SnakeCase(in any) (string, error)</code></td>
<td>Converts a sentence to snake_case.</td>
<td><a href="#snakecase">docs</a></td>
</tr>
<tr>
<td><code>strings.Sort</code></td>
<td><code>strings.Sort(list any) ([]string, error)</code></td>
<td>Sorts a list of strings in ascending lexical order and returns it; elements of a <code>[]any</code> list are converted to strings first, so numbers sort as text. Fails for any input that is not a list.</td>
<td><a href="#sort-1">docs</a></td>
</tr>
<tr>
<td><code>strings.Split</code></td>
<td><code>strings.Split(sep string, s any) []string</code></td>
<td>Creates a slice by splitting a string on a delimiter.</td>
<td><a href="#split-3">docs</a></td>
</tr>
<tr>
<td><code>strings.SplitN</code></td>
<td><code>strings.SplitN(sep string, n int, s any) []string</code></td>
<td>Creates a slice by splitting a string on a delimiter with a count limit.</td>
<td><a href="#splitn">docs</a></td>
</tr>
<tr>
<td><code>strings.Squote</code></td>
<td><code>strings.Squote(in any) string</code></td>
<td>Surrounds a string with single-quote characters.</td>
<td><a href="#squote">docs</a></td>
</tr>
<tr>
<td><code>strings.Title</code></td>
<td><code>strings.Title(s any) string</code></td>
<td>Converts a string to title-case.</td>
<td><a href="#title">docs</a></td>
</tr>
<tr>
<td><code>strings.ToLower</code></td>
<td><code>strings.ToLower(s any) string</code></td>
<td>Converts to lower-case.</td>
<td><a href="#tolower">docs</a></td>
</tr>
<tr>
<td><code>strings.ToUpper</code></td>
<td><code>strings.ToUpper(s any) string</code></td>
<td>Converts to upper-case.</td>
<td><a href="#toupper">docs</a></td>
</tr>
<tr>
<td><code>strings.Trim</code></td>
<td><code>strings.Trim(cutset string, s any) string</code></td>
<td>Removes the given characters from the beginning and end of a string.</td>
<td><a href="#trim">docs</a></td>
</tr>
<tr>
<td><code>strings.TrimPrefix</code></td>
<td><code>strings.TrimPrefix(cutset string, s any) string</code></td>
<td>Removes a leading prefix from a string.</td>
<td><a href="#trimprefix">docs</a></td>
</tr>
<tr>
<td><code>strings.TrimSpace</code></td>
<td><code>strings.TrimSpace(s any) string</code></td>
<td>Removes leading and trailing whitespace.</td>
<td><a href="#trimspace">docs</a></td>
</tr>
<tr>
<td><code>strings.TrimSuffix</code></td>
<td><code>strings.TrimSuffix(cutset string, s any) string</code></td>
<td>Removes a trailing suffix from a string.</td>
<td><a href="#trimsuffix">docs</a></td>
</tr>
<tr>
<td><code>strings.Trunc</code></td>
<td><code>strings.Trunc(length int, s any) string</code></td>
<td>Truncates a string to the given length.</td>
<td><a href="#trunc">docs</a></td>
</tr>
<tr>
<td><code>strings.WordWrap</code></td>
<td><code>strings.WordWrap(args ...any) (string, error)</code></td>
<td>Inserts line breaks so that lines are at most <code>width</code> characters wide.</td>
<td><a href="#wordwrap">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"test-1",title:"test",level:3,markdown:"### test\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `test.Assert` | `test.Assert(args ...any) (string, error)` | Fails template rendering with `assertion failed` (plus the optional message) unless the last argument is truthy; otherwise renders nothing. Takes the value alone, or a message string followed by the value. `assert` is an alias. | [docs](#assert) |\n| `test.Fail` | `test.Fail(args ...any) (string, error)` | Causes template generation to fail immediately, with an optional message. | [docs](#fail) |\n| `test.IsKind` | `test.IsKind(kind string, arg any) bool` | Reports whether the argument is of the given Kind. | [docs](#iskind) |\n| `test.Kind` | `test.Kind(arg any) string` | Reports the _kind_ of the given argument. | [docs](#kind) |\n| `test.Required` | `test.Required(args ...any) (any, error)` | Returns the value unchanged, or fails template rendering when it is nil or an empty string. Takes the value alone, or a custom error message followed by the value; the default message is `can not render template: a required value was not set`. `required` is an alias. | [docs](#required) |\n| `test.Ternary` | `test.Ternary(tval any, fval any, b any) any` | Returns one of two values depending on whether the third is truthy. | [docs](#ternary) |\n\n",html:`<h3 id="test-1">test</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>test.Assert</code></td>
<td><code>test.Assert(args ...any) (string, error)</code></td>
<td>Fails template rendering with <code>assertion failed</code> (plus the optional message) unless the last argument is truthy; otherwise renders nothing. Takes the value alone, or a message string followed by the value. <code>assert</code> is an alias.</td>
<td><a href="#assert">docs</a></td>
</tr>
<tr>
<td><code>test.Fail</code></td>
<td><code>test.Fail(args ...any) (string, error)</code></td>
<td>Causes template generation to fail immediately, with an optional message.</td>
<td><a href="#fail">docs</a></td>
</tr>
<tr>
<td><code>test.IsKind</code></td>
<td><code>test.IsKind(kind string, arg any) bool</code></td>
<td>Reports whether the argument is of the given Kind.</td>
<td><a href="#iskind">docs</a></td>
</tr>
<tr>
<td><code>test.Kind</code></td>
<td><code>test.Kind(arg any) string</code></td>
<td>Reports the <em>kind</em> of the given argument.</td>
<td><a href="#kind">docs</a></td>
</tr>
<tr>
<td><code>test.Required</code></td>
<td><code>test.Required(args ...any) (any, error)</code></td>
<td>Returns the value unchanged, or fails template rendering when it is nil or an empty string. Takes the value alone, or a custom error message followed by the value; the default message is <code>can not render template: a required value was not set</code>. <code>required</code> is an alias.</td>
<td><a href="#required">docs</a></td>
</tr>
<tr>
<td><code>test.Ternary</code></td>
<td><code>test.Ternary(tval any, fval any, b any) any</code></td>
<td>Returns one of two values depending on whether the third is truthy.</td>
<td><a href="#ternary">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"time-1",title:"time",level:3,markdown:"### time\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `time.Hour` | `time.Hour(n any) time.Duration` | Returns a `time.Duration` of the given number of hours; the number is converted to an integer first. | [docs](#hour) |\n| `time.InBusinessHour` | `time.InBusinessHour(value string) (any, error)` | Reports whether a timestamp string falls within business hours: the time intervals of the `business_hours` property, or Monday to Friday 09:00–17:00 when none is set. Accepts RFC 3339, ANSI C, `2006-01-02 15:04:05`, `2006-01-02T15:04:05` and date-only strings, and fails on any other. `in_business_hours` is an alias. | [docs](#inbusinesshour) |\n| `time.InTimeRange` | `time.InTimeRange(t any, start string, end string) (bool, error)` | Reports whether the time of day of a timestamp lies between `start` and `end` (`HH:MM` or `HH:MM:SS`, both inclusive to the second; the date is ignored). The timestamp is a `time.Time` or an RFC 3339, `2006-01-02T15:04:05` or `2006-01-02 15:04:05` string. Fails on an unparseable timestamp or time of day. | [docs](#intimerange) |\n| `time.Microsecond` | `time.Microsecond(n any) time.Duration` | Returns a `time.Duration` of the given number of microseconds; the number is converted to an integer first. | [docs](#microsecond) |\n| `time.Millisecond` | `time.Millisecond(n any) time.Duration` | Returns a `time.Duration` of the given number of milliseconds; the number is converted to an integer first. | [docs](#millisecond) |\n| `time.Minute` | `time.Minute(n any) time.Duration` | Returns a `time.Duration` of the given number of minutes; the number is converted to an integer first. | [docs](#minute) |\n| `time.Nanosecond` | `time.Nanosecond(n any) time.Duration` | Returns a `time.Duration` of the given number of nanoseconds; the number is converted to an integer first. | [docs](#nanosecond) |\n| `time.Now` | `time.Now() time.Time` | Returns the current local time as `time.Time`. | [docs](#now) |\n| `time.Parse` | `time.Parse(layout string, value any) (time.Time, error)` | Parses a timestamp string using a given layout. | [docs](#parse) |\n| `time.ParseDuration` | `time.ParseDuration(n any) (time.Duration, error)` | Parses a duration string. Valid units: `ns`, `us`, `ms`, `s`, `m`, `h`. | [docs](#parseduration) |\n| `time.ParseInLocation` | `time.ParseInLocation(layout string, location string, value any) (time.Time, error)` | Same as `time.Parse`, but interprets the time in the given location's time zone. | [docs](#parseinlocation) |\n| `time.ParseLocal` | `time.ParseLocal(layout string, value any) (time.Time, error)` | Same as `time.Parse`, but interprets the time in the local time zone. | [docs](#parselocal) |\n| `time.Second` | `time.Second(n any) time.Duration` | Returns a `time.Duration` of the given number of seconds; the number (or numeric string) is converted to an integer first. | [docs](#second) |\n| `time.Since` | `time.Since(n time.Time) time.Duration` | Returns the time elapsed since a given time. | [docs](#since) |\n| `time.Unix` | `time.Unix(in any) (time.Time, error)` | Returns the `time.Time` corresponding to a Unix timestamp (seconds since epoch). | [docs](#unix) |\n| `time.Until` | `time.Until(n time.Time) time.Duration` | Returns the duration until a given time. | [docs](#until) |\n| `time.ZoneName` | `time.ZoneName() string` | Returns the local system's time zone name. | [docs](#zonename) |\n| `time.ZoneOffset` | `time.ZoneOffset() int` | Returns the local system's time zone offset in seconds. | [docs](#zoneoffset) |\n\n",html:`<h3 id="time-1">time</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>time.Hour</code></td>
<td><code>time.Hour(n any) time.Duration</code></td>
<td>Returns a <code>time.Duration</code> of the given number of hours; the number is converted to an integer first.</td>
<td><a href="#hour">docs</a></td>
</tr>
<tr>
<td><code>time.InBusinessHour</code></td>
<td><code>time.InBusinessHour(value string) (any, error)</code></td>
<td>Reports whether a timestamp string falls within business hours: the time intervals of the <code>business_hours</code> property, or Monday to Friday 09:00–17:00 when none is set. Accepts RFC 3339, ANSI C, <code>2006-01-02 15:04:05</code>, <code>2006-01-02T15:04:05</code> and date-only strings, and fails on any other. <code>in_business_hours</code> is an alias.</td>
<td><a href="#inbusinesshour">docs</a></td>
</tr>
<tr>
<td><code>time.InTimeRange</code></td>
<td><code>time.InTimeRange(t any, start string, end string) (bool, error)</code></td>
<td>Reports whether the time of day of a timestamp lies between <code>start</code> and <code>end</code> (<code>HH:MM</code> or <code>HH:MM:SS</code>, both inclusive to the second; the date is ignored). The timestamp is a <code>time.Time</code> or an RFC 3339, <code>2006-01-02T15:04:05</code> or <code>2006-01-02 15:04:05</code> string. Fails on an unparseable timestamp or time of day.</td>
<td><a href="#intimerange">docs</a></td>
</tr>
<tr>
<td><code>time.Microsecond</code></td>
<td><code>time.Microsecond(n any) time.Duration</code></td>
<td>Returns a <code>time.Duration</code> of the given number of microseconds; the number is converted to an integer first.</td>
<td><a href="#microsecond">docs</a></td>
</tr>
<tr>
<td><code>time.Millisecond</code></td>
<td><code>time.Millisecond(n any) time.Duration</code></td>
<td>Returns a <code>time.Duration</code> of the given number of milliseconds; the number is converted to an integer first.</td>
<td><a href="#millisecond">docs</a></td>
</tr>
<tr>
<td><code>time.Minute</code></td>
<td><code>time.Minute(n any) time.Duration</code></td>
<td>Returns a <code>time.Duration</code> of the given number of minutes; the number is converted to an integer first.</td>
<td><a href="#minute">docs</a></td>
</tr>
<tr>
<td><code>time.Nanosecond</code></td>
<td><code>time.Nanosecond(n any) time.Duration</code></td>
<td>Returns a <code>time.Duration</code> of the given number of nanoseconds; the number is converted to an integer first.</td>
<td><a href="#nanosecond">docs</a></td>
</tr>
<tr>
<td><code>time.Now</code></td>
<td><code>time.Now() time.Time</code></td>
<td>Returns the current local time as <code>time.Time</code>.</td>
<td><a href="#now">docs</a></td>
</tr>
<tr>
<td><code>time.Parse</code></td>
<td><code>time.Parse(layout string, value any) (time.Time, error)</code></td>
<td>Parses a timestamp string using a given layout.</td>
<td><a href="#parse">docs</a></td>
</tr>
<tr>
<td><code>time.ParseDuration</code></td>
<td><code>time.ParseDuration(n any) (time.Duration, error)</code></td>
<td>Parses a duration string. Valid units: <code>ns</code>, <code>us</code>, <code>ms</code>, <code>s</code>, <code>m</code>, <code>h</code>.</td>
<td><a href="#parseduration">docs</a></td>
</tr>
<tr>
<td><code>time.ParseInLocation</code></td>
<td><code>time.ParseInLocation(layout string, location string, value any) (time.Time, error)</code></td>
<td>Same as <code>time.Parse</code>, but interprets the time in the given location's time zone.</td>
<td><a href="#parseinlocation">docs</a></td>
</tr>
<tr>
<td><code>time.ParseLocal</code></td>
<td><code>time.ParseLocal(layout string, value any) (time.Time, error)</code></td>
<td>Same as <code>time.Parse</code>, but interprets the time in the local time zone.</td>
<td><a href="#parselocal">docs</a></td>
</tr>
<tr>
<td><code>time.Second</code></td>
<td><code>time.Second(n any) time.Duration</code></td>
<td>Returns a <code>time.Duration</code> of the given number of seconds; the number (or numeric string) is converted to an integer first.</td>
<td><a href="#second">docs</a></td>
</tr>
<tr>
<td><code>time.Since</code></td>
<td><code>time.Since(n time.Time) time.Duration</code></td>
<td>Returns the time elapsed since a given time.</td>
<td><a href="#since">docs</a></td>
</tr>
<tr>
<td><code>time.Unix</code></td>
<td><code>time.Unix(in any) (time.Time, error)</code></td>
<td>Returns the <code>time.Time</code> corresponding to a Unix timestamp (seconds since epoch).</td>
<td><a href="#unix">docs</a></td>
</tr>
<tr>
<td><code>time.Until</code></td>
<td><code>time.Until(n time.Time) time.Duration</code></td>
<td>Returns the duration until a given time.</td>
<td><a href="#until">docs</a></td>
</tr>
<tr>
<td><code>time.ZoneName</code></td>
<td><code>time.ZoneName() string</code></td>
<td>Returns the local system's time zone name.</td>
<td><a href="#zonename">docs</a></td>
</tr>
<tr>
<td><code>time.ZoneOffset</code></td>
<td><code>time.ZoneOffset() int</code></td>
<td>Returns the local system's time zone offset in seconds.</td>
<td><a href="#zoneoffset">docs</a></td>
</tr>
</tbody>
</table>
`},{id:"uuid-1",title:"uuid",level:3,markdown:'### uuid\n\n| Function | Signatures | Description | Docs |\n|---|---|---|---|\n| `uuid.HashUUID` | `uuid.HashUUID(args ...any) (string, error)` | Returns a deterministic UUID derived from the SHA-256 hash of its arguments, concatenated as strings under the nil-UUID namespace, so the same input always yields the same UUID. Arguments are joined without a separator, so `"acme" "web"` and `"acmeweb"` give the same UUID. | [docs](#hashuuid) |\n| `uuid.IsValid` | `uuid.IsValid(in any) (bool, error)` | Reports whether the input is a UUID in any form `uuid.Parse` accepts; the version and variant are not checked. | [docs](#isvalid) |\n| `uuid.Nil` | `uuid.Nil() (string, error)` | Returns the nil UUID, all zeros. | [docs](#nil) |\n| `uuid.Parse` | `uuid.Parse(in any) (string, error)` | Parses a UUID in the standard, `urn:uuid:`, braced `{…}` or raw 32-hex-digit form and returns it in the canonical lower-case hyphenated form. Fails when the input is not a UUID. | [docs](#parse-1) |\n| `uuid.V1` | `uuid.V1() (string, error)` | Returns a new version 1 UUID, built from the current time and the host\'s MAC address. Prefer `uuid.V4` unless time ordering is needed. | [docs](#v1) |\n| `uuid.V4` | `uuid.V4() (string, error)` | Returns a new random (version 4) UUID. | [docs](#v4) |\n\n',html:`<h3 id="uuid-1">uuid</h3>
<table>
<thead>
<tr>
<th>Function</th>
<th>Signatures</th>
<th>Description</th>
<th>Docs</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>uuid.HashUUID</code></td>
<td><code>uuid.HashUUID(args ...any) (string, error)</code></td>
<td>Returns a deterministic UUID derived from the SHA-256 hash of its arguments, concatenated as strings under the nil-UUID namespace, so the same input always yields the same UUID. Arguments are joined without a separator, so <code>&quot;acme&quot; &quot;web&quot;</code> and <code>&quot;acmeweb&quot;</code> give the same UUID.</td>
<td><a href="#hashuuid">docs</a></td>
</tr>
<tr>
<td><code>uuid.IsValid</code></td>
<td><code>uuid.IsValid(in any) (bool, error)</code></td>
<td>Reports whether the input is a UUID in any form <code>uuid.Parse</code> accepts; the version and variant are not checked.</td>
<td><a href="#isvalid">docs</a></td>
</tr>
<tr>
<td><code>uuid.Nil</code></td>
<td><code>uuid.Nil() (string, error)</code></td>
<td>Returns the nil UUID, all zeros.</td>
<td><a href="#nil">docs</a></td>
</tr>
<tr>
<td><code>uuid.Parse</code></td>
<td><code>uuid.Parse(in any) (string, error)</code></td>
<td>Parses a UUID in the standard, <code>urn:uuid:</code>, braced <code>{…}</code> or raw 32-hex-digit form and returns it in the canonical lower-case hyphenated form. Fails when the input is not a UUID.</td>
<td><a href="#parse-1">docs</a></td>
</tr>
<tr>
<td><code>uuid.V1</code></td>
<td><code>uuid.V1() (string, error)</code></td>
<td>Returns a new version 1 UUID, built from the current time and the host's MAC address. Prefer <code>uuid.V4</code> unless time ordering is needed.</td>
<td><a href="#v1">docs</a></td>
</tr>
<tr>
<td><code>uuid.V4</code></td>
<td><code>uuid.V4() (string, error)</code></td>
<td>Returns a new random (version 4) UUID.</td>
<td><a href="#v4">docs</a></td>
</tr>
</tbody>
</table>
`}],spec:{cel:{namespaces:["aws","base64","crypto","data","filepath","json","k8s","lists","math","net","optional","random","regexp","sets","strings","test","time","uuid","yaml"],keywords:["as","break","const","continue","else","false","for","function","if","import","in","let","loop","namespace","null","package","return","true","type","var","void","while"],types:["bool","bytes","double","dyn","duration","int","list","map","null_type","string","timestamp","type","uint"],macros:[{name:"all",argCount:2,receiverStyle:!0,doc:`tests whether all elements in the input list or all keys in a map
satisfy the given predicate. The all macro behaves in a manner consistent with
the Logical AND operator including in how it absorbs errors and short-circuits.`,examples:["[1, 2, 3].all(x, x > 0) // true","[1, 2, 0].all(x, x > 0) // false","['apple', 'banana', 'cherry'].all(fruit, fruit.size() > 3) // true","[3.14, 2.71, 1.61].all(num, num < 3.0) // false","{'a': 1, 'b': 2, 'c': 3}.all(key, key != 'b') // false",`// an empty list or map as the range will result in a trivially true result
[].all(x, x > 0) // true`],docsUrl:"?reference=cel#all"},{name:"distinctBy",argCount:2,receiverStyle:!0,doc:"`distinctBy(row, key)` returns the first row for each key.",docsUrl:"?reference=cel#distinctby"},{name:"exists",argCount:2,receiverStyle:!0,doc:`tests whether any value in the list or any key in the map
satisfies the predicate expression. The exists macro behaves in a manner
consistent with the Logical OR operator including in how it absorbs errors and
short-circuits.`,examples:["[1, 2, 3].exists(i, i % 2 != 0) // true","[0, -1, 5].exists(num, num < 0) // true","{'x': 'foo', 'y': 'bar'}.exists(key, key.startsWith('z')) // false",`// an empty list or map as the range will result in a trivially false result
[].exists(i, i > 0) // false`,`// test whether a key name equalling 'iss' exists in the map and the
// value contains the substring 'cel.dev'
// tokens = {'sub': 'me', 'iss': 'https://issuer.cel.dev'}
tokens.exists(k, k == 'iss' && tokens[k].contains('cel.dev'))`],docsUrl:"?reference=cel#exists"},{name:"exists_one",argCount:2,receiverStyle:!0,doc:`tests whether exactly one list element or map key satisfies
the predicate expression. This macro does not short-circuit in order to remain
consistent with logical operators being the only operators which can absorb
errors within CEL.`,examples:["[1, 2, 2].exists_one(i, i < 2) // true","{'a': 'hello', 'aa': 'hellohello'}.exists_one(k, k.startsWith('a')) // false","[1, 2, 3, 4].exists_one(num, num % 2 == 0) // false",`// ensure exactly one key in the map ends in @acme.co
{'wiley@acme.co': 'coyote', 'aa@milne.co': 'bear'}.exists_one(k, k.endsWith('@acme.co')) // true`],docsUrl:"?reference=cel#exists_one"},{name:"filter",argCount:2,receiverStyle:!0,doc:`returns a list containing only the elements from the input list
that satisfy the given predicate`,examples:["[1, 2, 3].filter(x, x > 1) // [2, 3]","['cat', 'dog', 'bird', 'fish'].filter(pet, pet.size() == 3) // ['cat', 'dog']","[{'a': 10, 'b': 5, 'c': 20}].map(m, m.filter(key, m[key] > 10)) // [['c']]",`// filter a list to select only emails with the @cel.dev suffix
['alice@buf.io', 'tristan@cel.dev'].filter(v, v.endsWith('@cel.dev')) // ['tristan@cel.dev']`,`// filter a map into a list, selecting only the values for keys that start with 'http-auth'
{'http-auth-agent': 'secret', 'user-agent': 'mozilla'}.filter(k,
     k.startsWith('http-auth')) // ['secret']`],docsUrl:"?reference=cel#filter"},{name:"fold",argCount:3,receiverStyle:!0,doc:"Folds a list using an element variable, an accumulator variable, and a step expression.",examples:["[1, 2, 3].fold(e, acc, acc + e) // 6"],docsUrl:"?reference=cel#fold"},{name:"fold",argCount:4,receiverStyle:!0,doc:"Folds a map using key/value variables, an accumulator variable, and a step expression.",examples:['{"a": "apple", "b": "banana"}.fold(k, v, acc, acc + v) // "applebanana"'],docsUrl:"?reference=cel#fold"},{name:"greatest",argCount:0,receiverStyle:!0,doc:"Returns the greatest value in a list.",docsUrl:"?reference=cel#mathgreatest"},{name:"groupBy",argCount:2,receiverStyle:!0,doc:"`groupBy(row, key)` returns groups with `key` and `rows`, preserving first occurrence order. Keys must be strings, integers, unsigned integers or booleans. Null and error keys fail evaluation.",docsUrl:"?reference=cel#groupby"},{name:"has",argCount:1,receiverStyle:!1,doc:`check a protocol buffer message for the presence of a field, or check a map
for the presence of a string key.
Only map accesses using the select notation are supported.`,examples:[`// true if the 'address' field exists in the 'user' message
has(user.address)`,`// test whether the 'key_name' is set on the map which defines it
has({'key_name': 'value'}.key_name) // true`,`// test whether the 'id' field is set to a non-default value on the Expr{} message literal
has(Expr{}.id) // false`],docsUrl:"?reference=cel#has"},{name:"joinBy",argCount:5,receiverStyle:!0,doc:"`left.joinBy(right, leftRow, leftKey, rightRow, rightKey)` is an inner join. It returns `{left, right}` pairs for every matching key, preserving left order and then right order. Unmatched rows are omitted. Duplicate keys produce all matching pairs. Key rules match `groupBy`.",docsUrl:"?reference=cel#joinby"},{name:"latestBy",argCount:2,receiverStyle:!0,doc:"`latestBy(row, key)` returns the row with the greatest comparable key, such as a timestamp. It rejects empty input and tied maximum keys. `one()` requires exactly one row.",docsUrl:"?reference=cel#latestby"},{name:"least",argCount:0,receiverStyle:!0,doc:"Returns the least value in a list.",docsUrl:"?reference=cel#mathleast"},{name:"map",argCount:2,receiverStyle:!0,doc:"the three-argument form of map transforms all elements in the input range.",examples:["[1, 2, 3].map(x, x * 2) // [2, 4, 6]","[5, 10, 15].map(x, x / 5) // [1, 2, 3]","['apple', 'banana'].map(fruit, fruit.upperAscii()) // ['APPLE', 'BANANA']",`// Combine all map key-value pairs into a list
{'hi': 'you', 'howzit': 'bruv'}.map(k,
    k + ":" + {'hi': 'you', 'howzit': 'bruv'}[k]) // ['hi:you', 'howzit:bruv']`],docsUrl:"?reference=cel#map"},{name:"map",argCount:3,receiverStyle:!0,doc:`the four-argument form of the map transforms only elements which satisfy
the predicate which is equivalent to chaining the filter and three-argument
map macros together.`,examples:[`// multiply only numbers divisible two, by 2
[1, 2, 3, 4].map(num, num % 2 == 0, num * 2) // [4, 8]`],docsUrl:"?reference=cel#map"},{name:"optFlatMap",argCount:2,receiverStyle:!0,doc:"perform computation on the value if present and produce an optional value within the computation",examples:[`// m = {'key': {}}
m.?key.optFlatMap(k, k.?subkey) // optional.none()`,`// m = {'key': {'subkey': 'value'}}
m.?key.optFlatMap(k, k.?subkey) // optional.of('value')`],docsUrl:"?reference=cel#macros"},{name:"optMap",argCount:2,receiverStyle:!0,doc:"perform computation on the value if present and return the result as an optional",examples:[`// sub with the prefix 'dev.cel' or optional.none()
request.auth.tokens.?sub.optMap(id, 'dev.cel.' + id)`,"optional.none().optMap(i, i * 2) // optional.none()"],docsUrl:"?reference=cel#macros"},{name:"sortBy",argCount:2,receiverStyle:!0,doc:'Sorts a list by a key computed for each element: `list.sortBy(x, <key expression>)`. The keys must be comparable values of one type. The single-argument form `list.sortBy("field")` is also declared, but currently fails for every list with "expected an array or slice".',docsUrl:"?reference=cel#sortby"}],functions:[{name:"Age",doc:"Returns the duration elapsed since an RFC 3339 timestamp string; a number is read as a duration in nanoseconds instead. An unparseable string is an error. `age` is an alias.",overloads:[{id:"duration.Age",args:["google.protobuf.Any"],result:"google.protobuf.Duration"}],docsUrl:"?reference=cel#age"},{name:"Append",doc:'Declared as `Append(value, list)` to return a new list with `value` added at the end, but it currently fails for every CEL list with "expected an array or slice". Use `list + [value]` instead.',overloads:[{id:"Append_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#append"},{name:"CSV",doc:"Converts a CSV formatted array into a two-dimensional array.",overloads:[{id:"CSV_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#csv-1"},{name:"Contains",doc:"Checks if a string contains a given substring.",overloads:[{id:"Contains_string_interface{}",args:["string","dyn"],result:"bool"}],docsUrl:"?reference=cel#contains"},{name:"Dict",doc:'Builds a map from a list of alternating keys and values; keys are converted to strings, and an odd trailing key maps to `""`.',overloads:[{id:"Dict_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#dict"},{name:"Duration",doc:"Parses a string into a duration.",overloads:[{id:"duration.Duration",args:["string"],result:"google.protobuf.Duration"}],docsUrl:"?reference=cel#duration"},{name:"GetHealth",doc:"Retrieves the health status of a Kubernetes resource as a map.",overloads:[{id:"GetHealth_overload",args:["google.protobuf.Any"],result:"google.protobuf.Any"}],group:"kubernetes",docsUrl:"?reference=cel#k8sgethealth"},{name:"GetStatus",doc:"Retrieves the status of a Kubernetes resource as a string.",overloads:[{id:"GetStatus_overload",args:["google.protobuf.Any"],result:"google.protobuf.Any"}],group:"kubernetes",docsUrl:"?reference=cel#k8sgetstatus"},{name:"Has",doc:"Tests whether a field is available in a message or map.",overloads:[{id:"Has_interface{}_any",args:["dyn","string"],result:"bool"}],docsUrl:"?reference=cel#has"},{name:"HumanDuration",doc:'Formats a duration compactly: whole days as `d` and weeks as `w` past a day, sub-second values in `ms`/`µs`/`ns`, and zero units dropped. A non-duration argument returns `""`. Dropping zero units also currently eats a trailing `0` of a unit (`duration("90m")` renders `1h3`), so check values ending in `10s`, `30m` and similar.',overloads:[{id:"HumanDuration_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#humanduration"},{name:"HumanSize",doc:'Formats a byte count with binary (1024-based) units: `B`, `K`, `M`, `G`, `T` and up. It takes an int, a double (truncated) or a string of digits; a string that is not a whole number returns `"NaN"`.',overloads:[{id:"HumanSize_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#humansize"},{name:"IsHealthy",doc:"Determines if a Kubernetes resource is healthy.",overloads:[{id:"IsHealthy_overload",args:["google.protobuf.Any"],result:"bool"}],group:"kubernetes",docsUrl:"?reference=cel#k8sishealthy"},{name:"IsReady",doc:"Reports the readiness flag from the Kubernetes health assessment. For example, `k8s.isReady(pod)` returns a boolean.",overloads:[{id:"IsReady_overload",args:["google.protobuf.Any"],result:"bool"}],group:"kubernetes",docsUrl:"?reference=cel#k8sisready"},{name:"JSON",memberOnly:!0,doc:"Parses a string into an object.",overloads:[{id:".string.JSON()",args:["string"],result:"dyn",member:!0}],docsUrl:"?reference=cel#json-1"},{name:"JSONArray",memberOnly:!0,doc:"Parses a string into an array.",overloads:[{id:".string.JSONArray()",args:["string"],result:"dyn",member:!0}],docsUrl:"?reference=cel#jsonarray"},{name:"Prepend",doc:'Declared as `Prepend(value, list)` to return a new list with `value` added at the start, but it currently fails for every CEL list with "expected an array or slice". Use `[value] + list` instead.',overloads:[{id:"Prepend_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#prepend"},{name:"Semver",doc:"Parses a semantic version string into a map of strings: `major`, `minor`, `patch`, `prerelease`, `metadata` and `original`. A string that is not a semantic version is an error.",overloads:[{id:"Semver_string",args:["string"],result:"dyn"}],docsUrl:"?reference=cel#semver"},{name:"SemverCompare",doc:"Returns whether a version satisfies a constraint, `SemverCompare(constraint, version)`, using [Masterminds semver](https://github.com/Masterminds/semver) constraint syntax (`>=1.2.0`, `~1.2`, `^1`, `1.x`, ranges joined with `,` or `||`). An invalid constraint or version is an error.",overloads:[{id:"SemverCompare_string_string",args:["string","string"],result:"bool"}],docsUrl:"?reference=cel#semvercompare"},{name:"Sort",doc:"Returns a sorted list.",overloads:[{id:"Sort_string",args:["string"],result:"dyn"}],docsUrl:"?reference=cel#sort"},{name:"SplitN",doc:'Declared as `SplitN(sep, n, s)` to split `s` around `sep` into at most `n` substrings, but it currently fails for every call ("interface {} is int64, not int"). Use `s.split(sep, n)` instead.',overloads:[{id:"SplitN_string_int_interface{}",args:["string","int","dyn"],result:"dyn"}],docsUrl:"?reference=cel#splitn"},{name:"TOML",doc:"Parses a TOML document into a map. Invalid TOML is an error.",overloads:[{id:"TOML_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#toml"},{name:"YAML",doc:"Parses a YAML string whose top level is a mapping into a map. Invalid YAML is an error.",overloads:[{id:"YAML_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#yaml"},{name:"YAMLArray",doc:"Parses a YAML string whose top level is a sequence into a list. Invalid YAML is an error.",overloads:[{id:"data.YAMLArray_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#yamlarray"},{name:"abbrev",memberOnly:!0,doc:"Abbreviates a string using ellipses.",overloads:[{id:"stringsAbbrevWidthAndOffsetGen",args:["string","int","int"],result:"string",member:!0},{id:"stringsAbbrevWidthGen",args:["string","int"],result:"string",member:!0}],docsUrl:"?reference=cel#abbrev"},{name:"age",doc:"Returns the duration elapsed since an RFC 3339 timestamp string; a number is read as a duration in nanoseconds instead. An unparseable string is an error. `age` is an alias.",overloads:[{id:"duration.age",args:["google.protobuf.Any"],result:"google.protobuf.Duration"}],docsUrl:"?reference=cel#age"},{name:"arnToMap",doc:"Takes in an AWS ARN, parses it, and returns a map.",overloads:[{id:"arnToMap_overload",args:["string"],result:"map(string, string)"}],docsUrl:"?reference=cel#awsarntomap"},{name:"aws.arnToMap",namespace:"aws",doc:"Takes in an AWS ARN, parses it, and returns a map.",overloads:[{id:"aws.arnToMap_overload",args:["string"],result:"map(string, string)"}],docsUrl:"?reference=cel#awsarntomap"},{name:"aws.fromAWSMap",namespace:"aws",doc:'`aws.fromAWSMap` takes a list of `map[string]string` and merges them into a single map. The input map has the field "Name".',overloads:[{id:"aws.fromAWSMap_overload",args:["list(map(string, string))"],result:"map(string, string)"}],docsUrl:"?reference=cel#awsfromawsmap"},{name:"base64.decode",namespace:"base64",doc:"Decodes the given base64 encoded string back to its original form.",overloads:[{id:"base64_decode_string",args:["string"],result:"bytes"}],docsUrl:"?reference=cel#base64decode"},{name:"base64.decodeUrl",namespace:"base64",doc:"Decodes a base64url string, padded or not, to bytes. A string that is not base64url is an error.",overloads:[{id:"base64_decode_url_string",args:["string"],result:"bytes"}],docsUrl:"?reference=cel#base64decodeurl"},{name:"base64.encode",namespace:"base64",doc:"Encodes the given byte slice to a Base64 encoded string.",overloads:[{id:"base64_encode_bytes",args:["bytes"],result:"string"}],docsUrl:"?reference=cel#base64encode"},{name:"base64.encodeUrl",namespace:"base64",doc:"Encodes bytes to a base64url string (the URL- and filename-safe alphabet, `-` and `_` instead of `+` and `/`), with padding.",overloads:[{id:"base64_encode_url_bytes",args:["bytes"],result:"string"}],docsUrl:"?reference=cel#base64encodeurl"},{name:"bool",doc:"convert a value to a boolean",overloads:[{id:"bool_to_bool",args:["bool"],result:"bool"},{id:"string_to_bool",args:["string"],result:"bool"}],examples:["bool(true) // true",`bool('true') // true
bool('false') // false`],docsUrl:"?reference=cel#global-functions"},{name:"bytes",doc:"convert a value to bytes",overloads:[{id:"bytes_to_bytes",args:["bytes"],result:"bytes"},{id:"string_to_bytes",args:["string"],result:"bytes"}],examples:["bytes(b'abc') // b'abc'","bytes('hello') // b'hello'"],docsUrl:"?reference=cel#global-functions"},{name:"camelCase",memberOnly:!0,doc:"Converts a string to camelCase format.",overloads:[{id:"string_camel_case",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#camelcase"},{name:"charAt",memberOnly:!0,doc:"Returns the character at the given position.",overloads:[{id:"string_char_at_int",args:["string","int"],result:"string",member:!0}],docsUrl:"?reference=cel#charat"},{name:"coalesce",doc:"Returns the first of its one to five arguments that is not `null`, an empty string, an empty list, an empty map or an empty optional; optionals are unwrapped. Returns `null` when every argument is empty.",overloads:[{id:"coalesce_1",args:["dyn"],result:"dyn"},{id:"coalesce_2",args:["dyn","dyn"],result:"dyn"},{id:"coalesce_3",args:["dyn","dyn","dyn"],result:"dyn"},{id:"coalesce_4",args:["dyn","dyn","dyn","dyn"],result:"dyn"},{id:"coalesce_5",args:["dyn","dyn","dyn","dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#coalesce"},{name:"contains",memberOnly:!0,doc:"test whether a string contains a substring",overloads:[{id:"contains_string",args:["string","string"],result:"bool",member:!0},{id:"list_a_contains_bool",args:["list(<A>)","<A>"],result:"bool",member:!0}],examples:[`'hello world'.contains('o w') // true
'hello world'.contains('goodbye') // false`],docsUrl:"?reference=cel#contains"},{name:"crypto.SHA1",namespace:"crypto",doc:"Returns the SHA-1 digest of its argument as a hex string. SHA-1 is broken for security purposes; use it only for checksums and identifiers.",overloads:[{id:"crypto.SHA1_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#cryptosha1"},{name:"crypto.SHA1Bytes",namespace:"crypto",doc:"Returns the SHA-1 digest of its argument as bytes.",overloads:[{id:"crypto.SHA1Bytes_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#cryptosha1bytes"},{name:"crypto.SHA224",namespace:"crypto",doc:"Returns the SHA-224 digest of its argument as a hex string.",overloads:[{id:"crypto.SHA224_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#cryptosha224"},{name:"crypto.SHA224Bytes",namespace:"crypto",doc:"Returns the SHA-224 digest of its argument as bytes.",overloads:[{id:"crypto.SHA224Bytes_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#cryptosha224bytes"},{name:"crypto.SHA256",namespace:"crypto",doc:"Returns the SHA-256 digest of its argument as a hex string.",overloads:[{id:"crypto.SHA256_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#cryptosha256"},{name:"crypto.SHA256Bytes",namespace:"crypto",doc:"Returns the SHA-256 digest of its argument as bytes.",overloads:[{id:"crypto.SHA256Bytes_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#cryptosha256bytes"},{name:"crypto.SHA384",namespace:"crypto",doc:"Returns the SHA-384 digest of its argument as a hex string.",overloads:[{id:"crypto.SHA384_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#cryptosha384"},{name:"crypto.SHA384Bytes",namespace:"crypto",doc:"Returns the SHA-384 digest of its argument as bytes.",overloads:[{id:"crypto.SHA384Bytes_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#cryptosha384bytes"},{name:"crypto.SHA512",namespace:"crypto",doc:"Returns the SHA-512 digest of its argument as a hex string.",overloads:[{id:"crypto.SHA512_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#cryptosha512"},{name:"crypto.SHA512Bytes",namespace:"crypto",doc:"Returns the SHA-512 digest of its argument as bytes.",overloads:[{id:"crypto.SHA512Bytes_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#cryptosha512bytes"},{name:"crypto.SHA512_224",namespace:"crypto",doc:"Returns the SHA-512/224 digest of its argument as a hex string.",overloads:[{id:"crypto.SHA512_224_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#cryptosha512_224"},{name:"crypto.SHA512_224Bytes",namespace:"crypto",doc:"Returns the SHA-512/224 digest of its argument as bytes.",overloads:[{id:"crypto.SHA512_224Bytes_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#cryptosha512_224bytes"},{name:"crypto.SHA512_256",namespace:"crypto",doc:"Returns the SHA-512/256 digest of its argument as a hex string.",overloads:[{id:"crypto.SHA512_256_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#cryptosha512_256"},{name:"crypto.SHA512_256Bytes",namespace:"crypto",doc:"Returns the SHA-512/256 digest of its argument as bytes.",overloads:[{id:"crypto.SHA512_256Bytes_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#cryptosha512_256bytes"},{name:"data.CSVByColumn",namespace:"data",doc:"Parses CSV into a map from column name to the list of that column's cells. It takes the same list argument as `data.CSVByRow`.",overloads:[{id:"data.CSVByColumn_string",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#datacsvbycolumn"},{name:"data.CSVByRow",namespace:"data",doc:'Parses CSV into a list of rows, each a map from column name to cell string. The argument is a list: `[csv]` takes the column names from the first line, `[delim, csv]` also sets a one-character delimiter, `[header, csv]` names the columns with a comma-separated header (`""` names them `A`, `B`, …), and `[delim, header, csv]` sets both.',overloads:[{id:"data.CSVByRow_string",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#datacsvbyrow"},{name:"date",doc:"Returns the calendar day of a timestamp or RFC 3339 string as `YYYY-MM-DD`, in UTC. Callable as `date(x)` or `x.date()`; any other string or type is an error.",overloads:[{id:"date_dyn",args:["dyn"],result:"string"},{id:"dyn_date",args:["dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#date"},{name:"debug",doc:"Returns its argument unchanged after logging it at debug level on the `cel` logger; `debug(label, value)` prefixes the log line with a label.",overloads:[{id:"debug_dyn",args:["dyn"],result:"dyn"},{id:"debug_string_dyn",args:["string","dyn"],result:"dyn"}],docsUrl:"?reference=cel#debug"},{name:"distinct",memberOnly:!0,doc:"Returns a new list with duplicate elements removed.",overloads:[{id:"list_distinct",args:["list(<T>)"],result:"list(<T>)",member:!0}],docsUrl:"?reference=cel#distinct"},{name:"double",doc:"convert a value to a double",overloads:[{id:"double_to_double",args:["double"],result:"double"},{id:"int64_to_double",args:["int"],result:"double"},{id:"string_to_double",args:["string"],result:"double"},{id:"uint64_to_double",args:["uint"],result:"double"}],examples:["double(1.23) // 1.23","double(123) // 123.0","double('1.23') // 1.23","double(123u) // 123.0"],docsUrl:"?reference=cel#global-functions"},{name:"duration",doc:"convert a value to a google.protobuf.Duration",overloads:[{id:"double.duration",args:["double"],result:"google.protobuf.Duration"},{id:"duration_to_duration",args:["google.protobuf.Duration"],result:"google.protobuf.Duration"},{id:"string_to_duration",args:["string"],result:"google.protobuf.Duration"}],examples:["duration(duration('1s')) // duration('1s')","duration('1h2m3s') // duration('3723s')"],docsUrl:"?reference=cel#duration"},{name:"dyn",doc:"indicate that the type is dynamic for type-checking purposes",overloads:[{id:"to_dyn",args:["<A>"],result:"dyn"}],examples:["dyn(1) // 1"],docsUrl:"?reference=cel#global-functions"},{name:"endsWith",memberOnly:!0,doc:"test whether a string ends with a substring suffix",overloads:[{id:"ends_with_string",args:["string","string"],result:"bool",member:!0}],examples:[`'hello world'.endsWith('world') // true
'hello world'.endsWith('hello') // false`],docsUrl:"?reference=cel#endswith"},{name:"f",doc:"Renders a Go template with its second argument as data, `f(format, data)`. Both `{{ }}` and `$( )` delimiters work. When `data` is a map from the input its keys are the template's top-level variables; any other value is bound as `.data`. A template error is an error.",overloads:[{id:"f_string_any",args:["string","dyn"],result:"string"}],docsUrl:"?reference=cel#f"},{name:"filepath.Base",namespace:"filepath",doc:"Returns the last element of path.",overloads:[{id:"filepath.Base_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#filepathbase"},{name:"filepath.Clean",namespace:"filepath",doc:"Returns the shortest path equivalent by lexical processing.",overloads:[{id:"filepath.Clean_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#filepathclean"},{name:"filepath.Dir",namespace:"filepath",doc:"Returns all but the last element of path (the directory).",overloads:[{id:"filepath.Dir_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#filepathdir"},{name:"filepath.Ext",namespace:"filepath",doc:"Returns the file name extension.",overloads:[{id:"filepath.Ext_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#filepathext"},{name:"filepath.FromSlash",namespace:"filepath",doc:"Returns the path with each `/` replaced by the operating system's separator; on Linux and macOS the path is unchanged.",overloads:[{id:"filepath.FromSlash_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#filepathfromslash"},{name:"filepath.IsAbs",namespace:"filepath",doc:"Reports whether the path is absolute.",overloads:[{id:"filepath.IsAbs_interface{}",args:["dyn"],result:"bool"}],docsUrl:"?reference=cel#filepathisabs"},{name:"filepath.Join",namespace:"filepath",doc:"Joins path elements into a single path.",overloads:[{id:"filepath.Join_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#filepathjoin"},{name:"filepath.Match",namespace:"filepath",doc:"Reports whether a name matches the shell file name pattern.",overloads:[{id:"filepath.Match_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#filepathmatch"},{name:"filepath.Rel",namespace:"filepath",doc:"Returns a relative path from basepath to targpath.",overloads:[{id:"filepath.Rel_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#filepathrel"},{name:"filepath.Split",namespace:"filepath",doc:"Splits path into directory and file name components.",overloads:[{id:"filepath.Split_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#filepathsplit"},{name:"filepath.ToSlash",namespace:"filepath",doc:"Returns the path with each operating-system separator replaced by `/`; on Linux and macOS the path is unchanged.",overloads:[{id:"filepath.ToSlash_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#filepathtoslash"},{name:"filepath.VolumeName",namespace:"filepath",doc:'Returns the leading volume name of a Windows path (`C:` or `\\\\host\\share`), and `""` on other operating systems.',overloads:[{id:"filepath.VolumeName_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#filepathvolumename"},{name:"find",memberOnly:!0,doc:"Finds the first occurrence of a pattern within a string.",overloads:[{id:"string_find_string",args:["string","string"],result:"string",member:!0}],docsUrl:"?reference=cel#regexpfind"},{name:"findAll",memberOnly:!0,doc:"Retrieves all occurrences of a pattern within a string.",overloads:[{id:"string_find_all_string",args:["string","string"],result:"list(string)",member:!0},{id:"string_find_all_string_int",args:["string","string","int"],result:"list(string)",member:!0}],docsUrl:"?reference=cel#regexpfindall"},{name:"first",doc:"Returns the first element of a list, or the value under the lexicographically smallest key of a map. Callable as `first(x)` or `x.first()`; an empty list or map, `null`, an empty optional or any other value returns `null`.",overloads:[{id:"dyn_first",args:["dyn"],result:"dyn",member:!0},{id:"first_dyn",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#first"},{name:"flatten",memberOnly:!0,doc:"Recursively flattens nested lists.",overloads:[{id:"list_flatten",args:["list(list(<T>))"],result:"list(<T>)",member:!0},{id:"list_flatten_int",args:["list(dyn)","int"],result:"list(dyn)",member:!0}],docsUrl:"?reference=cel#flatten"},{name:"float",doc:"Returns a random float within a specified range.",overloads:[{id:"dyn_float",args:["dyn"],result:"double",member:!0},{id:"float_dyn",args:["dyn"],result:"double"}],docsUrl:"?reference=cel#randomfloat"},{name:"format",memberOnly:!0,doc:"Renders a timestamp in UTC: RFC3339 with no argument, otherwise the given Go layout, optionally in a named IANA zone. `string(timestamp)` keeps the zone the value was made in, so `string(time.Now())` renders in the host's zone; `format()` does not. An empty layout or an unknown zone is an error. Named zones need a zoneinfo database: `ceval` and the playground embed one, while a program using gomplate as a library must import `time/tzdata` if its host may not have one.",overloads:[{id:"string_format",args:["string","list(dyn)"],result:"string",member:!0},{id:"timestamp_format",args:["google.protobuf.Timestamp"],result:"string",member:!0},{id:"timestamp_format_string",args:["google.protobuf.Timestamp","string"],result:"string",member:!0},{id:"timestamp_format_string_string",args:["google.protobuf.Timestamp","string","string"],result:"string",member:!0}],docsUrl:"?reference=cel#format"},{name:"fromAWSMap",doc:'`aws.fromAWSMap` takes a list of `map[string]string` and merges them into a single map. The input map has the field "Name".',overloads:[{id:"fromAWSMap_overload",args:["list(map(string, string))"],result:"map(string, string)"}],docsUrl:"?reference=cel#awsfromawsmap"},{name:"getDate",memberOnly:!0,doc:"get the 1-based day of the month from a timestamp, UTC unless an IANA timezone is specified.",overloads:[{id:"timestamp_to_day_of_month_1_based",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_day_of_month_1_based_with_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-07-14T10:30:45.123Z').getDate() // 14","timestamp('2023-07-01T05:00:00Z').getDate('America/Los_Angeles') // 30"],docsUrl:"?reference=cel#getdate"},{name:"getDayOfMonth",memberOnly:!0,doc:"get the 0-based day of the month from a timestamp, UTC unless an IANA timezone is specified.",overloads:[{id:"timestamp_to_day_of_month",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_day_of_month_with_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-07-14T10:30:45.123Z').getDayOfMonth() // 13","timestamp('2023-07-01T05:00:00Z').getDayOfMonth('America/Los_Angeles') // 29"],docsUrl:"?reference=cel#global-functions"},{name:"getDayOfWeek",memberOnly:!0,doc:"get the 0-based day of the week from a timestamp, UTC unless an IANA timezone is specified.",overloads:[{id:"timestamp_to_day_of_week",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_day_of_week_with_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-07-14T10:30:45.123Z').getDayOfWeek() // 5","timestamp('2023-07-16T05:00:00Z').getDayOfWeek('America/Los_Angeles') // 6"],docsUrl:"?reference=cel#global-functions"},{name:"getDayOfYear",memberOnly:!0,doc:"get the 0-based day of the year from a timestamp, UTC unless an IANA timezone is specified.",overloads:[{id:"timestamp_to_day_of_year",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_day_of_year_with_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-01-02T00:00:00Z').getDayOfYear() // 1","timestamp('2023-01-01T05:00:00Z').getDayOfYear('America/Los_Angeles') // 364"],docsUrl:"?reference=cel#global-functions"},{name:"getEscapedPath",memberOnly:!0,doc:'Returns a URL\'s path, percent-escaped, or `""` when it has none.',overloads:[{id:"url_get_escaped_path",args:["kubernetes.URL"],result:"string",member:!0}],docsUrl:"?reference=cel#getescapedpath"},{name:"getFullYear",memberOnly:!0,doc:"get the 0-based full year from a timestamp, UTC unless an IANA timezone is specified.",overloads:[{id:"timestamp_to_year",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_year_with_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-07-14T10:30:45.123Z').getFullYear() // 2023","timestamp('2023-01-01T05:30:00Z').getFullYear('-08:00') // 2022"],docsUrl:"?reference=cel#global-functions"},{name:"getHost",memberOnly:!0,doc:'Returns a URL\'s host with its port, IPv6 addresses in brackets, or `""` when it has none.',overloads:[{id:"url_get_host",args:["kubernetes.URL"],result:"string",member:!0}],docsUrl:"?reference=cel#gethost"},{name:"getHostname",memberOnly:!0,doc:'Returns a URL\'s host without its port, IPv6 addresses without brackets, or `""` when it has none.',overloads:[{id:"url_get_hostname",args:["kubernetes.URL"],result:"string",member:!0}],docsUrl:"?reference=cel#gethostname"},{name:"getHours",memberOnly:!0,doc:"get the hours portion from a timestamp, or convert a duration to hours",overloads:[{id:"duration_to_hours",args:["google.protobuf.Duration"],result:"int",member:!0},{id:"timestamp_to_hours",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_hours_with_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-07-14T10:30:45.123Z').getHours() // 10","timestamp('2023-07-14T10:30:45.123Z').getHours('America/Los_Angeles') // 2","duration('3723s').getHours() // 1"],docsUrl:"?reference=cel#global-functions"},{name:"getMilliseconds",memberOnly:!0,doc:"get the milliseconds portion from a timestamp",overloads:[{id:"duration_to_milliseconds",args:["google.protobuf.Duration"],result:"int",member:!0},{id:"timestamp_to_milliseconds",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_milliseconds_with_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-07-14T10:30:45.123Z').getMilliseconds() // 123","timestamp('2023-07-14T10:30:45.123Z').getMilliseconds('America/Los_Angeles') // 123"],docsUrl:"?reference=cel#global-functions"},{name:"getMinutes",memberOnly:!0,doc:"get the minutes portion from a timestamp, or convert a duration to minutes",overloads:[{id:"duration_to_minutes",args:["google.protobuf.Duration"],result:"int",member:!0},{id:"timestamp_to_minutes",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_minutes_with_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-07-14T10:30:45.123Z').getMinutes() // 30","timestamp('2023-07-14T10:30:45.123Z').getMinutes('America/Los_Angeles') // 30","duration('3723s').getMinutes() // 62"],docsUrl:"?reference=cel#global-functions"},{name:"getMonth",memberOnly:!0,doc:"get the 0-based month from a timestamp, UTC unless an IANA timezone is specified.",overloads:[{id:"timestamp_to_month",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_month_with_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-07-14T10:30:45.123Z').getMonth() // 6","timestamp('2023-01-01T05:30:00Z').getMonth('America/Los_Angeles') // 11"],docsUrl:"?reference=cel#global-functions"},{name:"getPort",memberOnly:!0,doc:'Returns a URL\'s port as a string, or `""` when it has none.',overloads:[{id:"url_get_port",args:["kubernetes.URL"],result:"string",member:!0}],docsUrl:"?reference=cel#getport"},{name:"getQuery",memberOnly:!0,doc:"Returns a URL's query parameters as a map from key to the list of its values, unescaped; a URL without a query returns `{}`.",overloads:[{id:"url_get_query",args:["kubernetes.URL"],result:"map(string, list(string))",member:!0}],docsUrl:"?reference=cel#getquery"},{name:"getScheme",memberOnly:!0,doc:'Returns a URL\'s scheme, or `""` when it has none.',overloads:[{id:"url_get_scheme",args:["kubernetes.URL"],result:"string",member:!0}],docsUrl:"?reference=cel#getscheme"},{name:"getSeconds",memberOnly:!0,doc:"get the seconds portion from a timestamp, or convert a duration to seconds",overloads:[{id:"duration_to_seconds",args:["google.protobuf.Duration"],result:"int",member:!0},{id:"timestamp_to_seconds",args:["google.protobuf.Timestamp"],result:"int",member:!0},{id:"timestamp_to_seconds_tz",args:["google.protobuf.Timestamp","string"],result:"int",member:!0}],examples:["timestamp('2023-07-14T10:30:45.123Z').getSeconds() // 45","timestamp('2023-07-14T10:30:45.123Z').getSeconds('America/Los_Angeles') // 45","duration('3723.456s').getSeconds() // 3723"],docsUrl:"?reference=cel#global-functions"},{name:"hasAll",memberOnly:!0,doc:"Returns whether the target list contains every element of the argument list, i.e. the target is a superset of the argument. An empty argument list returns `true`.",overloads:[{id:"list_hasAll_list",args:["list(<T>)","list(<T>)"],result:"bool",member:!0}],docsUrl:"?reference=cel#hasall"},{name:"hasAny",memberOnly:!0,doc:"Returns whether the target list shares at least one element with the argument list. If either list is empty the result is `false`.",overloads:[{id:"list_hasAny_list",args:["list(<T>)","list(<T>)"],result:"bool",member:!0}],docsUrl:"?reference=cel#hasany"},{name:"hasExactly",memberOnly:!0,doc:"Returns whether the two lists hold the same set of elements; duplicates and list size are ignored.",overloads:[{id:"list_hasExactly_list",args:["list(<T>)","list(<T>)"],result:"bool",member:!0}],docsUrl:"?reference=cel#hasexactly"},{name:"hasOnly",memberOnly:!0,doc:"Returns whether every element of the target list is in the argument list, i.e. the target is a subset of the argument. An empty target list returns `true`.",overloads:[{id:"list_hasOnly_list",args:["list(<T>)","list(<T>)"],result:"bool",member:!0}],docsUrl:"?reference=cel#hasonly"},{name:"hasValue",memberOnly:!0,doc:"determine whether the optional contains a value",overloads:[{id:"optional_hasValue",args:["optional_type(<V>)"],result:"bool",member:!0}],examples:["optional.of({1: 2}).hasValue() // true"],docsUrl:"?reference=cel#global-functions"},{name:"in",doc:"Membership test operator.",overloads:[{id:"in_list",args:["<A>","list(<A>)"],result:"bool"},{id:"in_map",args:["<A>","map(<A>, <B>)"],result:"bool"}],docsUrl:"?reference=cel#in"},{name:"in_business_hours",doc:"Returns whether a date-time string falls within business hours: the `business_hours` property's intervals, by default Monday to Friday 09:00–17:00. Returns `null` when the property configures no intervals, and is an error when the string cannot be parsed as a time.",overloads:[{id:"in_business_hours_string",args:["string"],result:"dyn"}],docsUrl:"?reference=cel#in_business_hours"},{name:"indent",memberOnly:!0,doc:"Indents each line of a string by the specified width and prefix.",overloads:[{id:"string_indent",args:["string","string"],result:"string",member:!0},{id:"string_indent_with_width",args:["string","int","string"],result:"string",member:!0}],docsUrl:"?reference=cel#indent"},{name:"indexOf",memberOnly:!0,doc:"Returns the integer index of the first occurrence of a substring.",overloads:[{id:"list_a_index_of_int",args:["list(<A>)","<A>"],result:"int",member:!0},{id:"string_index_of_string",args:["string","string"],result:"int",member:!0},{id:"string_index_of_string_int",args:["string","string","int"],result:"int",member:!0}],docsUrl:"?reference=cel#indexof"},{name:"int",doc:"convert a value to an int",overloads:[{id:"double_to_int64",args:["double"],result:"int"},{id:"duration_to_int64",args:["google.protobuf.Duration"],result:"int"},{id:"dyn_int",args:["dyn"],result:"int",member:!0},{id:"int64_to_int64",args:["int"],result:"int"},{id:"string_to_int64",args:["string"],result:"int"},{id:"timestamp_to_int64",args:["google.protobuf.Timestamp"],result:"int"},{id:"uint64_to_int64",args:["uint"],result:"int"}],examples:["int(123) // 123","int(123.45) // 123","int(duration('1s')) // 1000000000",`int('123') // 123
int('-456') // -456`,"int(timestamp('1970-01-01T00:00:01Z')) // 1","int(123u) // 123"],docsUrl:"?reference=cel#global-functions"},{name:"isSorted",memberOnly:!0,doc:"Returns whether a list of comparable values is in ascending order; equal neighbours count as sorted, and an empty or one-element list is sorted.",overloads:[{id:"list_bool_is_sorted_bool",args:["list(bool)"],result:"bool",member:!0},{id:"list_bytes_is_sorted_bool",args:["list(bytes)"],result:"bool",member:!0},{id:"list_double_is_sorted_bool",args:["list(double)"],result:"bool",member:!0},{id:"list_duration_is_sorted_bool",args:["list(google.protobuf.Duration)"],result:"bool",member:!0},{id:"list_int_is_sorted_bool",args:["list(int)"],result:"bool",member:!0},{id:"list_string_is_sorted_bool",args:["list(string)"],result:"bool",member:!0},{id:"list_timestamp_is_sorted_bool",args:["list(google.protobuf.Timestamp)"],result:"bool",member:!0},{id:"list_uint_is_sorted_bool",args:["list(uint)"],result:"bool",member:!0}],docsUrl:"?reference=cel#issorted"},{name:"isURL",doc:"Returns whether a string is an absolute URI or an absolute path that `url` would accept.",overloads:[{id:"is_url_string",args:["string"],result:"bool"}],docsUrl:"?reference=cel#isurl"},{name:"jmespath",doc:"Evaluates a [JMESPath](https://jmespath.org/) expression against an object.",overloads:[{id:"jmespath_string_interface{}",args:["string","dyn"],result:"dyn"}],docsUrl:"?reference=cel#jmespath"},{name:"join",memberOnly:!0,doc:"Concatenates elements of a string list.",overloads:[{id:"list_join",args:["list(string)"],result:"string",member:!0},{id:"list_join_string",args:["list(string)","string"],result:"string",member:!0}],docsUrl:"?reference=cel#join"},{name:"jq",doc:"Applies a jq expression to filter or transform data.",overloads:[{id:"jq_string_interface{}",args:["string","dyn"],result:"dyn"}],docsUrl:"?reference=cel#jq"},{name:"json.encode",namespace:"json",doc:"Encodes a CEL value as a compact JSON string.",overloads:[{id:"json_encode_dyn",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#jsonencode"},{name:"json.parse",namespace:"json",doc:"Parses a JSON string into an optional value: `optional.of(value)` on success, `optional.none()` when the string is not valid JSON. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.",overloads:[{id:"json_parse_string",args:["string"],result:"optional_type(dyn)"},{id:"json_parse_string_type",args:["string","type(<T>)"],result:"optional_type(<T>)"}],docsUrl:"?reference=cel#jsonparse"},{name:"jsonpath",doc:"Evaluates a [JSONPath](https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base) expression against an object.",overloads:[{id:"jsonpath_string_interface{}",args:["string","dyn"],result:"dyn"}],docsUrl:"?reference=cel#jsonpath"},{name:"k8s.cpuAsMillicores",namespace:"k8s",doc:"Returns the millicores of a Kubernetes CPU resource string.",overloads:[{id:"k8s.cpuAsMillicores_string",args:["string"],result:"int"}],docsUrl:"?reference=cel#k8scpuasmillicores"},{name:"k8s.getHealth",namespace:"k8s",doc:"Retrieves the health status of a Kubernetes resource as a map.",overloads:[{id:"k8s.getHealth_overload",args:["google.protobuf.Any"],result:"google.protobuf.Any"}],group:"kubernetes",docsUrl:"?reference=cel#k8sgethealth"},{name:"k8s.getResourcesLimit",namespace:"k8s",doc:"Retrieves the CPU or memory limit of a Kubernetes pod.",overloads:[{id:"k8s.getResourcesLimit_obj_str_int",args:["google.protobuf.Any","string"],result:"google.protobuf.Any"}],group:"kubernetes",docsUrl:"?reference=cel#k8sgetresourceslimit"},{name:"k8s.getResourcesRequests",namespace:"k8s",doc:"Retrieves the CPU or memory requests of a Kubernetes pod.",overloads:[{id:"k8s.getResourcesRequests_obj_str_int",args:["google.protobuf.Any","string"],result:"google.protobuf.Any"}],group:"kubernetes",docsUrl:"?reference=cel#k8sgetresourcesrequests"},{name:"k8s.getStatus",namespace:"k8s",doc:"Retrieves the status of a Kubernetes resource as a string.",overloads:[{id:"k8s.getStatus_overload",args:["google.protobuf.Any"],result:"google.protobuf.Any"}],group:"kubernetes",docsUrl:"?reference=cel#k8sgetstatus"},{name:"k8s.isHealthy",namespace:"k8s",doc:"Determines if a Kubernetes resource is healthy.",overloads:[{id:"k8s.isHealthy_overload",args:["google.protobuf.Any"],result:"bool"}],group:"kubernetes",docsUrl:"?reference=cel#k8sishealthy"},{name:"k8s.isReady",namespace:"k8s",doc:"Reports the readiness flag from the Kubernetes health assessment. For example, `k8s.isReady(pod)` returns a boolean.",overloads:[{id:"k8s.isReady_overload",args:["google.protobuf.Any"],result:"bool"}],group:"kubernetes",docsUrl:"?reference=cel#k8sisready"},{name:"k8s.is_healthy",namespace:"k8s",doc:"Checks whether a resource is healthy. This is an alias for `k8s.isHealthy(pod)`.",overloads:[{id:"k8s.is_healthy_overload",args:["google.protobuf.Any"],result:"bool"}],group:"kubernetes",docsUrl:"?reference=cel#k8sis_healthy"},{name:"k8s.labels",namespace:"k8s",doc:"Returns a map of all labels for a Kubernetes object. The namespace is included for namespaced objects, and labels ending with `-hash` are excluded.",overloads:[{id:"k8s.labels_map_map",args:["google.protobuf.Any"],result:"google.protobuf.Any"}],group:"kubernetes",docsUrl:"?reference=cel#k8slabels"},{name:"k8s.memoryAsBytes",namespace:"k8s",doc:"Converts a memory string to bytes.",overloads:[{id:"k8s.memoryAsBytes_string",args:["string"],result:"int"}],docsUrl:"?reference=cel#k8smemoryasbytes"},{name:"k8s.neat",namespace:"k8s",doc:'Removes generated fields and defaults from a serialized Kubernetes manifest. Use `k8s.neat(manifest)` to retain the format or `k8s.neat(manifest, "yaml")` to select the output format.',overloads:[{id:"k8s_neat",args:["dyn"],result:"string"},{id:"k8s_neat_with_option",args:["dyn","string"],result:"string"}],group:"kubernetes",docsUrl:"?reference=cel#k8sneat"},{name:"k8s.nodeProperties",namespace:"k8s",doc:"Returns a map of node properties (CPU, memory, ephemeral-storage, zone).",overloads:[{id:"k8s.nodeProperties_list_dyn_map",args:["google.protobuf.Any"],result:"google.protobuf.Any"}],group:"kubernetes",docsUrl:"?reference=cel#k8snodeproperties"},{name:"k8s.podProperties",namespace:"k8s",doc:"Returns a map of pod properties (image, cpu, memory, node, created-at, namespace).",overloads:[{id:"k8s.podProperties_list_dyn_map",args:["google.protobuf.Any"],result:"google.protobuf.Any"}],group:"kubernetes",docsUrl:"?reference=cel#k8spodproperties"},{name:"kebabCase",memberOnly:!0,doc:"Converts a string to kebab-case format.",overloads:[{id:"string_kebab_case",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#kebabcase"},{name:"keyValToMap",doc:"Converts a string in `key=value,key2=value2` format into a map.",overloads:[{id:"keyValToMap_interface{}",args:["google.protobuf.Any"],result:"map(string, google.protobuf.Any)"}],docsUrl:"?reference=cel#keyvaltomap"},{name:"keys",memberOnly:!0,doc:"Returns a list of keys from a map.",overloads:[{id:"map_keys",args:["map(string, google.protobuf.Any)"],result:"list(string)",member:!0}],docsUrl:"?reference=cel#keys"},{name:"last",doc:"Returns the last element of a list, or the value under the lexicographically largest key of a map. Callable as `last(x)` or `x.last()`; an empty list or map, `null`, an empty optional or any other value returns `null`.",overloads:[{id:"dyn_last",args:["dyn"],result:"dyn",member:!0},{id:"last_dyn",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#last"},{name:"lastIndexOf",memberOnly:!0,doc:"Returns the index of the last occurrence of a substring.",overloads:[{id:"list_a_last_index_of_int",args:["list(<A>)","<A>"],result:"int",member:!0},{id:"string_last_index_of_string",args:["string","string"],result:"int",member:!0},{id:"string_last_index_of_string_int",args:["string","string","int"],result:"int",member:!0}],docsUrl:"?reference=cel#lastindexof"},{name:"lists.range",namespace:"lists",doc:"Returns the list of ints from `0` up to, but not including, its argument. A negative size is an error.",overloads:[{id:"lists_range",args:["int"],result:"list(int)"}],docsUrl:"?reference=cel#listsrange"},{name:"lowerAscii",memberOnly:!0,doc:"Returns a new string with all ASCII characters lower-cased.",overloads:[{id:"string_lower_ascii",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#lowerascii"},{name:"mapToKeyVal",doc:"Converts a map into a string in `key=value,key2=value2` format.",overloads:[{id:"mapToKeyVal_interface{}",args:["map(string, google.protobuf.Any)"],result:"string"}],docsUrl:"?reference=cel#maptokeyval"},{name:"match",memberOnly:!0,doc:"Reports whether a name matches the shell file name pattern.",overloads:[{id:"string_match_string",args:["string","string"],result:"bool",member:!0}],docsUrl:"?reference=cel#filepathmatch"},{name:"matchLabel",doc:"`matchLabel` matches a map's key against one or more patterns. Useful for matching Kubernetes labels.",overloads:[{id:"matchLabel_map_string_string",args:["map(string, dyn)","string","string"],result:"bool"}],docsUrl:"?reference=cel#matchlabel"},{name:"matches",doc:"test whether a string matches an RE2 regular expression",overloads:[{id:"matches",args:["string","string"],result:"bool"},{id:"matches_string",args:["string","string"],result:"bool",member:!0}],examples:[`matches('123-456', '^[0-9]+(-[0-9]+)?$') // true
matches('hello', '^h.*o$') // true`,`'123-456'.matches('^[0-9]+(-[0-9]+)?$') // true
'hello'.matches('^h.*o$') // true`],docsUrl:"?reference=cel#matches"},{name:"math.Abs",namespace:"math",doc:"Returns the absolute value of a number.",overloads:[{id:"math.Abs_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathabs"},{name:"math.Add",namespace:"math",doc:"Sums a list of numbers.",overloads:[{id:"math.Add_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathadd"},{name:"math.Ceil",namespace:"math",doc:"Returns the smallest integer greater than or equal to the input.",overloads:[{id:"math.Ceil_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathceil"},{name:"math.Div",namespace:"math",doc:"Divides the first number by the second.",overloads:[{id:"math.Div_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathdiv"},{name:"math.Floor",namespace:"math",doc:"Returns the largest integer less than or equal to the input.",overloads:[{id:"math.Floor_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathfloor"},{name:"math.IsFloat",namespace:"math",doc:"Reports whether its argument is a double or a string that parses as a non-integer number.",overloads:[{id:"math.IsFloat_interface{}",args:["dyn"],result:"bool"}],docsUrl:"?reference=cel#mathisfloat"},{name:"math.IsInt",namespace:"math",doc:"Reports whether its argument is an integer or a string that parses as one.",overloads:[{id:"math.IsInt_interface{}",args:["dyn"],result:"bool"}],docsUrl:"?reference=cel#mathisint"},{name:"math.IsNum",namespace:"math",doc:"Reports whether its argument is an integer or a float (or a string that parses as one).",overloads:[{id:"math.IsNum_interface{}",args:["dyn"],result:"bool"}],docsUrl:"?reference=cel#mathisnum"},{name:"math.Mul",namespace:"math",doc:"Returns the product of a list of numbers.",overloads:[{id:"math.Mul_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathmul"},{name:"math.Pow",namespace:"math",doc:"Returns the result of raising the first number to the power of the second.",overloads:[{id:"math.Pow_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathpow"},{name:"math.Rem",namespace:"math",doc:"Returns the remainder of dividing the first number by the second.",overloads:[{id:"math.Rem_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathrem"},{name:"math.Round",namespace:"math",doc:"Returns the nearest integer to the input.",overloads:[{id:"math.Round_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathround"},{name:"math.Seq",namespace:"math",doc:"Generates a sequence of numbers.",overloads:[{id:"math.Seq_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathseq"},{name:"math.Sub",namespace:"math",doc:"Subtracts the second number from the first.",overloads:[{id:"math.Sub_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#mathsub"},{name:"math.abs",namespace:"math",doc:"Returns the absolute value of a number.",overloads:[{id:"math_abs_double",args:["double"],result:"double"},{id:"math_abs_int",args:["int"],result:"int"},{id:"math_abs_uint",args:["uint"],result:"uint"}],docsUrl:"?reference=cel#mathabs"},{name:"math.bitAnd",namespace:"math",doc:"Returns the bitwise AND of two ints or two uints.",overloads:[{id:"math_bitAnd_int_int",args:["int","int"],result:"int"},{id:"math_bitAnd_uint_uint",args:["uint","uint"],result:"uint"}],docsUrl:"?reference=cel#mathbitand"},{name:"math.bitNot",namespace:"math",doc:"Returns the bitwise NOT (ones' complement) of an int or uint.",overloads:[{id:"math_bitNot_int_int",args:["int"],result:"int"},{id:"math_bitNot_uint_uint",args:["uint"],result:"uint"}],docsUrl:"?reference=cel#mathbitnot"},{name:"math.bitOr",namespace:"math",doc:"Returns the bitwise OR of two ints or two uints.",overloads:[{id:"math_bitOr_int_int",args:["int","int"],result:"int"},{id:"math_bitOr_uint_uint",args:["uint","uint"],result:"uint"}],docsUrl:"?reference=cel#mathbitor"},{name:"math.bitShiftLeft",namespace:"math",doc:"Shifts an int or uint left by an int number of bits. A shift of 64 or more returns `0`, and a negative shift is an error.",overloads:[{id:"math_bitShiftLeft_int_int",args:["int","int"],result:"int"},{id:"math_bitShiftLeft_uint_int",args:["uint","int"],result:"uint"}],docsUrl:"?reference=cel#mathbitshiftleft"},{name:"math.bitShiftRight",namespace:"math",doc:"Shifts an int or uint right by an int number of bits, filling with zeros (the sign is not extended). A shift of 64 or more returns `0`, and a negative shift is an error.",overloads:[{id:"math_bitShiftRight_int_int",args:["int","int"],result:"int"},{id:"math_bitShiftRight_uint_int",args:["uint","int"],result:"uint"}],docsUrl:"?reference=cel#mathbitshiftright"},{name:"math.bitXor",namespace:"math",doc:"Returns the bitwise XOR of two ints or two uints.",overloads:[{id:"math_bitXor_int_int",args:["int","int"],result:"int"},{id:"math_bitXor_uint_uint",args:["uint","uint"],result:"uint"}],docsUrl:"?reference=cel#mathbitxor"},{name:"math.ceil",namespace:"math",doc:"Returns the smallest integer greater than or equal to the input.",overloads:[{id:"math_ceil_double",args:["double"],result:"double"}],docsUrl:"?reference=cel#mathceil"},{name:"math.containsFloat",namespace:"math",doc:"Returns whether any element of a list is a double, or a string that parses as a number but not as an integer.",overloads:[{id:"math.containsFloat_interface{}",args:["dyn"],result:"bool"}],docsUrl:"?reference=cel#mathcontainsfloat"},{name:"math.floor",namespace:"math",doc:"Returns the largest integer less than or equal to the input.",overloads:[{id:"math_floor_double",args:["double"],result:"double"}],docsUrl:"?reference=cel#mathfloor"},{name:"math.isFinite",namespace:"math",doc:"Checks if a value is finite.",overloads:[{id:"math_isFinite_double",args:["double"],result:"bool"}],docsUrl:"?reference=cel#mathisfinite"},{name:"math.isInf",namespace:"math",doc:"Checks if a value is infinite.",overloads:[{id:"math_isInf_double",args:["double"],result:"bool"}],docsUrl:"?reference=cel#mathisinf"},{name:"math.isNaN",namespace:"math",doc:"Checks if a value is Not-a-Number.",overloads:[{id:"math_isNaN_double",args:["double"],result:"bool"}],docsUrl:"?reference=cel#mathisnan"},{name:"math.round",namespace:"math",doc:"Returns the nearest integer to the input.",overloads:[{id:"math_round_double",args:["double"],result:"double"}],docsUrl:"?reference=cel#mathround"},{name:"math.sign",namespace:"math",doc:"Returns the sign of a number: -1, 0, or 1.",overloads:[{id:"math_sign_double",args:["double"],result:"double"},{id:"math_sign_int",args:["int"],result:"int"},{id:"math_sign_uint",args:["uint"],result:"uint"}],docsUrl:"?reference=cel#mathsign"},{name:"math.sqrt",namespace:"math",doc:"Returns the square root of a number.",overloads:[{id:"math_sqrt_double",args:["double"],result:"double"},{id:"math_sqrt_int",args:["int"],result:"double"},{id:"math_sqrt_uint",args:["uint"],result:"double"}],docsUrl:"?reference=cel#mathsqrt"},{name:"math.trunc",namespace:"math",doc:"Returns the integer part of a float, truncating towards zero.",overloads:[{id:"math_trunc_double",args:["double"],result:"double"}],docsUrl:"?reference=cel#mathtrunc"},{name:"max",memberOnly:!0,doc:"Returns the largest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.",overloads:[{id:"list_bool_max_bool",args:["list(bool)"],result:"bool",member:!0},{id:"list_bytes_max_bytes",args:["list(bytes)"],result:"bytes",member:!0},{id:"list_double_max_double",args:["list(double)"],result:"double",member:!0},{id:"list_duration_max_duration",args:["list(google.protobuf.Duration)"],result:"google.protobuf.Duration",member:!0},{id:"list_int_max_int",args:["list(int)"],result:"int",member:!0},{id:"list_string_max_string",args:["list(string)"],result:"string",member:!0},{id:"list_timestamp_max_timestamp",args:["list(google.protobuf.Timestamp)"],result:"google.protobuf.Timestamp",member:!0},{id:"list_uint_max_uint",args:["list(uint)"],result:"uint",member:!0}],docsUrl:"?reference=cel#max"},{name:"merge",doc:"Merges a second map into the first.",overloads:[{id:"merge_map[string]interface{}",args:["map(string, dyn)","map(string, dyn)"],result:"map(string, dyn)",member:!0},{id:"merge_map_map",args:["map(dyn, dyn)","map(dyn, dyn)"],result:"map(dyn, dyn)"}],docsUrl:"?reference=cel#merge"},{name:"min",memberOnly:!0,doc:"Returns the smallest element of a list of comparable values (numbers, strings, bytes, bools, durations or timestamps). An empty list is an error.",overloads:[{id:"list_bool_min_bool",args:["list(bool)"],result:"bool",member:!0},{id:"list_bytes_min_bytes",args:["list(bytes)"],result:"bytes",member:!0},{id:"list_double_min_double",args:["list(double)"],result:"double",member:!0},{id:"list_duration_min_duration",args:["list(google.protobuf.Duration)"],result:"google.protobuf.Duration",member:!0},{id:"list_int_min_int",args:["list(int)"],result:"int",member:!0},{id:"list_string_min_string",args:["list(string)"],result:"string",member:!0},{id:"list_timestamp_min_timestamp",args:["list(google.protobuf.Timestamp)"],result:"google.protobuf.Timestamp",member:!0},{id:"list_uint_min_uint",args:["list(uint)"],result:"uint",member:!0}],docsUrl:"?reference=cel#min"},{name:"net.ContainsCIDR",namespace:"net",doc:"Returns whether an IP address lies inside a CIDR block, `net.ContainsCIDR(cidr, ip)`. An unparseable CIDR or IP returns `false`.",overloads:[{id:"net.ContainsCIDR_string_string",args:["string","string"],result:"bool"}],docsUrl:"?reference=cel#netcontainscidr"},{name:"net.IsValidIP",namespace:"net",doc:"Returns whether a string is a valid IPv4 or IPv6 address.",overloads:[{id:"net.IsValidIP_string",args:["string"],result:"bool"}],docsUrl:"?reference=cel#netisvalidip"},{name:"omit",memberOnly:!0,doc:"Removes a list of keys from a map.",overloads:[{id:"omit_interface{}",args:["map(string, google.protobuf.Any)","list(string)"],result:"map(string, google.protobuf.Any)",member:!0}],docsUrl:"?reference=cel#omit"},{name:"one",memberOnly:!0,doc:"Returns the only element of a list, and is an error unless the list has exactly one element.",overloads:[{id:"collection_one",args:["list(dyn)"],result:"dyn",member:!0}],docsUrl:"?reference=cel#one"},{name:"optional.none",namespace:"optional",doc:"singleton value representing an optional without a value",overloads:[{id:"optional_none",args:[],result:"optional_type(<V>)"}],examples:["optional.none()"],docsUrl:"?reference=cel#optional"},{name:"optional.of",namespace:"optional",doc:"create a new optional_type(T) with a value where any value is considered valid",overloads:[{id:"optional_of",args:["<V>"],result:"optional_type(<V>)"}],examples:["optional.of(1) // optional(1)"],docsUrl:"?reference=cel#optional"},{name:"optional.ofNonZeroValue",namespace:"optional",doc:"create a new optional_type(T) with a value, if the value is not a zero or empty value",overloads:[{id:"optional_ofNonZeroValue",args:["<V>"],result:"optional_type(<V>)"}],examples:[`optional.ofNonZeroValue(null) // optional.none()
optional.ofNonZeroValue("") // optional.none()
optional.ofNonZeroValue("hello") // optional.of('hello')`],docsUrl:"?reference=cel#optional"},{name:"or",memberOnly:!0,doc:"chain optional expressions together, picking the first valued optional expression",overloads:[{id:"optional_or_optional",args:["optional_type(<V>)","optional_type(<V>)"],result:"optional_type(<V>)",member:!0}],examples:[`optional.none().or(optional.of(1)) // optional.of(1)
// either a value from the first list, a value from the second, or optional.none()
[1, 2, 3][?x].or([3, 4, 5][?y])`],docsUrl:"?reference=cel#or"},{name:"orValue",memberOnly:!0,doc:"chain optional expressions together picking the first valued optional or the default value",overloads:[{id:"optional_orValue_value",args:["optional_type(<V>)","<V>"],result:"<V>",member:!0}],examples:[`// pick the value for the given key if the key exists, otherwise return 'you'
{'hello': 'world', 'goodbye': 'cruel world'}[?greeting].orValue('you')`],docsUrl:"?reference=cel#orvalue"},{name:"percentile",memberOnly:!0,doc:"Returns the nearest-rank percentile `q` of a list of ints and/or doubles as a double: the sample at `sorted[max(ceil(q/100*n)-1, 0)]`. `q` must be in (0, 100]. An empty list, a non-numeric sample (including a bool), a NaN or infinite sample, or a `q` outside (0, 100] is an error.",overloads:[{id:"collection_percentile",args:["list(dyn)","dyn"],result:"double",member:!0}],docsUrl:"?reference=cel#percentile"},{name:"pick",memberOnly:!0,doc:"Returns a map holding only the entries of a map whose keys are in the given list (the inverse of `.omit`).",overloads:[{id:"pick_interface{}",args:["google.protobuf.Any","list(string)"],result:"google.protobuf.Any",member:!0}],docsUrl:"?reference=cel#pick"},{name:"quote",memberOnly:!0,doc:"Makes a string safe to print by escaping special characters.",overloads:[{id:"string_quote",args:["dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#quote"},{name:"random.ASCII",namespace:"random",doc:"Generates a random ASCII string of a specified length.",overloads:[{id:"random.ASCII_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#randomascii"},{name:"random.Alpha",namespace:"random",doc:"Generates a random alphabetic string of a specified length.",overloads:[{id:"random.Alpha_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#randomalpha"},{name:"random.AlphaNum",namespace:"random",doc:"Generates a random alphanumeric string of a specified length.",overloads:[{id:"random.AlphaNum_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#randomalphanum"},{name:"random.Float",namespace:"random",doc:"Returns a random float within a specified range.",overloads:[{id:"random.Float_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#randomfloat"},{name:"random.Item",namespace:"random",doc:"Returns a random item from a list.",overloads:[{id:"random.Item_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#randomitem"},{name:"random.Number",namespace:"random",doc:"Returns a random integer within a specified range.",overloads:[{id:"random.Number_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#randomnumber"},{name:"random.String",namespace:"random",doc:"Generates a random string of a specified length and optional character set.",overloads:[{id:"random.String_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#randomstring"},{name:"regexp.Find",namespace:"regexp",doc:"Finds the first occurrence of a pattern within a string.",overloads:[{id:"regexp.Find_interface{}_interface{}",args:["dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#regexpfind"},{name:"regexp.FindAll",namespace:"regexp",doc:"Retrieves all occurrences of a pattern within a string.",overloads:[{id:"regexp.FindAll_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#regexpfindall"},{name:"regexp.Match",namespace:"regexp",doc:"Checks if a string matches a regular expression pattern.",overloads:[{id:"regexp.Match_interface{}_interface{}",args:["dyn","dyn"],result:"bool"}],docsUrl:"?reference=cel#regexpmatch"},{name:"regexp.QuoteMeta",namespace:"regexp",doc:"Quotes all regular expression metacharacters in a string.",overloads:[{id:"regexp.QuoteMeta_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#regexpquotemeta"},{name:"regexp.Replace",namespace:"regexp",doc:"Replaces occurrences of a pattern within a string.",overloads:[{id:"regexp.Replace_interface{}_interface{}_interface{}",args:["dyn","dyn","dyn"],result:"string"}],docsUrl:"?reference=cel#regexpreplace"},{name:"regexp.ReplaceLiteral",namespace:"regexp",doc:"Replaces occurrences of a substring without regex interpretation.",overloads:[{id:"regexp.ReplaceLiteral_interface{}_interface{}_interface{}",args:["dyn","dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#regexpreplaceliteral"},{name:"regexp.Split",namespace:"regexp",doc:"Splits a string into substrings separated by a pattern.",overloads:[{id:"regexp.Split_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#regexpsplit"},{name:"repeat",memberOnly:!0,doc:"Repeats a string a given number of times.",overloads:[{id:"string_repeat",args:["string","int"],result:"string",member:!0}],docsUrl:"?reference=cel#repeat"},{name:"replace",memberOnly:!0,doc:"Replaces occurrences of a substring with a replacement string.",overloads:[{id:"string_replace_string_string",args:["string","string","string"],result:"string",member:!0},{id:"string_replace_string_string_int",args:["string","string","string","int"],result:"string",member:!0}],docsUrl:"?reference=cel#replace"},{name:"replaceAll",memberOnly:!0,doc:"Replaces all occurrences of a substring.",overloads:[{id:"ReplaceAll_string_string_interface{}",args:["string","string","dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#replaceall"},{name:"replaceAllRegex",memberOnly:!0,doc:"Replaces every match of a regular expression with a replacement string, in which `$1` or `${name}` expands to a capture group. An invalid pattern is an error.",overloads:[{id:"string_replaceAllRegex_string",args:["string","string","string"],result:"string",member:!0}],docsUrl:"?reference=cel#replaceallregex"},{name:"reverse",memberOnly:!0,doc:"Returns a new list with elements in reverse order.",overloads:[{id:"list_reverse",args:["list(<T>)"],result:"list(<T>)",member:!0},{id:"string_reverse",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#reverse"},{name:"runeCount",memberOnly:!0,doc:"Counts the number of runes in a string.",overloads:[{id:"string_rune_count",args:["string"],result:"int",member:!0}],docsUrl:"?reference=cel#runecount"},{name:"sets.contains",namespace:"sets",doc:"Returns whether the first list contains all elements of the second list.",overloads:[{id:"list_sets_contains_list",args:["list(<T>)","list(<T>)"],result:"bool"}],docsUrl:"?reference=cel#setscontains"},{name:"sets.equivalent",namespace:"sets",doc:"Returns whether two lists are set-equivalent.",overloads:[{id:"list_sets_equivalent_list",args:["list(<T>)","list(<T>)"],result:"bool"}],docsUrl:"?reference=cel#setsequivalent"},{name:"sets.intersects",namespace:"sets",doc:"Returns whether the two lists share at least one common element.",overloads:[{id:"list_sets_intersects_list",args:["list(<T>)","list(<T>)"],result:"bool"}],docsUrl:"?reference=cel#setsintersects"},{name:"shellQuote",memberOnly:!0,doc:"Quotes a string for safe use as a shell token.",overloads:[{id:"string_shell_quote",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#shellquote"},{name:"size",doc:`compute the size of a list or map, the number of characters in a string,
or the number of bytes in a sequence`,overloads:[{id:"bytes_size",args:["bytes"],result:"int",member:!0},{id:"list_size",args:["list(<A>)"],result:"int",member:!0},{id:"map_size",args:["map(<A>, <B>)"],result:"int",member:!0},{id:"size_bytes",args:["bytes"],result:"int"},{id:"size_list",args:["list(<A>)"],result:"int"},{id:"size_map",args:["map(<A>, <B>)"],result:"int"},{id:"size_string",args:["string"],result:"int"},{id:"string_size",args:["string"],result:"int",member:!0}],examples:["size(b'123') // 3","b'123'.size() // 3","size([1, 2, 3]) // 3","[1, 2, 3].size() // 3","size({'a': 1, 'b': 2}) // 2","{'a': 1, 'b': 2}.size() // 2","size('hello') // 5","'hello'.size() // 5"],docsUrl:"?reference=cel#size"},{name:"slice",memberOnly:!0,doc:"Returns a new sub-list using the given indices.",overloads:[{id:"list_slice",args:["list(<T>)","int","int"],result:"list(<T>)",member:!0}],docsUrl:"?reference=cel#slice"},{name:"slug",memberOnly:!0,doc:"Converts a string into a URL-friendly slug.",overloads:[{id:"string_slug",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#slug"},{name:"snakeCase",memberOnly:!0,doc:"Converts a string to snake_case format.",overloads:[{id:"string_snakeCase",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#snakecase"},{name:"sort",memberOnly:!0,doc:"Returns a sorted list.",overloads:[{id:"list_bool_sort",args:["list(bool)"],result:"list(bool)",member:!0},{id:"list_bytes_sort",args:["list(bytes)"],result:"list(bytes)",member:!0},{id:"list_double_sort",args:["list(double)"],result:"list(double)",member:!0},{id:"list_google.protobuf.Duration_sort",args:["list(google.protobuf.Duration)"],result:"list(google.protobuf.Duration)",member:!0},{id:"list_google.protobuf.Timestamp_sort",args:["list(google.protobuf.Timestamp)"],result:"list(google.protobuf.Timestamp)",member:!0},{id:"list_int_sort",args:["list(int)"],result:"list(int)",member:!0},{id:"list_string_sort",args:["list(string)"],result:"list(string)",member:!0},{id:"list_uint_sort",args:["list(uint)"],result:"list(uint)",member:!0}],docsUrl:"?reference=cel#sort"},{name:"sortBy",memberOnly:!0,doc:'Sorts a list by a key computed for each element: `list.sortBy(x, <key expression>)`. The keys must be comparable values of one type. The single-argument form `list.sortBy("field")` is also declared, but currently fails for every list with "expected an array or slice".',overloads:[{id:"sortBy_interface{}",args:["list(google.protobuf.Any)","string"],result:"list(google.protobuf.Any)",member:!0}],docsUrl:"?reference=cel#sortby"},{name:"split",memberOnly:!0,doc:"Splits a string by a separator.",overloads:[{id:"string_split_string",args:["string","string"],result:"list(string)",member:!0},{id:"string_split_string_int",args:["string","string","int"],result:"list(string)",member:!0}],docsUrl:"?reference=cel#split"},{name:"splitRegex",memberOnly:!0,doc:"Declared to split a string around matches of a regular expression, but it currently returns `null` for every input (it asks for zero substrings). Use `regexp.Split([pattern, s])` instead.",overloads:[{id:"string_splitRegex_string",args:["string","string"],result:"list(string)",member:!0}],docsUrl:"?reference=cel#splitregex"},{name:"squote",memberOnly:!0,doc:"Adds single quotes around a string.",overloads:[{id:"string_squote",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#squote"},{name:"startsWith",memberOnly:!0,doc:"test whether a string starts with a substring prefix",overloads:[{id:"starts_with_string",args:["string","string"],result:"bool",member:!0}],examples:[`'hello world'.startsWith('hello') // true
'hello world'.startsWith('world') // false`],docsUrl:"?reference=cel#startswith"},{name:"stats",memberOnly:!0,doc:"Summarizes a list of ints and/or doubles as `{min, avg, max, p50, p90, p95, p99, samples}`. `samples` is an int and the rest are doubles. The percentiles use the same nearest-rank rule as `.percentile`, and the same inputs are errors.",overloads:[{id:"collection_stats",args:["list(dyn)"],result:"map(string, dyn)",member:!0}],docsUrl:"?reference=cel#stats"},{name:"string",doc:"convert a value to a string",overloads:[{id:"bool_to_string",args:["bool"],result:"string"},{id:"bytes_to_string",args:["bytes"],result:"string"},{id:"double_to_string",args:["double"],result:"string"},{id:"duration_to_string",args:["google.protobuf.Duration"],result:"string"},{id:"int64_to_string",args:["int"],result:"string"},{id:"string_bigdecimal.Money",args:["bigdecimal.Money"],result:"string"},{id:"string_decimal.Money",args:["decimal.Money"],result:"string"},{id:"string_gomplate.Date",args:["gomplate.Date"],result:"string"},{id:"string_to_string",args:["string"],result:"string"},{id:"timestamp_to_string",args:["google.protobuf.Timestamp"],result:"string"},{id:"uint64_to_string",args:["uint"],result:"string"}],examples:["string('hello') // 'hello'","string(true) // 'true'","string(b'hello') // 'hello'","string(-1.23e4) // '-12300'","string(duration('1h30m')) // '5400s'","string(-123) // '-123'","string(timestamp('1970-01-01T00:00:00Z')) // '1970-01-01T00:00:00Z'","string(123u) // '123'"],docsUrl:"?reference=cel#randomstring"},{name:"strings.quote",namespace:"strings",doc:"Makes a string safe to print by escaping special characters.",overloads:[{id:"strings_quote",args:["string"],result:"string"}],docsUrl:"?reference=cel#quote"},{name:"substring",memberOnly:!0,doc:"Returns a substring given a numeric range.",overloads:[{id:"string_substring_int",args:["string","int"],result:"string",member:!0},{id:"string_substring_int_int",args:["string","int","int"],result:"string",member:!0}],docsUrl:"?reference=cel#substring"},{name:"sum",memberOnly:!0,doc:"Returns the sum of a list of ints, uints, doubles or durations; an empty list sums to `0`. A list of decimal strings is summed exactly and returns a string, and any element that is not a plain decimal is an error.",overloads:[{id:"collection_sum_decimal_strings",args:["list(string)"],result:"string",member:!0},{id:"list_double_sum_double",args:["list(double)"],result:"double",member:!0},{id:"list_duration_sum_duration",args:["list(google.protobuf.Duration)"],result:"google.protobuf.Duration",member:!0},{id:"list_int_sum_int",args:["list(int)"],result:"int",member:!0},{id:"list_uint_sum_uint",args:["list(uint)"],result:"uint",member:!0}],docsUrl:"?reference=cel#sum"},{name:"test.Assert",namespace:"test",doc:'Fails the evaluation unless a condition is true; returns `""` when it holds. The argument is a list, `[condition]` or `[message, condition]`, and a failure reads `assertion failed: <message>`.',overloads:[{id:"test.Assert_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#testassert"},{name:"test.Fail",namespace:"test",doc:"Always fails the evaluation, with an optional message. The argument is a list, `[]` or `[message]`, and the error reads `template generation failed: <message>`.",overloads:[{id:"test.Fail_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#testfail"},{name:"test.IsKind",namespace:"test",doc:"Returns whether `test.Kind` of the second argument equals the first, where the kind `number` matches any integer or floating-point kind.",overloads:[{id:"test.IsKind_string_interface{}",args:["string","dyn"],result:"bool"}],docsUrl:"?reference=cel#testiskind"},{name:"test.Kind",namespace:"test",doc:"Returns the Go kind of the value behind its argument: `int64` for an int, `float64` for a double, `string`, `bool`; lists and maps report `ptr`.",overloads:[{id:"test.Kind_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#testkind"},{name:"test.Required",namespace:"test",doc:'Returns a value, failing the evaluation when it is `null` or `""`. The argument is a list, `[value]` or `[message, value]`; the default message is "can not render template: a required value was not set".',overloads:[{id:"test.Required_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#testrequired"},{name:"test.Ternary",namespace:"test",doc:"Declared as `test.Ternary(ifTrue, ifFalse, condition)`, but in CEL it currently returns `ifFalse` whatever the condition. Use the `condition ? ifTrue : ifFalse` operator instead.",overloads:[{id:"test.Ternary_interface{}_interface{}_interface{}",args:["dyn","dyn","dyn"],result:"dyn"}],docsUrl:"?reference=cel#testternary"},{name:"text",doc:"Returns the string form of any value (`fmt.Sprint` of its Go value). Callable as `text(x)` or `x.text()`; a `null` argument is an error, or yields `null` where null-safe evaluation is on.",overloads:[{id:"dyn_text",args:["dyn"],result:"string",member:!0},{id:"text_dyn",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#text"},{name:"time.Hour",namespace:"time",doc:"Returns a duration of the given number of hours.",overloads:[{id:"time.Hour_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timehour"},{name:"time.InTimeRange",namespace:"time",doc:'Returns whether the time of day of a timestamp (or RFC 3339 string) lies within `[start, end]`, both inclusive. `start` and `end` are `"HH:MM"` or `"HH:MM:SS"`; the time of day is read in the value\'s own offset, and the range does not wrap past midnight.',overloads:[{id:"time.InTimeRange_any_string_string",args:["google.protobuf.Any","string","string"],result:"bool"}],docsUrl:"?reference=cel#timeintimerange"},{name:"time.Microsecond",namespace:"time",doc:"Returns a duration of the given number of microseconds.",overloads:[{id:"time.Microsecond_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timemicrosecond"},{name:"time.Millisecond",namespace:"time",doc:"Returns a duration of the given number of milliseconds.",overloads:[{id:"time.Millisecond_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timemillisecond"},{name:"time.Minute",namespace:"time",doc:"Returns a duration of the given number of minutes.",overloads:[{id:"time.Minute_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timeminute"},{name:"time.Nanosecond",namespace:"time",doc:"Returns a duration of the given number of nanoseconds.",overloads:[{id:"time.Nanosecond_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timenanosecond"},{name:"time.Now",namespace:"time",doc:"Returns the current time.",overloads:[{id:"time.Now_",args:[],result:"dyn"}],docsUrl:"?reference=cel#timenow"},{name:"time.Parse",namespace:"time",doc:"Parses a string into a time object using a specified layout.",overloads:[{id:"time.Parse_string_interface{}",args:["string","dyn"],result:"dyn"}],docsUrl:"?reference=cel#timeparse"},{name:"time.ParseDateTime",namespace:"time",doc:"Parses a date-time string in any of the common forms and returns a timestamp, or `null` when none applies. It accepts datemath (`now-1h`, `now/d`), Unix seconds (10 digits) and milliseconds (13 digits), RFC 3339 with or without fractional seconds or a zone, an ISO date, and `2006-01-02 15:04:05` with optional fractional seconds or a zone abbreviation.",overloads:[{id:"time.ParseDateTime_string",args:["string"],result:"dyn"}],docsUrl:"?reference=cel#timeparsedatetime"},{name:"time.ParseDuration",namespace:"time",doc:"Parses a string into a duration with support for days.",overloads:[{id:"time.ParseDuration_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timeparseduration"},{name:"time.ParseInLocation",namespace:"time",doc:"Parses a string into a time object for a specific time zone.",overloads:[{id:"time.ParseInLocation_string_string_interface{}",args:["string","string","dyn"],result:"dyn"}],docsUrl:"?reference=cel#timeparseinlocation"},{name:"time.ParseLocal",namespace:"time",doc:"Parses a string into a time object using the local time zone.",overloads:[{id:"time.ParseLocal_string_interface{}",args:["string","dyn"],result:"dyn"}],docsUrl:"?reference=cel#timeparselocal"},{name:"time.Second",namespace:"time",doc:"Returns a duration of the given number of seconds.",overloads:[{id:"time.Second_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timesecond"},{name:"time.Since",namespace:"time",doc:"Calculates the duration elapsed since a given time.",overloads:[{id:"time.Since_gotime.Time",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timesince"},{name:"time.Unix",namespace:"time",doc:"Declared to convert seconds since the Unix epoch to a time, but in CEL it currently returns a two-element list `[time, error]` whose time is always the epoch (`1970-01-01T00:00:00Z` in the local zone), whatever the argument. Use `time.ParseDateTime` with a Unix-seconds string instead.",overloads:[{id:"time.Unix_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timeunix"},{name:"time.Until",namespace:"time",doc:"Calculates the duration remaining until a specified future time.",overloads:[{id:"time.Until_gotime.Time",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#timeuntil"},{name:"time.ZoneName",namespace:"time",doc:"Returns the name of the local system's time zone.",overloads:[{id:"time.ZoneName_",args:[],result:"string"}],docsUrl:"?reference=cel#timezonename"},{name:"time.ZoneOffset",namespace:"time",doc:"Returns the offset of the local system's time zone in minutes.",overloads:[{id:"time.ZoneOffset_",args:[],result:"int"}],docsUrl:"?reference=cel#timezoneoffset"},{name:"timestamp",doc:"convert a value to a google.protobuf.Timestamp",overloads:[{id:"int64_to_timestamp",args:["int"],result:"google.protobuf.Timestamp"},{id:"string_to_timestamp",args:["string"],result:"google.protobuf.Timestamp"},{id:"timestamp_to_timestamp",args:["google.protobuf.Timestamp"],result:"google.protobuf.Timestamp"}],examples:["timestamp(timestamp('2023-01-01T00:00:00Z')) // timestamp('2023-01-01T00:00:00Z')","timestamp(1) // timestamp('1970-01-01T00:00:01Z')","timestamp('2025-01-01T12:34:56Z') // timestamp('2025-01-01T12:34:56Z')"],docsUrl:"?reference=cel#timestamp"},{name:"title",memberOnly:!0,doc:"Converts the first character of each word to uppercase.",overloads:[{id:"string_title",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#title"},{name:"toCSV",doc:'Renders a two-dimensional array of rows as RFC 4180 CSV with CRLF line endings. The argument is a list: `[rows]` uses `,`, `[delim, rows]` uses a one-character delimiter. The rows must come from the input data; a list of lists written in the expression is refused with "must be a two-dimensional array".',overloads:[{id:"toCSV_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#tocsv"},{name:"toJSON",memberOnly:!0,doc:"Converts an object into a JSON formatted string.",overloads:[{id:"dyn_toJSON",args:["dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#tojson"},{name:"toJSONPretty",memberOnly:!0,doc:"Converts data into a JSON string with indentation.",overloads:[{id:"toJSONPretty_interface{}",args:["dyn","string"],result:"string",member:!0}],docsUrl:"?reference=cel#tojsonpretty"},{name:"toLower",memberOnly:!0,doc:"Returns the string with every letter lower-cased, using Unicode case rules (unlike `.lowerAscii`). It is a member function only.",overloads:[{id:"string_toLower",args:["dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#tolower"},{name:"toTOML",doc:'Renders a map from the input data as a TOML document. A map written in the expression is refused ("cannot encode a map with non-string key type"), as is any value that is not a map.',overloads:[{id:"toTOML_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#totoml"},{name:"toUpper",memberOnly:!0,doc:"Returns the string with every letter upper-cased, using Unicode case rules (unlike `.upperAscii`). It is a member function only: `x.toUpper()`, not `toUpper(x)`.",overloads:[{id:"string_toUpper",args:["dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#toupper"},{name:"toYAML",doc:"Renders a value as a YAML string. Maps and lists from the input data render faithfully; a list nested inside a map written in the expression currently renders as `adapter: {}`, so prefer `yaml.encode` for values built in CEL.",overloads:[{id:"toYAML_interface{}",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#toyaml"},{name:"trim",memberOnly:!0,doc:"Removes leading and trailing whitespace.",overloads:[{id:"string_trim",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#trim"},{name:"trimPrefix",memberOnly:!0,doc:"Removes a prefix from a string.",overloads:[{id:"string_trimPrefix",args:["string","dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#trimprefix"},{name:"trimSpace",memberOnly:!0,doc:"Returns the string with leading and trailing Unicode white space removed. It is a member function only.",overloads:[{id:"string_trimSpace",args:["dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#trimspace"},{name:"trimSuffix",memberOnly:!0,doc:"Removes a suffix from a string.",overloads:[{id:"string_trimSuffix",args:["string","dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#trimsuffix"},{name:"trunc",memberOnly:!0,doc:"Returns the integer part of a float, truncating towards zero.",overloads:[{id:"string_trunc",args:["int","dyn"],result:"string",member:!0}],docsUrl:"?reference=cel#mathtrunc"},{name:"truncate",memberOnly:!0,doc:"Rounds a timestamp down to a multiple of a positive duration, in UTC.",overloads:[{id:"timestamp_truncate_duration",args:["google.protobuf.Timestamp","google.protobuf.Duration"],result:"google.protobuf.Timestamp",member:!0}],docsUrl:"?reference=cel#truncate"},{name:"type",doc:"convert a value to its type identifier",overloads:[{id:"type",args:["<A>"],result:"type(<A>)"}],examples:[`type(1) // int
type('hello') // string
type(int) // type
type(type) // type`],docsUrl:"?reference=cel#global-functions"},{name:"uint",doc:"convert a value to a uint",overloads:[{id:"double_to_uint64",args:["double"],result:"uint"},{id:"int64_to_uint64",args:["int"],result:"uint"},{id:"string_to_uint64",args:["string"],result:"uint"},{id:"uint64_to_uint64",args:["uint"],result:"uint"}],examples:["uint(123u) // 123u","uint(123.45) // 123u","uint(123) // 123u","uint('123') // 123u"],docsUrl:"?reference=cel#global-functions"},{name:"uniq",memberOnly:!0,doc:"Returns a list of unique items.",overloads:[{id:"uniq_interface{}",args:["list(dyn)"],result:"list(dyn)",member:!0}],docsUrl:"?reference=cel#uniq"},{name:"upperAscii",memberOnly:!0,doc:"Returns a new string with all ASCII characters upper-cased.",overloads:[{id:"string_upper_ascii",args:["string"],result:"string",member:!0}],docsUrl:"?reference=cel#upperascii"},{name:"url",doc:"Parses an absolute URI or an absolute path into a URL value for the `get…` accessors. A relative reference or malformed URL is an error.",overloads:[{id:"string_to_url",args:["string"],result:"kubernetes.URL"}],docsUrl:"?reference=cel#url"},{name:"urldecode",doc:"Decodes a URL-encoded string.",overloads:[{id:"urldecode.string",args:["string"],result:"string"}],docsUrl:"?reference=cel#urldecode"},{name:"urlencode",doc:"Encodes a string as URL-encoded.",overloads:[{id:"urlencode.string",args:["string"],result:"string"}],docsUrl:"?reference=cel#urlencode"},{name:"utc",memberOnly:!0,doc:"Returns the same instant in UTC, so `string()` renders it with a `Z` suffix.",overloads:[{id:"timestamp_utc",args:["google.protobuf.Timestamp"],result:"google.protobuf.Timestamp",member:!0}],docsUrl:"?reference=cel#utc"},{name:"uuid.HashUUID",namespace:"uuid",doc:"Returns a deterministic, version 5 style UUID from the SHA-256 hash of a list of values, concatenated as strings under the nil namespace; the same input always gives the same UUID.",overloads:[{id:"uuid.HashUUID_list",args:["list(dyn)"],result:"string"}],docsUrl:"?reference=cel#uuidhashuuid"},{name:"uuid.IsValid",namespace:"uuid",doc:"Returns whether a string is a UUID in any form `uuid.Parse` accepts; the version and variant are not checked.",overloads:[{id:"uuid.IsValid_interface{}",args:["string"],result:"bool"}],docsUrl:"?reference=cel#uuidisvalid"},{name:"uuid.Nil",namespace:"uuid",doc:"Returns the nil UUID, all zeros.",overloads:[{id:"uuid.Nil_",args:[],result:"string"}],docsUrl:"?reference=cel#uuidnil"},{name:"uuid.Parse",namespace:"uuid",doc:"Parses a UUID in standard, `urn:uuid:`, braced (`{…}`) or raw hex form and returns it in canonical lowercase form. An invalid UUID is an error.",overloads:[{id:"uuid.Parse_interface{}",args:["dyn"],result:"dyn"}],docsUrl:"?reference=cel#uuidparse"},{name:"uuid.V1",namespace:"uuid",doc:"Returns a new version 1 (time and node based) UUID string.",overloads:[{id:"uuid.V1_",args:[],result:"string"}],docsUrl:"?reference=cel#uuidv1"},{name:"uuid.V4",namespace:"uuid",doc:"Returns a new version 4 (random) UUID string.",overloads:[{id:"uuid.V4_",args:[],result:"string"}],docsUrl:"?reference=cel#uuidv4"},{name:"value",memberOnly:!0,doc:"obtain the value contained by the optional, error if optional.none()",overloads:[{id:"optional_value",args:["optional_type(<V>)"],result:"<V>",member:!0}],examples:[`optional.of(1).value() // 1
optional.none().value() // error`],docsUrl:"?reference=cel#global-functions"},{name:"values",memberOnly:!0,doc:"Returns a list of values from a map.",overloads:[{id:"map_values",args:["map(string, google.protobuf.Any)"],result:"list(google.protobuf.Any)",member:!0}],docsUrl:"?reference=cel#values"},{name:"wordWrap",memberOnly:!0,doc:"Wraps a string at word boundaries so no line exceeds the given width; an optional second argument replaces the `\\n` line break.",overloads:[{id:"WordWrap_interface{}",args:["string","int"],result:"string",member:!0},{id:"stringsWordWrapSeqAndWidthGen",args:["string","int","string"],result:"string",member:!0}],docsUrl:"?reference=cel#wordwrap"},{name:"xpath",doc:"Evaluates an XPath expression against an XML string and returns the text content of every matching node as a list of strings. Malformed XML or an invalid expression is an error; use `.first()` for a single value.",overloads:[{id:"xpath_string_string",args:["string","string"],result:"dyn"}],docsUrl:"?reference=cel#xpath"},{name:"xpathUpdate",doc:"Replaces the value of each element, attribute, or text node selected by an XPath expression and returns the XML. The replacement is escaped as literal text. Updating an element replaces its children. Invalid XML, invalid XPath, an empty selection, or an unsupported node type returns an error.",overloads:[{id:"xpathUpdate_string_string_string",args:["string","string","string"],result:"string"}],docsUrl:"?reference=cel#xpathupdate"},{name:"yaml.encode",namespace:"yaml",doc:"Encodes a CEL value as a YAML string, nested lists and maps included.",overloads:[{id:"yaml_encode_dyn",args:["dyn"],result:"string"}],docsUrl:"?reference=cel#yamlencode"},{name:"yaml.parse",namespace:"yaml",doc:"Parses a YAML string into an optional value: `optional.of(value)` on success, `optional.none()` when the string is not valid YAML. With a type as the second argument the value is converted to that type. A string over 10 MB is an error.",overloads:[{id:"yaml_parse_string",args:["string"],result:"optional_type(dyn)"},{id:"yaml_parse_string_type",args:["string","type(<T>)"],result:"optional_type(<T>)"}],docsUrl:"?reference=cel#yamlparse"}]},gotemplate:{namespaces:["base64","coll","conv","crypto","data","filepath","k8s","math","net","path","random","regexp","strings","test","time","uuid"],keywords:["block","break","continue","define","else","end","if","nil","range","template","with"],builtins:["and","call","eq","ge","gt","html","index","js","le","len","lt","ne","not","or","print","printf","println","slice","urlquery"],delimiters:{left:"{{",right:"}}",leftComment:"/*",rightComment:"*/",trimMarker:"-"},functions:[{name:"add",doc:"Adds all given operands.",signature:"(n ...interface {}) interface {}",docsUrl:"?reference=gotemplate#add"},{name:"append",doc:"Appends a value to the end of a list (produces a new list).",signature:"(v interface {}, list interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#append"},{name:"assert",doc:"Fails template rendering with `assertion failed` (plus the optional message) unless the last argument is truthy; otherwise renders nothing. Takes the value alone, or a message string followed by the value. `assert` is an alias.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#assert"},{name:"base64.Decode",namespace:"base64",doc:"Decodes a Base64 string. Supports both standard and URL-safe encodings.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#decode"},{name:"base64.DecodeBytes",namespace:"base64",doc:"Decodes a Base64 string (standard, else URL-safe encoding) and returns the raw bytes instead of a string; the input is converted to a string first. Fails when the input is neither encoding.",signature:"(in interface {}) ([]uint8, error)",docsUrl:"?reference=gotemplate#decodebytes"},{name:"base64.Encode",namespace:"base64",doc:"Encodes data as a Base64 string (standard Base64 encoding, [RFC4648 §4](https://tools.ietf.org/html/rfc4648#section-4)).",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#encode"},{name:"bool",doc:"Converts a true-ish string to a boolean.",signature:"(s interface {}) bool",docsUrl:"?reference=gotemplate#bool"},{name:"coalesce",doc:"Returns the first argument that is neither nil nor empty (an empty string, list, map, or a nil pointer counts as empty; `0` and `false` do not), or nil when every argument is empty. `coll.Coalesce` and `coalesce` are the same function.",signature:"(args ...interface {}) interface {}",docsUrl:"?reference=gotemplate#coalesce"},{name:"coll.Append",namespace:"coll",doc:"Appends a value to the end of a list (produces a new list).",signature:"(v interface {}, list interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#append"},{name:"coll.Coalesce",namespace:"coll",doc:"Returns the first argument that is neither nil nor empty (an empty string, list, map, or a nil pointer counts as empty; `0` and `false` do not), or nil when every argument is empty. `coll.Coalesce` and `coalesce` are the same function.",signature:"(args ...interface {}) interface {}",docsUrl:"?reference=gotemplate#coalesce"},{name:"coll.Dict",namespace:"coll",doc:"Creates a map with string keys from key/value pairs.",signature:"(in ...interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#dict"},{name:"coll.First",namespace:"coll",doc:'Returns the first element of a list, the first character of a string, or the value at the lexicographically smallest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.First` and `first` are the same function.',signature:"(in interface {}) interface {}",docsUrl:"?reference=gotemplate#first"},{name:"coll.Flatten",namespace:"coll",doc:"Flattens a nested list. Defaults to complete flattening; can be limited with `depth`.",signature:"(args ...interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#flatten"},{name:"coll.Has",namespace:"coll",doc:"Reports whether a given object has a property with the given key, or whether a slice contains the given value.",signature:"(in interface {}, key string) bool",docsUrl:"?reference=gotemplate#has"},{name:"coll.JQ",namespace:"coll",doc:"Filters input using the [jq query language](https://stedolan.github.io/jq/), implemented via [gojq](https://github.com/itchyny/gojq).",signature:"(jqExpr string, in interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#jq"},{name:"coll.Keys",namespace:"coll",doc:"Returns a list of keys from one or more maps (ordered by map position then alphabetically).",signature:"(in map[string]interface {}) []string",docsUrl:"?reference=gotemplate#keys"},{name:"coll.Last",namespace:"coll",doc:'Returns the last element of a list, the last character of a string, or the value at the lexicographically largest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.Last` and `last` are the same function.',signature:"(in interface {}) interface {}",docsUrl:"?reference=gotemplate#last"},{name:"coll.Merge",namespace:"coll",doc:"Combines multiple maps. The first map is the base; subsequent maps provide overrides (left-to-right precedence).",signature:"(dst map[string]interface {}, src ...map[string]interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#merge"},{name:"coll.Omit",namespace:"coll",doc:"Returns a new map without the specified keys.",signature:"(args ...interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#omit"},{name:"coll.Pick",namespace:"coll",doc:"Returns a new map containing only the specified keys.",signature:"(args ...interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#pick"},{name:"coll.Prepend",namespace:"coll",doc:"Prepends a value to the beginning of a list (produces a new list).",signature:"(v interface {}, list interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#prepend"},{name:"coll.Reverse",namespace:"coll",doc:"Reverses a list (produces a new list).",signature:"(in interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#reverse"},{name:"coll.Slice",namespace:"coll",doc:"Creates a slice (array). Useful when ranging over variables.",signature:"(args ...interface {}) []interface {}",docsUrl:"?reference=gotemplate#slice"},{name:"coll.Sort",namespace:"coll",doc:"Sorts a list using natural sort order. Maps and structs can be sorted by a named key.",signature:"(args ...interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#sort"},{name:"coll.Uniq",namespace:"coll",doc:"Removes duplicate values from a list, without changing order (produces a new list).",signature:"(in interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#uniq"},{name:"coll.Values",namespace:"coll",doc:"Returns a list of values from one or more maps (ordered by map position then key alphabetically).",signature:"(in map[string]interface {}) []interface {}",docsUrl:"?reference=gotemplate#values"},{name:"contains",doc:"Reports whether a substring is contained within a string.",signature:"(s string, substr string) bool",docsUrl:"?reference=gotemplate#contains"},{name:"conv.Atoi",namespace:"conv",doc:"Converts the input to a string and parses it as a base-10 `int`, returning `0` when it is not a whole number (no whitespace, decimals or hex).",signature:"(s interface {}) int",docsUrl:"?reference=gotemplate#atoi"},{name:"conv.Bool",namespace:"conv",doc:"Converts a true-ish string to a boolean.",signature:"(s interface {}) bool",docsUrl:"?reference=gotemplate#bool"},{name:"conv.Default",namespace:"conv",doc:"Provides a default value for empty inputs.",signature:"(def interface {}, in interface {}) interface {}",docsUrl:"?reference=gotemplate#default"},{name:"conv.Dict",namespace:"conv",doc:"Same as [`coll.Dict`](#dict) — creates a map with string keys.",signature:"(in ...interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#dict-1"},{name:"conv.Has",namespace:"conv",doc:"Same as [`coll.has`](#has).",signature:"(in interface {}, key string) bool",docsUrl:"?reference=gotemplate#has-1"},{name:"conv.Join",namespace:"conv",doc:"Concatenates array elements into a string with a separator.",signature:"(in interface {}, sep string) (string, error)",docsUrl:"?reference=gotemplate#join"},{name:"conv.ParseFloat",namespace:"conv",doc:"Parses a string as a `float64`.",signature:"(s interface {}, bitSize int) float64",docsUrl:"?reference=gotemplate#parsefloat"},{name:"conv.ParseInt",namespace:"conv",doc:"Parses a string as an `int64` with a given base.",signature:"(s interface {}, base int, bitSize int) int64",docsUrl:"?reference=gotemplate#parseint"},{name:"conv.ParseUint",namespace:"conv",doc:"Parses a string as a `uint64`.",signature:"(s interface {}, base int, bitSize int) uint64",docsUrl:"?reference=gotemplate#parseuint"},{name:"conv.Slice",namespace:"conv",doc:"Creates a slice. Same as [`coll.slice`](#slice).",signature:"(args ...interface {}) []interface {}",docsUrl:"?reference=gotemplate#slice-1"},{name:"conv.ToBool",namespace:"conv",doc:'Converts input to a boolean. `true` values: `1`, `"t"`, `"true"`, `"yes"` (any case).',signature:"(in interface {}) bool",docsUrl:"?reference=gotemplate#tobool"},{name:"conv.ToBools",namespace:"conv",doc:"Converts a list of inputs to an array of booleans.",signature:"(in ...interface {}) []bool",docsUrl:"?reference=gotemplate#tobools"},{name:"conv.ToFloat64",namespace:"conv",doc:"Converts input to a `float64`.",signature:"(in interface {}) float64",docsUrl:"?reference=gotemplate#tofloat64"},{name:"conv.ToFloat64s",namespace:"conv",doc:"Converts multiple inputs to an array of `float64`s.",signature:"(in ...interface {}) []float64",docsUrl:"?reference=gotemplate#tofloat64s"},{name:"conv.ToInt",namespace:"conv",doc:"Converts input to an `int`.",signature:"(in interface {}) int",docsUrl:"?reference=gotemplate#toint"},{name:"conv.ToInt64",namespace:"conv",doc:"Converts input to an `int64`.",signature:"(in interface {}) int64",docsUrl:"?reference=gotemplate#toint64"},{name:"conv.ToInt64s",namespace:"conv",doc:"Converts each argument to an `int64` (as `conv.ToInt64` does) and returns them as a list; an unconvertible value becomes `0`.",signature:"(in ...interface {}) []int64",docsUrl:"?reference=gotemplate#toint64s"},{name:"conv.ToInts",namespace:"conv",doc:"Converts each argument to an `int` (as `conv.ToInt` does) and returns them as a list; an unconvertible value becomes `0`.",signature:"(in ...interface {}) []int",docsUrl:"?reference=gotemplate#toints"},{name:"conv.ToString",namespace:"conv",doc:"Converts any input to a `string`.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#tostring"},{name:"conv.ToStrings",namespace:"conv",doc:"Converts multiple inputs to an array of `string`s.",signature:"(in ...interface {}) []string",docsUrl:"?reference=gotemplate#tostrings"},{name:"conv.URL",namespace:"conv",doc:"Parses the input (converted to a string) as a URL and returns a Go `*url.URL`, whose fields such as `.Host`, `.Port`, `.Path` and `.Query` can be read. Fails when the string is not a valid URL. `urlParse` is an alias.",signature:"(s interface {}) (*url.URL, error)",docsUrl:"?reference=gotemplate#url"},{name:"crypto.SHA1",namespace:"crypto",doc:"Returns the SHA-1 digest of the input as a hexadecimal string. SHA-1 is cryptographically broken; use it only for non-security checksums.",signature:"(input interface {}) string",docsUrl:"?reference=gotemplate#sha1"},{name:"crypto.SHA1Bytes",namespace:"crypto",doc:"Returns the 20-byte SHA-1 digest of the input as raw bytes. SHA-1 is cryptographically broken; use it only for non-security checksums.",signature:"(input interface {}) ([]uint8, error)",docsUrl:"?reference=gotemplate#sha1bytes"},{name:"crypto.SHA224",namespace:"crypto",doc:"Returns the SHA-224 digest of the input as a hexadecimal string.",signature:"(input interface {}) string",docsUrl:"?reference=gotemplate#sha224"},{name:"crypto.SHA224Bytes",namespace:"crypto",doc:"Returns the 28-byte SHA-224 digest of the input as raw bytes.",signature:"(input interface {}) ([]uint8, error)",docsUrl:"?reference=gotemplate#sha224bytes"},{name:"crypto.SHA256",namespace:"crypto",doc:"Returns the SHA-256 digest of the input as a hexadecimal string.",signature:"(input interface {}) string",docsUrl:"?reference=gotemplate#sha256"},{name:"crypto.SHA256Bytes",namespace:"crypto",doc:"Returns the 32-byte SHA-256 digest of the input as raw bytes.",signature:"(input interface {}) ([]uint8, error)",docsUrl:"?reference=gotemplate#sha256bytes"},{name:"crypto.SHA384",namespace:"crypto",doc:"Returns the SHA-384 digest of the input as a hexadecimal string.",signature:"(input interface {}) string",docsUrl:"?reference=gotemplate#sha384"},{name:"crypto.SHA384Bytes",namespace:"crypto",doc:"Returns the 48-byte SHA-384 digest of the input as raw bytes.",signature:"(input interface {}) ([]uint8, error)",docsUrl:"?reference=gotemplate#sha384bytes"},{name:"crypto.SHA512",namespace:"crypto",doc:"Returns the SHA-512 digest of the input as a hexadecimal string.",signature:"(input interface {}) string",docsUrl:"?reference=gotemplate#sha512"},{name:"crypto.SHA512Bytes",namespace:"crypto",doc:"Returns the 64-byte SHA-512 digest of the input as raw bytes.",signature:"(input interface {}) ([]uint8, error)",docsUrl:"?reference=gotemplate#sha512bytes"},{name:"crypto.SHA512_224",namespace:"crypto",doc:"Returns the SHA-512/224 digest (SHA-512 truncated to 224 bits) of the input as a hexadecimal string.",signature:"(input interface {}) string",docsUrl:"?reference=gotemplate#sha512_224"},{name:"crypto.SHA512_224Bytes",namespace:"crypto",doc:"Returns the 28-byte SHA-512/224 digest of the input as raw bytes.",signature:"(input interface {}) ([]uint8, error)",docsUrl:"?reference=gotemplate#sha512_224bytes"},{name:"crypto.SHA512_256",namespace:"crypto",doc:"Returns the SHA-512/256 digest (SHA-512 truncated to 256 bits) of the input as a hexadecimal string.",signature:"(input interface {}) string",docsUrl:"?reference=gotemplate#sha512_256"},{name:"crypto.SHA512_256Bytes",namespace:"crypto",doc:"Returns the 32-byte SHA-512/256 digest of the input as raw bytes.",signature:"(input interface {}) ([]uint8, error)",docsUrl:"?reference=gotemplate#sha512_256bytes"},{name:"csv",doc:"Converts a CSV-format string into a 2-dimensional string array.",signature:"(args ...string) ([][]string, error)",docsUrl:"?reference=gotemplate#csv"},{name:"csvByColumn",doc:"Like `csvByRow`, but returns a columnar map.",signature:"(args ...string) (map[string][]string, error)",docsUrl:"?reference=gotemplate#csvbycolumn"},{name:"csvByRow",doc:"Converts a CSV-format string into a slice of maps.",signature:"(args ...string) ([]map[string]string, error)",docsUrl:"?reference=gotemplate#csvbyrow"},{name:"data.CSV",namespace:"data",doc:"Converts a CSV-format string into a 2-dimensional string array.",signature:"(args ...string) ([][]string, error)",docsUrl:"?reference=gotemplate#csv"},{name:"data.CSVByColumn",namespace:"data",doc:"Like `csvByRow`, but returns a columnar map.",signature:"(args ...string) (map[string][]string, error)",docsUrl:"?reference=gotemplate#csvbycolumn"},{name:"data.CSVByRow",namespace:"data",doc:"Converts a CSV-format string into a slice of maps.",signature:"(args ...string) ([]map[string]string, error)",docsUrl:"?reference=gotemplate#csvbyrow"},{name:"data.JSON",namespace:"data",doc:"Converts a JSON string into an object.",signature:"(in interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#json"},{name:"data.JSONArray",namespace:"data",doc:"Converts a JSON string into a slice. Only works for JSON Arrays.",signature:"(in interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#jsonarray"},{name:"data.TOML",namespace:"data",doc:"Converts a TOML document into an object.",signature:"(in interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#toml"},{name:"data.ToCSV",namespace:"data",doc:"Converts a `[][]string` to a CSV document.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#tocsv"},{name:"data.ToJSON",namespace:"data",doc:"Converts an object to a JSON document.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#tojson"},{name:"data.ToJSONPretty",namespace:"data",doc:"Converts an object to a pretty-printed JSON document.",signature:"(indent string, in interface {}) (string, error)",docsUrl:"?reference=gotemplate#tojsonpretty"},{name:"data.ToTOML",namespace:"data",doc:"Converts an object to a TOML document.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#totoml"},{name:"data.ToYAML",namespace:"data",doc:"Converts an object to a YAML document.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#toyaml"},{name:"data.YAML",namespace:"data",doc:"Converts a YAML string into an object.",signature:"(in interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#yaml"},{name:"data.YAMLArray",namespace:"data",doc:"Converts a YAML string into a slice.",signature:"(in interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#yamlarray"},{name:"default",doc:"Provides a default value for empty inputs.",signature:"(def interface {}, in interface {}) interface {}",docsUrl:"?reference=gotemplate#default"},{name:"dict",doc:"Creates a map with string keys from key/value pairs.",signature:"(in ...interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#dict"},{name:"div",doc:"Divides the first number by the second (result is `float64`).",signature:"(a interface {}, b interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#div"},{name:"endsWith",doc:"Reports whether the first string ends with the second. Same as `hasSuffix`.",signature:"(s string, suffix string) bool",docsUrl:"?reference=gotemplate#endswith"},{name:"fail",doc:"Causes template generation to fail immediately, with an optional message.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#fail"},{name:"filepath.Base",namespace:"filepath",doc:"Returns the last element of path.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#base"},{name:"filepath.Clean",namespace:"filepath",doc:"Returns the shortest equivalent path by lexical processing.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#clean"},{name:"filepath.Dir",namespace:"filepath",doc:"Returns all but the last element of path.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#dir"},{name:"filepath.Ext",namespace:"filepath",doc:"Returns the file name extension.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#ext"},{name:"filepath.FromSlash",namespace:"filepath",doc:"Returns the path with each `/` replaced by the OS-specific separator. On Unix, where the separator already is `/`, the path is returned unchanged.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#fromslash"},{name:"filepath.IsAbs",namespace:"filepath",doc:"Reports whether the path is absolute.",signature:"(in interface {}) bool",docsUrl:"?reference=gotemplate#isabs"},{name:"filepath.Join",namespace:"filepath",doc:"Joins path elements into a single path.",signature:"(elem ...interface {}) string",docsUrl:"?reference=gotemplate#join-1"},{name:"filepath.Match",namespace:"filepath",doc:"Reports whether name matches the shell file name pattern.",signature:"(pattern interface {}, name interface {}) (bool, error)",docsUrl:"?reference=gotemplate#match"},{name:"filepath.Rel",namespace:"filepath",doc:"Returns a relative path from basepath to targetpath.",signature:"(basepath interface {}, targpath interface {}) (string, error)",docsUrl:"?reference=gotemplate#rel"},{name:"filepath.Split",namespace:"filepath",doc:"Splits path into directory and file name.",signature:"(in interface {}) []string",docsUrl:"?reference=gotemplate#split"},{name:"filepath.ToSlash",namespace:"filepath",doc:"Returns the path with each OS-specific separator replaced by `/`. On Unix, where the separator already is `/`, the path is returned unchanged.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#toslash"},{name:"filepath.VolumeName",namespace:"filepath",doc:"Returns the leading volume name (Windows).",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#volumename"},{name:"first",doc:'Returns the first element of a list, the first character of a string, or the value at the lexicographically smallest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.First` and `first` are the same function.',signature:"(in interface {}) interface {}",docsUrl:"?reference=gotemplate#first"},{name:"flatten",doc:"Flattens a nested list. Defaults to complete flattening; can be limited with `depth`.",signature:"(args ...interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#flatten"},{name:"getHealth",doc:"Returns the health assessment of a resource. Read its message with `{{ (k8s.GetHealth .pod).Message }}`. The global alias is `getHealth`.",signature:"(in interface {}) kubernetes.HealthStatus",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sgethealth"},{name:"getStatus",doc:"Returns the resource status and message as a single string. Use `{{ k8s.GetStatus .pod }}` or `{{ getStatus .pod }}`.",signature:"(in interface {}) string",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sgetstatus"},{name:"has",doc:"Reports whether a given object has a property with the given key, or whether a slice contains the given value.",signature:"(in interface {}, key string) bool",docsUrl:"?reference=gotemplate#has"},{name:"hasPrefix",doc:"Tests whether a string begins with a certain prefix.",signature:"(s string, prefix string) bool",docsUrl:"?reference=gotemplate#hasprefix"},{name:"hasSuffix",doc:"Tests whether a string ends with a certain suffix.",signature:"(s string, suffix string) bool",docsUrl:"?reference=gotemplate#hassuffix"},{name:"humanDuration",doc:'Formats a duration compactly: under a second in `ns`/`µs`/`ms`, over a day as days, hours and minutes (`1d2h`), over a week as weeks, days and hours (`1w1d8h`). Accepts a `time.Duration`, an `int64` or a `float64` number of nanoseconds; any other type (including a plain template integer literal) gives `""`. `humanDuration` is an alias.',signature:"(duration interface {}) string",docsUrl:"?reference=gotemplate#humanduration"},{name:"humanSize",doc:'Formats a byte count with a binary (1024-based) unit suffix `B`, `K`, `M`, `G`, `T`, `P` or `E` and at most one decimal. Accepts integers, floats or a base-10 string (`"NaN"` when the string is not a number). `humanSize` is an alias.',signature:"(size interface {}) string",docsUrl:"?reference=gotemplate#humansize"},{name:"in_business_hours",doc:"Alias of `time.InBusinessHour`: reports whether a timestamp string falls within business hours (the `business_hours` property, or Monday to Friday 09:00–17:00 by default).",signature:"(value string) (interface {}, error)",docsUrl:"?reference=gotemplate#in_business_hours"},{name:"indent",doc:"Indents each line of a string.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#indent"},{name:"isHealthy",doc:"Reports whether the resource is healthy. Use `{{ k8s.IsHealthy .pod }}` or `{{ isHealthy .pod }}`.",signature:"(in interface {}) bool",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sishealthy"},{name:"isKind",doc:"Reports whether the argument is of the given Kind.",signature:"(kind string, arg interface {}) bool",docsUrl:"?reference=gotemplate#iskind"},{name:"isReady",doc:"Reports the readiness flag from the resource health assessment. Use `{{ k8s.IsReady .pod }}` or `{{ isReady .pod }}`.",signature:"(in interface {}) bool",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sisready"},{name:"jmespath",doc:"Evaluates a [JMESPath](https://jmespath.org/) expression against an object or JSON string.",signature:"(jmesPath string, in interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#jmespath"},{name:"join",doc:"Concatenates array elements into a string with a separator.",signature:"(in interface {}, sep string) (string, error)",docsUrl:"?reference=gotemplate#join"},{name:"jq",doc:"Filters input using the [jq query language](https://stedolan.github.io/jq/), implemented via [gojq](https://github.com/itchyny/gojq).",signature:"(jqExpr string, in interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#jq"},{name:"json",doc:"Converts a JSON string into an object.",signature:"(in interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#json"},{name:"jsonArray",doc:"Converts a JSON string into a slice. Only works for JSON Arrays.",signature:"(in interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#jsonarray"},{name:"jsonpath",doc:"Evaluates a [JSONPath](https://datatracker.ietf.org/doc/draft-ietf-jsonpath-base) expression against an object or JSON string.",signature:"(jsonPath string, in interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#jsonpath"},{name:"k8s.GetHealth",namespace:"k8s",doc:"Returns the health assessment of a resource. Read its message with `{{ (k8s.GetHealth .pod).Message }}`. The global alias is `getHealth`.",signature:"(in interface {}) kubernetes.HealthStatus",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sgethealth"},{name:"k8s.GetHealthMap",namespace:"k8s",doc:"Returns health details as a string map. For example, `{{ (k8s.GetHealthMap .pod).status }}` reads the status.",signature:"(in interface {}) map[string]string",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sgethealthmap"},{name:"k8s.GetStatus",namespace:"k8s",doc:"Returns the resource status and message as a single string. Use `{{ k8s.GetStatus .pod }}` or `{{ getStatus .pod }}`.",signature:"(in interface {}) string",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sgetstatus"},{name:"k8s.IsHealthy",namespace:"k8s",doc:"Reports whether the resource is healthy. Use `{{ k8s.IsHealthy .pod }}` or `{{ isHealthy .pod }}`.",signature:"(in interface {}) bool",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sishealthy"},{name:"k8s.IsReady",namespace:"k8s",doc:"Reports the readiness flag from the resource health assessment. Use `{{ k8s.IsReady .pod }}` or `{{ isReady .pod }}`.",signature:"(in interface {}) bool",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sisready"},{name:"k8s.Neat",namespace:"k8s",doc:"Removes generated fields and defaults from a YAML or JSON manifest string, preserving its format. Use `{{ k8s.Neat .manifest }}` or `{{ neat .manifest }}`.",signature:"(in string) (string, error)",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sneat"},{name:"keyValToMap",doc:"Parses comma-separated `key=value` pairs into a map of strings, trimming whitespace around each pair. Fails when a pair does not contain exactly one `=`.",signature:"(s string) (map[string]string, error)",docsUrl:"?reference=gotemplate#keyvaltomap"},{name:"keys",doc:"Returns a list of keys from one or more maps (ordered by map position then alphabetically).",signature:"(in map[string]interface {}) []string",docsUrl:"?reference=gotemplate#keys"},{name:"kind",doc:"Reports the _kind_ of the given argument.",signature:"(arg interface {}) string",docsUrl:"?reference=gotemplate#kind"},{name:"last",doc:'Returns the last element of a list, the last character of a string, or the value at the lexicographically largest key of a `map[string]any`. Returns nil for nil input or an empty list or map, and `""` for an empty string. `coll.Last` and `last` are the same function.',signature:"(in interface {}) interface {}",docsUrl:"?reference=gotemplate#last"},{name:"mapToKeyVal",doc:"Formats a map as comma-separated `key=value` pairs, in map iteration order (unordered for more than one key).",signature:"(m map[string]interface {}) string",docsUrl:"?reference=gotemplate#maptokeyval"},{name:"matchLabel",doc:"Reports whether the value of `key` in a labels map matches any of the patterns. Patterns are case-insensitive, may be comma-separated, use `*` as a prefix/suffix wildcard and `!` to exclude; a missing key (or a non-string value) matches only when every pattern is an exclusion.",signature:"(labels map[string]interface {}, key string, valuePatterns ...string) bool",docsUrl:"?reference=gotemplate#matchlabel"},{name:"math.Abs",namespace:"math",doc:"Returns the absolute value.",signature:"(n interface {}) interface {}",docsUrl:"?reference=gotemplate#abs"},{name:"math.Add",namespace:"math",doc:"Adds all given operands.",signature:"(n ...interface {}) interface {}",docsUrl:"?reference=gotemplate#add"},{name:"math.Ceil",namespace:"math",doc:"Returns the least integer ≥ the given value.",signature:"(n interface {}) interface {}",docsUrl:"?reference=gotemplate#ceil"},{name:"math.Div",namespace:"math",doc:"Divides the first number by the second (result is `float64`).",signature:"(a interface {}, b interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#div"},{name:"math.Floor",namespace:"math",doc:"Returns the greatest integer ≤ the given value.",signature:"(n interface {}) interface {}",docsUrl:"?reference=gotemplate#floor"},{name:"math.IsFloat",namespace:"math",doc:"Returns whether the given number is a floating-point literal.",signature:"(n interface {}) bool",docsUrl:"?reference=gotemplate#isfloat"},{name:"math.IsInt",namespace:"math",doc:"Returns whether the given number is an integer.",signature:"(n interface {}) bool",docsUrl:"?reference=gotemplate#isint"},{name:"math.IsNum",namespace:"math",doc:"Returns whether the given input is a number.",signature:"(n interface {}) bool",docsUrl:"?reference=gotemplate#isnum"},{name:"math.Max",namespace:"math",doc:"Returns the largest number provided.",signature:"(a interface {}, b ...interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#max"},{name:"math.Min",namespace:"math",doc:"Returns the smallest number provided.",signature:"(a interface {}, b ...interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#min"},{name:"math.Mul",namespace:"math",doc:"Multiplies all given operands.",signature:"(n ...interface {}) interface {}",docsUrl:"?reference=gotemplate#mul"},{name:"math.Pow",namespace:"math",doc:"Calculates an exponent.",signature:"(a interface {}, b interface {}) interface {}",docsUrl:"?reference=gotemplate#pow"},{name:"math.Rem",namespace:"math",doc:"Returns the remainder from integer division.",signature:"(a interface {}, b interface {}) interface {}",docsUrl:"?reference=gotemplate#rem"},{name:"math.Round",namespace:"math",doc:"Returns the nearest integer, rounding half away from zero.",signature:"(n interface {}) interface {}",docsUrl:"?reference=gotemplate#round"},{name:"math.Seq",namespace:"math",doc:"Returns a sequence from `start` to `end` in steps of `step`.",signature:"(n ...interface {}) ([]int64, error)",docsUrl:"?reference=gotemplate#seq"},{name:"math.Sub",namespace:"math",doc:"Subtracts the second from the first operand.",signature:"(a interface {}, b interface {}) interface {}",docsUrl:"?reference=gotemplate#sub"},{name:"merge",doc:"Combines multiple maps. The first map is the base; subsequent maps provide overrides (left-to-right precedence).",signature:"(dst map[string]interface {}, src ...map[string]interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#merge"},{name:"mul",doc:"Multiplies all given operands.",signature:"(n ...interface {}) interface {}",docsUrl:"?reference=gotemplate#mul"},{name:"neat",doc:"Removes generated fields and defaults from a YAML or JSON manifest string, preserving its format. Use `{{ k8s.Neat .manifest }}` or `{{ neat .manifest }}`.",signature:"(in string) (string, error)",group:"kubernetes",docsUrl:"?reference=gotemplate#k8sneat"},{name:"net.ContainsCIDR",namespace:"net",doc:"Reports whether an IP address lies within a CIDR block; the CIDR comes first. Returns false when either the CIDR or the IP is invalid.",signature:"(cidr string, ip string) bool",docsUrl:"?reference=gotemplate#containscidr"},{name:"net.IsValidIP",namespace:"net",doc:"Reports whether a string is a valid IPv4 or IPv6 address.",signature:"(ip string) bool",docsUrl:"?reference=gotemplate#isvalidip"},{name:"parseDateTime",doc:"Parses a timestamp string into a `*time.Time`, trying in order: a datemath expression (starting with `now`, or containing `/`, such as `now-1h` or `now/d`), Unix seconds or milliseconds, RFC 3339 (with or without fractional seconds or zone), `2006-01-02`, `2006-01-02 15:04:05[.fff]` and `2006-01-02 15:04:05 MST`. Returns nil for an empty or unrecognised string instead of failing.",signature:"(timeStr string) *time.Time",docsUrl:"?reference=gotemplate#parsedatetime"},{name:"path.Base",namespace:"path",doc:"Returns the last element of path.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#base-1"},{name:"path.Clean",namespace:"path",doc:"Returns the shortest equivalent path.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#clean-1"},{name:"path.Dir",namespace:"path",doc:"Returns the directory component of path.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#dir-1"},{name:"path.Ext",namespace:"path",doc:"Returns the file name extension.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#ext-1"},{name:"path.IsAbs",namespace:"path",doc:"Reports whether the path is absolute.",signature:"(in interface {}) bool",docsUrl:"?reference=gotemplate#isabs-1"},{name:"path.Join",namespace:"path",doc:"Joins path elements.",signature:"(elem ...interface {}) string",docsUrl:"?reference=gotemplate#join-2"},{name:"path.Match",namespace:"path",doc:"Reports whether name matches the shell file name pattern.",signature:"(pattern interface {}, name interface {}) (bool, error)",docsUrl:"?reference=gotemplate#match-1"},{name:"path.Split",namespace:"path",doc:"Splits path into directory and file name.",signature:"(in interface {}) []string",docsUrl:"?reference=gotemplate#split-1"},{name:"pow",doc:"Calculates an exponent.",signature:"(a interface {}, b interface {}) interface {}",docsUrl:"?reference=gotemplate#pow"},{name:"prepend",doc:"Prepends a value to the beginning of a list (produces a new list).",signature:"(v interface {}, list interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#prepend"},{name:"quote",doc:"Surrounds a string with double-quote characters.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#quote"},{name:"random.ASCII",namespace:"random",doc:"Generates a random string from the printable 7-bit ASCII set.",signature:"(count interface {}) (string, error)",docsUrl:"?reference=gotemplate#ascii"},{name:"random.Alpha",namespace:"random",doc:"Generates a random alphabetical string.",signature:"(count interface {}) (string, error)",docsUrl:"?reference=gotemplate#alpha"},{name:"random.AlphaNum",namespace:"random",doc:"Generates a random alphanumeric string.",signature:"(count interface {}) (string, error)",docsUrl:"?reference=gotemplate#alphanum"},{name:"random.Float",namespace:"random",doc:"Picks a random floating-point number.",signature:"(args ...interface {}) (float64, error)",docsUrl:"?reference=gotemplate#float"},{name:"random.Item",namespace:"random",doc:"Picks an element at random from a slice.",signature:"(items interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#item"},{name:"random.Number",namespace:"random",doc:"Picks a random integer (default: 0–100).",signature:"(args ...interface {}) (int64, error)",docsUrl:"?reference=gotemplate#number"},{name:"random.String",namespace:"random",doc:"Generates a random string of a desired length with an optional character set.",signature:"(count interface {}, args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#string"},{name:"regexp.Find",namespace:"regexp",doc:"Returns the leftmost match in `input` for the given regular expression.",signature:"(re interface {}, input interface {}) (string, error)",docsUrl:"?reference=gotemplate#find"},{name:"regexp.FindAll",namespace:"regexp",doc:"Returns all successive matches of a regular expression.",signature:"(args ...interface {}) ([]string, error)",docsUrl:"?reference=gotemplate#findall"},{name:"regexp.Match",namespace:"regexp",doc:"Returns `true` if the regular expression matches the input.",signature:"(re interface {}, input interface {}) bool",docsUrl:"?reference=gotemplate#match-2"},{name:"regexp.QuoteMeta",namespace:"regexp",doc:"Escapes all regular expression metacharacters in the input.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#quotemeta"},{name:"regexp.Replace",namespace:"regexp",doc:"Replaces matches of a regular expression with a replacement string (with `$` variable expansion).",signature:"(re interface {}, replacement interface {}, input interface {}) string",docsUrl:"?reference=gotemplate#replace"},{name:"regexp.ReplaceLiteral",namespace:"regexp",doc:"Replaces matches with a literal replacement string (no `$` expansion).",signature:"(re interface {}, replacement interface {}, input interface {}) (string, error)",docsUrl:"?reference=gotemplate#replaceliteral"},{name:"regexp.Split",namespace:"regexp",doc:"Splits a string into sub-strings separated by the expression.",signature:"(args ...interface {}) ([]string, error)",docsUrl:"?reference=gotemplate#split-2"},{name:"rem",doc:"Returns the remainder from integer division.",signature:"(a interface {}, b interface {}) interface {}",docsUrl:"?reference=gotemplate#rem"},{name:"replaceAll",doc:"Replaces all occurrences of a substring.",signature:"(old string, new string, s interface {}) string",docsUrl:"?reference=gotemplate#replaceall"},{name:"required",doc:"Returns the value unchanged, or fails template rendering when it is nil or an empty string. Takes the value alone, or a custom error message followed by the value; the default message is `can not render template: a required value was not set`. `required` is an alias.",signature:"(args ...interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#required"},{name:"reverse",doc:"Reverses a list (produces a new list).",signature:"(in interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#reverse"},{name:"semver",doc:"Parses a semantic version (a leading `v` and missing minor/patch parts are allowed) and returns a `*semver.Version` with methods such as `.Major`, `.Minor`, `.Patch`, `.Prerelease` and `.Metadata`. Fails on an invalid version. `semver` is an alias.",signature:"(version string) (*semver.Version, error)",docsUrl:"?reference=gotemplate#semver"},{name:"semverCompare",doc:"Reports whether a version satisfies a semver constraint; the constraint comes first (`>=1.2.0`, `~1.2`, `^1.0`, ranges), the version second. Fails when either cannot be parsed. `semverCompare` is an alias.",signature:"(constraint string, version string) (bool, error)",docsUrl:"?reference=gotemplate#semvercompare"},{name:"seq",doc:"Returns a sequence from `start` to `end` in steps of `step`.",signature:"(n ...interface {}) ([]int64, error)",docsUrl:"?reference=gotemplate#seq"},{name:"shellQuote",doc:"Quotes a string for safe use in a POSIX shell.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#shellquote"},{name:"slice",doc:"Creates a slice (array). Useful when ranging over variables.",signature:"(args ...interface {}) []interface {}",docsUrl:"?reference=gotemplate#slice"},{name:"sort",doc:"Sorts a list using natural sort order. Maps and structs can be sorted by a named key.",signature:"(args ...interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#sort"},{name:"split",doc:"Splits path into directory and file name.",signature:"(s string, sep string) []string",docsUrl:"?reference=gotemplate#split"},{name:"splitN",doc:"Creates a slice by splitting a string on a delimiter with a count limit.",signature:"(s string, sep string, n int) []string",docsUrl:"?reference=gotemplate#splitn"},{name:"squote",doc:"Surrounds a string with single-quote characters.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#squote"},{name:"startsWith",doc:"Reports whether the first string begins with the second. Same as `hasPrefix`.",signature:"(s string, prefix string) bool",docsUrl:"?reference=gotemplate#startswith"},{name:"strings.Abbrev",namespace:"strings",doc:"Abbreviates a string using `...`.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#abbrev"},{name:"strings.CamelCase",namespace:"strings",doc:"Converts a sentence to CamelCase.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#camelcase"},{name:"strings.Contains",namespace:"strings",doc:"Reports whether a substring is contained within a string.",signature:"(substr string, s interface {}) bool",docsUrl:"?reference=gotemplate#contains"},{name:"strings.HasPrefix",namespace:"strings",doc:"Tests whether a string begins with a certain prefix.",signature:"(prefix string, s interface {}) bool",docsUrl:"?reference=gotemplate#hasprefix"},{name:"strings.HasSuffix",namespace:"strings",doc:"Tests whether a string ends with a certain suffix.",signature:"(suffix string, s interface {}) bool",docsUrl:"?reference=gotemplate#hassuffix"},{name:"strings.HumanDuration",namespace:"strings",doc:'Formats a duration compactly: under a second in `ns`/`µs`/`ms`, over a day as days, hours and minutes (`1d2h`), over a week as weeks, days and hours (`1w1d8h`). Accepts a `time.Duration`, an `int64` or a `float64` number of nanoseconds; any other type (including a plain template integer literal) gives `""`. `humanDuration` is an alias.',signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#humanduration"},{name:"strings.HumanSize",namespace:"strings",doc:'Formats a byte count with a binary (1024-based) unit suffix `B`, `K`, `M`, `G`, `T`, `P` or `E` and at most one decimal. Accepts integers, floats or a base-10 string (`"NaN"` when the string is not a number). `humanSize` is an alias.',signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#humansize"},{name:"strings.Indent",namespace:"strings",doc:"Indents each line of a string.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#indent"},{name:"strings.KebabCase",namespace:"strings",doc:"Converts a sentence to kebab-case.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#kebabcase"},{name:"strings.Quote",namespace:"strings",doc:"Surrounds a string with double-quote characters.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#quote"},{name:"strings.Repeat",namespace:"strings",doc:"Returns `count` copies of the input string.",signature:"(count int, s interface {}) (string, error)",docsUrl:"?reference=gotemplate#repeat"},{name:"strings.ReplaceAll",namespace:"strings",doc:"Replaces all occurrences of a substring.",signature:"(old string, new string, s interface {}) string",docsUrl:"?reference=gotemplate#replaceall"},{name:"strings.RuneCount",namespace:"strings",doc:"Returns the number of Unicode code-points in the input.",signature:"(args ...interface {}) (int, error)",docsUrl:"?reference=gotemplate#runecount"},{name:"strings.Semver",namespace:"strings",doc:"Parses a semantic version (a leading `v` and missing minor/patch parts are allowed) and returns a `*semver.Version` with methods such as `.Major`, `.Minor`, `.Patch`, `.Prerelease` and `.Metadata`. Fails on an invalid version. `semver` is an alias.",signature:"(in string) (*semver.Version, error)",docsUrl:"?reference=gotemplate#semver"},{name:"strings.SemverCompare",namespace:"strings",doc:"Reports whether a version satisfies a semver constraint; the constraint comes first (`>=1.2.0`, `~1.2`, `^1.0`, ranges), the version second. Fails when either cannot be parsed. `semverCompare` is an alias.",signature:"(v1 string, v2 string) (bool, error)",docsUrl:"?reference=gotemplate#semvercompare"},{name:"strings.SemverMap",namespace:"strings",doc:"Parses a semantic version and returns its parts as a map of strings with keys `major`, `minor`, `patch`, `prerelease`, `metadata` and `original`. Fails on an invalid version.",signature:"(in string) (map[string]string, error)",docsUrl:"?reference=gotemplate#semvermap"},{name:"strings.ShellQuote",namespace:"strings",doc:"Quotes a string for safe use in a POSIX shell.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#shellquote"},{name:"strings.Slug",namespace:"strings",doc:"Creates a URL-friendly slug from a string.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#slug"},{name:"strings.SnakeCase",namespace:"strings",doc:"Converts a sentence to snake_case.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#snakecase"},{name:"strings.Sort",namespace:"strings",doc:"Sorts a list of strings in ascending lexical order and returns it; elements of a `[]any` list are converted to strings first, so numbers sort as text. Fails for any input that is not a list.",signature:"(list interface {}) ([]string, error)",docsUrl:"?reference=gotemplate#sort-1"},{name:"strings.Split",namespace:"strings",doc:"Creates a slice by splitting a string on a delimiter.",signature:"(sep string, s interface {}) []string",docsUrl:"?reference=gotemplate#split-3"},{name:"strings.SplitN",namespace:"strings",doc:"Creates a slice by splitting a string on a delimiter with a count limit.",signature:"(sep string, n int, s interface {}) []string",docsUrl:"?reference=gotemplate#splitn"},{name:"strings.Squote",namespace:"strings",doc:"Surrounds a string with single-quote characters.",signature:"(in interface {}) string",docsUrl:"?reference=gotemplate#squote"},{name:"strings.Title",namespace:"strings",doc:"Converts a string to title-case.",signature:"(s interface {}) string",docsUrl:"?reference=gotemplate#title"},{name:"strings.ToLower",namespace:"strings",doc:"Converts to lower-case.",signature:"(s interface {}) string",docsUrl:"?reference=gotemplate#tolower"},{name:"strings.ToUpper",namespace:"strings",doc:"Converts to upper-case.",signature:"(s interface {}) string",docsUrl:"?reference=gotemplate#toupper"},{name:"strings.Trim",namespace:"strings",doc:"Removes the given characters from the beginning and end of a string.",signature:"(cutset string, s interface {}) string",docsUrl:"?reference=gotemplate#trim"},{name:"strings.TrimPrefix",namespace:"strings",doc:"Removes a leading prefix from a string.",signature:"(cutset string, s interface {}) string",docsUrl:"?reference=gotemplate#trimprefix"},{name:"strings.TrimSpace",namespace:"strings",doc:"Removes leading and trailing whitespace.",signature:"(s interface {}) string",docsUrl:"?reference=gotemplate#trimspace"},{name:"strings.TrimSuffix",namespace:"strings",doc:"Removes a trailing suffix from a string.",signature:"(cutset string, s interface {}) string",docsUrl:"?reference=gotemplate#trimsuffix"},{name:"strings.Trunc",namespace:"strings",doc:"Truncates a string to the given length.",signature:"(length int, s interface {}) string",docsUrl:"?reference=gotemplate#trunc"},{name:"strings.WordWrap",namespace:"strings",doc:"Inserts line breaks so that lines are at most `width` characters wide.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#wordwrap"},{name:"sub",doc:"Subtracts the second from the first operand.",signature:"(a interface {}, b interface {}) interface {}",docsUrl:"?reference=gotemplate#sub"},{name:"ternary",doc:"Returns one of two values depending on whether the third is truthy.",signature:"(tval interface {}, fval interface {}, b interface {}) interface {}",docsUrl:"?reference=gotemplate#ternary"},{name:"test.Assert",namespace:"test",doc:"Fails template rendering with `assertion failed` (plus the optional message) unless the last argument is truthy; otherwise renders nothing. Takes the value alone, or a message string followed by the value. `assert` is an alias.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#assert"},{name:"test.Fail",namespace:"test",doc:"Causes template generation to fail immediately, with an optional message.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#fail"},{name:"test.IsKind",namespace:"test",doc:"Reports whether the argument is of the given Kind.",signature:"(kind string, arg interface {}) bool",docsUrl:"?reference=gotemplate#iskind"},{name:"test.Kind",namespace:"test",doc:"Reports the _kind_ of the given argument.",signature:"(arg interface {}) string",docsUrl:"?reference=gotemplate#kind"},{name:"test.Required",namespace:"test",doc:"Returns the value unchanged, or fails template rendering when it is nil or an empty string. Takes the value alone, or a custom error message followed by the value; the default message is `can not render template: a required value was not set`. `required` is an alias.",signature:"(args ...interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#required"},{name:"test.Ternary",namespace:"test",doc:"Returns one of two values depending on whether the third is truthy.",signature:"(tval interface {}, fval interface {}, b interface {}) interface {}",docsUrl:"?reference=gotemplate#ternary"},{name:"time.Hour",namespace:"time",doc:"Returns a `time.Duration` of the given number of hours; the number is converted to an integer first.",signature:"(n interface {}) time.Duration",docsUrl:"?reference=gotemplate#hour"},{name:"time.InBusinessHour",namespace:"time",doc:"Reports whether a timestamp string falls within business hours: the time intervals of the `business_hours` property, or Monday to Friday 09:00–17:00 when none is set. Accepts RFC 3339, ANSI C, `2006-01-02 15:04:05`, `2006-01-02T15:04:05` and date-only strings, and fails on any other. `in_business_hours` is an alias.",signature:"(value string) (interface {}, error)",docsUrl:"?reference=gotemplate#inbusinesshour"},{name:"time.InTimeRange",namespace:"time",doc:"Reports whether the time of day of a timestamp lies between `start` and `end` (`HH:MM` or `HH:MM:SS`, both inclusive to the second; the date is ignored). The timestamp is a `time.Time` or an RFC 3339, `2006-01-02T15:04:05` or `2006-01-02 15:04:05` string. Fails on an unparseable timestamp or time of day.",signature:"(t interface {}, start string, end string) (bool, error)",docsUrl:"?reference=gotemplate#intimerange"},{name:"time.Microsecond",namespace:"time",doc:"Returns a `time.Duration` of the given number of microseconds; the number is converted to an integer first.",signature:"(n interface {}) time.Duration",docsUrl:"?reference=gotemplate#microsecond"},{name:"time.Millisecond",namespace:"time",doc:"Returns a `time.Duration` of the given number of milliseconds; the number is converted to an integer first.",signature:"(n interface {}) time.Duration",docsUrl:"?reference=gotemplate#millisecond"},{name:"time.Minute",namespace:"time",doc:"Returns a `time.Duration` of the given number of minutes; the number is converted to an integer first.",signature:"(n interface {}) time.Duration",docsUrl:"?reference=gotemplate#minute"},{name:"time.Nanosecond",namespace:"time",doc:"Returns a `time.Duration` of the given number of nanoseconds; the number is converted to an integer first.",signature:"(n interface {}) time.Duration",docsUrl:"?reference=gotemplate#nanosecond"},{name:"time.Now",namespace:"time",doc:"Returns the current local time as `time.Time`.",signature:"() time.Time",docsUrl:"?reference=gotemplate#now"},{name:"time.Parse",namespace:"time",doc:"Parses a timestamp string using a given layout.",signature:"(layout string, value interface {}) (time.Time, error)",docsUrl:"?reference=gotemplate#parse"},{name:"time.ParseDuration",namespace:"time",doc:"Parses a duration string. Valid units: `ns`, `us`, `ms`, `s`, `m`, `h`.",signature:"(n interface {}) (time.Duration, error)",docsUrl:"?reference=gotemplate#parseduration"},{name:"time.ParseInLocation",namespace:"time",doc:"Same as `time.Parse`, but interprets the time in the given location's time zone.",signature:"(layout string, location string, value interface {}) (time.Time, error)",docsUrl:"?reference=gotemplate#parseinlocation"},{name:"time.ParseLocal",namespace:"time",doc:"Same as `time.Parse`, but interprets the time in the local time zone.",signature:"(layout string, value interface {}) (time.Time, error)",docsUrl:"?reference=gotemplate#parselocal"},{name:"time.Second",namespace:"time",doc:"Returns a `time.Duration` of the given number of seconds; the number (or numeric string) is converted to an integer first.",signature:"(n interface {}) time.Duration",docsUrl:"?reference=gotemplate#second"},{name:"time.Since",namespace:"time",doc:"Returns the time elapsed since a given time.",signature:"(n time.Time) time.Duration",docsUrl:"?reference=gotemplate#since"},{name:"time.Unix",namespace:"time",doc:"Returns the `time.Time` corresponding to a Unix timestamp (seconds since epoch).",signature:"(in interface {}) (time.Time, error)",docsUrl:"?reference=gotemplate#unix"},{name:"time.Until",namespace:"time",doc:"Returns the duration until a given time.",signature:"(n time.Time) time.Duration",docsUrl:"?reference=gotemplate#until"},{name:"time.ZoneName",namespace:"time",doc:"Returns the local system's time zone name.",signature:"() string",docsUrl:"?reference=gotemplate#zonename"},{name:"time.ZoneOffset",namespace:"time",doc:"Returns the local system's time zone offset in seconds.",signature:"() int",docsUrl:"?reference=gotemplate#zoneoffset"},{name:"title",doc:"Converts a string to title-case.",signature:"(s interface {}) string",docsUrl:"?reference=gotemplate#title"},{name:"toCSV",doc:"Converts a `[][]string` to a CSV document.",signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#tocsv"},{name:"toJSON",doc:"Converts an object to a JSON document.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#tojson"},{name:"toJSONPretty",doc:"Converts an object to a pretty-printed JSON document.",signature:"(indent string, in interface {}) (string, error)",docsUrl:"?reference=gotemplate#tojsonpretty"},{name:"toLower",doc:"Converts to lower-case.",signature:"(s interface {}) string",docsUrl:"?reference=gotemplate#tolower"},{name:"toTOML",doc:"Converts an object to a TOML document.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#totoml"},{name:"toUpper",doc:"Converts to upper-case.",signature:"(s interface {}) string",docsUrl:"?reference=gotemplate#toupper"},{name:"toYAML",doc:"Converts an object to a YAML document.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#toyaml"},{name:"toml",doc:"Converts a TOML document into an object.",signature:"(in interface {}) (interface {}, error)",docsUrl:"?reference=gotemplate#toml"},{name:"trim",doc:"Removes the given characters from the beginning and end of a string.",signature:"(s string, cutset string) string",docsUrl:"?reference=gotemplate#trim"},{name:"uniq",doc:"Removes duplicate values from a list, without changing order (produces a new list).",signature:"(in interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#uniq"},{name:"urlParse",doc:"Parses a URL string.",signature:"(s interface {}) (*url.URL, error)",docsUrl:"?reference=gotemplate#urlparse"},{name:"urldecode",doc:"Reverses `urlencode`: decodes `%XX` escapes and turns `+` into a space. Fails on a malformed escape.",signature:"(input string) (string, error)",docsUrl:"?reference=gotemplate#urldecode"},{name:"urlencode",doc:"Escapes a string for safe use in a URL query, encoding spaces as `+` and other reserved characters as `%XX`.",signature:"(input string) string",docsUrl:"?reference=gotemplate#urlencode"},{name:"uuid.HashUUID",namespace:"uuid",doc:'Returns a deterministic UUID derived from the SHA-256 hash of its arguments, concatenated as strings under the nil-UUID namespace, so the same input always yields the same UUID. Arguments are joined without a separator, so `"acme" "web"` and `"acmeweb"` give the same UUID.',signature:"(args ...interface {}) (string, error)",docsUrl:"?reference=gotemplate#hashuuid"},{name:"uuid.IsValid",namespace:"uuid",doc:"Reports whether the input is a UUID in any form `uuid.Parse` accepts; the version and variant are not checked.",signature:"(in interface {}) (bool, error)",docsUrl:"?reference=gotemplate#isvalid"},{name:"uuid.Nil",namespace:"uuid",doc:"Returns the nil UUID, all zeros.",signature:"() (string, error)",docsUrl:"?reference=gotemplate#nil"},{name:"uuid.Parse",namespace:"uuid",doc:"Parses a UUID in the standard, `urn:uuid:`, braced `{…}` or raw 32-hex-digit form and returns it in the canonical lower-case hyphenated form. Fails when the input is not a UUID.",signature:"(in interface {}) (string, error)",docsUrl:"?reference=gotemplate#parse-1"},{name:"uuid.V1",namespace:"uuid",doc:"Returns a new version 1 UUID, built from the current time and the host's MAC address. Prefer `uuid.V4` unless time ordering is needed.",signature:"() (string, error)",docsUrl:"?reference=gotemplate#v1"},{name:"uuid.V4",namespace:"uuid",doc:"Returns a new random (version 4) UUID.",signature:"() (string, error)",docsUrl:"?reference=gotemplate#v4"},{name:"values",doc:"Returns a list of values from one or more maps (ordered by map position then key alphabetically).",signature:"(in map[string]interface {}) []interface {}",docsUrl:"?reference=gotemplate#values"},{name:"xpath",doc:"Evaluates an XPath expression against an XML string and returns the inner text of every matching node as a list of strings. Fails when the XML cannot be parsed or the expression is invalid.",signature:"(xpathStr string, xmlStr string) ([]string, error)",docsUrl:"?reference=gotemplate#xpath"},{name:"xpathUpdate",doc:"Replaces the value of every matching element, attribute, or text node with escaped literal text and returns the XML. Updating an element replaces its children. The function returns an error when the input or selection is invalid or no nodes match.",signature:"(expression string, document string, value string) (string, error)",docsUrl:"?reference=gotemplate#xpathupdate"},{name:"yaml",doc:"Converts a YAML string into an object.",signature:"(in interface {}) (map[string]interface {}, error)",docsUrl:"?reference=gotemplate#yaml"},{name:"yamlArray",doc:"Converts a YAML string into a slice.",signature:"(in interface {}) ([]interface {}, error)",docsUrl:"?reference=gotemplate#yamlarray"}]},complete:!0}};export{e as r};
