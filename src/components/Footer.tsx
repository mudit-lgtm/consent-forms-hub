import { ArrowRight } from "lucide-react";
import { AppLink } from "./AppLink";
import { silos, popularForms } from "@/data/forms";
import { AUTHOR } from "@/lib/author";

const LEGAL = [
  { path: "/about-us/", label: "About us" },
  { path: "/editorial-policy/", label: "Editorial policy" },
  { path: "/contact/", label: "Contact" },
  { path: "/terms-of-use/", label: "Terms of use" },
  { path: "/privacy-policy/", label: "Privacy policy" },
];

/**
 * Sitewide link equity: every category hub plus the most-used templates are
 * linked from every page. Full per-category lists live on the hubs and on
 * /all-consent-forms/, not in a mega-footer.
 */
export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2.6fr)]">
          <div>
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
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              Free, ready-to-use consent form templates. No signup, no payment, instant PDF and Word
              download.
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              Published by{" "}
              <a
                href={AUTHOR.linkedin}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-ink-foreground underline underline-offset-2"
              >
                {AUTHOR.name}
              </a>{" "}
              · <a href={`mailto:${AUTHOR.email}`} className="hover:text-ink-foreground">{AUTHOR.email}</a>
            </p>
            <AppLink
              to="/all-consent-forms/"
              className="cta mt-5 inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground"
            >
              Browse all templates <ArrowRight className="size-3.5" />
            </AppLink>
          </div>

          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase">Categories</p>
              <ul className="mt-4 space-y-2.5">
                {silos.map((s) => (
                  <li key={s.id}>
                    <AppLink
                      to={s.pillarPath}
                      className="text-sm text-ink-muted transition-colors hover:text-ink-foreground"
                    >
                      {s.navLabel}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase">Popular templates</p>
              <ul className="mt-4 space-y-2.5">
                {popularForms.map((f) => (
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
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase">Site</p>
              <ul className="mt-4 space-y-2.5">
                {LEGAL.map((l) => (
                  <li key={l.path}>
                    <AppLink
                      to={l.path}
                      className="text-sm text-ink-muted transition-colors hover:text-ink-foreground"
                    >
                      {l.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-border pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Consent Forms. All rights reserved.</p>
          <p className="text-xs">
            Independently researched · not legal or medical advice
          </p>
        </div>
      </div>
    </footer>
  );
}
