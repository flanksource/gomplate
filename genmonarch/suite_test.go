package genmonarch

import (
	"testing"

	gomplate "github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/js"
	"github.com/flanksource/gomplate/v4/kubernetes"
	ginkgo "github.com/onsi/ginkgo/v2"
	. "github.com/onsi/gomega"
)

func TestGenmonarch(t *testing.T) {
	RegisterFailHandler(ginkgo.Fail)
	gomplate.Register(kubernetes.Extension(), js.Extension())
	ginkgo.RunSpecs(t, "genmonarch")
}
