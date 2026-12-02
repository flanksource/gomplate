// @vitest-environment node
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const require = createRequire(import.meta.url);

it("exports Monarch registration and the function catalogue to Node", async () => {
  const name = "@flanksource/gomplate";
  const lang = await import(name);
  expect(lang.registerGomplateLanguages).toBeTypeOf("function");
  expect(lang.definitions.cel.monarch.tokenizer).toHaveProperty("root");
  expect(require(`${name}/spec`).spec.cel.functions.length).toBeGreaterThan(0);
});

it("ships the playground component entry and its stylesheet", async () => {
  const name = "@flanksource/gomplate/playground";
  const { GraphPanel, ResultPanel, SpecPanel, TokensPanel, EditorPane, RunControls, VerticalSplit } =
    await import(name);
  for (const component of [GraphPanel, ResultPanel, SpecPanel, TokensPanel, EditorPane, RunControls, VerticalSplit]) {
    expect(component).toBeTypeOf("function");
  }
  const css = readFileSync(require.resolve(`${name}.css`), "utf8");
  expect(css).toContain(".cursor-row-resize");
  expect(css).toContain("var(--destructive)");
});
