// Command playground serves the evaluation API behind the language playground.
//
// The Vite dev server proxies /api to it, so the playground evaluates against
// the real gomplate engine rather than a reimplementation in the browser.
//
//	go run ./cmd/playground -addr :8321
package main

import (
	"errors"
	"flag"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"time"
	_ "time/tzdata" // Windows and scratch images have no zoneinfo

	gomplate "github.com/flanksource/gomplate/v4"
	"github.com/flanksource/gomplate/v4/js"
	"github.com/flanksource/gomplate/v4/kubernetes"
	"github.com/flanksource/gomplate/v4/playground"
	"github.com/flanksource/gomplate/v4/web/packages/lang"
)

func main() {
	gomplate.Register(kubernetes.Extension(), js.Extension())
	addr := flag.String("addr", ":8321", "address to listen on")
	dynamic := flag.Bool("dynamic-port", false, "allocate another port if the requested port is occupied")
	watchStdin := flag.Bool("watch-stdin", false, "stop when the parent closes standard input")
	timeout := flag.Duration("timeout", 5*time.Second, "ceiling on one evaluation")
	flag.Parse()

	// No CelEnvs or Functions: this binary serves gomplate's own language. A
	// host embeds the same package and supplies its own.
	spec, err := lang.Spec()
	if err != nil {
		fmt.Fprintln(os.Stderr, "playground:", err)
		os.Exit(1)
	}
	handler, err := playground.NewHandler(playground.Options{Timeout: *timeout, Spec: spec})
	if err != nil {
		fmt.Fprintln(os.Stderr, "playground:", err)
		os.Exit(1)
	}

	server := &http.Server{
		Addr:              *addr,
		Handler:           handler.Mux(),
		ReadHeaderTimeout: 5 * time.Second,
	}

	listener, err := listen(*addr, *dynamic)
	if err != nil {
		fmt.Fprintln(os.Stderr, "playground:", err)
		os.Exit(1)
	}
	if *watchStdin {
		go func() {
			_, _ = io.Copy(io.Discard, os.Stdin)
			_ = listener.Close()
		}()
	}
	fmt.Printf("playground: listening on %s\n", listener.Addr())
	if err := server.Serve(listener); err != nil && !errors.Is(err, net.ErrClosed) && !errors.Is(err, http.ErrServerClosed) {
		fmt.Fprintln(os.Stderr, "playground:", err)
		os.Exit(1)
	}
}
