// Monaco freezes its service registry on first use. Load the same contributions as the editor.
import * as monaco from "monaco-editor";
import { GOMPLATE_DARK_THEME, registerGomplateLanguages } from "@flanksource/gomplate";
import reference from "virtual:gomplate-reference";

registerGomplateLanguages(monaco, { spec: reference.spec, completions: false, hovers: false });

export async function highlight(root: HTMLElement) {
  if (!root.isConnected) return;
  monaco.editor.setTheme(GOMPLATE_DARK_THEME);
  await Promise.all(Array.from(root.querySelectorAll("pre > code[class^='language-']"), async (code) => {
    const language = code.className.slice("language-".length);
    const text = code.textContent ?? "";
    const html = await monaco.editor.colorize(text.replace(/\n$/, ""), language === "sh" ? "shell" : language, { tabSize: 2 });
    if (!code.isConnected || code.textContent !== text) return;
    // Monaco emits display spacing for normal HTML. A pre already preserves whitespace.
    code.innerHTML = html.replace(/&nbsp;|\u00a0/g, " ").replaceAll("<br/>", "\n").trimEnd();
  }));
}
