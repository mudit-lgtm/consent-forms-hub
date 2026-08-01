import type { Faq } from "./seo";
import type { ConsentTemplate } from "./template-types";
import type { SiloId } from "@/data/forms";

export interface Section {
  h2: string;
  /** Paragraphs of body copy. */
  body?: string[];
  /** Optional bullet list rendered after the paragraphs. */
  list?: string[];
  /** Optional paragraphs rendered after the list. */
  after?: string[];
  /** Optional sub-sections. */
  subs?: { h3: string; body: string[]; list?: string[] }[];
}

export interface PageContent {
  /** Trailing-slash URL. */
  path: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Short label used in breadcrumbs. */
  crumb: string;
  siloId: SiloId;
  /** Intro paragraphs above the download card. */
  lede: string[];
  /** Primary target keyword phrase for this page. */
  primaryKeyword?: string;
  /** Alt text for the document preview image (keyword-bearing). */
  imageAlt?: string;
  /** Emit tier-1 hreflang alternates (pages with country-specific variants). */
  hreflang?: boolean;
  /** Zero, one or more downloadable templates. */
  templates?: ConsentTemplate[];
  /** Enable the interactive fill-online + live preview section. */
  fillOnline?: boolean;

  sections: Section[];
  faqs: Faq[];
}
