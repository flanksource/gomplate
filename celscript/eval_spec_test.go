package celscript_test

import (
	"maps"
	"slices"

	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/ext"
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"

	"github.com/flanksource/gomplate/v4/celscript"
)

func compile(src string, input map[string]any, options ...cel.ProgramOption) (cel.Program, error) {
	prog, err := celscript.Transpile(src, slices.Collect(maps.Keys(input)))
	if err != nil {
		return nil, err
	}
	opts := []cel.EnvOption{celscript.Library(), ext.Lists(), ext.Strings(), cel.OptionalTypes()}
	for name := range input {
		opts = append(opts, cel.Variable(name, cel.DynType))
	}
	env, err := cel.NewEnv(opts...)
	Expect(err).NotTo(HaveOccurred())
	env, ast, err := prog.Compile(env)
	if err != nil {
		return nil, err
	}
	program, err := env.Program(ast, options...)
	Expect(err).NotTo(HaveOccurred())
	return program, nil
}

func run(src string, input map[string]any) (any, error) {
	program, err := compile(src, input)
	if err != nil {
		return nil, err
	}
	out, _, err := program.Eval(input)
	if err != nil {
		return nil, err
	}
	return toNative(out), nil
}

var items = []any{
	map[string]any{"name": "a", "count": 3, "enabled": true, "ns": "x"},
	map[string]any{"name": "b", "count": 5, "enabled": false, "ns": "y"},
	map[string]any{"name": "c", "count": 7, "enabled": true, "ns": "x"},
	map[string]any{"name": "d", "count": 11, "enabled": true, "ns": ""},
}

var _ = Describe("Transpile and evaluate", func() {
	DescribeTable("computes script results",
		func(src string, want any) {
			out, err := run(src, map[string]any{"items": items, "labels": map[string]any{"b": "2", "a": "1", "c": "3"}})
			Expect(err).NotTo(HaveOccurred())
			Expect(out).To(Equal(want))
		},
		Entry("plain CEL is unchanged", `size(items)`, int64(4)),
		Entry("let and rebinding", "let x = 1\nx = x + 1\nx *= 10\nx", int64(20)),
		Entry("accumulator over a list", "let t = 0\nfor i in items { t += i.count }\nt", int64(26)),
		Entry("if without else mutating", "let t = 0\nfor i in items {\n  if i.enabled { t += i.count }\n}\nt", int64(21)),
		Entry("continue skips the rest of the body", "let n = []\nfor i in items {\n  if !i.enabled { continue }\n  n = n + [i.name]\n}\nn",
			[]any{"a", "c", "d"}),
		Entry("break stops the loop", "let n = []\nfor i in items {\n  if i.count > 5 { break }\n  n = n + [i.name]\n}\nn",
			[]any{"a", "b"}),
		Entry("return from inside a loop", "for i in items {\n  if i.count > 4 { return i.name }\n}\nreturn \"none\"", "b"),
		Entry("return from a nested loop", "for i in [1, 2] {\n  for j in [10, 20] {\n    if i * j == 20 { return [i, j] }\n  }\n}\nreturn []",
			[]any{int64(1), int64(20)}),
		Entry("fall through when the loop does not return", "for i in items {\n  if i.count > 100 { return i.name }\n}\nreturn \"none\"", "none"),
		Entry("map index assignment", "let by = {}\nfor i in items {\n  if i.ns != \"\" {\n    by[i.ns] = by[?i.ns].orValue(0) + 1\n  }\n}\nby",
			map[any]any{"x": int64(2), "y": int64(1)}),
		Entry("map iteration is sorted by key", "let s = \"\"\nfor k, v in labels { s += k + v }\ns", "a1b2c3"),
		Entry("one-variable map loop visits sorted keys", "let s = []\nfor k in labels { s = s + [k] }\ns", []any{"a", "b", "c"}),
		Entry("index and value over a list", "let s = 0\nfor idx, i in items { s += idx * i.count }\ns", int64(0*3+1*5+2*7+3*11)),
		Entry("lists.range loops", "let s = 0\nfor i in lists.range(5) { s += i }\ns", int64(10)),
		Entry("nested loops share outer state", "let s = 0\nfor i in [1, 2, 3] {\n  for j in [1, 2, 3] {\n    if j > i { break }\n    s += 1\n  }\n}\ns", int64(6)),
		Entry("if / else if / else as the result", "let x = 5\nif x > 10 { \"big\" } else if x > 3 { \"mid\" } else { \"small\" }", "mid"),
		Entry("early return at the top level", "if size(items) > 2 { return \"many\" }\nreturn \"few\"", "many"),
		Entry("block-local let does not leak", "let t = 0\nif true {\n  let d = 2\n  t = d\n}\nt", int64(2)),
		Entry("branch types may differ", "let x = 1\nif false { x = \"s\" }\nx", int64(1)),
		Entry("a newline in a quoted string reads as a space", "let s = 'a\nb'\ns", "a b"),
		Entry("list index assignment", "let xs = [1, 2, 3]\nxs[1] = 20\nxs", []any{int64(1), int64(20), int64(3)}),
		Entry("nested writes create missing maps", "let m = {}\nm.a.b = 1\nm[\"a\"][\"c\"] = 2\nm.x[\"y\"].z = 3\nm",
			map[any]any{"a": map[any]any{"b": int64(1), "c": int64(2)}, "x": map[any]any{"y": map[any]any{"z": int64(3)}}}),
		Entry("nested compound write in a loop", "let by = {}\nfor i in items {\n  by[i.ns].count = by[?i.ns].?count.orValue(0) + i.count\n}\nby",
			map[any]any{"x": map[any]any{"count": int64(10)}, "y": map[any]any{"count": int64(5)}, "": map[any]any{"count": int64(11)}}),
		Entry("a write into a list element", "let xs = [{\"n\": 1}, {\"n\": 2}]\nxs[1].n += 10\nxs",
			[]any{map[any]any{"n": int64(1)}, map[any]any{"n": int64(12)}}),
		Entry("writes never change an aliased value", "let a = {\"k\": 1}\nlet b = a\nb.k = 2\n[a.k, b.k]", []any{int64(1), int64(2)}),
		Entry("appending in a loop keeps earlier snapshots intact",
			"let cur = []\nlet snaps = []\nfor i in [1, 2, 3] {\n  cur += [i]\n  snaps += [cur]\n}\nsnaps",
			[]any{[]any{int64(1)}, []any{int64(1), int64(2)}, []any{int64(1), int64(2), int64(3)}}),
		Entry("persistent values work with CEL functions", "let xs = []\nlet m = {}\nfor i in items {\n  xs += [i.name]\n  m[i.name] = i.count\n}\n"+
			"[size(xs), xs.join(\",\"), \"b\" in xs, xs == [\"a\", \"b\", \"c\", \"d\"], size(m), m.b, \"c\" in m, xs.filter(x, x > \"b\")]",
			[]any{int64(4), "a,b,c,d", true, true, int64(4), int64(5), true, []any{"c", "d"}}),
	)

	DescribeTable("types variables from what is assigned to them, without false compile errors",
		func(src string, want any) {
			out, err := run(src, map[string]any{"items": items, "c": false})
			Expect(err).NotTo(HaveOccurred())
			Expect(out).To(Equal(want))
		},
		Entry("a variable assigned two types stays dyn", "let x = 1\nif c { x = 'a' }\nreturn string(x) + 'b'", "1b"),
		Entry("a variable assigned input data stays dyn", "let x = 1\nx = items[0].name\nreturn x + '!'", "a!"),
		Entry("a counter over input data stays dyn", "let t = 0\nfor i in items { t += i.count }\nreturn t + 1", int64(27)),
		Entry("a path-assigned map stays dyn", "let m = {'a': 1}\nm.b = 'x'\nreturn m.b + 'y'", "xy"),
	)

	It("still fails at run time on a dyn variable used with the wrong type", func() {
		_, err := run("let x = 1\nif c { x = 'a' }\nreturn x + 'a'", map[string]any{"c": false})
		Expect(err).To(MatchError(ContainSubstring("no such overload")))
	})

	It("stops at the first error inside a loop", func() {
		_, err := run("let t = 0\nfor i in [1, 0, 2] { t += 10 / i }\nt", nil)
		Expect(err).To(MatchError(ContainSubstring("division by zero")))
	})

	It("runs with cel-go state tracking, which wraps every node", func() {
		prog, err := celscript.Transpile("let x = 1\nx", nil)
		Expect(err).NotTo(HaveOccurred())
		env, err := cel.NewEnv(celscript.Library())
		Expect(err).NotTo(HaveOccurred())
		env, ast, err := prog.Compile(env)
		Expect(err).NotTo(HaveOccurred())
		program, err := env.Program(ast, cel.EvalOptions(cel.OptTrackState))
		Expect(err).NotTo(HaveOccurred())
		out, _, err := program.Eval(map[string]any{})
		Expect(err).NotTo(HaveOccurred())
		Expect(out.Value()).To(Equal(int64(1)))
	})

	It("fails a write through a scalar", func() {
		_, err := run("let m = {\"a\": 1}\nm.a.b = 2\nm", nil)
		Expect(err).To(MatchError(ContainSubstring("cannot set b of a int")))
	})

	It("builds large lists and maps", func() {
		const n = 20000
		out, err := run("let xs = []\nlet m = {}\nfor i in lists.range(n) {\n  xs += [i]\n  m[string(i)] = i\n}\n[size(xs), size(m)]",
			map[string]any{"n": n})
		Expect(err).NotTo(HaveOccurred())
		Expect(out).To(Equal([]any{int64(n), int64(n)}))
	})

	DescribeTable("updates a nested entry in place with a compound assignment",
		func(src string, want any) {
			out, err := run(src, nil)
			Expect(err).NotTo(HaveOccurred())
			Expect(out).To(Equal(want))
		},
		Entry("a map field", "let m = {\"a\": 1}\nm.a += 5\nm", map[any]any{"a": int64(6)}),
		Entry("a list element", "let xs = [1, 2]\nxs[0] *= 10\nxs", []any{int64(10), int64(2)}),
		Entry("a nested entry", "let m = {\"a\": {\"b\": [1, 2]}}\nm.a.b[1] -= 5\nm",
			map[any]any{"a": map[any]any{"b": []any{int64(1), int64(-3)}}}),
	)

	It("rejects appending a non-list to a list variable", func() {
		out, err := run("let xs = [1]\nxs += 2\nxs", nil)
		Expect(err).To(MatchError(ContainSubstring("no such overload")))
		Expect(out).To(BeNil())
	})

	DescribeTable("reports errors at script positions",
		func(src, message string, line, column int) {
			_, err := run(src, map[string]any{"items": items})
			Expect(err).To(HaveOccurred())
			Expect(err.Error()).To(ContainSubstring(message))
			var scriptErr *celscript.Error
			Expect(errorsAs(err, &scriptErr)).To(BeTrue(), err.Error())
			Expect([]int{scriptErr.Line, scriptErr.Column}).To(Equal([]int{line, column}))
		},
		Entry("undeclared assignment", "let x = 1\ny = 2\nx", "y is not declared", 2, 1),
		Entry("assigning an input", "items = []\nitems", "input variable", 1, 1),
		Entry("redeclaring", "let x = 1\nlet x = 2\nx", "already declared", 2, 1),
		Entry("reserved name", "let __cs_x = 1\n__cs_x", "reserved", 1, 1),
		Entry("unused expression", "let x = 1\nx + 1\nreturn x", "unused", 2, 1),
		Entry("missing return", "let x = 1", "missing return", 1, 10),
		Entry("break outside a loop", "let x = 1\nbreak", "break outside", 2, 1),
		Entry("unreachable code", "return 1\nlet x = 2", "unreachable", 2, 1),
		Entry("undeclared reference in a leaf", "let x = 1\nreturn x + nope", "undeclared reference to 'nope'", 2, 12),
		Entry("type error in a leaf", "let x = 1\nreturn x + (1 + 'a')", "no matching overload", 2, 15),
		Entry("type error through a typed variable", "let x = 1\nreturn x + 'a'", "no matching overload", 2, 10),
		Entry("type error through a typed loop variable", "for i in [1, 2] {\n  return i + 'a'\n}\nreturn 0", "no matching overload", 2, 12),
		Entry("a variable read outside the block that declares it", "let t = 0\nif true {\n  let d = 2\n  t = d\n}\nreturn d", "d is not in scope here", 6, 8),
		Entry("a reserved name inside an expression", "let x = __cs_cur__\nx", "reserved", 1, 9),
		Entry("type error through a variable typed by a function", "let n = size(items)\nreturn n.startsWith('a')", "no matching overload", 2, 20),
	)
})
