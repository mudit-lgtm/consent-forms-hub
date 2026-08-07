/**
 * Single source of truth for authorship / E-E-A-T signals.
 * Mudit Agarwal is a digital marketing publisher — NOT a lawyer or clinician.
 * Never describe him, or this site, as providing professional legal or medical
 * advice anywhere in the UI, schema or copy.
 */
export const AUTHOR = {
  name: "Mudit Agarwal",
  role: "Founder & Publisher",
  credential: "Digital marketing expert with 8 years' experience",
  linkedin: "https://www.linkedin.com/in/mudit-agarwal-62b03939/",
  email: "hello@consentforms.xyz",
} as const;

/** Shown under the byline on every content page. */
export const SOURCING_NOTE =
  "Independently researched and cross-checked against the official primary sources cited on this page. Not written or reviewed by a licensed attorney or clinician.";

/** Extra line for medical / NHS / HIPAA pages. */
export const CLINICAL_NOTE =
  "Guidance on this page is sourced from the official publications cited below — it is not a clinical review.";

/**
 * Date the template library was last reviewed end to end. Bumped by hand when
 * pages are actually revised — never auto-generated, so it stays truthful.
 */
export const LAST_UPDATED_ISO = "2026-08-07";

export const LAST_UPDATED_LABEL = new Date(LAST_UPDATED_ISO).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
