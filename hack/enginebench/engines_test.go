package enginebench

// Run:
//   gavel test go ./hack/enginebench --bench .

import (
	"encoding/json"
	"fmt"
	"reflect"
	"runtime"
	"slices"
	"testing"
)

// expected computes each workload in Go, as the oracle every engine must match.
func expected(name string, items []any) any {
	switch name {
	case "sum":
		t := 0
		for _, i := range items {
			if row := i.(map[string]any); row["enabled"].(bool) {
				t += row["count"].(int)
			}
		}
		return t
	case "group":
		by := map[string]int{}
		for _, i := range items {
			row := i.(map[string]any)
			by[row["ns"].(string)] += row["count"].(int)
		}
		return by
	default:
		var names []string
		for _, i := range items {
			if row := i.(map[string]any); row["enabled"].(bool) {
				names = append(names, row["name"].(string))
			}
		}
		return names
	}
}

func decode(t *testing.T, s string) any {
	t.Helper()
	var v any
	if err := json.Unmarshal([]byte(s), &v); err != nil {
		t.Fatalf("result %q is not JSON: %v", s, err)
	}
	return v
}

func TestEnginesAgree(t *testing.T) {
	items := Items(100)
	for _, w := range Workloads {
		want, err := toJSON(expected(w.Name, items))
		if err != nil {
			t.Fatal(err)
		}
		for _, e := range append(slices.Clone(Engines), StartupEngines...) {
			t.Run(w.Name+"/"+e.Name, func(t *testing.T) {
				run, ok, err := e.Compile(w)
				if err != nil {
					t.Fatal(err)
				}
				if !ok {
					t.Skip("no source for this engine")
				}
				got, err := run(items)
				if err != nil {
					t.Fatal(err)
				}
				if !reflect.DeepEqual(decode(t, got), decode(t, want)) {
					t.Fatalf("got %s, want %s", got, want)
				}
			})
		}
	}
}

// BenchmarkStartup measures a cold start on every iteration: a new VM or environment where the
// engine has one, compiling the workload, and its first evaluation of 100 rows.
func BenchmarkStartup(b *testing.B) {
	items := Items(100)
	for _, w := range Workloads {
		for _, e := range StartupEngines {
			if _, ok, err := e.Compile(w); err != nil {
				b.Fatal(err)
			} else if !ok {
				continue
			}
			b.Run(w.Name+"/"+e.Name, func(b *testing.B) {
				b.ReportAllocs()
				for b.Loop() {
					run, _, err := e.Compile(w)
					if err != nil {
						b.Fatal(err)
					}
					if _, err := run(items); err != nil {
						b.Fatal(err)
					}
				}
			})
		}
	}
}

// BenchmarkFootprint reports the heap each compiled, once-run instance keeps alive (KB/vm),
// averaged over instances held at the same time.
func BenchmarkFootprint(b *testing.B) {
	const instances = 50
	items := Items(100)
	w := Workloads[1]
	for _, e := range StartupEngines {
		if _, ok, err := e.Compile(w); err != nil {
			b.Fatal(err)
		} else if !ok {
			continue
		}
		b.Run(w.Name+"/"+e.Name, func(b *testing.B) {
			held := make([]Runner, 0, instances)
			before := heapInUse()
			for range instances {
				run, _, err := e.Compile(w)
				if err != nil {
					b.Fatal(err)
				}
				if _, err := run(items); err != nil {
					b.Fatal(err)
				}
				held = append(held, run)
			}
			after := heapInUse()
			runtime.KeepAlive(held)
			for b.Loop() {
			}
			b.ReportMetric(float64(after-before)/instances/1024, "KB/vm")
		})
	}
}

func heapInUse() int64 {
	runtime.GC()
	var stats runtime.MemStats
	runtime.ReadMemStats(&stats)
	return int64(stats.HeapAlloc)
}

// BenchmarkEngines evaluates each compiled workload against fresh input on every iteration, the
// way a template engine is called per document.
func BenchmarkEngines(b *testing.B) {
	for _, size := range []int{100, 10000} {
		items := Items(size)
		for _, w := range Workloads {
			for _, e := range Engines {
				run, ok, err := e.Compile(w)
				if err != nil {
					b.Fatal(err)
				}
				if !ok {
					continue
				}
				b.Run(fmt.Sprintf("%s/n=%d/%s", w.Name, size, e.Name), func(b *testing.B) {
					b.ReportAllocs()
					for b.Loop() {
						if _, err := run(items); err != nil {
							b.Fatal(err)
						}
					}
				})
			}
		}
	}
}
