import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { silos, staticPages } from "@/data/forms";

const BASE_URL = "https://consentforms.xyz";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        // Derived from the shared form catalog, so new templates appear automatically.
        const entries: SitemapEntry[] = [
          ...staticPages.map((p) => ({
            path: p.path,
            changefreq: "weekly" as const,
            priority: p.priority,
          })),
          ...silos.flatMap((s) => [
            { path: s.pillarPath, changefreq: "weekly" as const, priority: "0.8" },
            ...s.forms.map((f) => ({
              path: f.path,
              changefreq: "monthly" as const,
              priority: "0.7",
            })),
            ...s.guides.map((f) => ({
              path: f.path,
              changefreq: "monthly" as const,
              priority: "0.6",
            })),
          ]),

        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
