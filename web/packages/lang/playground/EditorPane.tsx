import type { ReactNode } from "react";

export interface EditorPaneProps {
  label: string;
  hint?: string | undefined;
  /** Use the error tone for a parse failure in this pane. */
  hintTone?: "muted" | "error";
  children: ReactNode;
}

export function EditorPane({ label, hint, hintTone = "muted", children }: EditorPaneProps) {
  return (
    <section className="flex h-full min-h-0 flex-col bg-background">
      <header className="flex h-[33px] shrink-0 items-baseline gap-2 px-4 py-2">
        <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </h2>
        {hint ? (
          <span
            className={`truncate text-[11px] ${
              hintTone === "error" ? "text-destructive" : "text-muted-foreground/70"
            }`}
            title={hint}
          >
            {hint}
          </span>
        ) : null}
      </header>
      <div className="min-h-0 flex-1 [&_[data-slot=monaco-editor]]:h-full [&_[data-slot=monaco-editor]]:rounded-none [&_[data-slot=monaco-editor]]:border-0 [&_[data-slot=monaco-editor]]:border-t">
        {children}
      </div>
    </section>
  );
}
