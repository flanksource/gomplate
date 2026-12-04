import { spawn, type ChildProcess } from "node:child_process";
import { createInterface } from "node:readline";
import type { Logger, Plugin } from "vite";

export interface EvalServerOptions {
  /** Repository root, where `go run` is invoked. */
  repoRoot: string;
  /** Loopback host the Go server listens on. */
  host: string;
  /** Preferred port; Go retains its listener or allocates another on conflict. */
  port: number;
}

function killStartup(child: ChildProcess, logger: Pick<Logger, "error">) {
  if (child.pid === undefined) return;
  try {
    if (process.platform === "win32") child.kill("SIGKILL");
    else process.kill(-child.pid, "SIGKILL");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ESRCH") {
      logger.error(`[gomplate] could not terminate eval server: ${error}`);
    }
  }
}

/** Starts Go and resolves only after it reports its retained listener address. */
export async function startEvalServer({ repoRoot, host, port, logger, signal }: EvalServerOptions & {
  logger: Pick<Logger, "info" | "error">;
  signal?: AbortSignal;
}): Promise<{ port: number; stop: () => void }> {
  signal?.throwIfAborted();
  const child = spawn("go", ["run", "./cmd/playground", "-addr", `${host}:${port}`, "-dynamic-port", "-watch-stdin"], {
    cwd: repoRoot,
    stdio: ["pipe", "pipe", "pipe"],
    // On POSIX, put the Go tool and its compiler/server children in their own group.
    detached: process.platform !== "win32",
  });
  const stop = () => {
    // Closing stdin reaches the compiled grandchild as well as `go run`.
    if (!child.stdin.writableEnded) child.stdin.end();
  };
  return new Promise((resolve, reject) => {
    let ready = false;
    let settled = false;
    let killTimer: ReturnType<typeof setTimeout> | undefined;
    const finishStartup = () => {
      settled = true;
      clearTimeout(timeout);
      signal?.removeEventListener("abort", abort);
    };
    const cancel = (error: Error) => {
      if (settled) return;
      finishStartup();
      stop();
      killTimer = setTimeout(() => killStartup(child, logger), 1000);
      reject(error);
    };
    const abort = () => cancel(new Error("eval server startup cancelled"));
    const timeout = setTimeout(() => cancel(new Error("eval server did not bind within 120 seconds")), 120_000);
    signal?.addEventListener("abort", abort, { once: true });
    const lines = createInterface({ input: child.stdout });
    lines.on("line", (line) => {
      logger.info(`[gomplate] ${line}`);
      const prefix = `playground: listening on ${host}:`;
      if (settled || !line.startsWith(prefix)) return;
      const boundPort = Number(line.slice(prefix.length));
      if (!Number.isInteger(boundPort) || boundPort < 1 || boundPort > 65535) {
        cancel(new Error(`invalid eval server bound address: ${line}`));
        return;
      }
      ready = true;
      finishStartup();
      resolve({ port: boundPort, stop });
    });
    child.stderr.on("data", (chunk: Buffer) => logger.error(`[gomplate] ${chunk.toString().trimEnd()}`));
    child.stdin.on("error", (error) => {
      if (!child.stdin.writableEnded) cancel(error);
    });
    child.once("error", (error) => {
      finishStartup();
      lines.close();
      reject(error);
    });
    child.once("exit", (code, signal) => {
      finishStartup();
      clearTimeout(killTimer);
      lines.close();
      if (!ready) reject(new Error(`eval server exited before binding (code ${code}, signal ${signal})`));
      else if (code !== 0) logger.error(`[gomplate] eval server exited (code ${code}, signal ${signal})`);
    });
  });
}

/** Runs the evaluator during development and points Vite at its bound port.
 * Set GOMPLATE_PLAYGROUND_SERVER=0 to manage the evaluator yourself.
 */
export function evalServer(options: EvalServerOptions): Plugin {
  let startup: AbortController | undefined;
  let stopChild: (() => void) | undefined;
  const stop = () => {
    startup?.abort();
    stopChild?.();
    stopChild = undefined;
    for (const signal of ["SIGINT", "SIGTERM", "exit"] as const) process.off(signal, stop);
  };
  return {
    name: "gomplate-eval-server",
    apply: "serve",
    async configureServer(server) {
      if (process.env.VITEST) return;
      if (process.env.GOMPLATE_PLAYGROUND_SERVER === "0") {
        server.config.logger.info(`[gomplate] eval server not started; expecting one on :${options.port}`);
        return;
      }
      const proxy = server.config.server.proxy?.["/api"];
      if (!proxy || typeof proxy === "string") throw new Error("eval server requires the /api proxy configuration");
      const controller = new AbortController();
      startup = controller;
      for (const signal of ["SIGINT", "SIGTERM", "exit"] as const) process.once(signal, stop);
      server.httpServer?.once("close", stop);
      try {
        const running = await startEvalServer({ ...options, logger: server.config.logger, signal: controller.signal });
        if (controller.signal.aborted) {
          running.stop();
          throw new Error("eval server startup cancelled");
        }
        stopChild = running.stop;
        proxy.target = `http://${options.host}:${running.port}`;
      } catch (error) {
        server.httpServer?.off("close", stop);
        stop();
        throw error;
      } finally {
        startup = undefined;
      }
    },
    closeBundle: stop,
  };
}
