package conv

import "strings"

// CPUAsMillicores converts a Kubernetes CPU quantity such as "500m", "250000000n" or "0.5"
// to millicores.
func CPUAsMillicores(objVal string) int64 {
	if strings.HasSuffix(objVal, "m") {
		return ToInt64(strings.ReplaceAll(objVal, "m", ""))
	}

	if strings.HasSuffix(objVal, "n") {
		return ToInt64(strings.ReplaceAll(objVal, "n", "")) / (1000 * 1000)
	}

	return int64(ToFloat64(objVal) * 1000)
}

// MemoryAsBytes converts a Kubernetes memory quantity such as "1Gi", "512Mi" or "64Ki" to
// bytes.
func MemoryAsBytes(objVal string) int64 {
	objVal = strings.ToLower(objVal)

	var memory int64
	switch {
	case strings.HasSuffix(objVal, "gi"):
		memory = int64(ToFloat64(strings.ReplaceAll(objVal, "gi", "")) * 1024 * 1024 * 1024)
	case strings.HasSuffix(objVal, "mi"):
		memory = int64(ToFloat64(strings.ReplaceAll(objVal, "mi", "")) * 1024 * 1024)
	case strings.HasSuffix(objVal, "ki"):
		memory = int64(ToFloat64(strings.ReplaceAll(objVal, "ki", "")) * 1024)
	default:
		memory = ToInt64(objVal)
	}
	return memory
}
