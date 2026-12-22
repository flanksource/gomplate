package celscript_test

import (
	"reflect"

	"cel.dev/cel-go/common/types"
	"cel.dev/cel-go/common/types/ref"
	"cel.dev/cel-go/common/types/traits"
	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

var streamType = types.NewOpaqueType("test.stream").WithTraits(traits.IterableType)

// stream yields 1..size and has no size or index, like a host's row cursor. The element at
// failAt is an error.
type stream struct {
	size, failAt, pulled int
}

func (s *stream) ConvertToNative(reflect.Type) (any, error) { return s, nil }
func (s *stream) ConvertToType(ref.Type) ref.Val            { return types.NewErr("not convertible") }
func (s *stream) Equal(ref.Val) ref.Val                     { return types.False }
func (s *stream) Type() ref.Type                            { return streamType }
func (s *stream) Value() any                                { return s }
func (s *stream) Iterator() traits.Iterator                 { return &streamIterator{stream: s} }

type streamIterator struct{ *stream }

func (i *streamIterator) HasNext() ref.Val { return types.Bool(i.pulled < i.size) }
func (i *streamIterator) Next() ref.Val {
	i.pulled++
	if i.pulled == i.failAt {
		return types.NewErr("page 2 failed")
	}
	return types.Int(i.pulled)
}

var _ = Describe("Iterating a value that is only iterable", func() {
	DescribeTable("visits elements in order",
		func(src string, want any) {
			out, err := run(src, map[string]any{"rows": &stream{size: 4}})
			Expect(err).NotTo(HaveOccurred())
			Expect(out).To(Equal(want))
		},
		Entry("elements", "let t = 0\nfor r in rows { t += r }\nt", int64(10)),
		Entry("index and element", "let t = 0\nfor i, r in rows { t += i * r }\nt", int64(0*1+1*2+2*3+3*4)),
		Entry("continue", "let t = 0\nfor r in rows {\n  if r == 2 { continue }\n  t += r\n}\nt", int64(8)),
		Entry("a macro in a leaf", "rows.filter(r, r > 2)", []any{int64(3), int64(4)}),
	)

	DescribeTable("stops pulling when the loop ends",
		func(src string) {
			rows := &stream{size: 1000}
			out, err := run(src, map[string]any{"rows": rows})
			Expect(err).NotTo(HaveOccurred())
			Expect(out).To(Equal(int64(3)))
			Expect(rows.pulled).To(Equal(3))
		},
		Entry("break", "let last = 0\nfor r in rows {\n  last = r\n  if r == 3 { break }\n}\nlast"),
		Entry("return", "for r in rows {\n  if r == 3 { return r }\n}\nreturn 0"),
	)

	It("ends the script with an element's error, even when the body never reads it", func() {
		rows := &stream{size: 10, failAt: 2}
		_, err := run("let n = 0\nfor r in rows { n += 1 }\nn", map[string]any{"rows": rows})
		Expect(err).To(MatchError(ContainSubstring("page 2 failed")))
		Expect(rows.pulled).To(Equal(2))
	})
})
