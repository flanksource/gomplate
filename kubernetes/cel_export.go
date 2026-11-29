package kubernetes

import "cel.dev/cel-go/cel"

// Library returns the CEL functions that need Kubernetes dependencies. The list, URL, regex
// and quantity functions are in package library, which gomplate enables by default.
func Library() []cel.EnvOption {
	return []cel.EnvOption{
		k8sNeat(), k8sNeatWithOption(),
		k8sGetHealth("k8s.getHealth"), k8sGetHealth("GetHealth"),
		k8sGetStatus("k8s.getStatus"), k8sGetStatus("GetStatus"),
		k8sIsHealthy("k8s.isHealthy"), k8sIsHealthy("IsHealthy"), k8sIsHealthy("k8s.is_healthy"),
		k8sIsReady("k8s.isReady"), k8sIsReady("IsReady"),
		celPodProperties(),
		celNodeProperties(),
		celk8sLabels(),
		celPodResourceLimits(),
		celPodResourceRequests(),
	}
}
