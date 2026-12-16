import { createRoot } from "react-dom/client";
import { followSiteLink } from "./siteNavigation";
import { decode } from "./useUrlState";

const container = document.getElementById("app");
const notice = document.getElementById("site-error");
if (!container || !notice) throw new Error("Missing Gomplate page containers");

function showFailure(error: unknown) {
  console.error("Gomplate page failed", error);
  notice!.hidden = false;
}

const root = createRoot(container, { onUncaughtError: showFailure });
const pages = import.meta.env.MODE === "pages";
let navigation = 0;

async function renderPage() {
  const request = ++navigation;
  const query = new URLSearchParams(location.search);
  const editor = !pages || query.has("playground") || query.has("eval") || decode(location.hash);
  const docs = query.has("docs") || query.has("concepts") || query.has("reference");
  notice!.hidden = true;
  try {
    // Keep the previous React tree or the initial HTML in place until the route is ready.
    const Page = editor ? (await import("./App")).App
      : docs ? (await import("./Documentation")).default : (await import("./Landing")).default;
    if (request !== navigation) return;
    if (!editor) document.documentElement.dataset.theme = "dark";
    if (editor || !docs) {
      document.title = editor ? "Gomplate · Playground" : "Gomplate · Expressions and templates for Go";
      window.scrollTo(0, 0);
    }
    root.render(<Page key={location.search} />);
  } catch (error) {
    if (request === navigation) showFailure(error);
  }
}

if (pages) {
  document.addEventListener("click", followSiteLink);
  window.addEventListener("gomplate:navigate", renderPage);
  window.addEventListener("popstate", renderPage);
}
void renderPage();
