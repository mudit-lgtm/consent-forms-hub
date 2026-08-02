import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "NHS Consent Form 3",
  subtitle: "Patient or parental agreement where consciousness is not impaired",
  fileStem: "nhs-consent-form-3",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "NHS number" },
    { t: "field", label: "Clinic, ward or department" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed procedure" },
    { t: "field", label: "Name of proposed procedure (no abbreviations)" },
    { t: "field", label: "Site or side of the body, where relevant" },
    { t: "check", text: "I confirm this procedure does not involve general anaesthesia or sedation that impairs consciousness." },
    { t: "field", label: "Local anaesthetic to be used, if any" },
    { t: "field", label: "Responsible health professional (name and job title)" },

    { t: "h", text: "Statement of health professional" },
    { t: "check", text: "I have explained the procedure and its intended benefits." },
    { t: "check", text: "I have explained the serious or frequently occurring risks." },
    { t: "check", text: "I have explained the alternatives, including no treatment." },
    { t: "field", label: "Risks discussed" },
    { t: "field", label: "Patient information leaflet given (title and version)" },

    { t: "h", text: "Statement of patient or person with parental responsibility" },
    { t: "check", text: "I agree to the procedure described on this form." },
    { t: "check", text: "I understand that I will remain conscious throughout and can ask for the procedure to stop at any time." },
    { t: "check", text: "I understand I can withdraw my consent at any time before or during the procedure." },
    { t: "field", label: "Name of person with parental responsibility (if signing for a child)" },
    { t: "field", label: "Relationship to the patient (if not the patient)" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient or parent signature" },
    { t: "field", label: "Printed name" },
    { t: "sig", label: "Health professional signature" },
    { t: "field", label: "Health professional printed name and job title" },
    { t: "field", label: "Date signed" },
  ],
};

export const content: PageContent = {
  path: "/nhs-consent-forms/nhs-consent-form-3/",
  crumb: "NHS consent form 3",
  siloId: "nhs",
  h1: "NHS Consent Form 3: Procedures Where You Stay Conscious",
  metaTitle: "NHS Consent Form 3 Template — Free PDF & Word",
  metaDescription:
    "Free NHS consent form 3 template in PDF and Word. Patient or parental agreement for minor procedures where consciousness is not impaired, with risks and sign-off fields.",
  primaryKeyword: "NHS consent form 3",
  imageAlt: "NHS consent form 3 template for procedures where the patient's consciousness is not impaired",
  hreflang: true,
  templates: [template],
  lede: [
    "NHS consent form 3 is the short patient agreement used when consciousness is not impaired during the procedure. It covers minor and outpatient treatment where the patient stays fully awake and can speak up at any point.",
    "Download the NHS consent form 3 template in PDF or editable Word below, or fill it in online. Where anaesthesia or sedation is planned, switch to [NHS consent form 1](/nhs-consent-forms/nhs-consent-form-1/) from the [NHS consent forms](/nhs-consent-forms/) set.",
  ],
  sections: [
    {
      h2: "When NHS consent form 3 is the right choice",
      body: [
        "Form 3 is optional in the NHS form set. Trusts use it where a written record is wanted but the full anaesthetic disclosure on form 1 would be disproportionate.",
      ],
      list: [
        "Minor skin surgery and lesion removal under local anaesthetic",
        "Endoscopy or cystoscopy performed without sedation",
        "Joint injections, biopsies and vasectomy",
        "Imaging with contrast, alongside an [X-ray consent form](/medical-consent-forms/x-ray-consent-form/) where radiation is involved",
      ],
      after: [
        "It can be signed by the patient themselves or by a person with parental responsibility for a child, which is why the template carries both signature routes.",
      ],
    },
    {
      h2: "Why staying conscious changes the consent conversation",
      body: [
        "A conscious patient can withdraw consent mid-procedure, so the discussion should cover what will be felt, how long it will take, and how to signal that they want to stop.",
        "That practical detail matters more here than the extra-procedures wording used on form 1. Nothing significant should be added to the procedure without pausing to ask.",
      ],
    },
    {
      h2: "Risks worth recording on a minor procedure consent form",
      body: [
        "Minor does not mean risk-free. Record the risks that a reasonable patient in this position would want to know about before agreeing.",
      ],
      list: [
        "Bleeding, bruising and infection at the site",
        "Scarring or altered sensation after skin surgery",
        "Failure of the procedure, or the need to repeat it",
        "Reaction to local anaesthetic",
      ],
    },
    {
      h2: "Country variants for outpatient consent",
      body: [
        "The distinction between conscious and unconscious procedures is handled differently outside the UK, though the disclosure duty is comparable.",
      ],
      subs: [
        {
          h3: "United Kingdom",
          body: [
            "NHS trusts publish form 3 as an optional short-form record, backed by GMC decision-making guidance and the Mental Capacity Act 2005.",
          ],
        },
        {
          h3: "United States",
          body: [
            "Office-based procedures typically use a single clinic consent document under state informed-consent statutes, with no separate conscious-procedure form.",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Provincial and state services generally use one consent form for all procedures, with the anaesthetic section left blank when none is used.",
          ],
        },
      ],
    },
    {
      h2: "When verbal consent is enough instead",
      body: [
        "Not every conscious procedure needs a signature. Taking a blood sample or performing a routine examination is normally covered by verbal or implied consent, recorded in the notes.",
        "Use form 3 where the procedure is invasive, carries a meaningful complication rate, or where the patient may reasonably want a written record of what was agreed.",
      ],
    },
    {
      h2: "Filing and follow-up",
      body: [
        "File the signed form in the clinical record and offer the patient a copy. Where the procedure is repeated at intervals, take fresh consent rather than relying on a form signed months earlier.",
        "If the procedure escalates and sedation becomes necessary, stop and take consent again on the appropriate form, in the same way you would for a [surgery consent form](/medical-consent-forms/surgery-consent-form/).",
      ],
    },
  ],
  faqs: [
    {
      q: "What is NHS consent form 3 used for?",
      a: "It records agreement to a procedure where the patient's consciousness is not impaired, such as minor surgery under local anaesthetic or unsedated endoscopy.",
    },
    {
      q: "Is form 3 compulsory in the NHS?",
      a: "No. It is an optional short-form record. Many trusts use form 1 for everything, while others prefer form 3 for straightforward conscious procedures.",
    },
    {
      q: "Can a parent sign NHS consent form 3 for a child?",
      a: "Yes. Form 3 covers both the patient and a person with parental responsibility, which is why it includes a relationship field alongside the signature.",
    },
    {
      q: "Can a patient stop a procedure once it has started?",
      a: "Yes. A conscious patient with capacity can withdraw consent at any point, and the clinician should stop as soon as it is safe to do so.",
    },
    {
      q: "Does local anaesthetic require its own consent form?",
      a: "No. Local anaesthetic is recorded on the same form, since it does not impair consciousness. Sedation is different and moves the procedure onto form 1.",
    },
    {
      q: "How long does consent on form 3 remain valid?",
      a: "There is no fixed limit, but consent should be confirmed on the day. For repeated procedures, take a fresh signature rather than relying on an older form.",
    },
  ],
};
