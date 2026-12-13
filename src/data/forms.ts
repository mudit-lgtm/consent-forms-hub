export interface FormEntry {
  /** URL path, always trailing-slash. Never changes — these are indexed. */
  path: string;
  /** Card / nav label */
  name: string;
  /** Short card blurb */
  blurb: string;
  siloId: SiloId;
}

export type SiloId = "interview" | "medical" | "travel" | "nhs" | "photo" | "waiver" | "hipaa";

export interface Silo {
  id: SiloId;
  name: string;
  navLabel: string;
  pillarPath: string;
  tagline: string;
  forms: FormEntry[];
}

const f = (siloId: SiloId, path: string, name: string, blurb: string): FormEntry => ({
  siloId,
  path,
  name,
  blurb,
});

export const silos: Silo[] = [
  {
    id: "interview",
    name: "Interview & Research Consent Forms",
    navLabel: "Interview Consent Forms",
    pillarPath: "/interview-consent-form/",
    tagline:
      "Consent forms for research interviews, focus groups, dissertations, journalism, podcasts, video calls and recorded conversations.",
    forms: [
      f(
        "interview",
        "/interview-consent-form-template/",
        "Interview Consent Form Template",
        "The blank, general-purpose template you can adapt to almost any interview.",
      ),
      f(
        "interview",
        "/interview-consent-form-for-research/",
        "Research Interview Consent Form",
        "For academic and applied research interviews with a named study.",
      ),
      f(
        "interview",
        "/irb-interview-consent-form/",
        "IRB Interview Consent Form",
        "Structured to match typical Institutional Review Board requirements.",
      ),
      f(
        "interview",
        "/focus-group-interview-consent-form/",
        "Focus Group Consent Form",
        "Covers group confidentiality where other participants hear the answers.",
      ),
      f(
        "interview",
        "/dissertation-interview-consent-form/",
        "Dissertation Interview Consent Form",
        "Sized for masters and PhD fieldwork with supervisor details.",
      ),
      f(
        "interview",
        "/journalism-interview-consent-form/",
        "Journalism Interview Consent Form",
        "On-the-record status, attribution and the right to quote — including broadcast and media interviews.",
      ),
      f(
        "interview",
        "/podcast-interview-consent-form/",
        "Podcast Interview Consent Form",
        "Audio publishing, distribution platforms and episode release rights.",
      ),
      f(
        "interview",
        "/video-interview-consent-form/",
        "Video Interview Consent Form",
        "Visual recording, facial likeness and editing or reuse of footage.",
      ),
      f(
        "interview",
        "/recording-interview-consent-form/",
        "Recording Consent Form",
        "The act of recording itself — including remote Zoom and Teams calls: capture, storage and deletion.",
      ),
      f(
        "interview",
        "/ux-interview-consent-form/",
        "UX Research Interview Consent Form",
        "Product research sessions, screen plus voice capture and anonymised reporting.",
      ),

    ],
  },
  {
    id: "medical",
    name: "Medical & Patient Consent Forms",
    navLabel: "Medical Consent Forms",
    pillarPath: "/medical-consent-forms/",
    tagline:
      "Treatment, surgery, dental, vaccination, transfusion and imaging consent forms for clinics and patients.",
    forms: [
      f(
        "medical",
        "/medical-consent-forms/general-medical-consent-form/",
        "General Medical Consent Form",
        "Broad consent to examination and routine treatment.",
      ),
      f(
        "medical",
        "/medical-consent-forms/surgery-consent-form/",
        "Surgery Consent Form",
        "Operative consent covering the procedure, risks and anaesthesia.",
      ),
      f(
        "medical",
        "/medical-consent-forms/dental-treatment-consent-form/",
        "Dental Treatment Consent Form",
        "Extractions, fillings, root canals and cosmetic dentistry.",
      ),
      f(
        "medical",
        "/medical-consent-forms/vaccine-consent-form/",
        "Vaccine Consent Form",
        "Immunisation consent with screening questions and dose record.",
      ),
      f(
        "medical",
        "/medical-consent-forms/blood-transfusion-consent-form/",
        "Blood Transfusion Consent Form",
        "Consent to blood or blood-product transfusion, including refusal.",
      ),
      f(
        "medical",
        "/medical-consent-forms/x-ray-consent-form/",
        "X-Ray Consent Form",
        "Radiographic imaging consent with pregnancy and dose checks.",
      ),
      f(
        "medical",
        "/medical-consent-forms/medical-consent-form-for-minor/",
        "Medical Consent Form for a Minor",
        "Parent or guardian authorisation for a child's medical treatment.",
      ),
      f(
        "medical",
        "/medical-consent-forms/endoscopy-consent-form/",
        "Endoscopy Consent Form",
        "Consent for upper GI endoscopy or colonoscopy, including sedation.",
      ),
      f(
        "medical",
        "/medical-consent-forms/root-canal-consent-form/",
        "Root Canal Consent Form",
        "Endodontic treatment consent covering risks, alternatives and aftercare.",
      ),
      f(
        "medical",
        "/medical-consent-forms/orthodontic-consent-form/",
        "Orthodontic Consent Form",
        "Braces and aligner treatment consent, including retention duties.",
      ),
      f(
        "medical",
        "/medical-consent-forms/oral-surgery-consent-form/",
        "Oral Surgery Consent Form",
        "Consent for surgical dental procedures and anaesthesia options.",
      ),
    ],
  },
  {
    id: "travel",
    name: "Travel & Minor Consent Forms",
    navLabel: "Travel & Minor Consent Forms",
    pillarPath: "/travel-consent-forms/",
    tagline:
      "Parental permission letters for children travelling with one parent, a guardian, a group, or alone.",
    forms: [
      f(
        "travel",
        "/travel-consent-forms/child-travel-consent-form/",
        "Child Travel Consent Form",
        "The standard letter of permission for a child travelling domestically or abroad.",
      ),
      f(
        "travel",
        "/travel-consent-forms/parental-consent-form-for-travel/",
        "Parental Consent Form for Travel",
        "Broader parental authorisation for school trips, camps and group travel.",
      ),
      f(
        "travel",
        "/travel-consent-forms/passport-consent-form-for-minor/",
        "Passport Consent Form for a Minor",
        "Consent from a non-applying parent for a child's passport.",
      ),
    ],
  },
  {
    id: "nhs",
    name: "NHS Consent Forms (UK)",
    navLabel: "NHS Consent Forms",
    pillarPath: "/nhs-consent-forms/",
    tagline:
      "Templates modelled on the four standard UK NHS consent to treatment form types.",
    forms: [
      f(
        "nhs",
        "/nhs-consent-forms/nhs-consent-form-1/",
        "NHS Consent Form 1",
        "Adult or competent patient consenting for themselves.",
      ),
      f(
        "nhs",
        "/nhs-consent-forms/nhs-consent-form-2/",
        "NHS Consent Form 2",
        "Parental consent for a child or young person.",
      ),
      f(
        "nhs",
        "/nhs-consent-forms/nhs-consent-form-3/",
        "NHS Consent Form 3",
        "Minor procedures where the patient remains conscious.",
      ),
      f(
        "nhs",
        "/nhs-consent-forms/nhs-consent-form-4/",
        "NHS Consent Form 4",
        "Best-interests decisions for adults lacking capacity.",
      ),
    ],
  },
  {
    id: "photo",
    name: "Photo & Video Release Forms",
    navLabel: "Photo & Video Release",
    pillarPath: "/photo-release-forms/",
    tagline:
      "Photo consent forms, video release forms and model releases for photographers, schools, clubs and social media publishing.",
    forms: [
      f(
        "photo",
        "/photo-release-forms/photo-release-form/",
        "Photo Release Form",
        "Permission to use a person's photograph in print, online or commercial work.",
      ),
      f(
        "photo",
        "/photo-release-forms/video-release-form/",
        "Video Release Form",
        "Filming, footage reuse and distribution rights for video productions.",
      ),
      f(
        "photo",
        "/photo-release-forms/model-release-form/",
        "Model Release Form",
        "Commercial and stock licensing release signed by a model or subject.",
      ),
      f(
        "photo",
        "/photo-release-forms/social-media-photo-consent-form/",
        "Social Media Photo Consent Form",
        "Consent to post images to Instagram, Facebook, TikTok and similar platforms.",
      ),
    ],
  },
  {
    id: "waiver",
    name: "Waiver & Release Forms",
    navLabel: "Waiver & Release Forms",
    pillarPath: "/waiver-forms/",
    tagline:
      "Liability waivers, sports participation waivers and general release forms for clubs, events, schools and activity providers.",
    forms: [
      f(
        "waiver",
        "/waiver-forms/sports-waiver-form/",
        "Sports Waiver Form",
        "Consent form for sports participation, including injury risk acknowledgement.",
      ),
      f(
        "waiver",
        "/waiver-forms/liability-waiver-form/",
        "Liability Waiver Form",
        "Assumption of risk and release of liability for higher-risk activities.",
      ),
    ],
  },
  {
    id: "hipaa",
    name: "HIPAA & Medical Release Forms",
    navLabel: "HIPAA & Medical Release",
    pillarPath: "/hipaa-consent-forms/",
    tagline:
      "HIPAA authorization forms and medical records release forms for US practices, with tier-1 equivalents for the UK, Canada, Australia and New Zealand.",
    forms: [
      f(
        "hipaa",
        "/hipaa-consent-forms/hipaa-authorization-form/",
        "HIPAA Authorization Form",
        "Authorization to use or disclose protected health information under HIPAA.",
      ),
      f(
        "hipaa",
        "/hipaa-consent-forms/medical-records-release-form/",
        "Medical Records Release Form",
        "Consent to release medical information to a named person or provider.",
      ),
    ],
  },
];

export const siloById = Object.fromEntries(silos.map((s) => [s.id, s])) as Record<SiloId, Silo>;

export const allForms: FormEntry[] = silos.flatMap((s) => s.forms);

export function formByPath(path: string): FormEntry | undefined {
  return allForms.find((x) => x.path === path);
}

/**
 * Best topical cross-silo target per page; falls back to the silo default.
 * Every content page therefore links to 3 siblings plus 1 relevant page in a
 * different category.
 */
const CROSS_DEFAULT: Record<SiloId, string> = {
  interview: "/photo-release-forms/video-release-form/",
  medical: "/hipaa-consent-forms/medical-records-release-form/",
  travel: "/medical-consent-forms/medical-consent-form-for-minor/",
  nhs: "/medical-consent-forms/surgery-consent-form/",
  photo: "/waiver-forms/liability-waiver-form/",
  waiver: "/medical-consent-forms/general-medical-consent-form/",
  hipaa: "/medical-consent-forms/general-medical-consent-form/",
};

const CROSS_OVERRIDE: Record<string, string> = {
  "/interview-consent-form-for-research/": "/hipaa-consent-forms/hipaa-authorization-form/",
  "/irb-interview-consent-form/": "/hipaa-consent-forms/hipaa-authorization-form/",
  "/dissertation-interview-consent-form/": "/photo-release-forms/photo-release-form/",
  "/journalism-interview-consent-form/": "/photo-release-forms/model-release-form/",
  "/podcast-interview-consent-form/": "/photo-release-forms/model-release-form/",
  "/medical-consent-forms/medical-consent-form-for-minor/": "/travel-consent-forms/parental-consent-form-for-travel/",
  "/travel-consent-forms/passport-consent-form-for-minor/": "/medical-consent-forms/medical-consent-form-for-minor/",
  "/travel-consent-forms/parental-consent-form-for-travel/": "/waiver-forms/liability-waiver-form/",
  "/nhs-consent-forms/nhs-consent-form-2/": "/medical-consent-forms/medical-consent-form-for-minor/",
  "/photo-release-forms/video-release-form/": "/video-interview-consent-form/",
  "/photo-release-forms/social-media-photo-consent-form/": "/travel-consent-forms/parental-consent-form-for-travel/",
  "/waiver-forms/liability-waiver-form/": "/photo-release-forms/model-release-form/",
  "/hipaa-consent-forms/hipaa-authorization-form/": "/interview-consent-form-for-research/",
  "/hipaa-consent-forms/medical-records-release-form/": "/nhs-consent-forms/nhs-consent-form-1/",
};

/** Pillar pages double as FormEntry-shaped cards for cross-category links. */
const pillarEntry = (s: Silo): FormEntry => ({
  siloId: s.id,
  path: s.pillarPath,
  name: s.name,
  blurb: s.tagline,
});

/**
 * Related links for a page: the 3 nearest siblings in catalogue order (the
 * catalogue is ordered topically) + 1 cross-category page. A pillar instead
 * links to the four neighbouring category hubs.
 */
export function relatedFor(path: string, siloId: SiloId): FormEntry[] {
  const silo = siloById[siloId];

  if (path === silo.pillarPath) {
    const i = silos.findIndex((x) => x.id === siloId);
    return [1, 2, 3, silos.length - 1]
      .map((o) => silos[(i + o) % silos.length])
      .map(pillarEntry);
  }

  const idx = silo.forms.findIndex((x) => x.path === path);
  const siblings = silo.forms
    .map((x, j) => ({ x, d: Math.abs(j - idx) + (j < idx ? 0.5 : 0) }))
    .filter(({ x }) => x.path !== path)
    .sort((a, b) => a.d - b.d)
    .slice(0, 3)
    .map(({ x }) => x);

  const crossPath = CROSS_OVERRIDE[path] ?? CROSS_DEFAULT[siloId];
  const cross = formByPath(crossPath) ?? pillarEntry(silos.find((s) => s.id !== siloId)!);
  // Small categories: top up with the category hub so every page shows four links.
  if (siblings.length < 3) siblings.push(pillarEntry(silo));
  return [...siblings, cross];
}

/** 10 most useful templates across all silos, for the homepage. */
export const popularPaths = [
  "/interview-consent-form-template/",
  "/interview-consent-form-for-research/",
  "/focus-group-interview-consent-form/",
  "/podcast-interview-consent-form/",
  "/medical-consent-forms/general-medical-consent-form/",
  "/medical-consent-forms/surgery-consent-form/",
  "/medical-consent-forms/vaccine-consent-form/",
  "/travel-consent-forms/child-travel-consent-form/",
  "/nhs-consent-forms/nhs-consent-form-1/",
  "/nhs-consent-forms/nhs-consent-form-2/",
];

export const popularForms = popularPaths
  .map((p) => formByPath(p))
  .filter((x): x is FormEntry => Boolean(x));

/** Static (non-template) indexable pages. */
export const staticPages = [
  { path: "/", priority: "1.0" },
  { path: "/all-consent-forms/", priority: "0.8" },
  { path: "/about-us/", priority: "0.5" },
  { path: "/editorial-policy/", priority: "0.5" },
  { path: "/contact/", priority: "0.5" },
  { path: "/terms-of-use/", priority: "0.3" },
  { path: "/privacy-policy/", priority: "0.3" },
];

