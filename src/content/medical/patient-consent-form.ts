import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Patient Consent Form",
  subtitle: "Consent to clinical treatment and acknowledgement of patient rights",
  fileStem: "patient-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Address and contact number" },
    { t: "field", label: "Clinic or practice name" },
    { t: "field", label: "Date" },

    { t: "h", text: "Acknowledgement of patient rights" },
    { t: "check", text: "I have been told I have the right to ask questions before agreeing to any treatment." },
    { t: "check", text: "I have been told I have the right to refuse treatment or withdraw consent at any time." },
    { t: "check", text: "I have been told I have the right to a second opinion." },
    { t: "check", text: "I have been given information about the practice's privacy and complaints procedures." },

    { t: "h", text: "Consent to clinical treatment" },
    { t: "p", text: "I consent to clinical assessment, routine treatment and follow-up care provided by this practice as part of my ongoing care." },
    { t: "check", text: "I understand the general nature of the care I am agreeing to." },
    { t: "check", text: "I understand that any procedure carrying material risk will require separate, specific consent." },

    { t: "h", text: "Financial and administrative acknowledgement" },
    { t: "field", label: "Insurance or payment arrangement" },
    { t: "check", text: "I acknowledge the practice's policy on fees, cancellations and missed appointments." },

    { t: "h", text: "Communication and information sharing" },
    { t: "check", text: "I consent to being contacted by phone, email or text for appointment and care purposes." },
    { t: "check", text: "I consent to relevant clinical information being shared with other treating professionals." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or parent/guardian if under 16)" },
    { t: "field", label: "Printed name" },
    { t: "sig", label: "Staff signature" },
    { t: "field", label: "Printed name and role" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/patient-consent-form/",
  crumb: "Patient consent form",
  siloId: "medical",
  h1: "Patient Consent Form: Registration Template Covering Rights and Routine Care",
  metaTitle: "Patient Consent Form Template | Registration Consent",
  metaDescription:
    "Free patient consent form template for clinic registration, covering patient rights, routine treatment consent and communication preferences for tier-1 practices.",
  primaryKeyword: "patient consent form",
  imageAlt: "Patient consent form template used at clinic registration",
  hreflang: true,
  lede: [
    "A patient consent form used at registration is different from consent taken immediately before a specific procedure. It establishes the clinical relationship, confirms the patient understands their rights, and covers the routine treatment that makes up most visits.",
    "This page explains what belongs on a registration-stage patient consent form, how it differs from a [general medical consent form](/medical-consent-forms/general-medical-consent-form/) or a [surgery consent form](/medical-consent-forms/surgery-consent-form/), and how patient-rights language should read in each tier-1 market.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What this patient consent form is for",
      body: [
        "This template sits at the front door of the clinical relationship. Practices use it when a patient first registers, or at the start of a new episode of ongoing care, to record baseline agreement and rights acknowledgement.",
        "It is broader than a procedure-specific form but narrower than a full course-of-treatment agreement, focusing on the administrative and rights framework around routine clinical contact.",
      ],
    },
    {
      h2: "Patient rights that belong on the form",
      body: [
        "A patient consent form should always make certain rights explicit, rather than assuming the patient already knows them from a leaflet in the waiting room.",
      ],
      list: [
        "The right to ask questions before agreeing to any treatment",
        "The right to refuse treatment or withdraw consent at any time",
        "The right to seek a second opinion",
        "The right to understand how personal health information will be used and shared",
        "The right to know how to raise a complaint or concern",
      ],
      after: [
        "Presenting these clearly protects the practice as much as the patient, since it demonstrates that consent was informed rather than assumed.",
      ],
    },
    {
      h2: "How this differs from other medical consent forms",
      body: [
        "A patient consent form at registration is not a substitute for procedure-specific paperwork. It should state plainly that anything beyond routine assessment and treatment requires its own consent process.",
        "For surgery or anaesthesia, use a dedicated [surgery consent form](/medical-consent-forms/surgery-consent-form/) instead. For vaccinations, pair it with a [vaccine consent form](/medical-consent-forms/vaccine-consent-form/) rather than relying on the general registration document.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada and Australia",
      body: [
        "Patient rights language is influenced by each country's health regulator and privacy framework, so the acknowledgement section should reflect local terminology.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "Practices typically pair this form with a HIPAA notice of privacy practices acknowledgement and state-specific patient bill of rights language required by many state health departments.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "NHS and private practices reference the NHS Constitution's patient rights and the UK GDPR when describing how health information is used and shared.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial health consent and privacy legislation shapes the rights section, with most provinces requiring clear disclosure of how personal health information is collected and shared.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "Australian practices align this section with the Australian Charter of Healthcare Rights and Privacy Act obligations around health information handling.",
          ],
        },
      ],
    },
    {
      h2: "Covering communication and financial matters",
      body: [
        "Because this form is often the only document a patient signs before ongoing care begins, it is a practical place to record communication preferences and fee or cancellation policies.",
        "Keep these administrative acknowledgements visually separate from the clinical consent section, so patients are not confused about what they are agreeing to for treatment versus billing.",
      ],
    },
    {
      h2: "Refreshing consent over time",
      body: [
        "A patient consent form signed years ago should be reviewed periodically, especially if the practice's privacy policy, fee structure or communication methods have changed materially.",
        "For families bringing children in for care, pair this with the [medical consent form for a minor](/medical-consent-forms/medical-consent-form-for-minor/) so parental authorisation is documented alongside the general patient consent form.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is a patient consent form the same as consent for a specific procedure?",
      a: "No. It covers routine assessment and treatment at registration; procedures carrying material risk need their own specific consent form.",
    },
    {
      q: "Does a patient consent form need to mention the right to a second opinion?",
      a: "Yes. Naming this right explicitly, alongside the right to refuse or withdraw consent, is standard good practice across tier-1 markets.",
    },
    {
      q: "How often should a patient consent form be renewed?",
      a: "Review it whenever the practice's privacy policy, fee structure or communication approach changes, and periodically for long-term patients.",
    },
    {
      q: "Can a patient withdraw consent given on the registration form?",
      a: "Yes, at any time, and the form should state that clearly so patients understand their ongoing right to refuse further treatment.",
    },
    {
      q: "Should billing and treatment consent be on the same form?",
      a: "They can share one document, but the sections should be visually separate so patients can see clearly what applies to care versus payment.",
    },
    {
      q: "Who signs a patient consent form for a child?",
      a: "A parent or legal guardian signs, typically alongside a dedicated medical consent form for a minor if any specific treatment is planned.",
    },
  ],
};
