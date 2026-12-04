package gomplate

import (
	"cel.dev/cel-go/common/types/ref"
	"github.com/flanksource/gomplate/v4/celvalues"
)

// CELValue unwraps CEL-created aggregates without converting numbers through
// JSON. Host-provided native objects retain their original type.
// Maps with keys that Go cannot hash retain their CEL representation.
func CELValue(out ref.Val) any {
	return celvalues.Native(out)
}
