package gomplate

// Run:
//   gavel test . -- -run=^$ -bench=BenchmarkCelScriptLoop -benchmem

import (
	"testing"
)

// BenchmarkCelScriptLoop compares a cached CEL Script loop against the equivalent
// filter/map/sum macros. The script pays for its state record, one map per iteration.
func BenchmarkCelScriptLoop(b *testing.B) {
	values := make([]any, 100)
	for i := range values {
		values[i] = map[string]any{"count": i, "enabled": i%3 != 0}
	}
	env := map[string]any{"items": values}
	cases := map[string]string{
		"script": "let t = 0\nfor i in items {\n  if i.enabled { t += i.count }\n}\nt",
		"macros": "items.filter(i, i.enabled).map(i, i.count).sum()",
	}
	for name, expression := range cases {
		b.Run(name, func(b *testing.B) {
			template := Template{Expression: expression}
			if _, err := RunExpression(env, template); err != nil {
				b.Fatal(err)
			}
			b.ReportAllocs()
			for b.Loop() {
				if _, err := RunExpression(env, template); err != nil {
					b.Fatal(err)
				}
			}
		})
	}
}
