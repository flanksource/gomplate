import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gunzipSync } from "node:zlib";

const assets = resolve("web/apps/playground/public/wasm");
const pods = await readFile("examples/celscript/pods.yaml", "utf8");
const scripts = await Promise.all(["restarts", "failure", "teams"].map(async (name) =>
  readFile(`examples/celscript/${name}.cel`, "utf8"),
));
await import(pathToFileURL(resolve(assets, "wasm_exec.js")).href);
const go = new globalThis.Go();
globalThis.gomplateReady = () => {
  for (const [language, source, input, expected] of [
    ["cel", "count * 2", "count: 3", "6"],
    ["cel", 'timestamp("2026-12-16T08:00:42Z").format("15:04 MST", "Africa/Harare")', "", "10:00 CAT"],
    ["cel", scripts[0], pods, "5"],
    ["cel", scripts[1], pods, "worker"],
    ["cel", scripts[2], pods, "2"],
    ["gotemplate", "{{ .name }}", "name: acme", "acme"],
    ["jsonpath", "$.name", "name: acme", "acme"],
    ["javascript", "1 + 2", "", "3"],
  ]) {
    const response = JSON.parse(globalThis.gomplateEvaluate(JSON.stringify({ language, source, input })));
    assert.equal(response.error, undefined, JSON.stringify(response.error));
    assert.equal(response.result, expected, language);
  }
  process.stdout.write("WASM: all four evaluators passed\n");
  process.exit(0);
};
const module = gunzipSync(await readFile(resolve(assets, "eval.wasm.gz")));
const { instance } = await WebAssembly.instantiate(module, go.importObject);
await go.run(instance);
throw new Error("WASM runtime exited before completing evaluation");
