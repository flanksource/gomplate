import type { EvalResponse } from "@flanksource/gomplate/playground";
import type { EvalRequest } from "./api";

let worker: Worker | undefined;
const TIMEOUT_MS = 10_000;
const PAGES_STARTUP_MS = 60_000;

export function evaluateWasm(request: EvalRequest, signal?: AbortSignal): Promise<EvalResponse> {
  signal?.throwIfAborted();
  const current = worker ??= new Worker(new URL("./wasm.worker.ts", import.meta.url), { type: "module" });

  return new Promise((resolve, reject) => {
    const cleanup = () => {
      clearTimeout(timer);
      current.removeEventListener("message", onMessage);
      current.removeEventListener("error", onError);
      signal?.removeEventListener("abort", onAbort);
    };
    const terminate = () => {
      current.terminate();
      if (worker === current) worker = undefined;
    };
    const fail = (message: string) => {
      cleanup();
      terminate();
      resolve({ result: "", durationMs: 0, error: { message } });
    };
    const evaluationTimeout = () => fail("WASM evaluation exceeded 10 seconds");
    const onMessage = (event: MessageEvent<EvalResponse | { fatal: string } | "evaluating">) => {
      if (event.data === "evaluating") {
        clearTimeout(timer);
        timer = setTimeout(evaluationTimeout, TIMEOUT_MS);
        return;
      }
      if ("fatal" in event.data) {
        fail(event.data.fatal);
        return;
      }
      cleanup();
      resolve(event.data);
    };
    const onError = (event: ErrorEvent) => fail(`WASM evaluation failed: ${event.message}`);
    const onAbort = () => {
      cleanup();
      terminate();
      reject(signal?.reason);
    };
    let timer = import.meta.env.MODE === "pages"
      ? setTimeout(() => fail("WASM initialization exceeded 60 seconds"), PAGES_STARTUP_MS)
      : setTimeout(evaluationTimeout, TIMEOUT_MS);
    current.addEventListener("message", onMessage);
    current.addEventListener("error", onError);
    signal?.addEventListener("abort", onAbort, { once: true });
    current.postMessage(request);
  });
}
