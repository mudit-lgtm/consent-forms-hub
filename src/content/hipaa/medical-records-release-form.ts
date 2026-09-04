import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Medical Records Release Form",
  subtitle: "Request your own or a relative's medical records, with fee and turnaround acknowledgement",
  fileStem: "medical-records-release-form",
  dateStyle: "us",
  blocks: [
    { t: "h", text: "Requesting patient" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Former names used on records (if any)" },
    { t: "field", label: "Current address" },
    { t: "field", label: "Phone number" },

    { t: "h", text: "Records requested" },
    { t: "field", label: "Type of records (full chart, lab results, imaging, immunization history, discharge summary)" },
    { t: "field", label: "Date range covered" },
    { t: "field", label: "Provider, clinic or hospital holding the records" },

    { t: "h", text: "Requesting on behalf of someone else" },
    { t: "check", text: "I am requesting my own records." },
    { t: "check", text: "I am a parent/guardian requesting records for my minor child." },
    { t: "check", text: "I am a legal representative or executor requesting records for another person." },
    { t: "field", label: "If not the patient: your name and relationship" },
    { t: "field", label: "Legal basis for access (power of attorney, guardianship, executor of estate)" },

    { t: "h", text: "Delivery" },
    { t: "check", text: "Secure patient portal" },
    { t: "check", text: "Mail to address above" },
    { t: "check", text: "Fax to named recipient" },
    { t: "check", text: "Pick up in person with photo ID" },
    { t: "field", label: "If sending to a third party: name and address of recipient" },

    { t: "h", text: "Fees and turnaround (office to complete)" },
    { t: "field", label: "Estimated fee, if applicable" },
    { t: "field", label: "Expected turnaround time" },

    { t: "h", text: "Acknowledgements" },
    { t: "check", text: "I understand there may be a reasonable, cost-based fee for copying and sending these records." },
    { t: "check", text: "I understand records will be provided within the timeframe required by applicable law." },
    { t: "check", text: "I understand I may be asked to show photo identification before records are released." },

    { t: "h", text: "Signature" },
    { t: "sig", label: "Signature" },
    { t: "field", label: "Date signed" },

    { t: "h", text: "For office use only" },
    { t: "field", label: "Request received date" },
    { t: "field", label: "Records sent date" },
    { t: "field", label: "Staff member completing request" },
  ],
};

export const content: PageContent = {
  path: "/hipaa-consent-forms/medical-records-release-form/",
  crumb: "Medical records release form",
  siloId: "hipaa",
  primaryKeyword: "medical records release form",
  imageAlt: "Medical records release form used to request a patient's own or a relative's medical records",
  hreflang: true,
  h1: "Medical Records Release Form: Requesting Your Own or a Relative's Records",
  metaTitle: "Medical Records Release Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free medical records release form template for requesting your own or a family member's chart, with realistic fee and turnaround expectations and portal alternatives.",
  lede: [
    "A medical records release form is what a patient, parent or legal representative signs to request a copy of a chart from a doctor's office or hospital, rather than to authorize sharing with a third party. It is a consent to release medical information form pointed at yourself instead of at an insurer or employer.",
    "This page covers how a medical records release form differs from a broader hipaa consent form, what fees and turnaround times to expect, when a patient portal makes the paper form unnecessary, and how to request records for a minor child or a deceased relative's estate. It includes a free release of information form you can fill online.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "Requesting your own chart versus authorizing a disclosure",
      body: [
        "A medical records release form or consent to release medical information form is used when the patient wants their own copy to bring to a new doctor, rather than to a third party.",
        "When the goal instead is releasing information to someone else, such as an insurer or attorney, the correct document is usually the broader [HIPAA authorization form](/hipaa-consent-forms/hipaa-authorization-form/), which carries the specific core elements the Privacy Rule requires for third-party disclosures.",
        "Many practices use one combined release of information form for both purposes, so read the recipient field carefully before assuming which category your request falls into.",
        "If a practice's own records-release process is the bottleneck, the [HIPAA compliant consent form](/hipaa-consent-forms/hipaa-compliant-consent-form/) page covers the checklist the office's paperwork should satisfy.",
      ],
    },
    {
      h2: "Release of information form wording and letter alternatives",
      body: [
        "A release of information form template works for most routine requests, but a short medical records release letter template can substitute where a provider accepts written requests: name, date of birth, records wanted, delivery preference and a signature are usually enough.",
        "Some offices also offer a release of information form generic enough to cover any recipient, which is convenient but weakens the Privacy Rule's specificity expectations — a named recipient and defined date range are always safer than an open-ended blanket release.",
        "Whether you use the form above or a letter, keep a copy of the signed request and note the date it was sent, since that date starts the provider's response clock.",
      ],
    },
    {
      h2: "What to expect on fees",
      body: [
        "Providers can charge a reasonable, cost-based fee for copying and sending records, covering labor, supplies and postage. Fees vary by state and by practice, and electronic copies are often cheaper than paper.",
        "A patient requesting their own records under HIPAA cannot be charged an unreasonable fee designed to discourage the request, and many practices waive the fee entirely for a first request sent electronically.",
        "Ask for a written fee estimate before a large request, particularly for a lengthy chart spanning several years or a hospital stay involving imaging and lab results.",
      ],
    },
    {
      h2: "Realistic turnaround times",
      body: [
        "Under HIPAA, a covered entity generally must provide access to records within 30 days of the request, with one 30-day extension allowed if the patient is notified of the reason for delay in writing.",
        "In practice, many practices turn around a straightforward records request in a matter of days when a portal or standard chart export is available, reserving the full 30-day window for complex, paper-based requests.",
        "If you need records urgently — for a same-week appointment, for example — call ahead and ask whether an expedited or partial release is possible while the full request is processed.",
      ],
    },
    {
      h2: "When a patient portal replaces the paper form",
      body: [
        "Many US practices now offer a secure patient portal where recent labs, visit summaries and immunization records are available immediately without a signed medical records release form at all.",
        "A portal typically only covers records generated after the practice adopted the system, so older paper charts, imaging on film, or records from a previous provider usually still need a formal request.",
        "If your goal is simply your own recent results, checking the portal first can save the fee and turnaround time associated with a full medical release request.",
      ],
    },
    {
      h2: "Requesting records for a minor child or a relative",
      body: [
        "A parent or legal guardian can generally request a minor child's records by completing the form and confirming their relationship, though some adolescent records — such as reproductive or mental health care — may carry additional confidentiality protections depending on state law.",
        "Requesting a deceased relative's records generally requires proof of authority, such as being named executor of the estate, since the deceased's privacy protections continue after death under HIPAA.",
        "A spouse requesting a living partner's records without the patient's own authorization or documented legal authority should expect the request to be declined, since marriage alone does not grant automatic access rights.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada, Australia and New Zealand compared",
      body: [
        "The mechanics of requesting your own health records differ by country even though the underlying right is broadly similar everywhere in the tier-1 English-speaking world.",
      ],
      subs: [
        {
          h3: "United States (HIPAA)",
          body: [
            "Patients have a right of access to their own designated record set under HIPAA, generally fulfilled within 30 days, with a reasonable cost-based fee permitted for copying.",
          ],
        },
        {
          h3: "United Kingdom (NHS)",
          body: [
            "Patients request their own records through an NHS subject access request under UK GDPR and the Data Protection Act 2018; NHS records are normally provided free of charge within one calendar month.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Access to your own health records is governed by provincial legislation such as PHIPA in Ontario, alongside PIPEDA federally, with response timelines and any permitted copying fee set by the applicable province.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "The Privacy Act 1988 and its Australian Privacy Principles give patients a right to access their own health information, and much of it can also be viewed directly through My Health Record.",
          ],
        },
        {
          h3: "New Zealand",
          body: [
            "The Health Information Privacy Code 2020 gives patients a right to access their own health information, with providers expected to respond within a reasonable time, generally within 20 working days.",
          ],
        },
      ],
    },
    {
      h2: "Using the free medical records release form",
      body: [
        "The template above includes fields for the requester's relationship to the patient, the specific records wanted, delivery preference, and a place for the office to log fees and turnaround — details that generic templates often skip.",
        "If your actual need is authorizing disclosure to an insurer, attorney or employer, use the [HIPAA authorization form](/hipaa-consent-forms/hipaa-authorization-form/) instead, and see the [HIPAA compliant consent form](/hipaa-consent-forms/hipaa-compliant-consent-form/) checklist if you are building either document from scratch for a practice.",
        "For UK-specific subject access requests, see our [NHS consent forms](/nhs-consent-forms/) guide, or return to the [HIPAA & Medical Release pillar](/hipaa-consent-forms/) for the full silo.",
      ],
    },
  ],
  faqs: [
    {
      q: "How much does a medical records release usually cost?",
      a: "It varies by state and practice, but providers can only charge a reasonable, cost-based fee. Electronic copies are often free or cheaper than paper copies mailed to you.",
    },
    {
      q: "How long does a provider have to release records?",
      a: "Under HIPAA, generally 30 days, with one permitted 30-day extension if you are notified in writing of the reason for the delay.",
    },
    {
      q: "Can I request records without using a paper release of information form?",
      a: "Often yes, if your provider offers a secure patient portal. Portals usually only cover records created after the system was adopted, so older records may still need a form.",
    },
    {
      q: "Can I get my child's medical records as a parent?",
      a: "Generally yes, by confirming your relationship on the form. Some adolescent records carry extra confidentiality protections depending on state law and the type of care.",
    },
    {
      q: "Can I request a deceased relative's medical records?",
      a: "Usually only with documented legal authority, such as being the estate's executor. A relative's privacy protections continue after death under HIPAA.",
    },
    {
      q: "Is a medical records release form the same as a HIPAA authorization form?",
      a: "They overlap. A records release form usually returns records to the patient themselves, while a HIPAA authorization form covers disclosure to a third party such as an insurer.",
    },
    {
      q: "Do NHS patients use the same medical records release form?",
      a: "No. NHS patients in the UK use a subject access request under UK GDPR and the Data Protection Act 2018 rather than a US-style HIPAA release form.",
    },
  ],
};
