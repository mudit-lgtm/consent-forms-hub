import type { Block, ConsentTemplate } from "@/lib/template-types";

/**
 * Visual mockup of a consent document rendered from its block definition.
 * Purely presentational — used for hero thumbnails and the sample section.
 */
export function DocPreview({
  template,
  variant = "full",
  className = "",
}: {
  template: ConsentTemplate;
  variant?: "full" | "thumb";
  className?: string;
}) {
  const blocks: Block[] = variant === "thumb" ? template.blocks.slice(0, 14) : template.blocks;
  const scale = variant === "thumb" ? "text-[7px] leading-[1.5]" : "text-[11px] leading-relaxed";

  return (
    <div
      aria-hidden
      className={`relative overflow-hidden rounded-lg border border-border bg-card px-5 py-5 text-card-foreground shadow-card ${scale} ${className}`}
    >
      <p className="text-center font-display text-[1.9em] leading-tight">{template.title}</p>
      <p className="mt-1 text-center text-[0.95em] text-muted-foreground">{template.subtitle}</p>
      <div className="mx-auto mt-3 h-px w-16 bg-border" />

      <div className="mt-3 space-y-2">
        {blocks.map((b, i) => {
          if (b.t === "h")
            return (
              <p key={i} className="pt-1 font-semibold tracking-wide uppercase">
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
                <span className="mt-[0.15em] inline-block size-[1em] shrink-0 rounded-[2px] border border-foreground/50" />
                <span className="text-muted-foreground">{b.text}</span>
              </p>
            );
          if (b.t === "field")
            return (
              <p key={i} className="flex items-baseline gap-2">
                <span className="shrink-0 text-muted-foreground">{b.label}</span>
                <span className="h-px min-w-8 flex-1 bg-border" />
              </p>
            );
          return (
            <p key={i} className="pt-2">
              <span className="block h-px w-2/3 bg-foreground/40" />
              <span className="mt-1 block text-muted-foreground">{b.label}</span>
            </p>
          );
        })}
      </div>

      {variant === "thumb" && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card to-transparent" />
      )}
    </div>
  );
}

/**
 * Consistent paper thumbnail used on related/index cards where no template
 * blocks are available. Fixed 4:3 crop so every card in a grid matches.
 */
export function PaperThumb({ label, tint = "bg-primary" }: { label: string; tint?: string }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-border bg-card">
      <div className={`absolute inset-x-0 top-0 h-1.5 ${tint}`} aria-hidden />
      <div className="flex h-full flex-col gap-[6px] px-4 pt-5 pb-4">
        <span className="mx-auto block h-2 w-2/3 rounded-full bg-foreground/25" aria-hidden />
        <span className="mx-auto mb-1.5 block h-1.5 w-1/3 rounded-full bg-border" aria-hidden />
        {[95, 88, 70, 92, 60, 84, 45].map((w, i) => (
          <span
            key={i}
            aria-hidden
            className="block h-[5px] rounded-full bg-border"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}

