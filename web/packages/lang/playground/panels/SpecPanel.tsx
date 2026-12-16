import { useMemo } from "react";
import { Badge, DataTable } from "@flanksource/clicky-ui";
import type { DataTableColumn } from "@flanksource/clicky-ui";
import type { GomplateSpec, SpecFunction, SpecMacro } from "../../src/types.js";

export interface SpecPanelProps {
  /** Which catalogue to browse. */
  flavour: "cel" | "gotemplate";
  /** The catalogue itself — the server's when it has one, gomplate's otherwise. */
  spec: GomplateSpec;
  onReference?: (url: string) => boolean;
}

interface FunctionRow extends Record<string, unknown> {
  name: string;
  namespace: string;
  signature: string;
  kind: string;
  doc: string;
  docsUrl: string | undefined;
}

/** Browses the evaluator's functions and CEL macros. */
export function SpecPanel({ flavour, spec, onReference }: SpecPanelProps) {
  const rows = useMemo(() => {
    const entries = spec[flavour].functions.map(toRow);
    if (flavour === "cel") entries.push(...spec.cel.macros.map(macroRow));
    return entries;
  }, [flavour, spec]);

  const columns: DataTableColumn<FunctionRow>[] = [
    {
      key: "name",
      label: "Function or macro",
      sortable: true,
      grow: true,
      hideable: false,
      render: (_, { name, docsUrl, kind, signature, doc }) => (
        <div className="space-y-1 whitespace-normal break-words py-1">
          <div className="flex items-center gap-2 font-mono">
            {docsUrl ? (
              <a
                className="text-primary underline"
                href={docsUrl}
                onClick={(event) => {
                  if (onReference?.(docsUrl)) event.preventDefault();
                }}
              >{name}</a>
            ) : name}
            <Badge variant="outline">{kind === "member" ? "member only" : kind}</Badge>
          </div>
          <div className="whitespace-pre-wrap font-mono text-xs text-muted-foreground">{signature}</div>
          <div className="text-xs">{doc}</div>
        </div>
      ),
    },
    { key: "namespace", label: "Namespace", sortable: true, filterable: true, shrink: true },
    { key: "kind", label: "Call", filterable: true, shrink: true },
    { key: "signature", label: "Signatures" },
    { key: "doc", label: "Description" },
  ];

  return (
    <DataTable
      data={rows}
      columns={columns}
      defaultHiddenColumns={["namespace", "kind", "signature", "doc"]}
      autoFilter
      showGlobalFilter
      globalFilterPlaceholder="Filter functions…"
      defaultSort={{ key: "name", dir: "asc" }}
      emptyMessage="No functions in this catalogue."
      className="h-full"
    />
  );
}

function toRow(fn: SpecFunction): FunctionRow {
  return {
    name: fn.name,
    namespace: fn.namespace ?? "",
    signature: signatureOf(fn),
    kind: fn.memberOnly ? "member" : "global",
    doc: fn.doc ?? "",
    docsUrl: fn.docsUrl,
  };
}

function signatureOf(fn: SpecFunction): string {
  if (fn.signature) return fn.name + fn.signature;

  return (fn.overloads ?? []).map(({ member, args, result }) => {
    const receiver = member ? `${args[0]}.` : "";
    return `${receiver}${fn.name}(${args.slice(member ? 1 : 0).join(", ")}) -> ${result}`;
  }).join("\n");
}

function macroRow(macro: SpecMacro): FunctionRow {
  const call = macro.receiverStyle ? `value.${macro.name}` : macro.name;
  return {
    name: macro.name,
    namespace: "",
    kind: "macro",
    signature: `${call}(…) · ${macro.argCount ? `${macro.argCount} arguments` : "variadic"}`,
    doc: macro.doc ?? "",
    docsUrl: macro.docsUrl,
  };
}
