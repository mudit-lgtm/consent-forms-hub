export const SITE_URL = "https://consentforms.xyz";
export const SITE_NAME = "ConsentForms.xyz";

/**
 * Canonical URL for a path. Always absolute, always trailing-slash.
 * Internal <Link> navigation must use relative paths — this is for
 * canonical tags, og:url and JSON-LD only.
 */
export function canonical(path: string): string {
  return `${SITE_URL}${withTrailingSlash(path)}`;
}

export function withTrailingSlash(path: string): string {
  if (!path.startsWith("/")) path = `/${path}`;
  return path.endsWith("/") ? path : `${path}/`;
}
