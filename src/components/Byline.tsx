import { CalendarDays, ExternalLink, ShieldCheck } from "lucide-react";
import { AUTHOR, CLINICAL_NOTE, LAST_UPDATED_ISO, LAST_UPDATED_LABEL, SOURCING_NOTE } from "@/lib/author";
import type { SiloId } from "@/data/forms";

const CLINICAL_SILOS: SiloId[] = ["medical", "nhs", "hipaa"];

/**
 * Authorship + freshness block shown near the top of every content page.
 * Tone must stay honest: the author is a publisher, not a professional adviser.
 */
export function Byline({ siloId, tone = "light" }: { siloId?: SiloId; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div
      className={
        dark
          ? "mt-6 rounded-xl border border-ink-border bg-ink-border/20 p-4 text-sm text-ink-muted"
          : "mt-6 rounded-xl border border-border bg-secondary p-4 text-sm text-secondary-foreground"
      }
    >
      <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className={dark ? "font-semibold text-ink-foreground" : "font-semibold"}>
          Written by{" "}
          <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2">
            {AUTHOR.name}
            <ExternalLink className="ml-1 inline size-3" aria-hidden />
          </a>
        </span>
        <span>
          {AUTHOR.role} · {AUTHOR.credential}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays className="size-3.5" aria-hidden />
          Last updated: <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_LABEL}</time>
        </span>
      </p>
      <p className="mt-2 flex gap-2 leading-relaxed">
        <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
        <span>
          {SOURCING_NOTE}
          {siloId && CLINICAL_SILOS.includes(siloId) ? ` ${CLINICAL_NOTE}` : ""}
        </span>
      </p>
    </div>
  );
}
