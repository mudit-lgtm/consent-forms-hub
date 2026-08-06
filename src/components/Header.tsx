import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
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
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 shadow-card backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <AppLink to="/" className="flex shrink-0 items-center gap-2.5">
          <img
            src="/logo.png"
            alt="Consent Forms logo"
            width={36}
            height={36}
            className="size-9 rounded-lg"
          />
          <span className="font-display text-xl leading-none font-semibold">Consent Forms</span>
        </AppLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <AppLink
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-[0.95rem] font-semibold whitespace-nowrap text-foreground transition-colors hover:bg-secondary hover:text-primary"
              activeProps={{
                className:
                  "rounded-md px-3 py-2 text-[0.95rem] font-semibold text-primary bg-secondary",
              }}
            >
              {l.label}
            </AppLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AppLink
            to="/interview-consent-form-template/"
            className="cta hidden items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground sm:inline-flex"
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
              className="block rounded-md px-2 py-2.5 text-sm font-semibold text-foreground"
            >
              {l.label}
            </AppLink>
          ))}
        </nav>
      )}
    </header>
  );
}
