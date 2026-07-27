import { createFileRoute } from "@tanstack/react-router";
import type { PageContent } from "@/lib/page-content";
import { buildHead } from "@/lib/seo";
import { siloById } from "@/data/forms";
import { Breadcrumbs } from "./Breadcrumbs";
import { DownloadCard } from "./DownloadCard";
import { FaqSection } from "./FaqSection";
import { RelatedForms } from "./RelatedForms";
import { Disclaimer } from "./Disclaimer";

export function crumbsFor(content: PageContent) {
  const silo = siloById[content.siloId];
  const trail = [
    { name: "Home", path: "/" },
    { name: silo.navLabel, path: silo.pillarPath },
  ];
  if (content.path !== silo.pillarPath) trail.push({ name: content.crumb, path: content.path });
  return trail;
}

/** Builds the route `head()` payload for a content page. */
export function headFor(content: PageContent) {
  return buildHead({
    title: content.metaTitle,
    description: content.metaDescription,
    path: content.path,
    faqs: content.faqs,
    breadcrumbs: crumbsFor(content),
    type: "article",
  });
}

/** Convenience: a fully wired content route in one call. */
export function contentRoute(id: string, content: PageContent) {
  return createFileRoute(id as never)({
    head: () => headFor(content),
    component: () => <ContentPage content={content} />,
  });
}

export function ContentPage({ content }: { content: PageContent }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs trail={crumbsFor(content)} />

      <h1 className="font-display text-4xl leading-tight sm:text-5xl">{content.h1}</h1>

      <div className="prose-cf mt-5">
        {content.lede.map((p, i) => (
          <p key={i} className={i === 0 ? "text-lg" : undefined}>
            {p}
          </p>
        ))}
      </div>

      {content.templates?.map((t) => <DownloadCard key={t.fileStem} template={t} />)}

      <article className="prose-cf mt-10">
        {content.sections.map((s) => (
          <section key={s.h2} className="mt-8">
            <h2>{s.h2}</h2>
            {s.body?.map((p, i) => <p key={i}>{p}</p>)}
            {s.list && (
              <ul>
                {s.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
            {s.after?.map((p, i) => <p key={i}>{p}</p>)}
            {s.subs?.map((sub) => (
              <div key={sub.h3}>
                <h3>{sub.h3}</h3>
                {sub.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {sub.list && (
                  <ul>
                    {sub.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ))}
      </article>

      <FaqSection faqs={content.faqs} />
      <RelatedForms path={content.path} siloId={content.siloId} />
      <Disclaimer />
    </div>
  );
}
