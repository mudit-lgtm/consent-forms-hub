import type { Faq } from "@/lib/seo";

export function FaqSection({ faqs, title = "Frequently Asked Questions" }: { faqs: Faq[]; title?: string }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-3xl">{title}</h2>
      <div className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {faqs.map((f) => (
          <details key={f.q} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
            <summary className="cursor-pointer list-none text-base font-semibold marker:content-none">
              <span className="flex items-start justify-between gap-4">
                {f.q}
                <span className="mt-0.5 shrink-0 text-muted-foreground transition-transform group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
