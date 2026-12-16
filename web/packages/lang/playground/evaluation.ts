export type EvalBackend = "server" | "wasm";

export interface EvalError {
  message: string;
  line?: number;
  column?: number;
}

export interface EvalResponse {
  result: string;
  value?: unknown;
  type?: string;
  error?: EvalError;
  durationMs: number;
}

export interface Evaluator {
  backend: EvalBackend;
  setBackend?: (backend: EvalBackend) => void;
  response: EvalResponse | null;
  pending: boolean;
  /** The source or input has changed since the shown result was produced. */
  stale: boolean;
  autoRun: boolean;
  setAutoRun: (next: boolean) => void;
  run: () => void;
}
