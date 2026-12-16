import reference from "virtual:gomplate-reference";

export const pages = [
  { key: "docs", name: "Get started", href: "?docs" },
  { key: "concepts", name: "Concepts", href: "?concepts" },
  { key: "cel", name: "CEL expressions", href: "?reference=cel" },
  { key: "gotemplate", name: "Go templates", href: "?reference=gotemplate" },
] as const;

export const topics = pages.map(({ key, name, href }) => {
  const links = reference[key].map(({ id, title, level }) => ({
    title, level, href: level === 1 ? href : href + "#" + id,
  }));
  const seen = new Set(links.map((link) => link.title));
  const entries = key === "cel"
    ? [...reference.spec.cel.functions, ...reference.spec.cel.macros]
    : key === "gotemplate" ? reference.spec.gotemplate.functions : [];
  for (const entry of entries) {
    if (!entry.docsUrl || seen.has(entry.name)) continue;
    seen.add(entry.name);
    links.push({ title: entry.name, href: entry.docsUrl, level: 3 });
  }
  return { key, name, href, links };
});
