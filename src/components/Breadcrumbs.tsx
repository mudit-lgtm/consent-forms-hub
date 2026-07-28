import { ChevronRight } from "lucide-react";
import { AppLink } from "./AppLink";

export function Breadcrumbs({
  trail,
  tone = "light",
}: {
  trail: { name: string; path: string }[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-1 text-sm ${dark ? "text-ink-muted" : "text-muted-foreground"}`}
      >
        {trail.map((item, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className={dark ? "text-ink-foreground" : "text-foreground"}>
                  {item.name}
                </span>
              ) : (
                <AppLink to={item.path} className={dark ? "hover:text-ink-foreground hover:underline" : "hover:text-foreground hover:underline"}>
                  {item.name}
                </AppLink>
              )}
              {!last && <ChevronRight className="size-3.5 shrink-0" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
