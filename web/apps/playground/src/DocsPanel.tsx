import { useLayoutEffect, useRef, useState } from "react";
import reference from "virtual:gomplate-reference";
import { examplesFor, type Example } from "./examples";
import { functionCatalogueFlavour } from "./functionCatalogue";
import type { EvalLanguage, PlaygroundLanguage } from "./languages";

const guide: Record<EvalLanguage, string> = {
  cel: "Use top-level input fields as variables. Access nested fields with a dot. Use .? for optional fields and orValue() to supply a default. The Functions tab lists signatures and descriptions.",
  gotemplate: "The dot (.) holds the input document. Put expressions inside {{ and }}. A pipe (|) passes the result to the next function as its last argument. Use the Functions tab to look up available helpers.",
  jsonpath: "Start at the input root ($). Use a dot for a child field, [0] for the first array item, [*] for all items and .. for recursive descent. Inside a filter, @ refers to the current item.",
  javascript: "Top-level input fields are available as variables. The last expression supplies the result. The Otto interpreter supports ES5 syntax. Use var and function expressions for local variables and callbacks.",
};

/** A new object per navigation, so selecting the section already shown still scrolls to it. */
export interface ReferenceTarget {
  id: string;
}

interface DocsPanelProps {
  language: PlaygroundLanguage;
  section: ReferenceTarget | null;
  onExample: (example: Example) => void;
}

export function DocsPanel({ language, section, onExample }: DocsPanelProps) {
  const flavour = functionCatalogueFlavour(language.evalLanguage);
  const panel = useRef<HTMLElement>(null);
  const [topics, setTopics] = useState<{ id: string; title: string }[]>([]);

  function jump(id: string) {
    const target = panel.current?.querySelector(`#${CSS.escape(id)}`);
    target?.scrollIntoView({ block: "start" });
  }

  useLayoutEffect(() => {
    const headings = panel.current!.querySelectorAll("h2[id]");
    setTopics(Array.from(headings, (h) => ({ id: h.id, title: h.textContent ?? h.id })));
  }, []);

  useLayoutEffect(() => {
    if (section?.id) jump(section.id);
  }, [section]);

  return (
    <article ref={panel} className="playground-docs h-full space-y-4 overflow-auto px-4 pb-8 text-sm leading-relaxed">
      {flavour && (
        <label className="sticky top-0 flex items-center gap-3 border-b border-border bg-background py-2 text-xs">
          Jump to
          <select className="min-w-0 flex-1 rounded border border-border bg-background p-1" value="" onChange={(event) => jump(event.target.value)}>
            <option value="" disabled>Examples and reference sections…</option>
            {topics.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
      )}
      <h2 id="playground-examples" className="pt-2 text-lg font-semibold">{language.label} examples</h2>
      <p>{language.id === "cel-script"
        ? "Declare variables with let, iterate over rows with for and return a value. All three examples use the same pod data."
        : guide[language.evalLanguage]}</p>
      <p>Choose an example from the toolbar to load its expression and input together. Edit either pane and press Run to see the result.</p>
      {examplesFor(language.id).map((example) => (
        <section key={example.name}>
          <h3 className="mb-1 font-medium">
            <button className="text-primary underline" onClick={() => onExample(example)}>Load {example.name}</button>
          </h3>
          <pre className="overflow-x-auto rounded bg-muted p-3 text-xs"><code>{example.source}</code></pre>
        </section>
      ))}
      {flavour && (
        <div
          className="playground-reference"
          onClick={(event) => {
            const link = (event.target as Element).closest("a");
            if (!link?.getAttribute("href")?.startsWith("#")) return;
            event.preventDefault();
            jump(link.hash.slice(1));
          }}
          dangerouslySetInnerHTML={{ __html: reference[flavour].map((part) => part.html).join("") }}
        />
      )}
    </article>
  );
}
