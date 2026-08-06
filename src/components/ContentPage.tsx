import type { PageContent } from "@/lib/page-content";
import { buildHead } from "@/lib/seo";
import { siloById } from "@/data/forms";
import { FileCheck2, Users, PencilLine, Printer, ScrollText, Info } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import { DownloadCard } from "./DownloadCard";
import { RelatedForms } from "./RelatedForms";
import { Disclaimer } from "./Disclaimer";
import { DocPreview } from "./DocPreview";
import { HowItWorks } from "./HowItWorks";
import { TrustStrip } from "./TrustStrip";
import { TableOfContents, type TocItem } from "./TableOfContents";
import { RichText } from "./RichText";
import { FillOnline } from "./FillOnline";
import { FurtherReading } from "./FurtherReading";
import { SiloIndex } from "./SiloIndex";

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
    hreflang: content.hreflang,
  });
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

const BADGES = [
  { icon: PencilLine, label: "Editable" },
  { icon: Printer, label: "Print & export" },
  { icon: ScrollText, label: "Lawyer-style wording" },
];

export function ContentPage({ content }: { content: PageContent }) {
  const template = content.templates?.[0];
  const isPillar = content.path === siloById[content.siloId].pillarPath;
  // Fill-online is on for every page that ships a template; set
  // `fillOnline: false` on a page to opt out.
  const fillable = Boolean(template && content.fillOnline !== false);
  const toc: TocItem[] = [
    ...(template ? [{ id: "download", label: "Download the template" }] : []),
    ...content.sections.map((s) => ({ id: slug(s.h2), label: s.h2 })),
    ...(template
      ? [
          fillable
            ? { id: "fill-online", label: `Fill out the ${template.title} online` }
            : { id: "sample-document", label: `Sample ${template.title}` },
        ]
      : []),
    ...content.faqs.map((f) => ({ id: slug(f.q), label: f.q })),
  ];


  return (
    <div>
      {/* ---------- Hero ---------- */}
      <div className="relative overflow-hidden bg-hero text-ink-foreground">
        <div className="absolute inset-0 hairline-grid opacity-40" aria-hidden />
        <div className="pointer-events-none absolute -top-32 -right-24 size-[34rem] rounded-full bg-accent/20 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-14">
          <Breadcrumbs trail={crumbsFor(content)} tone="dark" />

          <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase">
                {siloById[content.siloId].navLabel}
              </p>
              <h1 className="mt-3 font-display text-4xl leading-[1.08] sm:text-5xl">{content.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-muted">{content.lede[0].replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1")}</p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
                <span className="flex items-center gap-1.5">
                  <FileCheck2 className="size-4 text-accent" />
                  <span className="text-ink-foreground">Plain-English, ready to use</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="size-4" />
                  Free to download — no signup or email
                </span>
              </div>

              {template && (
                <a
                  href={fillable ? "#fill-online" : "#download"}
                  className="cta mt-7 inline-flex items-center gap-2 rounded-lg bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground"
                >
                  {fillable ? "Create Document" : "Get this template"}
                </a>
              )}

            </div>

            {template && (
              <div className="min-w-0">
                <div
                  className="rounded-2xl border border-ink-border bg-ink-border/20 p-3 backdrop-blur-sm"
                  role="img"
                  aria-label={content.imageAlt ?? `${template.title} template preview`}
                >
                  <div className="max-h-[26rem] overflow-hidden rounded-lg">
                    <DocPreview template={template} variant="thumb" />
                  </div>
                </div>
                <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-ink-muted">
                  {BADGES.map((b) => (
                    <li key={b.label} className="flex items-center gap-1.5">
                      <b.icon className="size-3.5" />
                      {b.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <TrustStrip />

      <HowItWorks />

      {/* ---------- Body + sticky TOC ---------- */}
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0">
          <TableOfContents items={toc} variant="mobile" />

          <div className="prose-cf">
            {content.lede.slice(1).map((p, i) => (
              <p key={i}><RichText text={p} /></p>
            ))}
          </div>

          {content.templates?.map((t) => <DownloadCard key={t.fileStem} template={t} />)}

          <article className="prose-cf mt-10">
            {content.sections.map((s, si) => (
              <section key={s.h2} id={slug(s.h2)} className="mt-14 scroll-mt-24">
                <h2>{s.h2}</h2>
                {s.body?.map((p, i) =>
                  si === 0 && i === 0 ? (
                    <div
                      key={i}
                      className="not-prose my-4 flex gap-3 rounded-xl border border-border bg-secondary p-4"
                    >
                      <Info className="mt-0.5 size-4 shrink-0 text-primary" />
                      <p className="text-sm leading-relaxed text-secondary-foreground"><RichText text={p} /></p>
                    </div>
                  ) : (
                    <p key={i}><RichText text={p} /></p>
                  ),
                )}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}><RichText text={li} /></li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p, i) => <p key={i}><RichText text={p} /></p>)}
                {s.subs?.map((sub) => (
                  <div key={sub.h3}>
                    <h3>{sub.h3}</h3>
                    {sub.body.map((p, i) => (
                      <p key={i}><RichText text={p} /></p>
                    ))}
                    {sub.list && (
                      <ul>
                        {sub.list.map((li) => (
                          <li key={li}><RichText text={li} /></li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            ))}
          </article>





          {/* ---------- Sample document ---------- */}
          {!fillable && template && (
            <section id="sample-document" className="mt-14 scroll-mt-24">
              <h2 className="font-display text-3xl">Sample {template.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                This is the exact layout you get in the PDF and Word downloads.
              </p>
              <div className="mt-6 rounded-2xl border border-border bg-surface p-4 sm:p-8">
                <div
                  className="mx-auto max-w-2xl shadow-lift"
                  role="img"
                  aria-label={content.imageAlt ?? `Sample ${template.title} document`}
                >
                  <DocPreview template={template} />
                </div>
              </div>
            </section>
          )}

          {/* ---------- FAQs (accordion — answers stay in the SSR HTML) ---------- */}
          {content.faqs.length > 0 && (
            <section className="mt-14">
              <h2 className="font-display text-3xl">Frequently asked questions</h2>
              <div className="mt-5 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-card">
                {content.faqs.map((f) => (
                  <details
                    key={f.q}
                    id={slug(f.q)}
                    className="group scroll-mt-24 px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 marker:content-none">
                      <h3 className="font-display text-lg leading-snug">{f.q}</h3>
                      <span className="mt-1 shrink-0 text-xl leading-none text-muted-foreground transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      <RichText text={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {isPillar && <SiloIndex siloId={content.siloId} />}
          <FurtherReading siloId={content.siloId} />
          <Disclaimer />
          <RelatedForms path={content.path} siloId={content.siloId} />

        </div>

        <div className="hidden lg:block">
          <TableOfContents items={toc} variant="desktop" />
        </div>
      </div>

      {/* ---------- Fill online (full-width band, form left / preview right) ---------- */}
      {fillable && template && (
        <div className="border-y border-border bg-surface py-14">
          <div className="mx-auto max-w-7xl px-4">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-8">
              <FillOnline template={template} />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
