import type { Block, ConsentTemplate } from "@/lib/template-types";
import type { FormField, FormValues } from "@/lib/form-engine";
import { formatDocDate } from "@/lib/date-format";

/**
 * Isolated, print-styled render of the *document only* — title, fields, values,
 * signature lines and a minimal branding footer. Never includes page chrome.
 * Used as the live preview; the PDF/DOCX exports are generated from the same
 * template + values pair, so output matches what the user sees here.
 */
export function FilledDoc({
  template,
  fields,
  values,
  showExamples = true,
}: {
  template: ConsentTemplate;
  fields: FormField[];
  values: FormValues;
  showExamples?: boolean;
}) {
  const byId = new Map(fields.map((f) => [f.id, f]));
  const style = template.dateStyle ?? "intl";
  const val = (id: string) => formatDocDate(String(values[id] ?? "").trim(), style);

  const filled = (id: string) => {
    const v = val(id);
    if (v) return <span className="font-medium text-foreground">{v}</span>;
    if (!showExamples) return <span className="text-transparent">—</span>;
    return (
      <span className="text-muted-foreground/60 italic">
        {formatDocDate(byId.get(id)?.example ?? "", style)}
      </span>
    );
  };

  return (
    <div className="rounded-lg border border-border bg-card px-6 py-7 text-[11px] leading-relaxed text-card-foreground shadow-card sm:px-9 sm:py-10">
      <p className="text-center font-display text-[1.9em] leading-tight">{template.title}</p>
      <p className="mt-1 text-center text-[0.95em] text-muted-foreground">{template.subtitle}</p>
      <div className="mx-auto mt-3 h-px w-16 bg-border" />

      <div className="mt-4 space-y-2.5">
        {(template.blocks as Block[]).map((b, i) => {
          const id = `b${i}`;
          if (b.t === "h")
            return (
              <p key={i} className="border-b border-border pt-3 pb-1 font-semibold tracking-wide uppercase">
                {b.text}
              </p>
            );
          if (b.t === "p")
            return (
              <p key={i} className="text-muted-foreground">
                {b.text}
              </p>
            );
          if (b.t === "check")
            return (
              <p key={i} className="flex gap-2">
                <span className="mt-[0.15em] flex size-[1.05em] shrink-0 items-center justify-center rounded-[2px] border border-foreground/50 text-[0.8em] leading-none font-bold">
                  {values[id] === true ? "\u2715" : ""}
                </span>
                <span className="text-muted-foreground">{b.text}</span>
              </p>
            );
          if (b.t === "field")
            return (
              <p key={i} className="flex items-baseline gap-2">
                <span className="max-w-[60%] shrink-0 break-words text-muted-foreground">{b.label}:</span>
                <span className="min-w-0 flex-1 break-words border-b border-border pb-0.5">{filled(id)}</span>
              </p>
            );
          return (
            <div key={i} className="grid gap-3 pt-3 sm:grid-cols-[3fr_2fr]">
              <div>
                <span className="block border-b border-foreground/40 pb-0.5 font-display text-[1.5em] leading-tight">
                  {filled(id)}
                </span>
                <span className="mt-1 block text-muted-foreground">{b.label}</span>
              </div>
              <div>
                <span className="block border-b border-foreground/40 pb-0.5">{filled(`${id}-date`)}</span>
                <span className="mt-1 block text-muted-foreground">Date</span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-8 border-t border-border pt-3 text-[0.85em] text-muted-foreground/80 italic">
        Free template from consentforms.xyz — general information only, not legal or medical advice.
      </p>
    </div>
  );
}
