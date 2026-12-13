import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

/**
 * Merged near-duplicate pages. Permanent (301) so the old URLs drop out of the
 * index and consolidate into the surviving page.
 */
const MERGED: Record<string, string> = {
  // Earlier consolidation
  "/participant-interview-consent-form/": "/interview-consent-form-template/",
  "/simple-interview-consent-form/": "/interview-consent-form-template/",
  "/media-interview-consent-form/": "/journalism-interview-consent-form/",
  "/qualitative-interview-consent-form/": "/interview-consent-form-for-research/",
  "/online-interview-consent-form/": "/recording-interview-consent-form/",
  // Definition / how-to guides: answered directly in search results, so folded into the pillar
  "/what-is-an-interview-consent-form/": "/interview-consent-form/",
  "/how-to-write-an-interview-consent-form/": "/interview-consent-form/",
  // Near-duplicate templates merged into the stronger page
  "/interview-consent-form-sample/": "/interview-consent-form-template/",
  "/informed-interview-consent-form/": "/interview-consent-form-for-research/",
  "/student-interview-consent-form/": "/dissertation-interview-consent-form/",
  "/medical-consent-forms/patient-consent-form/": "/medical-consent-forms/general-medical-consent-form/",
  "/medical-consent-forms/extraction-consent-form/": "/medical-consent-forms/oral-surgery-consent-form/",
  "/photo-release-forms/photography-consent-form/": "/photo-release-forms/photo-release-form/",
  "/waiver-forms/general-waiver-form/": "/waiver-forms/liability-waiver-form/",
  "/waiver-forms/general-authorization-form/": "/waiver-forms/",
  "/waiver-forms/field-trip-waiver-form/": "/travel-consent-forms/parental-consent-form-for-travel/",
  "/hipaa-consent-forms/hipaa-compliant-consent-form/": "/hipaa-consent-forms/hipaa-authorization-form/",
  "/travel-consent-forms/minor-travel-consent-form/": "/travel-consent-forms/child-travel-consent-form/",
};

/**
 * The old Vercel deployment served this exact site on a second crawlable host.
 * A canonical tag is only a hint — enforce one host with a permanent redirect.
 */
const CANONICAL_HOST = "consentforms.xyz";
const DUPLICATE_HOSTS = ["consentforms.vercel.app", "www.consentforms.vercel.app"];

function hostRedirect(request: Request): Response | undefined {
  const url = new URL(request.url);
  if (!DUPLICATE_HOSTS.includes(url.hostname)) return;
  return Response.redirect(
    `https://${CANONICAL_HOST}${url.pathname}${url.search}`,
    308,
  );
}

/**
 * Indexed URLs all end in a trailing slash. Any page request without one gets a
 * permanent redirect so we never serve the same content on two URLs.
 * Skips files (anything with an extension) and API routes.
 */
function trailingSlashRedirect(request: Request): Response | undefined {
  const url = new URL(request.url);
  const { pathname } = url;
  if (pathname === "/" || pathname.endsWith("/")) return;
  if (pathname.startsWith("/api/") || pathname.startsWith("/_")) return;
  if (pathname.slice(pathname.lastIndexOf("/")).includes(".")) return;

  url.pathname = `${pathname}/`;
  return Response.redirect(url.toString(), 301);
}

function mergedRedirect(request: Request): Response | undefined {
  const url = new URL(request.url);
  // Look up with a trailing slash so a slash-less legacy URL redirects in one hop.
  const target = MERGED[url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`];
  if (!target) return;
  url.pathname = target;
  return Response.redirect(url.toString(), 301);
}

/**
 * Legacy static downloads (/assets/templates/<slug>.docx|.pdf) no longer exist —
 * downloads are generated in-browser. Send those crawled URLs to the page that
 * offers the same template instead of returning 404s.
 */
function legacyAssetRedirect(request: Request): Response | undefined {
  const url = new URL(request.url);
  const match = /^\/assets\/templates\/(.+)\.(docx|pdf)$/.exec(url.pathname);
  if (!match) return;

  const slug = match[1].replace(/-template$/, "");
  const candidate = `/${slug}/`;
  url.pathname = MERGED[candidate] ?? candidate;
  url.search = "";
  return Response.redirect(url.toString(), 301);
}


export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const redirect =
        hostRedirect(request) ??
        legacyAssetRedirect(request) ??
        mergedRedirect(request) ??
        trailingSlashRedirect(request);
      if (redirect) return redirect;


      const handler = await getServerEntry();

      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
