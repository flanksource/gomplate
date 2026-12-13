package celscript_test

import (
	"strconv"
	"testing"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/ext"

	"github.com/flanksource/gomplate/v4/celscript"
)

const buildCollections = "let xs = []\nlet m = {}\nfor i in lists.range(n) {\n  xs += [i]\n  m[string(i)] = i\n}\n[size(xs), size(m)]"

// BenchmarkBuildCollections shows that appending to a list and setting a map key in a loop is
// linear: ns/op should grow about tenfold from n=1000 to n=10000, not a hundredfold.
func BenchmarkBuildCollections(b *testing.B) {
	prog, err := celscript.Transpile(buildCollections, []string{"n"})
	if err != nil {
		b.Fatal(err)
	}
	env, err := cel.NewEnv(celscript.Library(), ext.Lists(), ext.Strings(), cel.Variable("n", cel.DynType))
	if err != nil {
		b.Fatal(err)
	}
	env, ast, err := prog.Compile(env)
	if err != nil {
		b.Fatal(err)
	}
	program, err := env.Program(ast)
	if err != nil {
		b.Fatal(err)
	}
	for _, n := range []int{1000, 10000} {
		b.Run("n="+strconv.Itoa(n), func(b *testing.B) {
			for b.Loop() {
				if _, _, err := program.Eval(map[string]any{"n": n}); err != nil {
					b.Fatal(err)
				}
			}
		})
	}
}
