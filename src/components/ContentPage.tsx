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


export function ContentPage({ content }: { content: PageContent }) {
  return (
    <div>
      <div className="relative overflow-hidden bg-hero text-ink-foreground">
        <div className="absolute inset-0 hairline-grid opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-4 pt-8 pb-14">
          <Breadcrumbs trail={crumbsFor(content)} tone="dark" />
          <p className="text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase">
            {siloById[content.siloId].navLabel}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[1.08] sm:text-5xl">{content.h1}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">{content.lede[0]}</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="prose-cf">
          {content.lede.slice(1).map((p, i) => (
            <p key={i}>{p}</p>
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
    </div>

  );
}
