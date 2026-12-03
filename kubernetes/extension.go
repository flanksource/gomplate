package kubernetes

import (
	"encoding/json"

	gomplate "github.com/flanksource/gomplate/v4"
)

// Extension returns the Kubernetes health, status, neat and topology functions for CEL
// and Go templates. Enable them with gomplate.Register(kubernetes.Extension()).
func Extension() gomplate.Extension {
	ns := &templateFuncs{}
	return gomplate.Extension{
		Name:       "kubernetes",
		CelOptions: Library(),
		TemplateFuncs: map[string]any{
			"k8s":       func() *templateFuncs { return ns },
			"isHealthy": ns.IsHealthy,
			"isReady":   ns.IsReady,
			"getStatus": ns.GetStatus,
			"getHealth": ns.GetHealth,
			"neat":      ns.Neat,
		},
	}
}

// templateFuncs is the k8s namespace of Go templates.
type templateFuncs struct{}

func (templateFuncs) IsHealthy(in any) bool {
	return IsHealthy(in)
}

func (templateFuncs) IsReady(in any) bool {
	return IsReady(in)
}

func (templateFuncs) GetStatus(in any) string {
	return GetStatus(in)
}

func (templateFuncs) GetHealth(in any) HealthStatus {
	return GetHealth(in)
}

func (templateFuncs) GetHealthMap(in any) map[string]string {
	b, _ := json.Marshal(GetHealth(in))
	var r map[string]string
	_ = json.Unmarshal(b, &r)
	return r
}

func (templateFuncs) Neat(in string) (string, error) {
	return Neat(in, "same")
}
