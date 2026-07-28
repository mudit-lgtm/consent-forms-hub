import { FileText } from "lucide-react";
import { AppLink } from "./AppLink";
import { silos } from "@/data/forms";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <span className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-white/10">
                <FileText className="size-4" />
              </span>
              <span className="font-display text-lg leading-none">ConsentForms.xyz</span>
            </span>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Free, ready-to-use consent form templates. No signup, no payment, instant PDF and Word
              download.
            </p>
          </div>

          {silos.map((s) => (
            <div key={s.id}>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase">{s.navLabel}</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <AppLink
                    to={s.pillarPath}
                    className="text-sm text-ink-muted transition-colors hover:text-ink-foreground"
                  >
                    All {s.navLabel.toLowerCase()}
                  </AppLink>
                </li>
                {s.forms.slice(0, 5).map((f) => (
                  <li key={f.path}>
                    <AppLink
                      to={f.path}
                      className="text-sm text-ink-muted transition-colors hover:text-ink-foreground"
                    >
                      {f.name}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-border pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} ConsentForms.xyz. All rights reserved.</p>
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
