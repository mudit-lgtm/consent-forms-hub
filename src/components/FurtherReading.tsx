import { ExternalLink } from "lucide-react";
import { sourcesBySilo } from "@/data/sources";
import type { SiloId } from "@/data/forms";

/**
 * Outbound citations to official/authoritative sources for the silo.
 * Rendered on every content page so each page carries 1-2 external links.
 */
export function FurtherReading({ siloId }: { siloId: SiloId }) {
  const sources = sourcesBySilo[siloId];
  if (!sources?.length) return null;

  return (
    <section className="mt-14">
      <h2 className="font-display text-3xl">Authoritative sources</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Official guidance we cross-checked this template against.
      </p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {sources.map((s) => (
          <li key={s.href} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer external"
              className="inline-flex items-start gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              {s.label}
              <ExternalLink className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            </a>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
