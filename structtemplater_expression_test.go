package gomplate

import (
	"cel.dev/cel-go/cel"
	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

type expressionDoc struct {
	Body   string
	Labels map[string]string
	Values map[string]any
	Slice  []string
}

var expressionEnv = map[string]any{
	"amount": 21,
	"name":   "acme",
	"rows":   []any{"a", "b"},
	"setup":  map[string]any{"number": "S-1"},
}

var _ = Describe("StructTemplater $cel: and $js: strings", func() {
	DescribeTable("renders a $cel: string field as its result's text",
		func(source, expected string) {
			doc := &expressionDoc{Body: source}
			Expect(StructTemplater{Values: expressionEnv}.Walk(doc)).To(Succeed())
			Expect(doc.Body).To(Equal(expected))
		},
		Entry("an int", "$cel: amount * 2", "42"),
		Entry("a string with surrounding space", "  $cel:   name + '-1'  ", "acme-1"),
		Entry("a bool", "$cel: amount > 20", "true"),
		Entry("a list as JSON", "$cel: rows", `["a","b"]`),
		Entry("a map as JSON", "$cel: {'n': name}", `{"n":"acme"}`),
		Entry("a Go template is still a Go template", "{{ .name }}-$cel: x", "acme-$cel: x"),
	)

	It("keeps the native result in a map of any and renders text in a map of strings", func() {
		doc := &expressionDoc{
			Labels: map[string]string{"total": "$cel: amount + 1"},
			Values: map[string]any{"total": "$cel: amount + 1", "rows": "$cel: rows", "nested": map[string]any{"first": "$cel: rows[0]", "who": "{{ .name }}"}},
			Slice:  []string{"$cel: name", "{{ .amount }}"},
		}
		Expect(StructTemplater{Values: expressionEnv}.Walk(doc)).To(Succeed())
		Expect(doc).To(Equal(&expressionDoc{
			Labels: map[string]string{"total": "22"},
			Values: map[string]any{"total": int64(22), "rows": []any{"a", "b"}, "nested": map[string]any{"first": "a", "who": "acme"}},
			Slice:  []string{"acme", "21"},
		}))
	})

	It("evaluates with the templater's CelEnvs", func() {
		shout := cel.Function("shout", cel.Overload("shout_string", []*cel.Type{cel.StringType}, cel.StringType,
			cel.UnaryBinding(func(v ref.Val) ref.Val { return v.(types.String) + "!" })))
		doc := &expressionDoc{Body: "$cel: shout(name)"}
		Expect(StructTemplater{Values: expressionEnv, CelEnvs: []cel.EnvOption{shout}}.Walk(doc)).To(Succeed())
		Expect(doc.Body).To(Equal("acme!"))
	})

	It("evaluates list entries and preserves expression results as literal data", func() {
		doc := &struct {
			Values map[string]any
			Typed  map[string][]string
		}{
			Values: map[string]any{
				"items": []any{"$cel: amount + 1", "$cel: '{{ .name }}'", "{{ .name }}"},
				"nested": map[string]any{
					"items":       []any{`$cel: ["{{ .name }}", 23]`, "$cel: null"},
					"{{ .name }}": "$cel: '  {{ .name }}  '",
					"padding":     "  {{ .name }}  ",
				},
			},
			Typed: map[string][]string{"items": {"$cel: amount + 1"}},
		}
		Expect(StructTemplater{Values: expressionEnv}.Walk(doc)).To(Succeed())
		Expect(doc.Values).To(Equal(map[string]any{
			"items": []any{int64(22), "{{ .name }}", "acme"},
			"nested": map[string]any{
				"items":   []any{[]any{"{{ .name }}", int64(23)}, nil},
				"acme":    "  {{ .name }}  ",
				"padding": "  acme  ",
			},
		}))
		Expect(doc.Typed).To(Equal(map[string][]string{"items": {"22"}}))
	})

	It("renders a missing reference empty when lenient and fails it under OnMissing", func() {
		lenient := &expressionDoc{Body: "$cel: setup.missing"}
		Expect(StructTemplater{Values: expressionEnv}.Walk(lenient)).To(Succeed())
		Expect(lenient.Body).To(BeEmpty())

		strict := &expressionDoc{Body: "$cel: setup.missing"}
		err := StructTemplater{Values: expressionEnv, OnMissing: func(MissingRef) (any, error) { return nil, nil }}.Walk(strict)
		Expect(err).To(MatchError(ContainSubstring("$cel: setup.missing")))
	})

	It("fails on an empty $cel: and on a syntax error", func() {
		Expect(StructTemplater{Values: expressionEnv}.Walk(&expressionDoc{Body: "$cel:  "})).To(MatchError(ContainSubstring("holds no expression")))
		Expect(StructTemplater{Values: expressionEnv}.Walk(&expressionDoc{Body: "$cel: amount +"})).To(HaveOccurred())
	})
})
