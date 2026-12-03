package gomplate

import (
	"errors"

	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

type missingParent struct {
	Name string `json:"name"`
}

type missingScheme struct {
	Number string         `json:"number"`
	Parent *missingParent `json:"parent"`
}

type missingDoc struct {
	Body string
}

func missingEnv() map[string]any {
	return map[string]any{
		"setup": map[string]any{
			"scheme":  map[string]any{"number": "S-1"},
			"members": []any{"a", "b"},
		},
		"scheme": missingScheme{Number: "S-1"},
	}
}

// renderMissing walks a struct holding text with the templater, over the missing-value environment.
func renderMissing(w StructTemplater, text string) (string, error) {
	doc := &missingDoc{Body: text}
	w.Values = missingEnv()
	err := w.Walk(doc)
	return doc.Body, err
}

var _ = Describe("StructTemplater missing values", func() {
	// Each reference misses in a different way: a map key, a struct field, a field through a nil
	// pointer, and an index past the end of a slice.
	type miss struct {
		text   string
		ref    MissingRef
		strict string // what Strict renders, or the error it returns when strictErr is set
		err    bool
	}
	misses := map[string]miss{
		"missing map key": {
			text:   "[{{ .setup.missingValue }}]",
			ref:    MissingRef{Path: ".setup.missingValue", Key: "missingValue", Reason: "missing key", Action: "{{ .setup.missingValue }}"},
			strict: "[<no value>]",
		},
		"missing struct field": {
			text:   "[{{ .scheme.nope }}]",
			ref:    MissingRef{Path: ".scheme.nope", Key: "nope", Reason: "missing field", Action: "{{ .scheme.nope }}"},
			strict: "[<no value>]",
		},
		"field through a nil pointer": {
			text:   "[{{ .scheme.parent.name }}]",
			ref:    MissingRef{Path: ".scheme.parent.name", Key: "name", Reason: "nil pointer", Action: "{{ .scheme.parent.name }}"},
			strict: "nil pointer evaluating",
			err:    true,
		},
		"index out of range": {
			text:   "[{{ index .setup.members 5 }}]",
			ref:    MissingRef{Path: "index .setup.members 5", Key: "5", Reason: "index out of range", Action: "{{ index .setup.members 5 }}"},
			strict: "index out of range: 5",
			err:    true,
		},
	}

	Describe("by default", func() {
		for name, m := range misses {
			It("renders "+name+" as empty text", func() {
				out, err := renderMissing(StructTemplater{}, m.text)
				Expect(err).ToNot(HaveOccurred())
				Expect(out).To(Equal("[]"))
			})
		}
	})

	Describe("with Strict", func() {
		for name, m := range misses {
			It("behaves as RunTemplate Strict does for "+name, func() {
				_, expectedErr := RunTemplate(missingEnv(), Template{Template: m.text, Strict: true})
				out, err := renderMissing(StructTemplater{Strict: true}, m.text)
				if m.err {
					Expect(expectedErr).To(HaveOccurred())
					Expect(err).To(MatchError(ContainSubstring(m.strict)))
					return
				}
				Expect(expectedErr).ToNot(HaveOccurred())
				Expect(err).ToNot(HaveOccurred())
				Expect(out).To(Equal(m.strict))
			})
		}
	})

	Describe("with OnMissing", func() {
		for name, m := range misses {
			It("reports "+name+" and wraps the hook's error with the reference", func() {
				var got []MissingRef
				boom := errors.New("scheme.number is required")
				w := StructTemplater{OnMissing: func(ref MissingRef) (any, error) {
					got = append(got, ref)
					return nil, boom
				}}
				_, err := renderMissing(w, m.text)

				Expect(got).To(Equal([]MissingRef{m.ref}))
				Expect(err).To(MatchError(ContainSubstring(m.ref.Path)))
				Expect(err).To(MatchError(ContainSubstring(boom.Error())))
				var missing *MissingError
				Expect(errors.As(err, &missing)).To(BeTrue())
				Expect(missing.Ref).To(Equal(m.ref))
				Expect(errors.Is(err, boom)).To(BeTrue())
			})

			It("renders the replacement value for "+name, func() {
				w := StructTemplater{OnMissing: func(MissingRef) (any, error) { return "n/a", nil }}
				out, err := renderMissing(w, m.text)
				Expect(err).ToNot(HaveOccurred())
				Expect(out).To(Equal("[n/a]"))
			})
		}

		It("renders a nil replacement as empty text", func() {
			w := StructTemplater{OnMissing: func(MissingRef) (any, error) { return nil, nil }}
			out, err := renderMissing(w, "[{{ .setup.missingValue }}]")
			Expect(err).ToNot(HaveOccurred())
			Expect(out).To(Equal("[]"))
		})

		It("answers a chain once, as the value of the whole reference", func() {
			calls := 0
			w := StructTemplater{OnMissing: func(MissingRef) (any, error) { calls++; return "n/a", nil }}
			out, err := renderMissing(w, "{{ .setup.nope.deeper.still | toUpper }}")
			Expect(err).ToNot(HaveOccurred())
			Expect(out).To(Equal("N/A"))
			Expect(calls).To(Equal(1))
		})

		It("takes precedence over Strict", func() {
			w := StructTemplater{Strict: true, OnMissing: func(MissingRef) (any, error) { return "n/a", nil }}
			for _, m := range misses {
				out, err := renderMissing(w, m.text)
				Expect(err).ToNot(HaveOccurred())
				Expect(out).To(Equal("[n/a]"))
			}
		})

		It("never calls the hook for references that resolve", func() {
			calls := 0
			w := StructTemplater{OnMissing: func(MissingRef) (any, error) { calls++; return nil, errors.New("unexpected") }}
			out, err := renderMissing(w, `{{ .setup.scheme.number }}/{{ .scheme.number }}/{{ index .setup.members 1 }}/{{ index .setup.scheme "number" }}`)
			Expect(err).ToNot(HaveOccurred())
			Expect(out).To(Equal("S-1/S-1/b/S-1"))
			Expect(calls).To(BeZero())
		})

		It("reports a missing string key of index", func() {
			var got MissingRef
			w := StructTemplater{OnMissing: func(ref MissingRef) (any, error) { got = ref; return "n/a", nil }}
			out, err := renderMissing(w, `{{ index .setup.scheme "nope" }}`)
			Expect(err).ToNot(HaveOccurred())
			Expect(out).To(Equal("n/a"))
			Expect(got).To(Equal(MissingRef{Path: `index .setup.scheme "nope"`, Key: "nope", Reason: "missing key", Action: `{{ index .setup.scheme "nope" }}`}))
		})
	})

	Describe("with OnMissing returning KeepAction", func() {
		keep := func(MissingRef) (any, error) { return KeepAction, nil }

		It("leaves the whole original action in place, and resolves the others", func() {
			text := `a={{ .setup.missingValue }} b={{ .setup.scheme.number }} c={{- .setup.later | toUpper -}} d={{ printf "}}" .setup.later }}`
			out, err := renderMissing(StructTemplater{OnMissing: keep}, text)
			Expect(err).ToNot(HaveOccurred())
			Expect(out).To(Equal(`a={{ .setup.missingValue }} b=S-1 c={{- .setup.later | toUpper -}}d={{ printf "}}" .setup.later }}`))
		})

		It("leaves actions in custom delimiters for a later pass to resolve", func() {
			first := StructTemplater{DelimSets: []Delims{{Left: "$(", Right: ")"}}, OnMissing: keep}
			out, err := renderMissing(first, "$( .setup.scheme.number ) and $( .later.value )")
			Expect(err).ToNot(HaveOccurred())
			Expect(out).To(Equal("S-1 and $( .later.value )"))

			doc := &missingDoc{Body: out}
			second := StructTemplater{DelimSets: []Delims{{Left: "$(", Right: ")"}}, Strict: true, Values: map[string]any{"later": map[string]any{"value": "ready"}}}
			Expect(second.Walk(doc)).To(Succeed())
			Expect(doc.Body).To(Equal("S-1 and ready"))
		})

		It("refuses to keep an action that prints nothing", func() {
			for _, text := range []string{
				"{{ if .setup.nope }}x{{ end }}",
				"{{ $v := .setup.nope }}{{ $v }}",
				"{{ range .setup.nope }}x{{ end }}",
			} {
				_, err := renderMissing(StructTemplater{OnMissing: keep}, text)
				Expect(err).To(MatchError(ContainSubstring("cannot keep the action text")), text)
				Expect(err).To(MatchError(ContainSubstring(".setup.nope")), text)
			}
		})
	})
})
