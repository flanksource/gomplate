import { describe, expect, it } from "vitest";
import { completionProvider } from "../src/completion";
import { pathExpression } from "../src/environment";
import { spec } from "../src";
import type { Monaco } from "../src/types";

describe("pathExpression for go templates", () => {
  it.each([
    [["source", "TITLE"], ".source.TITLE"],
    [["source", "POLICY NUMBER"], '(index .source "POLICY NUMBER")'],
    [["source", "BEN:SURNAME"], '(index .source "BEN:SURNAME")'],
    [["rows", 0, "name"], '(index .rows 0 "name")'],
    [["Policy Number"], '(index . "Policy Number")'],
    [[], "."],
  ] as const)("renders %j as %s", (segments, expected) => {
    expect(pathExpression("gomplate", [...segments])).toBe(expected);
  });
});

// A stand-in for the two Monaco surfaces the provider reads: the item kinds and
// the text model of the line being completed.
const monaco = {
  languages: {
    CompletionItemKind: { Folder: 1, Field: 2, Function: 3, Method: 4, Keyword: 5, TypeParameter: 6 },
  },
} as unknown as Monaco;

function completionsAt(line: string, environment: unknown) {
  const provider = completionProvider(monaco, "gomplate", { spec, environment: () => environment });
  const model = {
    getLineContent: () => line,
    getWordUntilPosition: () => ({ startColumn: line.length + 1, endColumn: line.length + 1 }),
  };
  const { suggestions } = provider.provideCompletionItems(
    model as never,
    { lineNumber: 1, column: line.length + 1 } as never,
  );
  return suggestions.filter((item) => item.sortText?.startsWith("0")).map((item) => [item.label, item.insertText]);
}

describe("go template document completion", () => {
  it("offers every key of the object being completed, including keys a dotted path cannot spell", () => {
    const row = { source: { TITLE: "MRS", "POLICY NUMBER": "96020001", "CITY/TOWN": "HARARE" } };
    expect(completionsAt("{{ .source.", row)).toEqual([
      ["TITLE", ".source.TITLE"],
      ["POLICY NUMBER", '(index .source "POLICY NUMBER")'],
      ["CITY/TOWN", '(index .source "CITY/TOWN")'],
    ]);
  });
});
