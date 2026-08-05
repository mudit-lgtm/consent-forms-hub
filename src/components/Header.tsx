import { useState } from "react";
import { Menu, X, FileText, ArrowRight } from "lucide-react";
import { AppLink } from "./AppLink";
import { silos } from "@/data/forms";

export function Header() {
  const [open, setOpen] = useState(false);

  const shortLabels: Record<string, string> = {
    "Interview Consent Forms": "Interview",
    "Medical Consent Forms": "Medical",
    "Travel & Minor Consent Forms": "Travel",
    "NHS Consent Forms": "NHS",
    "Photo & Video Release": "Photo & Video",
    "Waiver & Release Forms": "Waivers",
    "HIPAA & Medical Release": "HIPAA",
  };

  const links = [
    ...silos.map((s) => ({ to: s.pillarPath, label: shortLabels[s.navLabel] ?? s.navLabel })),
    { to: "/all-consent-forms/", label: "Browse all" },
  ];


  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <AppLink to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-ink text-ink-foreground">
            <FileText className="size-4" />
          </span>
          <span className="font-display text-xl leading-none">Consent Forms</span>

        </AppLink>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <AppLink
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{
                className: "rounded-md px-3 py-2 text-sm font-medium text-foreground bg-secondary",
              }}
            >
              {l.label}
            </AppLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AppLink
            to="/interview-consent-form-template/"
            className="hidden items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Free template <ArrowRight className="size-3.5" />
          </AppLink>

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
