export interface FormEntry {
  /** URL path, always trailing-slash. Never changes — these are indexed. */
  path: string;
  /** Card / nav label */
  name: string;
  /** Short card blurb */
  blurb: string;
  siloId: SiloId;
}

export type SiloId = "interview" | "medical" | "travel" | "nhs";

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
    pillarPath: "/interview-consent-form-template/",
    tagline:
      "Consent forms for research interviews, focus groups, dissertations, journalism and recorded conversations.",
    forms: [
      f(
        "interview",
        "/interview-consent-form-for-research/",
        "Research Interview Consent Form",
        "The general-purpose consent form for academic and applied research interviews.",
      ),
      f(
        "interview",
        "/qualitative-interview-consent-form/",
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
        "/informed-interview-consent-form/",
        "Informed Consent Form for Interviews",
        "Full informed-consent wording: purpose, risks, rights and withdrawal.",
      ),
      f(
        "interview",
        "/journalism-interview-consent-form/",
        "Journalism Interview Consent Form",
        "On-the-record, attribution and publication permissions for reporters.",
      ),
      f(
        "interview",
        "/dissertation-interview-consent-form/",
        "Dissertation Interview Consent Form",
        "Sized for masters and PhD fieldwork with supervisor details.",
      ),
      f(
        "interview",
        "/participant-interview-consent-form/",
        "Participant Interview Consent Form",
        "Participant-facing wording in plain, non-academic English.",
      ),
      f(
        "interview",
        "/simple-interview-consent-form/",
        "Simple Interview Consent Form",
        "A one-page form when you need consent fast and without jargon.",
      ),
      f(
        "interview",
        "/student-interview-consent-form/",
        "Student Interview Consent Form",
        "For coursework, school projects and undergraduate assignments.",
      ),
      f(
        "interview",
        "/interview-consent-form-sample/",
        "Interview Consent Form Sample",
        "A completed example showing how each field should be filled in.",
      ),
      f(
        "interview",
        "/irb-interview-consent-form/",
        "IRB Interview Consent Form",
        "Structured to match typical Institutional Review Board requirements.",
      ),
      f(
        "interview",
        "/recording-interview-consent-form/",
        "Recording Consent Form",
        "Explicit permission to audio or video record and store the interview.",
      ),
    ],
  },
  {
    id: "medical",
    name: "Medical & Patient Consent Forms",
    navLabel: "Medical Consent Forms",
    pillarPath: "/medical-consent-forms/",
    tagline:
      "Treatment, surgery, dental, vaccination and imaging consent forms for clinics and patients.",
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
    ],
  },
  {
    id: "travel",
    name: "Travel & Minor Consent Forms",
    navLabel: "Travel & Minor Consent Forms",
    pillarPath: "/travel-consent-forms/",
    tagline:
      "Parental permission letters for children travelling with one parent, a guardian, or alone.",
    forms: [
      f(
        "travel",
        "/travel-consent-forms/child-travel-consent-form/",
        "Child Travel Consent Form",
        "The standard letter of permission for a child travelling abroad.",
      ),
      f(
        "travel",
        "/travel-consent-forms/minor-travel-consent-form-one-parent/",
        "Minor Travel Consent (One Parent)",
        "When a child travels with only one of two legal parents.",
      ),
      f(
        "travel",
        "/travel-consent-forms/minor-travel-consent-form-without-parent/",
        "Minor Travel Consent (Without a Parent)",
        "For a child travelling with a relative, group leader or alone.",
      ),
      f(
        "travel",
        "/travel-consent-forms/parental-consent-form-for-travel/",
        "Parental Consent Form for Travel",
        "General parental authorisation including emergency medical consent.",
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
];

export const siloById = Object.fromEntries(silos.map((s) => [s.id, s])) as Record<SiloId, Silo>;

export const allForms: FormEntry[] = silos.flatMap((s) => s.forms);

export function formByPath(path: string): FormEntry | undefined {
  return allForms.find((x) => x.path === path);
}

/** Related links: 3 siblings from the same silo + 1 cross-silo page. */
export function relatedFor(path: string, siloId: SiloId): FormEntry[] {
  const silo = siloById[siloId];
  const siblings = silo.forms.filter((x) => x.path !== path);
  const start = Math.max(0, siblings.findIndex((x) => x.path > path));
  const picked = [...siblings.slice(start), ...siblings.slice(0, start)].slice(0, 3);

  const otherSilos = silos.filter((s) => s.id !== siloId);
  const cross = otherSilos[path.length % otherSilos.length].forms[0];
  return [...picked, cross];
}

/** 10 most useful templates across all silos, for the homepage. */
export const popularPaths = [
  "/interview-consent-form-for-research/",
  "/qualitative-interview-consent-form/",
  "/focus-group-interview-consent-form/",
  "/medical-consent-forms/general-medical-consent-form/",
  "/medical-consent-forms/surgery-consent-form/",
  "/medical-consent-forms/vaccine-consent-form/",
  "/travel-consent-forms/child-travel-consent-form/",
  "/travel-consent-forms/parental-consent-form-for-travel/",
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
