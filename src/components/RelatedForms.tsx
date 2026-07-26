import { ArrowRight } from "lucide-react";
import { AppLink } from "./AppLink";
import { relatedFor, siloById, type SiloId } from "@/data/forms";

export function RelatedForms({ path, siloId }: { path: string; siloId: SiloId }) {
  const related = relatedFor(path, siloId);

  return (
    <section className="mt-12">
      <h2 className="font-display text-3xl">Related Consent Forms</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {related.map((f) => (
          <AppLink
            key={f.path}
            to={f.path}
            className="group flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-card transition-shadow hover:shadow-lift"
          >
            <span>
              <span className="block text-sm font-semibold">{f.name}</span>
              <span className="mt-1 block text-xs text-muted-foreground">{f.blurb}</span>
              {f.siloId !== siloId && (
                <span className="mt-2 inline-block rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">
                  {siloById[f.siloId].navLabel}
                </span>
              )}
            </span>
            <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </AppLink>
        ))}
      </div>
    </section>
  );
}
