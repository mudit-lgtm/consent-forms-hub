import { ArrowRight } from "lucide-react";
import { AppLink } from "./AppLink";
import { PaperThumb } from "./DocPreview";
import { relatedFor, siloById, type SiloId } from "@/data/forms";
import { siloTint } from "@/lib/silo-style";

export function RelatedForms({ path, siloId }: { path: string; siloId: SiloId }) {
  const related = relatedFor(path, siloId);

  return (
    <section className="mt-14">
      <h2 className="font-display text-3xl">Related Consent Forms</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {related.map((f) => (
          <AppLink
            key={f.path}
            to={f.path}
            className="lift group flex flex-col rounded-xl border border-border bg-card p-4 shadow-card"
          >
            <PaperThumb label={f.name} tint={siloTint[f.siloId]} />
            <span className="mt-4 block text-sm font-semibold">{f.name}</span>
            <span className="mt-1 block flex-1 text-xs leading-relaxed text-muted-foreground">
              {f.blurb}
            </span>
            <span className="mt-3 flex items-center gap-1 text-xs font-semibold text-primary">
              {f.siloId !== siloId ? siloById[f.siloId].navLabel : f.path === siloById[f.siloId].pillarPath ? "View category" : "View template"}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </AppLink>
        ))}
      </div>
    </section>
  );
}
