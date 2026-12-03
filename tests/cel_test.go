package tests

import (
	"encoding/json"
	"fmt"
	"os"
	"testing"
	"time"

	"cel.dev/cel-go/cel"
	. "github.com/onsi/gomega"
	"github.com/stretchr/testify/assert"
	"k8s.io/apimachinery/pkg/apis/meta/v1/unstructured"

	"github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/kubernetes"
)

func panIf(err error) {
	if err != nil {
		panic(err)
	}
}

func readTestData(name string) map[string]any {
	data, err := os.ReadFile(fmt.Sprintf("./testdata/%s.json", name))
	panIf(err)

	var output map[string]any
	panIf(json.Unmarshal(data, &output))

	return output
}

func executeTemplate(t *testing.T, i int, input string, expectedOutput any, environment map[string]any, jsonCompare bool) {
	out, err := gomplate.RunExpression(environment, gomplate.Template{Expression: input})
	panIf(err)

	if jsonCompare {
		assert.JSONEq(t, expectedOutput.(string), out.(string), fmt.Sprintf("Test:%d failed", i+1))
	} else {
		assert.EqualValues(t, expectedOutput, out, fmt.Sprintf("Test:%d failed", i+1))
	}
}

type Test struct {
	env        map[string]interface{}
	expression string
	out        string
}

func runTests(t *testing.T, tests []Test) {
	for _, tc := range tests {
		t.Run(tc.expression, func(t *testing.T) {
			out, err := gomplate.RunTemplate(tc.env, gomplate.Template{
				Expression: tc.expression,
			})

			assert.ErrorIs(t, nil, err)
			assert.Equal(t, tc.out, out)
		})
	}
}

func TestFunctions(t *testing.T) {
	funcs := map[string]any{
		"fn": func() any {
			return map[string]any{
				"a": "b",
				"c": 1,
			}
		},
	}

	out, err := gomplate.RunTemplate(map[string]interface{}{
		"hello": "hi",
	}, gomplate.Template{
		Expression: "hello + ' ' + fn().a",
		Functions:  funcs,
	})

	assert.ErrorIs(t, nil, err)
	assert.Equal(t, "hi b", out)
}

func TestCelGoTemplateFunction(t *testing.T) {
	testCases := []Test{
		{
			env:        map[string]any{"row": map[string]any{"id": 123, "name": "test"}},
			expression: `f("{{id}}", row)`,
			out:        "123",
		},
		{
			env:        map[string]any{"row": map[string]any{"user": map[string]string{"name": "john"}}},
			expression: `f("Hello $(.user.name)", row)`,
			out:        "Hello john",
		},
		{
			env:        map[string]any{"row": "john"},
			expression: `f("Hello $(.data)", row)`,
			out:        "Hello john",
		},
	}

	runTests(t, testCases)
}

func TestCelInBusinessHourDefault(t *testing.T) {
	g := NewWithT(t)
	out, err := gomplate.RunExpression(nil, gomplate.Template{
		Expression: `in_business_hours("2024-01-02T10:00:00Z")`,
	})
	g.Expect(err).ToNot(HaveOccurred())
	g.Expect(out).To(Equal(true))
}

func TestCelInBusinessHour(t *testing.T) {
	loadTestProperties(t)

	tests := []struct {
		name       string
		expression string
		expect     any
	}{
		{
			name:       "inside business hours",
			expression: `in_business_hours("2024-01-02T10:00:00Z")`, // 2 January 2024, Tuesday
			expect:     true,
		},
		{
			name:       "inside business hours datetime",
			expression: `in_business_hours("2024-01-02 10:00:00")`, // DateTime format (no timezone)
			expect:     true,
		},
		{
			name:       "outside business hours",
			expression: `in_business_hours("2024-01-02T20:00:00Z")`, // 2 January 2024, Tuesday
			expect:     false,
		},
		{
			name:       "outside business hours weekend",
			expression: `in_business_hours("2025-01-05T10:00:00Z")`, // 5 January 2025, Sunday
			expect:     false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			g := NewWithT(t)

			out, err := gomplate.RunExpression(nil, gomplate.Template{
				Expression: tc.expression,
			})
			g.Expect(err).ToNot(HaveOccurred())
			g.Expect(out).To(Equal(tc.expect))
		})
	}
}

// unstructure marshalls a struct to and from JSON to remove any type details
func unstructure(o any) interface{} {
	data, err := json.Marshal(o)
	if err != nil {
		return nil
	}
	var out interface{}
	_ = json.Unmarshal(data, &out)
	return out
}

func TestCelAws(t *testing.T) {
	runTests(t, []Test{
		{nil, "aws.arnToMap('arn:aws:sns:eu-west-1:123:MMS-Topic').account", "123"},
		{map[string]interface{}{
			"x": []map[string]string{
				{"Name": "hello", "Value": "world"},
				{"Name": "John", "Value": "Doe"},
			},
		},
			"aws.fromAWSMap(x).hello", "world"},
	})
}

func TestCelBase64(t *testing.T) {
	runTests(t, []Test{
		{nil, "base64.encode(b'hello')", "aGVsbG8="},
		{nil, "string(base64.decode('aGVsbG8='))", "hello"},
	})
}

func TestCelColl(t *testing.T) {
	runTests(t, []Test{
		{nil, `Dict(['a','b', 'c', 'd']).a`, "b"},
		{nil, `Dict(['a','b', 'c', 'd']).c`, "d"},
		{nil, `Has(['a','b', 'c'], 'a')`, "true"},
		{nil, `Has(['a','b', 'c'], 'e')`, "false"},
		{map[string]interface{}{"kv": "a=b,c=d"}, "keyValToMap(kv).a", "b"},
	})
}

func TestCelCrypto(t *testing.T) {
	runTests(t, []Test{
		{nil, `crypto.SHA1('hello')`, "aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d"},
		{nil, `crypto.SHA224('hello')`, "ea09ae9cc6768c50fcee903ed054556e5bfc8347907f12598aa24193"},
		{nil, `crypto.SHA256('hello')`, "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"},
		{nil, `crypto.SHA384('hello')`, "59e1748777448c69de6b800d7a33bbfb9ff1b463e44354c3553bcdb9c666fa90125a3c79f90397bdf5f6a13de828684f"},
		{nil, `crypto.SHA512('hello')`, "9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca72323c3d99ba5c11d7c7acc6e14b8c5da0c4663475c2e5c3adef46f73bcdec043"},
	})
}

func TestCelData(t *testing.T) {
	person := Person{
		Name:    "Aditya",
		Address: &Address{City: "Kathmandu"},
	}
	runTests(t, []Test{
		{map[string]interface{}{"i": newFolderCheck(1)}, "i.files[0].modified", testDateTime.String()},
		{map[string]interface{}{"i": person}, "YAML(toYAML(i)).name", "Aditya"},
		// csv
		{nil, `CSV(["Alice,30", "Bob,31"])[0][0]`, "Alice"},
		// {nil, `data.CSVByRow(["sn,name,age,gender", "1,Alice,30,f", "2,Bob,31,m"])`, "Alice"},
		// {nil, `toCSV("first,second,third\n1,2,3\n4,5,6")`, "Alice"},
		// TOML doesn't use JSON tags,
		{map[string]interface{}{"i": person}, "TOML(toTOML(i)).Address.city_name", "Kathmandu"},
		{structEnv, `results.Address.city_name == "Kathmandu" && results.name == "Aditya"`, "true"},
		// Support structs as environment var (by default they are not)
		{structEnv, `results.Address.city_name == "Kathmandu" && results.name == "Aditya"`, "true"},
		{map[string]any{"results": junitEnv}, `results.passed`, "1"},
	})
}

func TestCelFilePath(t *testing.T) {
	testData := []Test{
		{nil, `filepath.Base("/home/flanksource/projects/gencel")`, "gencel"},
		{nil, `filepath.Clean("/foo/bar/../baz")`, "/foo/baz"},
		{nil, `filepath.Dir("/home/flanksource/projects/gencel")`, "/home/flanksource/projects"},
		{nil, `filepath.Ext("/opt/image.jpg")`, ".jpg"},
		{nil, `filepath.IsAbs("/opt/image.jpg")`, "true"},
		{nil, `filepath.IsAbs("projects/image.jpg")`, "false"},
		{nil, `filepath.Join(["/home/flanksource", "projects", "gencel"])`, "/home/flanksource/projects/gencel"},
		{nil, `filepath.Match("*.txt", "foo.json")`, "false"},
		{nil, `filepath.Match("*.txt", "foo.txt")`, "true"},
		{nil, `filepath.Rel("/foo/bar", "/foo/bar/baz")`, "baz"},
		{nil, `filepath.Split("/foo/bar/baz")`, "[/foo/bar/ baz]"},
	}

	runTests(t, testData)
}

func TestCelJSON(t *testing.T) {

	personJSONString, _ := json.Marshal(person)

	runTests(t, []Test{
		{nil, `dyn([{'name': 'John', 'age': 30}]).toJSON()`, `[{"age":30,"name":"John"}]`},
		{nil, `[{'name': 'John'}].toJSON()`, `[{"name":"John"}]`},
		{nil, `dyn({'name': 'John'}).toJSON()`, `{"name":"John"}`},
		{nil, `{'name': 'John'}.toJSON()`, `{"name":"John"}`},
		{nil, `1.toJSON()`, `1`},
		{map[string]interface{}{"i": person}, "i.toJSON().JSON().name", "John Doe"},
		{map[string]interface{}{"i": person}, `'["1", "2"]'.JSONArray()[0]`, "1"},
		{map[string]interface{}{"i": map[string]string{"name": "aditya"}}, `i.toJSON()`, `{"name":"aditya"}`},

		{nil, `'{"name": "John"}'.JSON().name`, `John`},
		{nil, `'{"name": "Alice", "age": 30}'.JSON().name`, `Alice`},
		{nil, `'[1, 2, 3, 4, 5]'.JSONArray()[0]`, `1`},
		{map[string]interface{}{"i": person}, "i.toJSONPretty('\t').JSON().addresses[0].country", "Nepal"},
		{nil, "{'name': 'aditya'}.toJSONPretty('\t')", "{\n\t\"name\": \"aditya\"\n}"},

		{map[string]interface{}{"i": person}, "jsonpath('$.addresses[-1:].city_name', i)", "New York"},
		{map[string]interface{}{"i": person}, "jmespath('addresses[*].city_name | [0]', i)", "Kathmandu"},
		//FIXME: jmespath function return a parse error
		{map[string]interface{}{"i": person}, "jmespath('length(addresses)', i)", "3"},
		{map[string]interface{}{"i": person}, "jmespath('ceil(`1.2`)', i)", "2"},
		//FIXME: jmespath always returns a list
		{map[string]interface{}{"i": person}, "jmespath('name', i)", "John Doe"},
		{map[string]interface{}{"i": person}, "jmespath('Address.country', i)", ""},
		{map[string]interface{}{"i": person}, "jsonpath('Address.country', i)", ""},

		{map[string]interface{}{"i": person}, "jq('.Address.city_name', i)", "Kathmandu"},
		{map[string]interface{}{"i": person}, "jq('.Address.country', i)", ""},
		{map[string]interface{}{"i": personJSONString}, "jq('.Address.city_name', i)", "Kathmandu"},

		// XPath always returns a list; use .first() for a single value
		{nil, `xpath('//name/text()', '<root><name>Alice</name></root>').first()`, "Alice"},
		{nil, `xpath('//item/@id', '<root><item id="42"/></root>').first()`, "42"},
		{nil, `xpath('//item/@id', '<root><item id="1"/><item id="2"/></root>')`, "[1 2]"},
		{nil, `xpath('//missing', '<root><name>Alice</name></root>')`, "[]"},
	})
}

func TestCelExtensions(t *testing.T) {
	runTests(t, []Test{
		{nil, "url('https://example.com/').getHost()", "example.com"},
		{nil, "[1,2, 3].min()", "1"},
		{nil, "[1,2, 3].max()", "3"},
		{nil, "[1,2, 3].sum()", "6"},
		// Extensions
		{nil, `base64.encode(b"flanksource")`, "Zmxhbmtzb3VyY2U="},        // encoding lib
		{nil, `string(base64.decode("Zmxhbmtzb3VyY2U="))`, "flanksource"}, // encoding lib
		{nil, `math.greatest(-42.0, -21.5, -100.0)`, "-21.5"},             // math lib
		{nil, `"hello, world".replace("world", "team")`, "hello, team"},   // strings lib
		{nil, `sets.contains([1, 2, 3, 4], [2, 3])`, "true"},              // sets lib
		{nil, `[1,2,3,4].slice(1, 3)`, "[2 3]"},                           // lists lib
	})
}

func TestCelFold(t *testing.T) {
	runTests(t, []Test{
		{nil, `[1, 2, 3].fold(e, acc, acc + e)`, "6"},
		{nil, `{"a": "apple", "b": "banana"}.fold(k, v, acc, acc + v)`, "applebanana"},
	})

	out, err := gomplate.RunExpression(map[string]any{
		"tags": []map[string]any{
			{"key": "application", "value": "orders"},
			{"key": "environment", "value": "prod"},
		},
	}, gomplate.Template{
		Expression: `dyn(tags).fold(tag, acc, merge(acc, {tag.key: tag.value})).toJSON()`,
	})
	assert.NoError(t, err)
	assert.JSONEq(t, `{"application":"orders","environment":"prod"}`, out.(string))
}

func TestCelEncode(t *testing.T) {
	tests := []Test{
		{map[string]interface{}{"hello": "hello world ?"}, "urlencode(hello)", `hello+world+%3F`},
		{map[string]interface{}{"hello": "hello+world+%3F"}, "urldecode(hello)", `hello world ?`},
	}

	runTests(t, tests)
}

func TestCelJQ(t *testing.T) {
	person := Person{Name: "Aditya", Address: &Address{City: "Kathmandu"}}
	persons := []interface{}{
		Person{Name: "John", Address: &Address{City: "Kathmandu"}, Age: 20},
		Person{Name: "Jane", Address: &Address{City: "Nepal"}, Age: 30},
		Person{Name: "Jane", Address: &Address{City: "Kathmandu"}, Age: 35},
		Person{Name: "Harry", Address: &Address{City: "Kathmandu"}, Age: 40},
	}

	podCrashLoopExpr := "jq('.status.containerStatuses[0].restartCount', patch) != null && jq('.status.containerStatuses[0].restartCount', patch) > 0"

	runTests(t, []Test{
		// OOMKilled
		{map[string]any{"patch": readTestData("patch")}, "jq('.status.containerStatuses[0].lastState.terminated.reason', patch) == 'OOMKilled'", "true"},
		{map[string]any{"patch": readTestData("non-restart-patch")}, "jq('.status.containerStatuses[0].lastState.terminated.reason', patch) == 'OOMKilled'", "false"},

		// PodCrashLooping
		{map[string]any{"patch": readTestData("patch")}, podCrashLoopExpr, "true"},
		{map[string]any{"patch": readTestData("crashloop-patch")}, podCrashLoopExpr, "true"},
		{map[string]any{"patch": readTestData("non-restart-patch")}, podCrashLoopExpr, "false"},

		{map[string]interface{}{"i": person}, "jq('.Address.city_name', i)", "Kathmandu"},
		{map[string]interface{}{"i": persons}, "jq('.[] | .name', i)", "[John Jane Jane Harry]"},
		{map[string]interface{}{"i": unstructure(persons)}, "jq('.[] | .name', i)", "[John Jane Jane Harry]"},
		{map[string]interface{}{"i": persons}, `jq('
			. |
		  group_by(.Address.city_name)  |
			map({"city": .[0].Address.city_name,
				 "sum": map(.age) | add,
				 "count": map(.) | length
			})', i)
			.map(v, "%s=%d".format([v.city, int(v.sum)]))
			.join(" ")`, "Kathmandu=95 Nepal=30"},
	})
}

func TestCelLists(t *testing.T) {
	runTests(t, []Test{
		{nil, "['a','b', 'c'].join(',')", "a,b,c"},
		{nil, "['a', ['b','c'], 'd'].flatten().join(',')", "a,b,c,d"},
		{nil, "['b', 'a', 'c'].sort().join(',')", "a,b,c"},
		{nil, "['b', 'a', 'c'].sort().join(',')", "a,b,c"},
		{nil, "{'a': 1, 'b': 2}.keys().join(',')", "a,b"},

		{nil, "[1,2,3,3,4].uniq().sum()", "10"},
		{nil, "['a', 'a', 'b', 'c'].uniq().join(',')", "a,b,c"},

		{nil, "['h', 'b', 'a'].sort()", "[a b h]"},
		{nil, "[3,2,1].sort()", "[1 2 3]"},
	})
}

func TestCelMath(t *testing.T) {
	runTests(t, []Test{
		{nil, `math.Add([1,2,3,4,5])`, "15"},
		{nil, `math.Sub(5,4)`, "1"},
		{nil, `math.Mul([1, 2, 3, 4])`, "24"},
		{nil, `math.Div(4, 2)`, "2"},
		{nil, `math.Rem(4, 3)`, "1"},
		{nil, `math.Pow(4, 2)`, "16"},
		{nil, `math.Seq([1, 5])`, "[1 2 3 4 5]"},
		{nil, `math.Seq([1, 6, 2])`, "[1 3 5]"},
		{nil, `math.Abs(-1)`, "1"},
		{nil, `math.greatest([1,2,3,4,5])`, "5"},
		{nil, `math.least([1,2,3,4,5])`, "1"},
		{nil, `math.Ceil(5.4)`, "6"},
		{nil, `math.Floor(5.6)`, "5"},
		{nil, `math.Round(5.6)`, "6"},
	})
}

func TestCelMaps(t *testing.T) {
	m := map[string]any{
		"x": map[string]any{
			"a": "b",
			"c": 1,
			"d": true,
			"f": map[string]any{
				"a": "5",
			},
		},
	}

	runTests(t, []Test{
		{nil, "{'a': 1, 'b': 2}.values().sum()", "3"},
		{m, "x.a", "b"},
		{m, "x.c", "1"},
		{m, "x.d", "true"},
		{m, "x.?e", ""},
		{m, "x.?f.?a", "5"},
		{m, "x.?f.?b", ""},
		{nil, "{'a': 'c'}.merge({'b': 'd'}).keys().join(',')", "a,b"},
		{nil, "{'a': '1', 'b': '2', 'c': '3'}.pick(['a', 'c']).keys()", "[a c]"},
		{nil, "{'a': '1', 'b': '2', 'c': '3'}.omit(['b']).keys()", "[a c]"},
		{nil, `{"first": "John", "last": "Doe"}.omit(["first"]).keys()`, "[last]"},
		{map[string]interface{}{"x": map[string]string{
			"a": "1",
			"b": "2",
			"c": "3",
		}}, "x.pick(['a', 'c']).keys()", "[a c]"},
	})

	runTests(t, []Test{
		{
			map[string]any{
				"a": map[string]any{"first": "John"},
				"b": map[string]any{"last": "Doe"},
			},
			`a.merge(b).last`,
			"Doe",
		},
		{
			map[string]any{
				"a": map[string]any{"first": 1},
				"b": map[string]any{"last": 2},
			},
			`a.merge(b).last`,
			"2",
		},
		{
			map[string]any{
				"a": map[string]any{"first": 1},
				"b": map[string]any{"first": 2},
			},
			`a.merge(b).first`,
			"2",
		},
	})
}

func TestCelRandom(t *testing.T) {
	runTests(t, []Test{
		{nil, `random.ASCII(1).size()`, "1"},
		{nil, `random.Alpha(25).size()`, "25"},
		{nil, `random.AlphaNum(32).size()`, "32"},
		{nil, `random.String(4, ['a', 'd']).size()`, "4"},
		{nil, `random.String(4, []).size()`, "4"},
		{nil, `random.Item(['a', 'b', 'c']).size()`, "1"},
		{nil, `random.Number(['12', '12'])`, "12"},
		// {nil, `random.Float([1, 2])`, "1.03"},
	})
}

func TestCelRegex(t *testing.T) {
	runTests(t, []Test{
		{nil, `' asdsa A123 asdsd'.find(r"A\d{3}")`, "A123"},
		{nil, `regexp.Find("[0-9]+","/path/i-213213/")`, "213213"},
		{nil, `regexp.Replace("[0-9]", ".","/path/i-213213/")`, "/path/i-....../"},
		{nil, `"abc 123".find('[0-9]+')`, "123"},
		{nil, `"/path/i-213213/aasd".matches('/path/(.*)/')`, "true"},
		{nil, `"ABC-123 213213 DEF-456 dsadjkl 4234".findAll(r'\w{3}-\d{3}')`, "[ABC-123 DEF-456]"},
	})
}

func TestCelStrings(t *testing.T) {
	tests := []Test{
		// Methods
		{nil, "'KubernetesPod'.abbrev(1, 5)", "Ku..."},
		{nil, "'KubernetesPod'.abbrev(6)", "Kub..."},
		{nil, "'Now is the time for all good men'.abbrev(5, 20)", "...s the time for..."},
		{nil, "'the quick brown fox'.camelCase()", "theQuickBrownFox"},
		{nil, "'the quick brown fox'.charAt(2)", "e"},
		{nil, "'the quick brown fox'.contains('brown')", "true"},
		{nil, "'the quick brown fox'.endsWith('fox')", "true"},
		{nil, "'the quick brown fox'.indent('\t\t\t')", "\t\t\tthe quick brown fox"},
		{nil, `"this is a string: %s\nand an integer: %d".format(["str", 42])`, "this is a string: str\nand an integer: 42"},
		{nil, "'hello world'.indent('==')", "==hello world"},
		{nil, "'hello world'.indent(4, '-')", "----hello world"},
		{nil, "'the quick brown fox'.indexOf('quick')", "4"},
		{nil, "['hello', 'mellow'].join()", "hellomellow"},
		{nil, "'hello mellow'.kebabCase()", "hello-mellow"},
		{nil, "'hello mellow'.kebabCase()", "hello-mellow"},
		{nil, "'hello hello hello'.lastIndexOf('hello')", "12"},
		{nil, "'HeyThERE'.lowerAscii()", "heythere"},
		{nil, "strings.quote('hello')", `"hello"`},
		{nil, "'hello'.quote()", `"hello"`},
		{nil, "'hello'.repeat(2)", `hellohello`},
		{nil, "'hello'.replaceAll('l', 'f')", `heffo`},
		{nil, "'hello'.reverse()", `olleh`},
		{nil, "'hello'.reverse()", `olleh`},
		{nil, `"Hello$World".runeCount()`, `11`},
		{nil, `"rm -rf /home/*".shellQuote()`, `'rm -rf /home/*'`},
		{nil, `"hello".size()`, `5`},
		{nil, `"hello there".slug()`, `hello-there`},
		{map[string]interface{}{"s": "hello world"}, "s.snakeCase()", "hello_world"},
		{map[string]interface{}{"s": "hello world"}, "s.shellQuote()", "'hello world'"},
		// {nil, `"hello".sort()`, `ehllo`},
		{nil, `Sort("hello")`, `ehllo`},
		{map[string]interface{}{"s": "hello world"}, "s.split(' ')", "[hello world]"},
		{map[string]interface{}{"s": "hello world"}, "s.squote()", "'hello world'"},
		{nil, `"hello".startsWith("he")`, "true"},
		{map[string]interface{}{"s": "hello world"}, "s.title()", "Hello World"},
		{map[string]interface{}{"s": "    hello world\t\t\n"}, "s.trim()", "hello world"},
		{map[string]interface{}{"s": "hello world"}, "s.trimSuffix(' world')", "hello"},
		{map[string]interface{}{"s": "hello world"}, "s.slug()", "hello-world"},
		{map[string]interface{}{"s": "testing this line from here"}, "s.wordWrap(2)", "testing\nthis\nline\nfrom\nhere"},
		{map[string]interface{}{"s": "testing this line from here"}, "s.wordWrap(10)", "testing\nthis line\nfrom here"},
		{map[string]interface{}{"s": "Hello$World"}, "s.wordWrap(5)", "Hello$World"},
		{nil, `"Hello Beautiful World".wordWrap(16, '===')`, "Hello Beautiful===World"},
		{nil, `"Hello Beautiful World".wordWrap(25, '')`, "Hello Beautiful World"}, // no need to wrap

		// Functions
		{nil, "HumanSize(123456)", "120.6K"},
		{nil, "Semver('1.2.3').major", "1"},
		{map[string]interface{}{"v": "1.2.3-beta.1+c0ff33"}, "Semver(v).prerelease", "beta.1"},
		{map[string]interface{}{"old": "1.2.3", "new": "1.2.3"}, "SemverCompare(new, old)", "true"},
		{map[string]interface{}{"old": "1.2.3", "new": "1.2.4"}, "SemverCompare(new, old)", "false"},

		// Basic
		{map[string]interface{}{"hello": "world"}, "hello", "world"},
		{map[string]interface{}{"code": 200}, "string(code) + ' is not equal to 500'", "200 is not equal to 500"},
	}

	runTests(t, tests)
}

func TestCelDates(t *testing.T) {
	timestamp, err := time.Parse(time.RFC3339Nano, "2020-01-01T14:30:33.456Z")
	assert.NoError(t, err)
	tests := []Test{
		{map[string]interface{}{"t": timestamp}, "t.getSeconds()", "33"},
		{map[string]interface{}{"t": timestamp}, "string(t)", "2020-01-01T14:30:33.456Z"},

		// Durations
		{map[string]interface{}{"age": 75 * time.Second}, "age", "1m15s"},
		{nil, `HumanDuration(duration("1008h"))`, "6w0d0h"},
		{nil, `Duration("7d").getHours()`, "168"},
		{nil, `duration("1h") > duration("2h")`, "false"},
		{map[string]interface{}{"t": "2020-01-01T00:00:00Z"}, `Age(t) > duration('1h')`, "true"},

		{map[string]interface{}{"t": "2020-01-01T00:00:00Z"}, `Age(t) > Duration('3d')`, "true"},
		{nil, `duration('24h') > Duration('3d')`, "false"},

		// {map[string]interface{}{"code": 200, "sslAge": time.Hour}, `code in [200,201,301] && sslAge > duration('59m')`, "true"},

		{map[string]interface{}{"code": 200, "sslAge": time.Hour}, `sslAge`, "1h0m0s"},
		{map[string]interface{}{"code": 200, "sslAge": time.Hour}, `sslAge < duration('2h')`, "true"},
		{map[string]interface{}{"code": 200, "sslAge": time.Hour}, `code in [200,201,301] && sslAge > duration('59m')`, "true"},
	}

	runTests(t, tests)
}

func TestCelTimestampGetHoursMinutes(t *testing.T) {
	ts, _ := time.Parse(time.RFC3339, "2024-06-15T14:30:45Z")

	runTests(t, []Test{
		// getHours and getMinutes on a time.Time variable
		{map[string]any{"t": ts}, `t.getHours()`, "14"},
		{map[string]any{"t": ts}, `t.getMinutes()`, "30"},

		// combined — check it's within 9–17 and past the half hour
		{map[string]any{"t": ts}, `t.getHours() >= 9 && t.getHours() <= 17`, "true"},
		{map[string]any{"t": ts}, `t.getHours() == 14 && t.getMinutes() == 30`, "true"},

		// with a timezone offset (CEL built-in tz support)
		{map[string]any{"t": ts}, `t.getHours("America/New_York")`, "10"}, // UTC-4 in June
		{map[string]any{"t": ts}, `t.getMinutes("America/New_York")`, "30"},
	})
}

func TestCelTimeInTimeRange(t *testing.T) {
	// various timestamps to test boundary conditions
	ts14_30_45, _ := time.Parse(time.RFC3339, "2024-06-15T14:30:45Z") // 14:30:45 — inside 9–17
	ts09_00_00, _ := time.Parse(time.RFC3339, "2024-06-15T09:00:00Z") // 09:00:00 — start boundary
	ts17_00_00, _ := time.Parse(time.RFC3339, "2024-06-15T17:00:00Z") // 17:00:00 — end boundary
	ts17_00_01, _ := time.Parse(time.RFC3339, "2024-06-15T17:00:01Z") // 17:00:01 — one second past end
	ts08_59_59, _ := time.Parse(time.RFC3339, "2024-06-15T08:59:59Z") // 08:59:59 — one second before start
	ts09_30_00, _ := time.Parse(time.RFC3339, "2024-06-15T09:30:00Z") // 09:30:00 — inside with HH:MM:SS range

	runTests(t, []Test{
		// time.Time input, HH:MM boundaries
		{map[string]any{"t": ts14_30_45}, `time.InTimeRange(t, "09:00", "17:00")`, "true"},
		{map[string]any{"t": ts09_00_00}, `time.InTimeRange(t, "09:00", "17:00")`, "true"},  // start boundary
		{map[string]any{"t": ts17_00_00}, `time.InTimeRange(t, "09:00", "17:00")`, "true"},  // end boundary
		{map[string]any{"t": ts17_00_01}, `time.InTimeRange(t, "09:00", "17:00")`, "false"}, // one second past end
		{map[string]any{"t": ts08_59_59}, `time.InTimeRange(t, "09:00", "17:00")`, "false"}, // one second before start

		// RFC3339 string input, HH:MM boundaries
		{nil, `time.InTimeRange("2024-06-15T14:30:00Z", "09:00", "17:00")`, "true"},
		{nil, `time.InTimeRange("2024-06-15T08:59:59Z", "09:00", "17:00")`, "false"},
		{nil, `time.InTimeRange("2024-06-15T17:00:01Z", "09:00", "17:00")`, "false"},

		// HH:MM:SS boundaries (seconds precision)
		{map[string]any{"t": ts09_30_00}, `time.InTimeRange(t, "09:30:00", "17:30:00")`, "true"},
		{nil, `time.InTimeRange("2024-06-15T09:29:59Z", "09:30:00", "17:30:00")`, "false"}, // one second before HH:MM:SS start
		{nil, `time.InTimeRange("2024-06-15T17:30:00Z", "09:30:00", "17:30:00")`, "true"},  // exact HH:MM:SS end boundary
		{nil, `time.InTimeRange("2024-06-15T17:30:01Z", "09:30:00", "17:30:00")`, "false"}, // one second past HH:MM:SS end
	})

}

func TestCelParseDateTime(t *testing.T) {
	tests := []Test{
		// RFC3339 format
		{nil, `time.ParseDateTime("2024-01-15T10:30:00Z").getHours()`, "10"},
		{nil, `time.ParseDateTime("2024-01-15T10:30:00Z").getMinutes()`, "30"},
		{nil, `time.ParseDateTime("2026-02-03T08:07:09.537").getMinutes()`, "7"},
		{nil, `time.ParseDateTime("2024-01-15 10:30:00").getMinutes()`, "30"},

		// RFC3339 with milliseconds
		{nil, `time.ParseDateTime("2024-01-15T10:30:00.123Z").getHours()`, "10"},
		{nil, `time.ParseDateTime("2024-01-15T10:30:00.123456Z").getMinutes()`, "30"},
		{nil, `time.ParseDateTime("2024-01-15T10:30:00.123456789Z").getSeconds()`, "0"},

		// RFC3339 without timezone
		{nil, `time.ParseDateTime("2024-01-15T10:30:00").getHours()`, "10"},

		// RFC3339 without timezone but with milliseconds
		{nil, `time.ParseDateTime("2024-01-15T10:30:45.123").getSeconds()`, "45"},
		{nil, `time.ParseDateTime("2024-01-15T10:30:45.123456").getSeconds()`, "45"},

		// ISO date format
		{nil, `time.ParseDateTime("2024-01-15").getFullYear()`, "2024"},

		// Date with time (common log format)
		{nil, `time.ParseDateTime("2024-01-15 10:30:00").getHours()`, "10"},

		// Date with time and milliseconds
		{nil, `time.ParseDateTime("2024-01-15 10:30:45.123").getSeconds()`, "45"},
		{nil, `time.ParseDateTime("2024-01-15 10:30:45.123456789").getSeconds()`, "45"},

		// Unix timestamp (seconds)
		{nil, `time.ParseDateTime("1705315800").getFullYear()`, "2024"},

		// Unix timestamp (milliseconds)
		{nil, `time.ParseDateTime("1705315800000").getFullYear()`, "2024"},

		// Empty string returns null
		{nil, `time.ParseDateTime("") == null`, "true"},
	}

	runTests(t, tests)
}

func TestCelVariadic(t *testing.T) {
	testData := []struct {
		Input  string
		Output any
	}{
		{Input: `math.Add([1,2,3,4,5])`, Output: int64(15)},
		{Input: `math.Mul([1,2,3,4,5])`, Output: int64(120)},
	}

	for i, td := range testData {
		executeTemplate(t, i, td.Input, td.Output, nil, false)
	}
}

func TestCelSliceReturn(t *testing.T) {
	testData := []struct {
		Input  string
		Output any
	}{
		{Input: `"open-source".split("-")`, Output: []string{"open", "source"}},
	}

	for i, td := range testData {
		executeTemplate(t, i, td.Input, td.Output, nil, false)
	}
}

func TestCelK8sResources(t *testing.T) {
	runTests(t, []Test{
		{map[string]interface{}{"healthySvc": kubernetes.GetUnstructuredMap(kubernetes.TestHealthySvc)}, "k8s.isHealthy(healthySvc)", "true"},
		{map[string]interface{}{"healthySvc": kubernetes.GetUnstructuredMap(kubernetes.TestHealthySvc)}, "k8s.isReady(healthySvc)", "true"},
		{map[string]interface{}{"healthySvc": kubernetes.GetUnstructuredMap(kubernetes.TestLuaStatus)}, "k8s.getStatus(healthySvc)", ": found less than two generators, Merge requires two or more"},
		{map[string]interface{}{"healthySvc": kubernetes.GetUnstructuredMap(kubernetes.TestHealthySvc)}, "k8s.getHealth(healthySvc).health", "healthy"},
	})
}

func TestCelK8s(t *testing.T) {
	testData := []struct {
		Input       string
		Output      any
		jsonCompare bool
	}{
		{Input: `k8s.getHealth(healthy_obj).health`, Output: "healthy"},
		{Input: `k8s.isHealthy(healthy_obj)`, Output: true},
		{Input: `k8s.isHealthy(unhealthy_obj)`, Output: false},
		{Input: `k8s.getHealth(healthy_obj).status`, Output: "Running"},
		{Input: `k8s.getHealth(unhealthy_obj).message`, Output: "ContainersNotReady containers with unready status: [main], Back-off 40s restarting failed container=main pod=my-pod_argocd(63674389-f613-11e8-a057-fe5f49266390)"},
		{Input: `k8s.getHealth(unhealthy_obj).ok`, Output: false},
		{Input: `k8s.getHealth(healthy_obj).message`, Output: ""},
		{Input: `k8s.is_healthy(healthy_obj)`, Output: true},
		{Input: `dyn(obj_list).all(i, k8s.isHealthy(i))`, Output: false},
		{Input: `dyn(unstructured_list).all(i, k8s.isHealthy(i))`, Output: false},
		{Input: `k8s.isHealthy(unhealthy_obj)`, Output: false},
		{Input: `k8s.neat(service_raw)`, Output: kubernetes.TestServiceNeat, jsonCompare: true},
		{Input: `k8s.neat(pod_raw)`, Output: kubernetes.TestPodNeat, jsonCompare: true},
		{Input: `k8s.neat(pod_raw_obj.Object)`, Output: kubernetes.TestPodNeat, jsonCompare: true},
		{Input: `k8s.neat(pv_raw, 'yaml')`, Output: kubernetes.TestPVYAMLRaw},
	}

	var podRaw unstructured.Unstructured
	if err := json.Unmarshal([]byte(kubernetes.TestPodRaw), &podRaw.Object); err != nil {
		t.Fatal(err)
	}

	environment := map[string]any{
		"healthy_obj":       kubernetes.TestHealthySvc,
		"unhealthy_obj":     kubernetes.TestUnhealthy,
		"obj_list":          []string{kubernetes.TestHealthySvc, kubernetes.TestUnhealthy},
		"unstructured_list": kubernetes.TestUnstructuredList,
		"service_raw":       kubernetes.TestServiceRaw,
		"pod_raw":           kubernetes.TestPodRaw,
		"pod_raw_obj":       podRaw,
		"pv_raw":            kubernetes.TestPVJsonRaw,
	}

	for i, td := range testData {
		executeTemplate(t, i, td.Input, td.Output, environment, td.jsonCompare)
	}
}

func TestCelK8sCPUResourceUnits(t *testing.T) {
	testData := []struct {
		Input  string
		Output any
	}{
		{Input: `k8s.cpuAsMillicores("10m")`, Output: int64(10)},
		{Input: `k8s.cpuAsMillicores("100m")`, Output: int64(100)},
		{Input: `k8s.cpuAsMillicores("1000m")`, Output: int64(1000)},
		{Input: `k8s.cpuAsMillicores("15n")`, Output: int64(0)},
		{Input: `k8s.cpuAsMillicores("150n")`, Output: int64(0)},
		{Input: `k8s.cpuAsMillicores("15000000n")`, Output: int64(15)},
		{Input: `k8s.cpuAsMillicores("150000000n")`, Output: int64(150)},
		{Input: `k8s.cpuAsMillicores("0.5")`, Output: int64(500)},
		{Input: `k8s.cpuAsMillicores("1")`, Output: int64(1000)},
		{Input: `k8s.cpuAsMillicores("1.5")`, Output: int64(1500)},
		{Input: `k8s.cpuAsMillicores("1.234")`, Output: int64(1234)},
		{Input: `k8s.cpuAsMillicores("5")`, Output: int64(5000)},
	}

	for i, td := range testData {
		executeTemplate(t, i, td.Input, td.Output, nil, false)
	}
}

func TestCelK8sMemoryResourceUnits(t *testing.T) {
	testData := []struct {
		Input  string
		Output any
	}{
		{Input: `k8s.memoryAsBytes("10Ki")`, Output: int64(10240)},
		{Input: `k8s.memoryAsBytes("100Ki")`, Output: int64(102400)},
		{Input: `k8s.memoryAsBytes("1000Ki")`, Output: int64(1024000)},
		{Input: `k8s.memoryAsBytes("50Mi")`, Output: int64(52428800)},
		{Input: `k8s.memoryAsBytes("500Mi")`, Output: int64(524288000)},
		{Input: `k8s.memoryAsBytes("512Mi")`, Output: int64(536870912)},
		{Input: `k8s.memoryAsBytes("1Gi")`, Output: int64(1073741824)},
		{Input: `k8s.memoryAsBytes("1.234Gi")`, Output: int64(1324997410)},
		{Input: `k8s.memoryAsBytes("5Gi")`, Output: int64(5368709120)},
		{Input: `k8s.memoryAsBytes("10ki")`, Output: int64(10240)},
		{Input: `k8s.memoryAsBytes("100ki")`, Output: int64(102400)},
		{Input: `k8s.memoryAsBytes("1000ki")`, Output: int64(1024000)},
		{Input: `k8s.memoryAsBytes("50mi")`, Output: int64(52428800)},
		{Input: `k8s.memoryAsBytes("500mi")`, Output: int64(524288000)},
		{Input: `k8s.memoryAsBytes("512mi")`, Output: int64(536870912)},
		{Input: `k8s.memoryAsBytes("1gi")`, Output: int64(1073741824)},
		{Input: `k8s.memoryAsBytes("1.234gi")`, Output: int64(1324997410)},
		{Input: `k8s.memoryAsBytes("5gi")`, Output: int64(5368709120)},
	}

	for i, td := range testData {
		executeTemplate(t, i, td.Input, td.Output, nil, false)
	}
}

func TestCelFirstLast(t *testing.T) {
	runTests(t, []Test{
		// list member
		{nil, `[1, 2, 3].first()`, "1"},
		{nil, `[1, 2, 3].last()`, "3"},
		// empty list → null
		{nil, `[].first()`, ""},
		{nil, `[].last()`, ""},
		// map member (sorted key: "a" < "b")
		{nil, `{"b": 2, "a": 1}.first()`, "1"},
		{nil, `{"b": 2, "a": 1}.last()`, "2"},
		// empty map → null
		{nil, `{}.first()`, ""},
		// standalone function
		{nil, `first([1, 2, 3])`, "1"},
		{nil, `last([1, 2, 3])`, "3"},
		// nil-safe: missing variable → null
		{map[string]any{"x": nil}, `x.first()`, ""},
		{map[string]any{"x": nil}, `x.last()`, ""},
		// env variable list
		{map[string]any{"a": []any{"x", "y", "z"}}, `a.first()`, "x"},
		{map[string]any{"a": []any{"x", "y", "z"}}, `a.last()`, "z"},
	})
}

func TestCelCoalesce(t *testing.T) {
	runTests(t, []Test{
		// plain null / empty string fallback
		{nil, `coalesce(null, "b")`, "b"},
		{nil, `coalesce("", "b")`, "b"},
		// all empty returns null → rendered as empty string by RunTemplate
		{nil, `coalesce(null, null)`, ""},
		// zero is a valid (non-empty) value
		{nil, `coalesce(null, 0)`, "0"},
		// optional.none() is skipped
		{nil, `coalesce(optional.none(), "y")`, "y"},
		// optional.of("") is also empty → skip
		{nil, `coalesce(optional.of(""), "y")`, "y"},
		// optional.of("z") unwraps to "z"
		{nil, `coalesce(optional.of("z"), "y")`, "z"},
		// env variable that is null falls through to default
		{map[string]any{"a": nil}, `coalesce(a, "default")`, "default"},
		// multi-arg chain: first two empty, last wins
		{map[string]any{"a": "", "b": nil}, `coalesce(a, b, "last")`, "last"},
		// first non-empty wins
		{map[string]any{"a": "first"}, `coalesce(a, "second")`, "first"},
	})
}

func TestMatchLabel(t *testing.T) {
	config := map[string]any{
		"labels": map[string]string{
			"environment": "production",
			"region":      "us-east-1",
		},
		"tags": map[string]string{
			"cluster": "aws-prod",
		},
	}

	runTests(t, []Test{
		{map[string]any{"config": config}, "matchLabel(config.labels, 'region', 'us-*')", "true"},
		{map[string]any{"config": config}, "config.labels.region ==  'us-east-1'", "true"},
		{map[string]any{"config": config}, "config.labels.zone ==  'us-east-1a'", "false"},

		{map[string]any{"config": config}, "matchLabel(config.labels, 'region', 'eu-*')", "false"},
		{map[string]any{"config": config}, "matchLabel(config.labels, 'environment', 'production')", "true"},
		{map[string]any{"config": config}, "matchLabel(config.tags, 'cluster', 'aws-*')", "true"},
		{map[string]any{"config": config}, "matchLabel(config.tags, 'cluster', '*-prod')", "true"},
		{map[string]any{"config": config}, "matchLabel(config.tags, 'cluster', '!aws-prod')", "false"},
		{map[string]any{"config": config}, "matchLabel(config.tags, 'cluster', '!aws-demo')", "true"},
		{map[string]any{"config": config}, "matchLabel(config.tags, 'nonExistingKey', 'aws-demo')", "false"},
		{map[string]any{"config": config}, "matchLabel(config.tags, 'nonExistingKey', '!aws-demo')", "true"},
		{map[string]any{"config": config}, "matchLabel(config.tags, 'nonExistingKey', '!*')", "true"},
	})
}

func TestCelYAML(t *testing.T) {
	person := Person{
		Name:    "Aditya",
		Address: &Address{City: "Kathmandu"},
	}
	runTests(t, []Test{
		{nil, "YAML('name: John\n').name", "John"},
		{nil, "YAMLArray('- name\n')[0]", "name"},
		{nil, `toYAML(['name', 'John'])`, "- name\n- John\n"},
		{map[string]any{"person": person}, `toYAML(person)`, "Address:\n  city_name: Kathmandu\nname: Aditya\n"},
		{nil, `toYAML({'name': 'John'})`, "name: John\n"},
	})
}

func TestCelTOML(t *testing.T) {
	person := Person{
		Name: "Aditya",
	}

	runTests(t, []Test{
		{nil, "TOML('name = \"John\"').name", "John"},
		{map[string]any{"person": person}, `toTOML(person)`, "name = \"Aditya\"\n"},
	})
}

func TestCelUUID(t *testing.T) {
	runTests(t, []Test{
		{nil, "uuid.Nil()", "00000000-0000-0000-0000-000000000000"},
		{nil, "uuid.V1() != uuid.Nil()", "true"},
		{nil, "uuid.V4() != uuid.Nil()", "true"},
		{nil, "uuid.IsValid('2a42e576-c308-4db9-8525-0513af307586')", "true"},
		{nil, "string(uuid.Parse('2a42e576-c308-4db9-8525-0513af307586'))", "2a42e576-c308-4db9-8525-0513af307586"},
	})

	// Test HashUUID for idempotency
	expr1 := `uuid.HashUUID(['test'])`
	out1, err := gomplate.RunTemplate(nil, gomplate.Template{
		Expression: expr1,
	})
	assert.NoError(t, err)
	assert.NotEmpty(t, out1)

	out2, err := gomplate.RunTemplate(nil, gomplate.Template{
		Expression: expr1,
	})
	assert.NoError(t, err)
	assert.Equal(t, out1, out2, "Same input should produce same UUID")

	// Test with different input
	expr2 := `uuid.HashUUID(['different'])`
	out3, err := gomplate.RunTemplate(nil, gomplate.Template{
		Expression: expr2,
	})
	assert.NoError(t, err)
	assert.NotEqual(t, out1, out3, "Different input should produce different UUID")

	// Test with multiple arguments
	expr3 := `uuid.HashUUID(['arg1', 'arg2'])`
	out4, err := gomplate.RunTemplate(nil, gomplate.Template{
		Expression: expr3,
	})
	assert.NoError(t, err)
	assert.NotEmpty(t, out4)

	out5, err := gomplate.RunTemplate(nil, gomplate.Template{
		Expression: expr3,
	})
	assert.NoError(t, err)
	assert.Equal(t, out4, out5, "Same multiple arguments should produce same UUID")
}

func TestCelNet(t *testing.T) {
	runTests(t, []Test{
		{nil, `net.ContainsCIDR("10.0.0.0/8", "10.1.2.3")`, "true"},
		{nil, `net.ContainsCIDR("10.0.0.0/8", "192.168.1.1")`, "false"},
		{nil, `net.ContainsCIDR("bad-cidr", "10.0.0.1")`, "false"},
		{nil, `net.ContainsCIDR("10.0.0.0/8", "not-an-ip")`, "false"},
		{nil, `net.IsValidIP("10.0.0.1")`, "true"},
		{nil, `net.IsValidIP("::1")`, "true"},
		{nil, `net.IsValidIP("not-an-ip")`, "false"},
	})
}

func TestDebug(t *testing.T) {
	runTests(t, []Test{
		{map[string]any{"x": "hello"}, `debug(x)`, "hello"},
		{map[string]any{"x": 42}, `debug("label", x)`, "42"},
		{map[string]any{"x": "hello"}, `debug(x) + " world"`, "hello world"},
	})
}

func TestNilSafe(t *testing.T) {
	runTests(t, []Test{
		// Missing map key → null → empty string
		{map[string]any{"x": map[string]any{"a": 1}}, "x.missing", ""},
		// Zero-value arithmetic: null + 1 → 0 + 1 → "1"
		{map[string]any{"x": map[string]any{"a": 1}}, "x.missing + 1", "1"},
		// Zero-value equality
		{map[string]any{"x": map[string]any{"a": 1}}, "x.missing == 0", "true"},
		{map[string]any{"x": map[string]any{"a": "b"}}, `x.missing == ""`, "true"},
		{map[string]any{"x": map[string]any{"a": 1}}, "x.missing != 1", "true"},
		{map[string]any{"x": map[string]any{"a": true}}, "x.missing == false", "true"},
		// Zero-value comparisons
		{map[string]any{"x": map[string]any{"a": 1}}, "x.missing > 0", "false"},
		{map[string]any{"x": map[string]any{"a": 1}}, "x.missing < 1", "true"},
		// Chained null access: x.a is nil → x.a.b.c → null → ""
		{map[string]any{"x": map[string]any{"a": nil}}, "x.a.b.c", ""},
		// Null string concatenation: null + " world" → "" + " world"
		{map[string]any{"x": map[string]any{"a": nil}}, `x.a + " world"`, " world"},
		// matchLabel on missing labels key: null arg → null → ""
		{map[string]any{"config": map[string]any{}}, "matchLabel(config.labels, 'k', 'v')", ""},
	})
}

// A non-strict expression declares each top-level identifier the environment does not
// hold, so it reads as null through the nil-safe library instead of failing the check.
func TestNilSafeUndeclaredRoot(t *testing.T) {
	present := map[string]any{"other": int64(1)}
	tests := []struct {
		expression string
		env        map[string]any
		want       any
	}{
		{"x", present, nil},
		{"x.y.z", present, nil},
		{"x == null", present, true},
		{"x.y + 1", present, int64(1)},
		// `!` is not one of the zero-value operators, so it propagates null exactly as it
		// does for a declared null root; `!= true` is the boolean form of the same check.
		{"!records.truncated", present, nil},
		{"!records.truncated", map[string]any{"records": nil}, nil},
		{"records.truncated != true", present, true},
		{"[1, 2].map(i, i + other)", present, []any{int64(2), int64(3)}},
		{"[1, 2].exists(n, n == other + y)", present, true},
		{"type(1) == int", present, true},
		{`strings.quote("q") + string(size([x]))`, present, `"q"1`},
	}
	for _, tc := range tests {
		t.Run(tc.expression, func(t *testing.T) {
			out, err := gomplate.RunExpression(tc.env, gomplate.Template{Expression: tc.expression})
			assert.NoError(t, err)
			assert.EqualValues(t, tc.want, out)
		})
	}
}

func TestNilSafeUndeclaredRootStrict(t *testing.T) {
	_, err := gomplate.RunExpression(map[string]any{}, gomplate.Template{Expression: "records.truncated", Strict: true})
	assert.ErrorContains(t, err, "undeclared reference to 'records'")
}

func TestNilSafeUndeclaredRootHas(t *testing.T) {
	out, err := gomplate.RunExpression(map[string]any{}, gomplate.Template{Expression: "has(x.y)"})
	assert.NoError(t, err)
	assert.Nil(t, out)
}

// The program compiled while x was missing must still read x once a later call holds it,
// including when the caller shares one program across both calls through CacheKey.
func TestNilSafeUndeclaredRootCache(t *testing.T) {
	for _, cacheKey := range []string{"", "undeclared-root-cache"} {
		template := gomplate.Template{Expression: "x.y", CacheKey: cacheKey}
		missing, err := gomplate.RunExpression(map[string]any{}, template)
		assert.NoError(t, err)
		assert.Nil(t, missing)
		present, err := gomplate.RunExpression(map[string]any{"x": map[string]any{"y": "real"}}, template)
		assert.NoError(t, err)
		assert.Equal(t, "real", present)
	}
}

// CompileEnvOptions declares the same missing roots RunExpression does, and only the free
// ones: never a comprehension variable, a function, a namespace or a type.
func TestCompileEnvOptionsDeclaresUndeclaredRoots(t *testing.T) {
	expression := `[[1].map(i, i + a), [b].filter(v, v == 1), strings.quote("q"), size(c.d), type(e) == int]`
	env, err := cel.NewEnv(gomplate.CompileEnvOptions(map[string]any{"a": 1}, gomplate.Template{Expression: expression})...)
	assert.NoError(t, err)
	_, issues := env.Compile(expression)
	assert.NoError(t, issues.Err())
	candidates := map[string]bool{"a": true, "b": true, "c": true, "e": true, "i": true, "v": true, "strings": true, "size": true, "int": true}
	var declared []string
	for _, variable := range env.Variables() {
		if candidates[variable.Name()] && variable.Type().Kind() == cel.DynKind {
			declared = append(declared, variable.Name())
		}
	}
	assert.ElementsMatch(t, []string{"a", "b", "c", "e"}, declared)

	strict, err := cel.NewEnv(gomplate.CompileEnvOptions(map[string]any{"a": 1}, gomplate.Template{Expression: expression, Strict: true})...)
	assert.NoError(t, err)
	_, issues = strict.Compile(expression)
	assert.ErrorContains(t, issues.Err(), "undeclared reference to 'b'")
}
