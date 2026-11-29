package tests

import (
	"fmt"
	"os"
	"testing"
	"time"

	_ "github.com/robertkrimen/otto/underscore"
	"github.com/stretchr/testify/assert"

	"github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/js"
	"github.com/flanksource/gomplate/v4/kubernetes"
)

func init() {
	gomplate.Register(kubernetes.Extension(), js.Extension())
}

func TestGomplateFunctions(t *testing.T) {
	funcs := map[string]any{
		"fn": func() any {
			return map[string]any{
				"a": "b",
				"c": 1,
			}
		},
		"fn1": func() any {
			return "c"
		},
	}

	out, err := gomplate.RunTemplate(map[string]any{
		"hello": "hi",
	}, gomplate.Template{
		Template:  "{{.hello}} {{fn1}}",
		Functions: funcs,
	})

	assert.ErrorIs(t, nil, err)
	assert.Equal(t, "hi c", out)
}

func TestDelimeters(t *testing.T) {
	tests := []struct {
		env      map[string]any
		template string
		out      string
	}{
		{map[string]any{"hello": "world"}, "[[ .hello ]]", "world"},
		{map[string]any{"hello": "world"}, "$(.hello)", "$(.hello)"},
	}

	for _, tt := range tests {
		out, err := gomplate.RunTemplate(tt.env, gomplate.Template{
			Template:   tt.template,
			RightDelim: "]]",
			LeftDelim:  "[[",
		})
		assert.NoError(t, err)
		assert.Equal(t, tt.out, out)
	}
}

func TestGomplate(t *testing.T) {
	tests := []struct {
		env      map[string]any
		template string
		out      string
	}{
		{map[string]any{"hello": "world"}, "{{ .hello }}", "world"},
		{map[string]any{"hello": "hello world ?"}, "{{ .hello | urlencode }}", `hello+world+%3F`},
		{map[string]any{"hello": "hello+world+%3F"}, "{{ .hello | urldecode }}", `hello world ?`},
		{map[string]any{"age": 75 * time.Second}, "{{ .age | humanDuration  }}", "1m15s"},
		{map[string]any{"delay": "30d"}, `{{ ((time.Now).Add (time.ParseDuration .delay)).Format "Monday, 2 January 2006" }}`, time.Now().Add(30 * 24 * time.Hour).Format("Monday, 2 January 2006")},
		{map[string]any{"healthySvc": kubernetes.GetUnstructured(kubernetes.TestHealthyCertificate)}, "{{(.healthySvc | isHealthy)}}", "true"},
		{map[string]any{"healthySvc": kubernetes.GetUnstructured(kubernetes.TestHealthyCertificate)}, "{{(.healthySvc | isReady)}}", "true"},
		{map[string]any{"healthySvc": kubernetes.GetUnstructured(kubernetes.TestDegradedCertificate)}, "{{(.healthySvc | isHealthy)}}", "false"},
		{map[string]any{"healthySvc": kubernetes.GetUnstructured(kubernetes.TestHealthySvc)}, "{{ (.healthySvc | isHealthy) }}", "true"},
		{map[string]any{"healthySvc": kubernetes.GetUnstructured(kubernetes.TestLuaStatus)}, "{{ (.healthySvc | getStatus) }}", ": found less than two generators, Merge requires two or more"},
		{map[string]any{"healthySvc": kubernetes.GetUnstructured(kubernetes.TestHealthySvc)}, "{{ (.healthySvc | getHealth).Health  }}", "healthy"},
		{map[string]any{"size": 123456}, "{{ .size | humanSize }}", "120.6K"},
		{map[string]any{"v": "1.2.3-beta.1+c0ff33"}, "{{  (.v | semver).Prerelease  }}", "beta.1"},
		{map[string]any{"old": "1.2.3", "new": "1.2.3"}, "{{  .old | semverCompare .new }}", "true"},
		{map[string]any{"old": "1.2.3", "new": "1.2.4"}, "{{  .old | semverCompare .new }}", "false"},

		{map[string]any{"i": person}, `{{ .i | jsonpath "$.addresses[-1:].city_name" }}`, "New York"},
		{map[string]any{"i": person}, `{{ .i | jmespath "addresses[*].city_name | [0]"}}`, "Kathmandu"},
		{map[string]any{"i": person}, `{{ .i | jmespath "length(addresses)"}}`, "3"},

		{map[string]any{"kv": "a=b,c=d"}, "{{ (.kv | keyValToMap).a }}", "b"},
		{inline, `{{.Name}}`, "Jane Doe"},
		{inline, `{{ (.Data |  base64.Decode | json).name }}`, "John Doe"},
		{inline, `{{ (.Data |  base64.Decode ) | jq ".addresses[0].city_name" }}`, "Kathmandu"},
		{inline, `{{ $city := (.Data |  base64.Decode ) | jq ".addresses[0].city_name" }}
			{{ $city | strings.ToLower }}
		`, "kathmandu"},
		// {inline, `{{ (.Data |  base64.Decode | json) | jsonPath ".name" }}`, "John Doe"},
		{structEnv, `{{.results.name}} {{.results.Address.city_name}}`, "Aditya Kathmandu"},
		{
			map[string]any{"results": junitEnv},
			`{{.results.passed}}{{ range $r := .results.suites}}{{$r.name}} ✅ {{$r.passed}} ❌ {{$r.failed}} in 🕑 {{$r.duration}}{{end}}`,
			"1hi ✅ 0 ❌ 2 in 🕑 0",
		},
		{
			map[string]any{
				"results": SQLDetails{
					Rows: []map[string]any{{"name": "apm-hub"}, {"name": "config-db"}},
				},
			},
			`{{range $r := .results.rows }}{{range $x, $y := $r }}{{ $y }}{{end}}{{end}}`, "apm-hubconfig-db"},
	}

	for _, tc := range tests {
		t.Run(tc.template, func(t *testing.T) {
			out, err := gomplate.RunTemplate(tc.env, gomplate.Template{
				Template: tc.template,
			})
			assert.ErrorIs(t, err, nil)
			assert.Equal(t, tc.out, out)
		})
	}
}

func TestHashUUID(t *testing.T) {
	// Test that HashUUID returns the same UUID for the same input
	template := `{{ uuid.HashUUID "test" }}`

	out1, err := gomplate.RunTemplate(map[string]any{}, gomplate.Template{
		Template: template,
	})
	assert.NoError(t, err)
	assert.NotEmpty(t, out1)

	out2, err := gomplate.RunTemplate(map[string]any{}, gomplate.Template{
		Template: template,
	})
	assert.NoError(t, err)
	assert.Equal(t, out1, out2, "Same input should produce same UUID")

	// Test with different input produces different UUID
	template2 := `{{ uuid.HashUUID "different" }}`
	out3, err := gomplate.RunTemplate(map[string]any{}, gomplate.Template{
		Template: template2,
	})
	assert.NoError(t, err)
	assert.NotEqual(t, out1, out3, "Different input should produce different UUID")

	// Test with multiple arguments
	template3 := `{{ uuid.HashUUID "arg1" "arg2" }}`
	out4, err := gomplate.RunTemplate(map[string]any{}, gomplate.Template{
		Template: template3,
	})
	assert.NoError(t, err)
	assert.NotEmpty(t, out4)

	out5, err := gomplate.RunTemplate(map[string]any{}, gomplate.Template{
		Template: template3,
	})
	assert.NoError(t, err)
	assert.Equal(t, out4, out5, "Same multiple arguments should produce same UUID")
}

func TestGomplateHeaders(t *testing.T) {
	tests := []struct {
		env       map[string]any
		template  string
		out       string
		expectErr bool
	}{
		{map[string]any{"name": "world"}, readFile(t, "testdata/gotemplate/template-multiple-headers.yaml"), readFile(t, "testdata/gotemplate/expected/template-multiple-headers.yaml"), false},
		{map[string]any{"name": "world"}, readFile(t, "testdata/gotemplate/template-header.txt"), "Hello, world", false},
		{map[string]any{"name": "world"}, readFile(t, "testdata/gotemplate/bad-template-header.txt"), "", true},
		{map[string]any{"name": "world"}, readFile(t, "testdata/gotemplate/template-header-override.txt"), "Hello, world. This ${should} not be {{touched}}", false},
	}

	for i, tc := range tests {
		t.Run(fmt.Sprintf("%d", i+1), func(t *testing.T) {
			out, err := gomplate.RunTemplate(tc.env, gomplate.Template{
				Template: tc.template,
			})
			if tc.expectErr {
				assert.Error(t, err)
			} else {
				assert.ErrorIs(t, err, nil)
				assert.Equal(t, tc.out, out)
			}
		})
	}
}

func TestParseDateTimeTemplate(t *testing.T) {
	tests := []struct {
		template string
		out      string
	}{
		// RFC3339 format
		{`{{ (parseDateTime "2024-01-15T10:30:00Z").Format "15:04" }}`, "10:30"},
		// RFC3339 with milliseconds
		{`{{ (parseDateTime "2024-01-15T10:30:00.123Z").Format "15:04:05" }}`, "10:30:00"},
		// RFC3339Nano
		{`{{ (parseDateTime "2024-01-15T10:30:00.123456789Z").Format "2006-01-02" }}`, "2024-01-15"},
		// ISO date only
		{`{{ (parseDateTime "2024-01-15").Format "2006-01-02" }}`, "2024-01-15"},
		// DateTime with space separator
		{`{{ (parseDateTime "2024-01-15 10:30:00").Format "15:04:05" }}`, "10:30:00"},
		// DateTime with space and milliseconds
		{`{{ (parseDateTime "2024-01-15 10:30:45.123").Format "15:04:05" }}`, "10:30:45"},
		// Unix timestamp (seconds)
		{`{{ (parseDateTime "1705315800").Format "2006" }}`, "2024"},
		// Unix timestamp (milliseconds)
		{`{{ (parseDateTime "1705315800000").Format "2006" }}`, "2024"},
	}

	for _, tc := range tests {
		t.Run(tc.template, func(t *testing.T) {
			out, err := gomplate.RunTemplate(nil, gomplate.Template{
				Template: tc.template,
			})
			assert.NoError(t, err)
			assert.Equal(t, tc.out, out)
		})
	}
}

func TestInBusinessHourTemplate(t *testing.T) {
	loadTestProperties(t)

	tests := []struct {
		timeStr string
		out     string
	}{
		{"2024-01-02T10:00:00Z", "true"},  // 2 January 2024, Tuesday
		{"2024-01-02 10:00:00", "true"},   // DateTime format (no timezone)
		{"2024-01-02T20:00:00Z", "false"}, // 2 January 2024, Tuesday
		{"2025-01-05T10:00:00Z", "false"}, // 5 January 2025, Sunday
	}

	for _, tc := range tests {
		template := fmt.Sprintf(`{{ in_business_hours %q }}`, tc.timeStr)
		out, err := gomplate.RunTemplate(nil, gomplate.Template{
			Template: template,
		})
		assert.NoError(t, err)
		assert.Equal(t, tc.out, out)
	}
}

func readFile(t *testing.T, filename string) string {
	t.Helper()
	data, err := os.ReadFile(filename)
	assert.ErrorIs(t, err, nil)
	return string(data)
}
