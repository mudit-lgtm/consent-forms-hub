# Consent Forms Hub

Free consent form templates (PDF and Word, generated in the browser) published at
<https://consentforms.xyz>. Built with TanStack Start (SSR), React 19 and Tailwind v4, and
connected to [Lovable](https://lovable.dev).

## Structure

| Path | Purpose |
| --- | --- |
| `src/data/forms.ts` | The catalogue: categories ("silos"), templates, related-link rules, popular templates. Drives the header, footer, homepage, `/all-consent-forms/`, related-forms blocks and the sitemap. |
| `src/content/<silo>/*.ts` | Page copy, FAQs and the template definition for each page. `pillar.ts` is the category hub. |
| `src/routes/*.tsx` | One thin route per page; it renders `ContentPage` with its content module. |
| `src/components/ContentPage.tsx` | Shared layout for every template and pillar page. |
| `src/lib/seo.ts` | `buildHead()` — meta, canonical, WebPage / BreadcrumbList / FAQPage / HowTo JSON-LD. |
| `src/lib/generate.ts` | Client-side PDF (jsPDF) and Word (docx) generation. |
| `src/server.ts` | Edge entry: host, trailing-slash and merged-page 301 redirects. |

## Adding a template

1. Add `src/content/<silo>/<slug>.ts` (copy a sibling) and a matching route file.
2. Add the entry to the silo's `forms` list in `src/data/forms.ts` — the sitemap, footer, hub
   index, `/all-consent-forms/` and related links pick it up automatically.
3. Optionally add a topical cross-category link in `CROSS_OVERRIDE` (same file).

## Retiring or merging a page

Add `"/old-path/": "/surviving-path/"` to `MERGED` in `src/server.ts` (301), remove the route,
content module and catalogue entry, and repoint any in-copy links.

## Commands

```sh
bun install
bun run dev      # vite dev
bun run build    # production build
bun run lint
```

URLs always end in a trailing slash; internal links are relative, and absolute URLs are only
built through `canonical()` in `src/lib/site.ts`.
