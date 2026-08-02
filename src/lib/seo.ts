import { SITE_NAME, canonical } from "./site";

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
}: HeadOptions) {
  const url = canonical(path);

  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url,
      isPartOf: {
        "@type": "WebSite",
        name: SITE_NAME,
        url: canonical("/"),
      },
    },
  ];

  if (breadcrumbs?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: canonical(b.path),
      })),
    });
  }

  if (faqs?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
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
