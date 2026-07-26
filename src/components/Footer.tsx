import { AppLink } from "./AppLink";
import { silos } from "@/data/forms";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <p className="font-display text-lg">ConsentForms.xyz</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Free, ready-to-use consent form templates. No signup, no payment, instant download.
            </p>
          </div>

          {silos.map((s) => (
            <div key={s.id}>
              <p className="text-sm font-semibold">{s.navLabel}</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <AppLink
                    to={s.pillarPath}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    All {s.navLabel.toLowerCase()}
                  </AppLink>
                </li>
                {s.forms.slice(0, 4).map((f) => (
                  <li key={f.path}>
                    <AppLink
                      to={f.path}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {f.name}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} ConsentForms.xyz. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <AppLink to="/all-consent-forms/" className="hover:text-foreground">
              Browse all
            </AppLink>
            <AppLink to="/about-us/" className="hover:text-foreground">
              About us
            </AppLink>
            <AppLink to="/privacy-policy/" className="hover:text-foreground">
              Privacy policy
            </AppLink>
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          This document is a general template and does not constitute legal or medical advice.
          Consult a qualified professional for advice specific to your situation and jurisdiction.
        </p>
      </div>
    </footer>
  );
}
