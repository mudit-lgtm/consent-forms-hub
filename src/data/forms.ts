export interface FormEntry {
  /** URL path, always trailing-slash. Never changes — these are indexed. */
  path: string;
  /** Card / nav label */
  name: string;
  /** Short card blurb */
  blurb: string;
  siloId: SiloId;
  /** Guide pages are explanatory articles with no downloadable template. */
  guide?: boolean;
}

export type SiloId = "interview" | "medical" | "travel" | "nhs" | "photo" | "waiver" | "hipaa";

export interface Silo {
  id: SiloId;
  name: string;
  navLabel: string;
  pillarPath: string;
  tagline: string;
  forms: FormEntry[];
  /** Educational articles in the same silo (no download). */
  guides: FormEntry[];
}

const f = (siloId: SiloId, path: string, name: string, blurb: string): FormEntry => ({
  siloId,
  path,
  name,
  blurb,
});

const g = (siloId: SiloId, path: string, name: string, blurb: string): FormEntry => ({
  siloId,
  path,
  name,
  blurb,
  guide: true,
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
        "/interview-consent-form-sample/",
        "Interview Consent Form Sample",
        "A completed example showing how each field should be filled in.",
      ),
      f(
        "interview",
        "/informed-interview-consent-form/",
        "Informed Consent Form for Interviews",
        "Full informed-consent wording: purpose, risks, rights and withdrawal.",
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
        "/interview-consent-form-for-research/",
        "Qualitative Interview Consent Form",
        "For semi-structured and in-depth qualitative interviews.",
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
        "/student-interview-consent-form/",
        "Student Interview Consent Form",
        "For coursework, school projects and undergraduate assignments.",
      ),
      f(
        "interview",
        "/interview-consent-form-template/",
        "Participant Interview Consent Form",
        "Participant-facing wording in plain, non-academic English.",
      ),
      f(
        "interview",
        "/journalism-interview-consent-form/",
        "Journalism Interview Consent Form",
        "On-the-record status, attribution and the right to quote.",
      ),
      f(
        "interview",
        "/podcast-interview-consent-form/",
        "Podcast Interview Consent Form",
        "Audio publishing, distribution platforms and episode release rights.",
      ),
      f(
        "interview",
        "/journalism-interview-consent-form/",
        "Media Interview Consent Form",
        "Broadcast, TV and news usage rights, including likeness in footage.",
      ),
      f(
        "interview",
        "/recording-interview-consent-form/",
        "Online Interview Consent Form",
        "Remote interviews on Zoom or Teams, data transmission and screen recording.",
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
        "The act of recording itself: capture, storage and deletion policy.",
      ),
      f(
        "interview",
        "/ux-interview-consent-form/",
        "UX Research Interview Consent Form",
        "Product research sessions, screen plus voice capture and anonymised reporting.",
      ),
      f(
        "interview",
        "/interview-consent-form-template/",
        "Simple Interview Consent Form",
        "A one-page form when you need consent fast and without jargon.",
      ),
    ],
    guides: [
      g(
        "interview",
        "/what-is-an-interview-consent-form/",
        "What Is an Interview Consent Form?",
        "Definition, legal purpose and when you actually need one.",
      ),
      g(
        "interview",
        "/how-to-write-an-interview-consent-form/",
        "How to Write an Interview Consent Form",
        "A step-by-step walkthrough of every clause, with wording examples.",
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
        "/medical-consent-forms/patient-consent-form/",
        "Patient Consent Form",
        "General clinical patient consent covering treatment, records and rights.",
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
      f(
        "medical",
        "/medical-consent-forms/extraction-consent-form/",
        "Tooth Extraction Consent Form",
        "Consent to remove one or more teeth, with risks and recovery notes.",
      ),
    ],
    guides: [],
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
        "/travel-consent-forms/minor-travel-consent-form/",
        "Minor Travel Consent Form",
        "Two variants in one: travelling with one parent, or without either parent.",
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
    guides: [],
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
    guides: [],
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
        "/photo-release-forms/photography-consent-form/",
        "Photography Consent Form",
        "Consent to be photographed at an event, school, clinic or workplace.",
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
    guides: [],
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
        "/waiver-forms/general-waiver-form/",
        "General Waiver Form",
        "An adaptable waiver form for activities, events and volunteer work.",
      ),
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
      f(
        "waiver",
        "/waiver-forms/field-trip-waiver-form/",
        "Field Trip Waiver Form",
        "School excursion permission, transport and emergency medical authorisation.",
      ),
      f(
        "waiver",
        "/waiver-forms/general-authorization-form/",
        "General Authorization Form",
        "Authorise another person or organisation to act or release information.",
      ),
    ],
    guides: [],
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
      f(
        "hipaa",
        "/hipaa-consent-forms/hipaa-compliant-consent-form/",
        "HIPAA Compliant Consent Form",
        "A consent form that meets the HIPAA Privacy Rule's core elements.",
      ),
    ],
    guides: [],
  },
];

export const siloById = Object.fromEntries(silos.map((s) => [s.id, s])) as Record<SiloId, Silo>;

export const allForms: FormEntry[] = silos.flatMap((s) => [...s.forms, ...s.guides]);

export function formByPath(path: string): FormEntry | undefined {
  return allForms.find((x) => x.path === path);
}

/** Related links: 3 siblings from the same silo + 1 cross-silo page. */
export function relatedFor(path: string, siloId: SiloId): FormEntry[] {
  const silo = siloById[siloId];
  const siblings = [...silo.forms, ...silo.guides].filter((x) => x.path !== path);
  const start = Math.max(0, siblings.findIndex((x) => x.path > path));
  const picked = [...siblings.slice(start), ...siblings.slice(0, start)].slice(0, 3);

  const otherSilos = silos.filter((s) => s.id !== siloId);
  const cross = otherSilos[path.length % otherSilos.length].forms[0];
  return [...picked, cross];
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
  { path: "/privacy-policy/", priority: "0.3" },
];
