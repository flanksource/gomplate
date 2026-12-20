import { useEffect, useRef, useState } from "react";
import { UiArrowRight, UiArrowUpRight, UiBraces, UiCheck, UiCode2, UiCopy, UiFileText, UiPlay, UiTerminal } from "@flanksource/clicky-ui/icons";
import { scripts } from "./examples";
import { stateHref } from "./useUrlState";
import { evaluateWasm } from "./wasm";
import { SiteHeader, repo } from "./SiteHeader";

const install = "go get github.com/flanksource/gomplate/v4";
const guide = "?reference=cel#cel-script";

function Install() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(install);
      setStatus("Copied");
      window.setTimeout(() => setStatus(""), 2000);
    } catch {
      setStatus("Select the command to copy it manually.");
    }
  }
  return (
    <div className="gp-install">
      <code>{install}</code>
      <button onClick={copy} aria-label="Copy Go install command">{status === "Copied" ? <UiCheck /> : <UiCopy />}</button>
      <span role="status">{status}</span>
    </div>
  );
}

function Code({ text, language }: { text: string; language: string }) {
  const block = useRef<HTMLPreElement>(null);
  useEffect(() => {
    const pre = block.current!;
    void import("./highlight").then(({ highlight }) => highlight(pre));
  }, [text, language]);
  return <pre ref={block} key={text}><code className={"language-" + language}>{text.trimEnd()}</code></pre>;
}

function ScriptDemo() {
  const [script, setScript] = useState(scripts[0]);
  const [showInput, setShowInput] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState("");
  const href = "?playground" + stateHref({ language: "cel-script", source: script.source, input: script.input });
  const pending = useRef<AbortController | undefined>(undefined);
  useEffect(() => () => pending.current?.abort(), []);
  async function run() {
    const controller = new AbortController();
    pending.current = controller;
    setRunning(true);
    try {
      const response = await evaluateWasm({ language: "cel", source: script.source, input: script.input }, controller.signal);
      setResult(response.error?.message ?? response.result);
    } catch (error) {
      if (!controller.signal.aborted) setResult(String(error));
    } finally {
      setRunning(false);
    }
  }
  return (
    <section className="gp-demo" aria-label="Run a CEL Script example">
      <div className="gp-bar">
        <button aria-pressed={!showInput} onClick={() => setShowInput(false)}><UiCode2 /> CEL Script</button>
        <button aria-pressed={showInput} onClick={() => setShowInput(true)}>pods.yaml</button>
        <button className="gp-run" disabled={running} onClick={run}><UiPlay /> Run</button>
      </div>
      <Code language={showInput ? "yaml" : "cel"} text={showInput ? script.input : script.source} />
      <div className="gp-output">
        <span>Output</span>
        <output>{running ? "Running in browser…" : result || "Press Run to evaluate"}</output>
        <a href={href}>Edit <UiArrowUpRight /></a>
      </div>
      <div className="gp-picker">
        {scripts.map((item) => (
          <button key={item.name} disabled={running} aria-pressed={item === script} onClick={() => {
            setScript(item);
            setShowInput(false);
            setResult("");
          }}>{item.name}</button>
        ))}
      </div>
      <p>{script.detail}</p>
    </section>
  );
}

const resources = [
  { icon: UiCode2, name: "CEL Script", text: "Use variables, loops and early returns to turn a collection into a result.", href: guide },
  { icon: UiBraces, name: "CEL expressions", text: "Filter lists, handle missing keys and calculate percentiles in a single expression.", href: "?reference=cel#function-index" },
  { icon: UiFileText, name: "Go templates", text: "Render YAML, JSON and text with pipelines, conditionals and reusable functions.", href: "?reference=gotemplate#function-index" },
  { icon: UiTerminal, name: "Command line", text: "Use ceval to evaluate local files or serve the playground on your machine.", href: "?docs#use-the-command-line" },
];

export default function Landing() {
  return (
    <div className="gp-home">
      <SiteHeader />
      <main>
        <div className="gp-hero">
          <div>
            <div className="gp-kicker">Flanksource <span>/</span> Open source</div>
            <h1>Expressions and<br /><em>templates for Go.</em></h1>
            <p>Query YAML and JSON with CEL, JSONPath or JavaScript. Render Go templates and run CEL scripts in your browser, CLI or Go application.</p>
            <div className="gp-actions">
              <a href="?playground">Open playground <UiArrowRight /></a>
              <a href={guide}>Read the guide</a>
            </div>
            <Install />
          </div>
          <ScriptDemo />
        </div>
        <section className="gp-resources" aria-label="Documentation and downloads">
          {resources.map(({ icon: Icon, name, text, href }) => (
            <a href={href} key={name}>
              <Icon />
              <h2>{name} <UiArrowRight /></h2>
              <p>{text}</p>
            </a>
          ))}
        </section>
      </main>
      <footer>
        <a href="https://www.flanksource.com">Flanksource <UiArrowUpRight /></a>
        <a href={repo + "/blob/main/LICENSE"}>MIT License</a>
        <a href={repo + "/releases"}>Releases</a>
      </footer>
    </div>
  );
}
