import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { UiCheck, UiCopy } from "@flanksource/clicky-ui/icons";
import reference, { type Section } from "virtual:gomplate-reference";
import { SiteHeader } from "./SiteHeader";
import { defaultExample } from "./examples";
import { stateHref } from "./useUrlState";
import { pages, topics } from "./siteTopics";
import "./documentation.css";

type DocPage = typeof pages[number];

function topicFor(sections: Section[], id: string) {
  let start = sections.findIndex((part) => part.id === id);
  if (!id) return sections;
  if (start < 0) return [];
  while (start > 0 && sections[start].level > 2) start--;
  let end = start + 1;
  while (end < sections.length && sections[end].level > 2) end++;
  return sections.slice(start, end);
}

function Sidebar({ active, page }: { active: string; page: DocPage }) {
  const [filter, setFilter] = useState("");
  const [expanded, setExpanded] = useState(false);
  const term = filter.trim().toLowerCase();
  const aside = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const container = aside.current!;
    const link = container.querySelector<HTMLElement>('[aria-current="location"]');
    if (!link) return;
    const offset = link.getBoundingClientRect().top - container.getBoundingClientRect().top;
    const label = container.querySelector("label")!;
    if (offset < label.offsetHeight || offset + link.offsetHeight > container.clientHeight) {
      container.scrollTop += offset - container.clientHeight / 2;
    }
  }, [active, expanded]);
  return (
    <aside ref={aside} aria-label="Documentation" data-expanded={expanded}>
      <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? "Close topics" : "Browse topics and functions"}
      </button>
      <label>Find a topic or function
        <input type="search" value={filter} onChange={(e) => setFilter(e.target.value)} />
      </label>
      {topics.map((item) => {
        const current = item.key === page.key;
        const links = item.links.filter((link) => term
          ? link.title.toLowerCase().includes(term)
          : current && link.level === 2);
        return (
          <section key={item.key} onClick={(event) => {
            if ((event.target as Element).closest("a")) {
              setExpanded(false);
              setFilter("");
            }
          }}>
            <a href={item.href} aria-current={current ? "page" : undefined}>{item.name}</a>
            {term && !links.length && <small>No matches</small>}
            {links.map((part) => (
              <a key={part.href + ":" + part.title} href={part.href}
                aria-current={current && part.href === item.href + "#" + active ? "location" : undefined}>
                {part.title}
              </a>
            ))}
          </section>
        );
      })}
    </aside>
  );
}

function CopyPrompt({ parts, page }: { parts: Section[]; page: DocPage }) {
  const [status, setStatus] = useState("");
  const prompt = [
    "Use the following Flanksource Gomplate v4 documentation as context. Use the syntax and functions shown here and explain any assumptions about the input.",
    page.name + " · " + location.href,
    parts.map((part) => part.markdown).join("").trim(),
  ].join("\n\n");
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Copied");
      window.setTimeout(() => setStatus(""), 2200);
    } catch {
      setStatus("Clipboard unavailable. Select and copy the Markdown below.");
    }
  }
  return (
    <div className="gp-copy">
      <button onClick={copy} title="Copy this topic as Markdown with its source URL">
        {status === "Copied" ? <UiCheck /> : <UiCopy />} Copy for AI
      </button>
      <span role="status">{status}</span>
      {status && status !== "Copied" && <textarea aria-label="Markdown" readOnly value={prompt} onFocus={(e) => e.target.select()} />}
    </div>
  );
}

export default function Documentation() {
  const id = location.hash.slice(1);
  const query = new URLSearchParams(location.search);
  const key = query.get("reference") || (query.has("concepts") ? "concepts" : "docs");
  const page = pages.find((item) => item.key === key);
  if (!page || (id && !reference[page.key].some((part) => part.id === id))) {
    return <div className="gp-home"><SiteHeader /><p>Topic unavailable. <a href={page?.href ?? "?docs"}>Browse documentation</a></p></div>;
  }
  return <Reader id={id} current={page} />;
}

function Reader({ id, current }: { id: string; current: DocPage }) {
  const isReference = current.key === "cel" || current.key === "gotemplate";
  const parts = topicFor(reference[current.key], isReference ? id : "");
  const topic = parts[0];
  const selected = parts.find((part) => part.id === id && part.level === 3);
  const language = current.key === "gotemplate" ? "gomplate" : topic.id === "cel-script" ? "cel-script" : "cel";
  const { source, input } = defaultExample(language);
  const playground = "?playground" + stateHref({ language, source, input });
  const article = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = article.current!;
    void import("./highlight").then(({ highlight }) => highlight(root));
  }, [topic]);
  useLayoutEffect(() => {
    document.title = (selected?.title ?? topic.title) + " · Gomplate";
    const target = document.getElementById(id);
    if (target && target.id !== topic.id) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [id, topic, selected]);
  return (
    <div className="gp-home gp-docs">
      <SiteHeader playground={playground} />
      <main>
        <Sidebar page={current} active={topic.level === 2 ? topic.id : id} />
        <div className="gp-reader">
          <div className="gp-tools">
            <span className="gp-kicker">{current.name}</span>
            <CopyPrompt key={id} page={current} parts={selected ? [selected] : parts} />
          </div>
          {isReference && !id && (
            <div className="gp-actions">
              <a href="#function-index">Function index</a>
              {current.key === "cel" && <a href="#cel-script">CEL Script guide</a>}
            </div>
          )}
          <article ref={article} key={topic.id} dangerouslySetInnerHTML={{ __html: parts.map((part) => part.html).join("") }} />
        </div>
      </main>
    </div>
  );
}
