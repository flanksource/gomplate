package gomplate

import "embed"

// ReferenceDocs holds gomplate's own Markdown references -- CEL.md,
// GO_TEMPLATE.md, README.md and the CEL collections page -- so a program
// generating documentation (gendocs) or editor tooling (genmonarch's
// conformance corpus) reads the copy that matches the code it links, instead of
// locating a source checkout.
//
//go:embed CEL.md GO_TEMPLATE.md README.md docs/content/cel-collections.md
var ReferenceDocs embed.FS
