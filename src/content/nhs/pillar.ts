import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "NHS Consent Form",
  subtitle: "General consent to examination or treatment, modelled on the standard NHS consent form set",
  fileStem: "nhs-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "NHS number" },
    { t: "field", label: "Hospital / trust and department" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed procedure" },
    { t: "field", label: "Name of proposed procedure or course of treatment" },
    { t: "field", label: "Health professional responsible (name and job title)" },
    {
      t: "p",
      text: "Describe the procedure in plain English, avoiding abbreviations, so the patient can read back what they are agreeing to.",
    },

    { t: "h", text: "Statement of health professional" },
    { t: "check", text: "I have explained the procedure to the patient, including its intended benefits." },
    { t: "check", text: "I have explained the serious or frequently occurring risks." },
    { t: "check", text: "I have discussed any extra procedures which may become necessary during the procedure." },
    { t: "check", text: "I have explained the alternative treatments available, including doing nothing." },
    { t: "field", label: "Type of anaesthesia or sedation proposed (if any)" },
    { t: "field", label: "Patient information leaflet given (title and version)" },

    { t: "h", text: "Interpreter and communication support" },
    { t: "field", label: "Interpreter name and language (if used)" },
    { t: "check", text: "I confirm the patient's communication needs were met before consent was taken." },

    { t: "h", text: "Statement of patient" },
    { t: "check", text: "I agree to the procedure or course of treatment described on this NHS consent form." },
    { t: "check", text: "I understand that no guarantee has been given that a particular person will carry out the procedure." },
    { t: "check", text: "I understand that I will have the opportunity to discuss the details of anaesthesia with an anaesthetist before the procedure." },
    { t: "check", text: "I understand I can change my mind and withdraw consent at any time." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature" },
    { t: "field", label: "Patient printed name" },
    { t: "sig", label: "Health professional signature" },
    { t: "field", label: "Health professional printed name and job title" },
    { t: "field", label: "Date signed" },
  ],
};

export const content: PageContent = {
  path: "/nhs-consent-forms/",
  crumb: "NHS consent forms",
  siloId: "nhs",
  h1: "NHS Consent Form Templates: Forms 1 to 4 Explained",
  metaTitle: "NHS Consent Form Templates 1–4 (Free PDF & Word)",
  metaDescription:
    "Free NHS consent form templates in PDF and Word. Understand NHS consent forms 1, 2, 3 and 4, who signs each one, Gillick competence, and Mental Capacity Act rules.",
  primaryKeyword: "NHS consent form",
  imageAlt: "NHS consent form template showing patient statement and health professional signature sections",
  hreflang: true,
  templates: [template],
  lede: [
    "An NHS consent form is the standard written record used across UK hospitals to show that a patient, or someone with lawful authority for them, agreed to a specific examination, investigation or treatment. NHS trusts use four numbered versions, each for a different situation.",
    "Download the general NHS consent form template below in PDF or editable Word, fill it in online, then read the guide to choosing between forms 1, 2, 3 and 4. If you are outside the UK, the equivalent document is a [medical consent form](/medical-consent-forms/).",
  ],
  sections: [
    {
      h2: "Which NHS consent form do you need?",
      body: [
        "The four forms exist because consent works differently depending on who is deciding and whether the patient will be conscious. Picking the right one is the first step in valid NHS consent to treatment.",
      ],
      list: [
        "[NHS consent form 1](/nhs-consent-forms/nhs-consent-form-1/) — an adult or competent patient consenting to their own procedure, usually involving anaesthesia or sedation",
        "[NHS consent form 2](/nhs-consent-forms/nhs-consent-form-2/) — a parent or person with parental responsibility consenting for a child or young person",
        "[NHS consent form 3](/nhs-consent-forms/nhs-consent-form-3/) — procedures where consciousness is not impaired, such as many minor or outpatient procedures",
        "[NHS consent form 4](/nhs-consent-forms/nhs-consent-form-4/) — adults who lack capacity, where treatment proceeds in their best interests",
      ],
      after: [
        "If none of the four fits, the safer route is a plain-language consent to treatment record rather than editing a numbered form beyond recognition.",
      ],
    },
    {
      h2: "What makes an NHS consent form valid",
      body: [
        "A signature alone proves nothing. UK law and GMC guidance treat consent as the conversation, with the NHS consent form as the evidence that the conversation happened.",
      ],
      list: [
        "Capacity — the patient can understand, retain, weigh and communicate the specific decision",
        "Information — benefits, serious or frequently occurring risks, and reasonable alternatives were explained",
        "Voluntariness — the decision was free from pressure from staff, family or timing",
      ],
      after: [
        "Since Montgomery v Lanarkshire, risk disclosure is judged by what this particular patient would consider significant, not by what a body of doctors would routinely mention.",
      ],
    },
    {
      h2: "Who can sign NHS consent to treatment forms",
      body: [
        "In most cases the patient signs for themselves. Where they cannot, the route depends on age and capacity rather than on who is present at the bedside.",
      ],
      list: [
        "Adults aged 16 and over with capacity sign their own NHS consent form",
        "Under-16s may consent themselves if judged Gillick competent for that decision",
        "Otherwise a person with parental responsibility signs a [consent form for a child](/nhs-consent-forms/nhs-consent-form-2/)",
        "Adults lacking capacity are treated under a best-interests decision recorded on form 4",
      ],
      after: [
        "Relatives cannot consent on behalf of an adult unless they hold a registered health and welfare Lasting Power of Attorney or a court appointment.",
      ],
    },
    {
      h2: "How NHS consent forms compare across tier-1 countries",
      body: [
        "The four-form structure is specific to the UK, but the underlying test of capacity, information and voluntariness is broadly shared across other English-speaking systems.",
      ],
      subs: [
        {
          h3: "United Kingdom",
          body: [
            "NHS England, NHS Scotland, NHS Wales and HSC Northern Ireland use the numbered form set, backed by the Mental Capacity Act 2005 and GMC decision-making guidance.",
          ],
        },
        {
          h3: "United States",
          body: [
            "There is no national form. Hospitals use their own informed-consent paperwork, shaped by state statute and Joint Commission standards — see our [general medical consent form](/medical-consent-forms/general-medical-consent-form/).",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Provincial and state health services publish their own consent forms. Canada follows provincial health-care consent legislation, Australia applies Gillick as adopted in Marion's Case, and New Zealand works to the Code of Health and Disability Services Consumers' Rights.",
          ],
        },
      ],
    },
    {
      h2: "Filling in an NHS consent form correctly",
      body: [
        "Most complaints about consent paperwork come from vague procedure descriptions rather than missing signatures. Write the procedure out in full, without abbreviations.",
        "Record the leaflet given, the anaesthesia discussed, and any interpreter used. Where consent is taken well ahead of admission, confirm it again on the day and note that reconfirmation on the form.",
      ],
      list: [
        "Use the patient's own words for any additional procedures they have refused",
        "Record the name and grade of the professional taking consent",
        "File the completed form in the clinical record and give the patient a copy",
      ],
    },
    {
      h2: "Storage, copies and withdrawal of consent",
      body: [
        "The signed NHS consent form belongs in the patient's permanent health record, alongside contemporaneous notes. If the two disagree, the notes usually carry more weight because they describe the discussion in detail.",
        "Consent can be withdrawn at any time before or during treatment while the patient has capacity. Record the withdrawal rather than destroying the form, in the same way you would document a refusal on a [surgery consent form](/medical-consent-forms/surgery-consent-form/).",
      ],
    },
  ],
  faqs: [
    {
      q: "Are these official NHS consent forms?",
      a: "No. These are free templates modelled on the structure of the standard NHS consent form set. Individual trusts publish their own branded versions, which take precedence in a hospital setting.",
    },
    {
      q: "What is the difference between NHS consent form 1 and 3?",
      a: "Form 1 is used where the patient's consciousness will be impaired by anaesthesia or sedation. Form 3 covers procedures where the patient stays fully conscious throughout.",
    },
    {
      q: "Can a nurse take consent on an NHS consent form?",
      a: "Yes, if they are trained in the procedure and capable of performing it, or have been specifically trained to take consent for it and understand the risks involved.",
    },
    {
      q: "How long is a signed NHS consent form valid?",
      a: "There is no fixed expiry. Consent should be reconfirmed on the day of the procedure, and again if the patient's condition or the proposed treatment changes materially.",
    },
    {
      q: "Does a patient have to sign to receive treatment?",
      a: "No. A competent adult can consent verbally, and can refuse treatment entirely. The written form is evidence of consent, not a precondition for care.",
    },
    {
      q: "Who signs for an adult who cannot make decisions?",
      a: "No one signs on their behalf unless they hold a health and welfare Lasting Power of Attorney or court deputyship. Otherwise clinicians complete form 4 as a best-interests decision.",
    },
  ],
};
