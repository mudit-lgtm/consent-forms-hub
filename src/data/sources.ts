import type { SiloId } from "./forms";

export interface Source {
  label: string;
  href: string;
  note: string;
}

/**
 * Two authoritative outbound references per silo. These are official
 * government / regulator / professional-body pages only — no commercial sites.
 */
export const sourcesBySilo: Record<SiloId, Source[]> = {
  interview: [
    {
      label: "U.S. HHS — Informed Consent (45 CFR 46)",
      href: "https://www.hhs.gov/ohrp/regulations-and-policy/regulations/45-cfr-46/index.html",
      note: "The federal rule IRBs apply to research consent in the United States.",
    },
    {
      label: "UK Research Integrity Office — guidance",
      href: "https://ukrio.org/publications/code-of-practice-for-research/",
      note: "UK code of practice covering participant consent and data handling.",
    },
  ],
  medical: [
    {
      label: "American Medical Association — Informed Consent",
      href: "https://code-medical-ethics.ama-assn.org/ethics-opinions/informed-consent",
      note: "US professional standard for what a clinician must disclose before treatment.",
    },
    {
      label: "General Medical Council — Decision making and consent",
      href: "https://www.gmc-uk.org/professional-standards/professional-standards-for-doctors/decision-making-and-consent",
      note: "The UK regulator's consent guidance for doctors.",
    },
  ],
  travel: [
    {
      label: "U.S. Customs and Border Protection — travelling with children",
      href: "https://www.cbp.gov/travel/international-visitors/know-before-you-go",
      note: "What US border officers expect when a child travels without both parents.",
    },
    {
      label: "Government of Canada — Consent letter for children travelling abroad",
      href: "https://travel.gc.ca/travelling/children/consent-letter",
      note: "Official recommended wording and format for a child travel consent letter.",
    },
  ],
  nhs: [
    {
      label: "NHS — Consent to treatment",
      href: "https://www.nhs.uk/conditions/consent-to-treatment/",
      note: "NHS patient-facing explanation of how consent works in the UK.",
    },
    {
      label: "GOV.UK — Reference guide to consent for examination or treatment",
      href: "https://www.gov.uk/government/publications/reference-guide-to-consent-for-examination-or-treatment-second-edition",
      note: "Department of Health reference guide behind NHS consent forms 1-4.",
    },
  ],
  photo: [
    {
      label: "UK ICO — Guide to UK GDPR",
      href: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/",
      note: "How photographs of identifiable people count as personal data.",
    },
    {
      label: "U.S. Copyright Office — Copyright basics",
      href: "https://www.copyright.gov/circs/circ01.pdf",
      note: "Who owns an image, and why a release is separate from copyright.",
    },
  ],
  waiver: [
    {
      label: "U.S. Consumer Product Safety Commission",
      href: "https://www.cpsc.gov/Business--Manufacturing/Business-Education",
      note: "Safety-duty background that a waiver never removes.",
    },
    {
      label: "UK HSE — Health and safety law",
      href: "https://www.hse.gov.uk/legislation/hswa.htm",
      note: "UK statutory duties that cannot be signed away in a waiver.",
    },
  ],
  hipaa: [
    {
      label: "U.S. HHS — HIPAA Privacy Rule",
      href: "https://www.hhs.gov/hipaa/for-professionals/privacy/index.html",
      note: "The authorization requirements a HIPAA release must satisfy.",
    },
    {
      label: "HHS — Individuals' Right of Access",
      href: "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access/index.html",
      note: "Your right to obtain copies of your own medical records.",
    },
  ],
};
