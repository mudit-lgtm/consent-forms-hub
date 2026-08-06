import { ArrowRight } from "lucide-react";
import { AppLink } from "./AppLink";
import { silos } from "@/data/forms";

/** Every silo column shows the same number of links so the grid stays even. */
const PER_COLUMN = 6;

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8">
          <div className="sm:col-span-2 xl:col-span-1">
            <span className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Consent Forms logo"
                width={36}
                height={36}
                loading="lazy"
                className="size-9 rounded-lg"
              />
              <span className="font-display text-lg leading-none">Consent Forms</span>
            </span>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Free, ready-to-use consent form templates. No signup, no payment, instant PDF and Word
              download.
            </p>
            <AppLink
              to="/all-consent-forms/"
              className="cta mt-5 inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground"
            >
              Browse all forms <ArrowRight className="size-3.5" />
            </AppLink>
          </div>

          {silos.map((s) => {
            const items = [...s.forms, ...s.guides].slice(0, PER_COLUMN);
            return (
              <div key={s.id} className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase">{s.navLabel}</p>
                <ul className="mt-4 space-y-2.5">
                  {items.map((f) => (
                    <li key={f.path}>
                      <AppLink
                        to={f.path}
                        className="text-sm leading-snug text-ink-muted transition-colors hover:text-ink-foreground"
                      >
                        {f.name}
                      </AppLink>
                    </li>
                  ))}
                  <li>
                    <AppLink
                      to={s.pillarPath}
                      className="text-sm font-semibold text-ink-foreground hover:underline"
                    >
                      All {s.navLabel.toLowerCase()}
                    </AppLink>
                  </li>
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink-border pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Consent Forms. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <AppLink to="/all-consent-forms/" className="hover:text-ink-foreground">
              Browse all
            </AppLink>
            <AppLink to="/about-us/" className="hover:text-ink-foreground">
              About us
            </AppLink>
            <AppLink to="/privacy-policy/" className="hover:text-ink-foreground">
              Privacy policy
            </AppLink>
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-ink-muted/80">
          This document is a general template and does not constitute legal or medical advice.
          Consult a qualified professional for advice specific to your situation and jurisdiction.
        </p>
      </div>
    </footer>
  );
}
