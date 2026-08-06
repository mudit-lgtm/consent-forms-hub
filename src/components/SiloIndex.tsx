import { ArrowRight } from "lucide-react";
import { AppLink } from "./AppLink";
import { siloById, type SiloId } from "@/data/forms";

/**
 * Full index of every page in a silo. Rendered on pillar pages so each pillar
 * links to all of its children.
 */
export function SiloIndex({ siloId }: { siloId: SiloId }) {
  const silo = siloById[siloId];
  const items = [...silo.forms, ...silo.guides];

  return (
    <section className="mt-14">
      <h2 className="font-display text-3xl">Every {silo.navLabel.toLowerCase()} on this site</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        All {items.length} pages in this category — each with a free PDF and Word download.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((f) => (
          <AppLink
            key={f.path}
            to={f.path}
            className="lift group flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-card"
          >
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{f.name}</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                {f.blurb}
              </span>
            </span>
            <ArrowRight className="mt-1 size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
          </AppLink>
        ))}
      </div>
    </section>
  );
}
