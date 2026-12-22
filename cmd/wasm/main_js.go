//go:build js && wasm

package main

import (
	"syscall/js"
	_ "time/tzdata" // the browser has no zoneinfo

	gomplate "github.com/flanksource/gomplate/v4"
	gomplatejs "github.com/flanksource/gomplate/v4/js"
	"github.com/flanksource/gomplate/v4/kubernetes"
)

func main() {
	gomplate.Register(kubernetes.Extension(), gomplatejs.Extension())
	evaluate := js.FuncOf(func(_ js.Value, args []js.Value) any {
		if len(args) != 1 || args[0].Type() != js.TypeString {
			return `{"result":"","durationMs":0,"error":{"message":"expected one JSON request string"}}`
		}
		return evaluateJSON(args[0].String())
	})
	defer evaluate.Release()
	js.Global().Set("gomplateEvaluate", evaluate)
	js.Global().Call("gomplateReady")
	select {}
}
