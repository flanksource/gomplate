#!/usr/bin/env bash
# Prints the benchmark lines of the newest gavel run, which go test -json splits across events.
set -euo pipefail
root=$(git rev-parse --show-toplevel)
run=$(ls -t "$root"/.gavel/run-* | head -1)
if [[ $run == *.zst ]]; then
  zstd -dc "$run"
else
  cat "$run"
fi | jq -r '.tests[0].stdout' | jq -Rr 'fromjson? | select(.Action=="output") | .Output' |
  tr -d '\n' | sed 's/Benchmark/\nBenchmark/g' | rg 'ns/op' | sed -E 's/(allocs\/op|KB\/vm).*/\1/' | sort -u
