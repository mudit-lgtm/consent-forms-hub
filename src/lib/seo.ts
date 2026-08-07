import { SITE_NAME, canonical } from "./site";
import { AUTHOR, LAST_UPDATED_ISO } from "./author";

export interface Faq {
  q: string;
  a: string;
}

interface HeadOptions {
  title: string;
  description: string;
  path: string;
  faqs?: Faq[];
  breadcrumbs?: { name: string; path: string }[];
  type?: "website" | "article";
  /** Emit en-us/en-gb/en-ca/en-au hreflang alternates + x-default. */
  hreflang?: boolean;
  /** Emit HowTo JSON-LD for the three-step "create your form" block. */
  howTo?: boolean;
}

/** Tier-1 English markets this site targets. */
export const TIER1_LOCALES = ["en-us", "en-gb", "en-ca", "en-au", "en-nz"] as const;

/**
 * Builds a complete TanStack `head()` payload: unique meta, self-referencing
 * canonical + og:url, WebPage JSON-LD and (optionally) FAQPage / BreadcrumbList.
 */
export function buildHead({
  title,
  description,
  path,
  faqs,
  breadcrumbs,
  type = "website",
  hreflang = false,
  howTo = false,
}: HeadOptions) {
  const url = canonical(path);

  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      // Page-scoped identity: @id and url are ALWAYS this page's own canonical,
      // never the root domain. Only the isPartOf WebSite node points at "/".
      "@id": `${url}#webpage`,
      name: title,
      description,
      url,
      dateModified: LAST_UPDATED_ISO,
      author: {
        "@type": "Person",
        name: AUTHOR.name,
        jobTitle: AUTHOR.role,
        url: canonical("/about-us/"),
        sameAs: [AUTHOR.linkedin],
      },
      publisher: { "@id": `${canonical("/")}#organization` },
      isPartOf: {
        "@type": "WebSite",
        "@id": `${canonical("/")}#website`,
        name: SITE_NAME,
        url: canonical("/"),
      },
    },
  ];

  if (breadcrumbs?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: canonical(b.path),
      })),
    });
  }

  if (howTo) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: "Create your consent form in three steps",
      totalTime: "PT5M",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Review the guidance",
          text: "Read what this consent form must cover before you fill it in.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Preview the template",
          text: "See every field, checkbox and signature block laid out in full.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Download or print",
          text: "Take it as a PDF or an editable Word file — free, no signup.",
        },
      ],
    });
  }

  if (faqs?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      isPartOf: { "@id": `${url}#webpage` },
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1"),
        },
      })),
    });
  }


  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:site_name", content: SITE_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "author", content: AUTHOR.name },
      { property: "article:published_time", content: LAST_UPDATED_ISO },
      { property: "article:modified_time", content: LAST_UPDATED_ISO },
    ],
    links: [
      { rel: "canonical", href: url },
      // Lowercase `hreflang` — the head renderer emits link props verbatim, so
      // React's camelCase `hrefLang` would ship an attribute crawlers ignore.
      ...(hreflang
        ? [
            ...TIER1_LOCALES.map((l) => ({ rel: "alternate", hreflang: l, href: url })),
            { rel: "alternate", hreflang: "x-default", href: url },
          ]
        : []),
    ],
    scripts: schemas.map((s) => ({
      type: "application/ld+json",
      children: JSON.stringify(s),
    })),
  };
}
