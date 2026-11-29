// Package library holds the Kubernetes-flavoured CEL functions that need no Kubernetes
// dependencies, so gomplate enables them by default.
package library

import "cel.dev/cel-go/cel"

// Library returns the list, URL, regex and resource quantity functions.
func Library() []cel.EnvOption {
	return []cel.EnvOption{
		Lists(),
		URLs(),
		Regex(),
		cpuAsMillicoresFunction(),
		memoryAsBytesFunction(),
	}
}
