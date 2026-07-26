import { useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { AppLink } from "./AppLink";
import { silos } from "@/data/forms";

export function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ...silos.map((s) => ({ to: s.pillarPath, label: s.navLabel })),
    { to: "/all-consent-forms/", label: "Browse All Consent Forms" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <AppLink to="/" className="flex shrink-0 items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <FileText className="size-4" />
          </span>
          <span className="font-display text-xl leading-none">
            ConsentForms<span className="text-muted-foreground">.xyz</span>
          </span>
        </AppLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <AppLink
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "rounded-md px-3 py-2 text-sm text-foreground bg-secondary" }}
            >
              {l.label}
            </AppLink>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-md border border-border p-2 lg:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 py-2 lg:hidden">
          {links.map((l) => (
            <AppLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block rounded-md px-2 py-2.5 text-sm text-foreground"
            >
              {l.label}
            </AppLink>
          ))}
        </nav>
      )}
    </header>
  );
}
