package celscript_test

import (
	"testing"

	. "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

func TestCelscript(t *testing.T) {
	RegisterFailHandler(Fail)
	RunSpecs(t, "celscript")
}
