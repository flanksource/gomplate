package gomplate

import (
	"errors"

	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"

	"github.com/flanksource/gomplate/v4/celscript"
)

var _ = Describe("CEL Script", func() {
	pods := []map[string]any{
		{"name": "api", "phase": "Running", "restarts": 2, "labels": map[string]string{"team": "core"}},
		{"name": "worker", "phase": "Failed", "restarts": 5, "labels": map[string]string{"team": "data"}},
		{"name": "cron", "phase": "Running", "restarts": 0, "labels": map[string]string{}},
	}
	env := map[string]any{"pods": pods, "threshold": 1}

	const summary = `
let restarts = 0
let failed = []
let byTeam = {}
for pod in pods {
  restarts += pod.restarts
  if pod.phase != "Running" {
    failed = failed + [pod.name]
    continue
  }
  let team = pod.labels[?"team"].orValue("none")
  byTeam[team] = byTeam[?team].orValue(0) + 1
}
return {"restarts": restarts, "failed": failed, "byTeam": byTeam}`

	It("runs statements through Template.Expression", func() {
		out, err := RunExpression(env, Template{Expression: summary})
		Expect(err).NotTo(HaveOccurred())
		Expect(out).To(Equal(map[string]any{
			"restarts": int64(7),
			"failed":   []any{"worker"},
			"byTeam":   map[string]any{"core": int64(1), "none": int64(1)},
		}))
	})

	It("reads a missing root inside a script as null in a non-strict template", func() {
		out, err := RunExpression(env, Template{Expression: "let x = missing.field; x"})
		Expect(err).NotTo(HaveOccurred())
		Expect(out).To(BeNil())
	})

	It("reports a missing root inside a script in a strict template", func() {
		_, err := RunExpression(env, Template{Expression: "let x = missing.field; x", Strict: true})
		Expect(err).To(MatchError(ContainSubstring("undeclared reference to 'missing'")))
	})

	It("runs a $cel: string as a script", func() {
		tpl, ok := ExpressionTemplate("$cel: let n = 0; for p in pods { if p.restarts > threshold { n += 1 } }; n")
		Expect(ok).To(BeTrue())
		out, err := RunTemplate(env, tpl)
		Expect(err).NotTo(HaveOccurred())
		Expect(out).To(Equal("2"))
	})

	It("keeps a multi-line plain expression a single expression", func() {
		out, err := RunExpression(env, Template{Expression: "size(pods)\n  + threshold\n  - 1"})
		Expect(err).NotTo(HaveOccurred())
		Expect(out).To(Equal(int64(3)))
	})

	It("reserves statement bindings for scripts with the same input declarations", func() {
		plain, _, err := checkCELExpression(env, Template{}, currentNativeTypes(), "threshold")
		Expect(err).NotTo(HaveOccurred())
		Expect(plain.HasLibrary("gomplate.celscript")).To(BeFalse())

		out, err := RunExpression(env, Template{Expression: "return threshold + 1"})
		Expect(err).NotTo(HaveOccurred())
		Expect(out).To(Equal(int64(2)))
	})

	It("reads missing fields nil-safely unless Strict", func() {
		script := "let x = pods[0].missing.field\nreturn x"
		out, err := RunExpression(env, Template{Expression: script})
		Expect(err).NotTo(HaveOccurred())
		Expect(out).To(BeNil())

		_, err = RunExpression(env, Template{Expression: script, Strict: true})
		Expect(err).To(HaveOccurred())
	})

	It("calls template Functions from a script", func() {
		tpl := Template{
			Expression: "let s = 0\nfor i in [1, 2] { s += i * base() }\ns",
			Functions:  map[string]any{"base": func() any { return 10 }},
		}
		out, err := RunExpression(env, tpl)
		Expect(err).NotTo(HaveOccurred())
		Expect(out).To(Equal(int64(30)))
	})

	It("reports compile errors at script positions", func() {
		_, err := RunExpression(env, Template{Expression: "let n = 0\nfor p in pods {\n  n += p.nope(1)\n}\nn"})
		Expect(err).To(HaveOccurred())
		var scriptErr *celscript.Error
		Expect(errors.As(err, &scriptErr)).To(BeTrue(), err.Error())
		Expect([]int{scriptErr.Line, scriptErr.Column}).To(Equal([]int{3, 14})) // CEL reports a member call at its (
	})

	It("rejects assigning an input variable", func() {
		_, err := RunExpression(env, Template{Expression: "threshold = 2\nthreshold"})
		Expect(err).To(MatchError(ContainSubstring("threshold is an input variable")))
	})
})
