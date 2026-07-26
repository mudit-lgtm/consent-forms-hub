import { useState } from "react";
import { Download, FileText, FileType2, Loader2 } from "lucide-react";
import type { ConsentTemplate } from "@/lib/template-types";

export function DownloadCard({ template }: { template: ConsentTemplate }) {
  const [busy, setBusy] = useState<"pdf" | "docx" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = async (kind: "pdf" | "docx") => {
    setBusy(kind);
    setError(null);
    try {
      const mod = await import("@/lib/generate");
      if (kind === "pdf") await mod.downloadPdf(template);
      else await mod.downloadDocx(template);
    } catch (e) {
      console.error(e);
      setError("The download failed to generate. Please try the other format or refresh the page.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <section id="download" className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-card">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Download className="size-5" />
        </span>
        <div>
          <h2 className="font-display text-2xl leading-tight">Download the free template</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {template.title} — fully formatted and ready to print or edit. No signup, no email
            required.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => run("pdf")}
          disabled={busy !== null}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {busy === "pdf" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <FileText className="size-4" />
          )}
          Download PDF
        </button>
        <button
          type="button"
          onClick={() => run("docx")}
          disabled={busy !== null}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold transition-colors hover:bg-secondary disabled:opacity-60"
        >
          {busy === "docx" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <FileType2 className="size-4" />
          )}
          Download Word (.docx)
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
    </section>
  );
}
