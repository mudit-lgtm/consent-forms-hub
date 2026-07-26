import { AlertTriangle } from "lucide-react";

export const DISCLAIMER_TEXT =
  "This document is a general template and does not constitute legal or medical advice. Consult a qualified professional for advice specific to your situation and jurisdiction.";

export function Disclaimer() {
  return (
    <aside className="mt-12 flex gap-3 rounded-xl border border-border bg-secondary p-4">
      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-accent-foreground" />
      <p className="text-sm leading-relaxed text-secondary-foreground">
        <strong className="font-semibold">Legal disclaimer:</strong> {DISCLAIMER_TEXT}
      </p>
    </aside>
  );
}
