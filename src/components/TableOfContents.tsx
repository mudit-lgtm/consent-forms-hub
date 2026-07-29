import { List } from "lucide-react";

export interface TocItem {
  id: string;
  label: string;
}

/** Sticky desktop sidebar TOC + collapsible mobile version. */
export function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null;

  const links = (
    <ol className="space-y-2 text-sm">
      {items.map((it, i) => (
        <li key={it.id} className="flex gap-2">
          <span className="w-4 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
            {i + 1}
          </span>
          <a
            href={`#${it.id}`}
            className="text-muted-foreground transition-colors hover:text-primary hover:underline"
          >
            {it.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {/* Mobile: collapsible */}
      <details className="mb-8 rounded-xl border border-border bg-card p-4 shadow-card lg:hidden">
        <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          <List className="size-4 text-primary" />
          On this page
        </summary>
        <div className="mt-4">{links}</div>
      </details>

      {/* Desktop: sticky sidebar */}
      <aside className="hidden lg:block">
        <nav
          aria-label="Table of contents"
          className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-xl border border-border bg-card p-5 shadow-card"
        >
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase">
            <List className="size-3.5 text-primary" />
            On this page
          </p>
          {links}
        </nav>
      </aside>
    </>
  );
}
