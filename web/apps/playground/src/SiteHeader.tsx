import { lazy, Suspense, useState } from "react";
import { formatHotkey, useHotkey } from "@flanksource/clicky-ui/hooks";
import { UiArrowUpRight, UiBraces, UiPlay, UiSearch } from "@flanksource/clicky-ui/icons";
import "@flanksource/clicky-ui/styles.css";
import "./landing.css";

const SiteSearch = lazy(() => import("./SiteSearch"));
export const repo = "https://github.com/flanksource/gomplate";

export function SiteHeader({ playground = "?playground" }: { playground?: string }) {
  const query = new URLSearchParams(location.search);
  const [open, setOpen] = useState(false);
  useHotkey("mod+k", () => setOpen((value) => !value));
  return (
    <header>
      <nav aria-label="Main">
        <a className="gp-brand" href={import.meta.env.BASE_URL}><UiBraces />gomplate</a>
        <a href="?docs" aria-current={query.has("docs") ? "page" : undefined}>Docs</a>
        <a href="?concepts" aria-current={query.has("concepts") ? "page" : undefined}>Concepts</a>
        <a href="?reference=cel" aria-current={query.has("reference") ? "page" : undefined}>Reference</a>
        <button className="gp-search" aria-haspopup="dialog" aria-expanded={open}
          aria-keyshortcuts="Meta+K Control+K" onClick={() => setOpen(true)}>
          <UiSearch /> Search <kbd>{formatHotkey("mod+k")}</kbd>
        </button>
        <a href={repo}>GitHub <UiArrowUpRight /></a>
        <a href={playground}><UiPlay /> Open playground</a>
      </nav>
      {open && <Suspense fallback={<span role="status">Loading search…</span>}>
        <SiteSearch onOpenChange={setOpen} />
      </Suspense>}
    </header>
  );
}
