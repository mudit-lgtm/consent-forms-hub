import { useMemo, useState } from "react";
import { Check, FileText, FileType2, Loader2, PencilLine } from "lucide-react";
import type { ConsentTemplate } from "@/lib/template-types";
import {
  deriveFields,
  hasAnyValue,
  missingRequired,
  type FormValues,
} from "@/lib/form-engine";
import { FilledDoc } from "./FilledDoc";

/**
 * Shared fill-online engine. Each page supplies only its template; the field
 * configuration is derived from the template's own block definition.
 * Everything runs client-side — no data leaves the browser.
 */
export function FillOnline({ template }: { template: ConsentTemplate }) {
  const fields = useMemo(() => deriveFields(template), [template]);
  const [values, setValues] = useState<FormValues>({});
  const [busy, setBusy] = useState<"pdf" | "docx" | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [tab, setTab] = useState<"form" | "preview">("form");
  const [failed, setFailed] = useState<string | null>(null);

  const started = hasAnyValue(values);
  const missing = missingRequired(fields, values);
  const complete = missing.length === 0;

  const set = (id: string, v: string | boolean) => {
    setValues((prev) => ({ ...prev, [id]: v }));
    setErrors((e) => (e.length ? e.filter((x) => x !== id) : e));
  };

  const download = async (kind: "pdf" | "docx") => {
    setFailed(null);
    if (missing.length) {
      setErrors(missing.map((m) => m.id));
      setTab("form");
      return;
    }
    setBusy(kind);
    try {
      const mod = await import("@/lib/generate");
      if (kind === "pdf") await mod.downloadPdf(template, values);
      else await mod.downloadDocx(template, values);
    } catch (e) {
      console.error(e);
      setFailed("The download failed to generate. Please try the other format or refresh the page.");
    } finally {
      setBusy(null);
    }
  };

  // Group fields under their section headings.
  const groups: { name: string; items: typeof fields }[] = [];
  for (const f of fields) {
    const last = groups[groups.length - 1];
    if (last && last.name === f.group) last.items.push(f);
    else groups.push({ name: f.group, items: [f] });
  }

  const inputCls =
    "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

  const formPane = (
    <div className="space-y-6">
      {groups.map((g) => (
        <fieldset key={g.name} className="space-y-3">
          <legend className="mb-2 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            {g.name}
          </legend>
          {g.items.map((f) => {
            const invalid = errors.includes(f.id);
            if (f.type === "checkbox")
              return (
                <label key={f.id} className="flex cursor-pointer gap-2.5 text-sm leading-snug">
                  <input
                    type="checkbox"
                    checked={values[f.id] === true}
                    onChange={(e) => set(f.id, e.target.checked)}
                    className="mt-0.5 size-4 shrink-0 accent-[var(--color-primary)]"
                  />
                  <span className="text-muted-foreground">{f.label}</span>
                </label>
              );
            return (
              <div key={f.id}>
                <label htmlFor={f.id} className="mb-1 block text-sm font-medium">
                  {f.label}
                  {f.required && <span className="ml-1 text-destructive">*</span>}
                </label>
                <input
                  id={f.id}
                  type={f.type === "signature" ? "text" : f.type}
                  value={String(values[f.id] ?? "")}
                  onChange={(e) => set(f.id, e.target.value)}
                  placeholder={f.type === "signature" ? "Type your full name to sign" : undefined}
                  aria-invalid={invalid || undefined}
                  className={`${inputCls} ${invalid ? "border-destructive ring-2 ring-destructive/20" : ""}`}
                />
                {invalid && (
                  <p className="mt-1 text-xs text-destructive">
                    {f.label} is required before you can download.
                  </p>
                )}
              </div>
            );
          })}
        </fieldset>
      ))}
    </div>
  );

  const previewPane = (
    <div className="lg:sticky lg:top-24 rounded-2xl border border-border bg-secondary/70 p-3 shadow-card">
      <FilledDoc template={template} fields={fields} values={values} showExamples={!started} />
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Live preview — this is exactly what the PDF and Word files contain.
      </p>
    </div>
  );

  // Progress: how many of the fields the user has actually answered.
  const answerable = fields.filter((f) => f.type !== "checkbox");
  const done = answerable.filter((f) => String(values[f.id] ?? "").trim() !== "").length;
  const pct = answerable.length ? Math.round((done / answerable.length) * 100) : 0;

  return (
    <section id="fill-online" className="mt-16 scroll-mt-24">
      <h2 className="font-display text-3xl">Fill out the {template.title} online</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Complete the fields below and download a finished document. Everything stays in your browser —
        no signup, no account, and nothing is sent to a server.
      </p>

      {/* Progress indicator */}
      <div className="mt-5 rounded-xl border border-border bg-secondary/60 p-4">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>
            {done} of {answerable.length} fields complete
          </span>
          <span className={complete ? "text-primary" : "text-muted-foreground"}>
            {complete ? "Ready to download" : `${pct}%`}
          </span>
        </div>
        <div
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-border"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Form completion"
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        {!complete && missing.length > 0 && (
          <p className="mt-2 text-xs text-muted-foreground">
            Still required: {missing.map((m) => m.label).join(", ")}.
          </p>
        )}
      </div>


      {/* Mobile tabs */}
      <div className="mt-6 flex gap-1 rounded-lg border border-border bg-secondary p-1 lg:hidden">
        {(["form", "preview"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
              tab === t ? "bg-card shadow-card" : "text-muted-foreground"
            }`}
          >
            {t === "form" ? <PencilLine className="size-4" /> : null}
            {t === "form" ? "Form" : "Preview"}
            {t === "preview" && complete && <Check className="size-4 text-primary" />}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className={`min-w-0 ${tab === "form" ? "" : "hidden lg:block"}`}>{formPane}</div>
        <div className={`min-w-0 ${tab === "preview" ? "" : "hidden lg:block"}`}>{previewPane}</div>
      </div>

      {started && (
        <div className="sticky bottom-3 z-30 mt-8 rounded-2xl border border-border bg-card/95 p-5 shadow-lift backdrop-blur supports-[backdrop-filter]:bg-card/80">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => download("pdf")}
              disabled={busy !== null}
              className="cta inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground disabled:opacity-60"
            >
              {busy === "pdf" ? <Loader2 className="size-4 animate-spin" /> : <FileText className="size-4" />}
              Download as PDF
            </button>
            <button
              type="button"
              onClick={() => download("docx")}
              disabled={busy !== null}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:bg-secondary hover:shadow-card disabled:opacity-60"
            >
              {busy === "docx" ? <Loader2 className="size-4 animate-spin" /> : <FileType2 className="size-4" />}
              Download as Word (.docx)
            </button>
            <span className="ml-auto hidden text-xs font-medium text-muted-foreground sm:block">
              {done}/{answerable.length} complete
            </span>
          </div>
          {errors.length > 0 && missing.length > 0 && (
            <p className="mt-3 text-sm font-medium text-destructive">
              Please complete: {missing.map((m) => m.label).join(", ")}.
            </p>
          )}
          {failed && <p className="mt-3 text-sm text-destructive">{failed}</p>}
          <p className="mt-3 text-xs text-muted-foreground">
            Your answers stay in the form after downloading, so you can adjust and export again.
          </p>
        </div>
      )}

    </section>
  );
}
