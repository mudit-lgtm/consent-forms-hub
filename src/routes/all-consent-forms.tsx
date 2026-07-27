import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { buildHead } from "@/lib/seo";
import { silos } from "@/data/forms";
import { AppLink } from "@/components/AppLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const Route = createFileRoute("/all-consent-forms")({
  head: () =>
    buildHead({
      title: "All Consent Form Templates — Browse Every Category | ConsentForms.xyz",
      description:
        "The complete index of free consent form templates on ConsentForms.xyz, grouped by category: interview and research, medical, travel and minor, and UK NHS forms.",
      path: "/all-consent-forms/",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "All consent forms", path: "/all-consent-forms/" },
      ],
    }),
  component: AllForms,
});

function AllForms() {
  const total = silos.reduce((n, s) => n + s.forms.length + 1, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "All consent forms", path: "/all-consent-forms/" },
        ]}
      />
      <h1 className="font-display text-4xl sm:text-5xl">All Consent Form Templates</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Every one of our {total} free templates, grouped by category. All downloads are instant, in
        PDF and editable Word format, with no account required.
      </p>

      {silos.map((s) => (
        <section key={s.id} className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
            <h2 className="font-display text-3xl">{s.name}</h2>
            <AppLink
              to={s.pillarPath}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              View category guide <ArrowRight className="size-4" />
            </AppLink>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{s.tagline}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {s.forms.map((f) => (
              <li key={f.path}>
                <AppLink
                  to={f.path}
                  className="group block h-full rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-card"
                >
                  <span className="block text-sm font-semibold">{f.name}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{f.blurb}</span>
                </AppLink>
              </li>
            ))}
          </ul>

          {s.guides.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Guides
              </h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {s.guides.map((f) => (
                  <li key={f.path}>
                    <AppLink
                      to={f.path}
                      className="group block h-full rounded-xl border border-dashed border-border p-4 transition-colors hover:bg-secondary"
                    >
                      <span className="block text-sm font-semibold">{f.name}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">{f.blurb}</span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

      ))}
    </div>
  );
}
