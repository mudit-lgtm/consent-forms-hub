import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "NHS Consent Form 1",
  subtitle: "Patient agreement to investigation or treatment where consciousness is impaired",
  fileStem: "nhs-consent-form-1",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "NHS number" },
    { t: "field", label: "Responsible health professional (name and job title)" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed procedure" },
    { t: "field", label: "Name of proposed procedure or course of treatment (no abbreviations)" },
    { t: "field", label: "Site or side of the body, where relevant" },
    { t: "field", label: "Type of anaesthesia or sedation proposed" },

    { t: "h", text: "Statement of health professional" },
    { t: "check", text: "I have explained the procedure and its intended benefits to the patient." },
    { t: "check", text: "I have explained the serious or frequently occurring risks, including those specific to this patient." },
    { t: "check", text: "I have explained any extra procedures that may become necessary while the patient is unconscious." },
    { t: "check", text: "I have explained the alternatives, including no treatment." },
    { t: "field", label: "Serious or frequently occurring risks discussed" },
    { t: "field", label: "Extra procedures the patient has agreed to (e.g. blood transfusion)" },
    { t: "field", label: "Procedures the patient does not wish to be carried out" },
    { t: "field", label: "Patient information leaflet given (title and version)" },

    { t: "h", text: "Interpreter and communication support" },
    { t: "field", label: "Interpreter name and language (if used)" },

    { t: "h", text: "Statement of patient" },
    { t: "check", text: "I agree to the procedure or course of treatment described on this form." },
    { t: "check", text: "I understand that consciousness will be impaired by the anaesthesia or sedation described above." },
    { t: "check", text: "I understand that no guarantee has been given about who will carry out the procedure." },
    { t: "check", text: "I understand I can withdraw my consent at any time before the procedure begins." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature" },
    { t: "field", label: "Patient printed name" },
    { t: "sig", label: "Health professional signature" },
    { t: "field", label: "Health professional printed name and job title" },
    { t: "field", label: "Date signed" },

    { t: "h", text: "Confirmation of consent on the day" },
    { t: "check", text: "The patient has confirmed, on the day of the procedure, that they have no further questions and wish to proceed." },
    { t: "sig", label: "Confirming health professional signature" },
    { t: "field", label: "Date of confirmation" },
  ],
};

export const content: PageContent = {
  path: "/nhs-consent-forms/nhs-consent-form-1/",
  crumb: "NHS consent form 1",
  siloId: "nhs",
  h1: "NHS Consent Form 1: Adult Patient Agreement to Treatment",
  metaTitle: "NHS Consent Form 1 Template — Free PDF & Word",
  metaDescription:
    "Free NHS consent form 1 template in PDF and Word. Patient agreement to investigation or treatment where consciousness is impaired, with risks, extra procedures and sign-off.",
  primaryKeyword: "NHS consent form 1",
  imageAlt: "NHS consent form 1 template for adult patient agreement to investigation or treatment",
  hreflang: true,
  templates: [template],
  lede: [
    "NHS consent form 1 is the patient agreement used when an adult with capacity consents to their own investigation or treatment and their consciousness will be impaired by general anaesthesia or sedation. It is the most widely used of the four [NHS consent forms](/nhs-consent-forms/).",
    "Download the NHS consent form 1 template in PDF or editable Word below, or fill it in online. If the patient stays fully conscious throughout, use [NHS consent form 3](/nhs-consent-forms/nhs-consent-form-3/) instead.",
  ],
  sections: [
    {
      h2: "When to use NHS consent form 1",
      body: [
        "Form 1 applies where two things are true at once: the patient is consenting for themselves, and their awareness will be reduced during the procedure.",
      ],
      list: [
        "Adults aged 16 and over with capacity for this specific decision",
        "Gillick-competent under-16s consenting to their own treatment",
        "Procedures involving general anaesthesia, regional block with sedation, or conscious sedation",
        "Day-case surgery as well as inpatient operations",
      ],
      after: [
        "Where a parent signs for a child who is not competent to decide, the correct document is [NHS consent form 2](/nhs-consent-forms/nhs-consent-form-2/).",
      ],
    },
    {
      h2: "What the patient agreement to investigation or treatment must record",
      body: [
        "The value of NHS consent form 1 sits in the detail written on it, not in the signature at the bottom. Write the procedure in full, including the site and side where that matters.",
        "Record the serious or frequently occurring risks that were actually discussed. Generic phrases like 'usual risks explained' are the single most common weakness found when consent records are reviewed.",
      ],
      list: [
        "The named procedure, in plain English, with no abbreviations",
        "The type of anaesthesia or sedation proposed",
        "Extra procedures the patient agrees to if they become necessary",
        "Anything the patient specifically refuses",
      ],
    },
    {
      h2: "Extra procedures and the unconscious patient",
      body: [
        "Because the patient cannot be asked once anaesthetised, form 1 asks in advance about procedures that might become necessary. This is where consent form 1 differs most sharply from everyday clinic paperwork.",
        "A common example is a blood transfusion, which some patients decline on religious grounds. If transfusion is likely, take separate consent using a [blood transfusion consent form](/medical-consent-forms/blood-transfusion-consent-form/) and record the refusal clearly.",
      ],
    },
    {
      h2: "Capacity, risk disclosure and Montgomery",
      body: [
        "Capacity under the Mental Capacity Act 2005 is decision-specific. A patient may have capacity to agree to a scan yet lack it for major surgery on the same admission.",
        "Since Montgomery v Lanarkshire Health Board, the test for risk disclosure is what this patient would consider significant. Note any patient-specific concern — a musician worried about hand function, for example — directly on the form.",
      ],
    },
    {
      h2: "Country variants of the adult consent form",
      body: [
        "Form 1 is a UK document, but each tier-1 health system has an equivalent adult consent record.",
      ],
      subs: [
        {
          h3: "United Kingdom",
          body: [
            "NHS England, NHS Wales, NHS Scotland and HSC Northern Ireland all publish trust-branded versions of consent form 1 with the same four-part structure.",
          ],
        },
        {
          h3: "United States",
          body: [
            "US hospitals use a facility-specific surgical consent document governed by state law — see our [surgery consent form](/medical-consent-forms/surgery-consent-form/) for an equivalent layout.",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Provincial and state health services issue their own operative consent forms, but require the same disclosure of material risks and alternatives.",
          ],
        },
      ],
    },
    {
      h2: "Confirming consent on the day",
      body: [
        "Where consent form 1 is signed at a pre-assessment clinic weeks earlier, it must be reconfirmed on the day of admission. The template includes a confirmation block for exactly this.",
        "Reconfirmation is not a new signature for its own sake. It is a short check that nothing has changed and that the patient still has no unanswered questions before theatre.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is NHS consent form 1 used for?",
      a: "It records an adult or competent patient agreeing to an investigation or treatment where general anaesthesia or sedation will impair their consciousness during the procedure.",
    },
    {
      q: "Can a 16-year-old sign NHS consent form 1?",
      a: "Yes. Young people aged 16 and 17 are presumed to have capacity to consent to their own treatment in the same way as adults under the Mental Capacity Act 2005.",
    },
    {
      q: "Who is allowed to take consent on form 1?",
      a: "A health professional who is capable of performing the procedure, or who has been specifically trained to take consent for it and understands its risks and alternatives.",
    },
    {
      q: "Does form 1 need to be signed again on the day of surgery?",
      a: "The original signature stands, but consent should be confirmed on the day and that confirmation recorded on the form, particularly after a long wait.",
    },
    {
      q: "What happens if the patient refuses a blood transfusion?",
      a: "Record the refusal explicitly on the form. The surgical team must plan around it, and the refusal remains valid while the patient has capacity.",
    },
    {
      q: "Is a witness signature required on NHS consent form 1?",
      a: "No. A witness is not normally required. The patient's signature and the health professional's signature are the two entries the form depends on.",
    },
  ],
};
