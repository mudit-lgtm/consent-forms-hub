import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "General Medical Consent Form",
  subtitle: "Broad consent to examination and routine treatment",
  fileStem: "general-medical-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Address and contact number" },
    { t: "field", label: "GP practice or clinic name" },
    { t: "field", label: "Date" },

    { t: "h", text: "Scope of consent" },
    {
      t: "p",
      text: "This form covers routine examination, minor treatment and everyday clinical care given during this visit or course of care. It does not cover surgery, anaesthesia or any procedure carrying material risk of significant harm — those require a separate, specific consent form.",
    },
    { t: "field", label: "Description of examination and/or treatment covered" },

    { t: "h", text: "Information given to the patient" },
    { t: "check", text: "I have explained what the examination or treatment involves." },
    { t: "check", text: "I have explained why it is being recommended." },
    { t: "check", text: "I have explained any relevant risks or side effects, however minor." },
    { t: "check", text: "I have explained what would happen if the patient chose not to proceed." },

    { t: "h", text: "Patient statement" },
    { t: "check", text: "I understand the explanation given to me and have had my questions answered." },
    { t: "check", text: "I agree to the examination and/or treatment described above." },
    { t: "check", text: "I understand I can ask for the examination or treatment to stop at any point." },
    { t: "check", text: "I consent to relevant clinical information being shared with other professionals involved in my care." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or parent/guardian if under 16)" },
    { t: "field", label: "Printed name" },
    { t: "field", label: "Relationship to patient (if not the patient)" },
    { t: "sig", label: "Clinician signature" },
    { t: "field", label: "Printed name and role" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/general-medical-consent-form/",
  crumb: "General medical consent form",
  siloId: "medical",
  h1: "General Medical Consent Form: Template for Routine Examination and Treatment",
  metaTitle: "General Medical Consent Form Template | ConsentForms.xyz",
  metaDescription:
    "Free general medical consent form template covering routine examination and treatment, with guidance on scope, wording and when a broader form is not enough.",
  lede: [
    "A general medical consent form covers the everyday clinical contact that makes up most of a patient's contact with a GP practice, walk-in clinic or outpatient department: examinations, minor procedures, prescribing decisions and routine follow-up. It is deliberately broad, which means it is also deliberately limited — it should never be stretched to cover anything with a material risk of serious harm.",
    "This page explains exactly where the line sits, what the form should and should not be used for, and how to word the sections so that broad consent still reflects a real, specific conversation rather than a rubber stamp.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What counts as 'general' treatment",
      body: [
        "A [general medical consent form](/medical-consent-forms/) is appropriate for care that is low-risk. It covers familiar and reversible procedures. Patients should understand the implications without a lengthy risk discussion.",
      ],
      list: [
        "Physical examination as part of a routine appointment",
        "Minor wound care, dressing changes and simple injections",
        "Starting or adjusting a well-established medication",
        "Screening tests such as blood pressure or standard blood tests",
        "Straightforward minor procedures under local anaesthetic",
      ],
      after: [
        "The common thread is that none of these carries a realistic chance of significant harm. As soon as a procedure moves outside that description, this [informed consent](/medical-consent-forms/) tool is wrong.",
      ],
    },
    {
      h2: "Where the general form stops being appropriate",
      body: [
        "Step up to a procedure-specific form as soon as certain risks apply. Using a general form for these situations is a common source of complaints. Specific risks were never separately disclosed.",
        "Consider using a [surgery consent form](/medical-consent-forms/surgery-consent-form/) for more invasive tasks. This ensures the patient is fully aware of the potential consequences and recovery expectations before the procedure begins.",
      ],
      list: [
        "Any procedure requiring general or regional anaesthesia",
        "Surgery of any kind, including day-case procedures",
        "Anything with a material risk of life-altering harm",
        "Administration of blood or blood products",
        "Procedures involving ionising radiation",
        "Treatment the patient has specifically asked to discuss in depth",
      ],
    },
    {
      h2: "Wording the scope of consent clearly",
      body: [
        "The most important line on a general form states what it covers. Vague language such as 'consent to treatment as required' invites disputes. Be concrete about the visit and the presenting problem.",
        "Instead of 'I consent to treatment', write 'I consent to examination and the treatment of [specific problem]'. This provides [simple interview consent](/simple-interview-consent-form/) style clarity for the patient and clinician.",
        "Treat each new problem as requiring its own fresh confirmation. Even under a broad structure, specifics matter. State explicitly that surgery and higher-risk procedures are excluded and require separate, detailed documentation.",
      ],
    },
    {
      h2: "Consent for children and routine care",
      body: [
        "For children under 16, a person with parental responsibility signs. This applies unless the young person is Gillick competent for that decision. Practices often ask for consent at registration for routine care.",
        "This might cover growth checks or minor injury treatment. It can also include a [vaccine consent form](/medical-consent-forms/vaccine-consent-form/) discussion. This should be refreshed periodically and never used to cover non-routine care.",
      ],
    },
    {
      h2: "Recording information sharing consent",
      body: [
        "Forms often cover agreement to share clinical information with other professionals. This is a separate permission from consent to treatment itself. It should be presented as its own tick box on the form.",
        "Folding it silently into treatment wording can lead to confusion. The patient should see clearly what they are agreeing to. This transparency is vital for maintaining trust between the patient and the healthcare provider.",
      ],
    },
    {
      h2: "Keeping the form current",
      body: [
        "A form signed at registration does not stay valid indefinitely. Treat it as a baseline understanding of routine care. Confirm consent afresh, verbally and in notes, for anything new or unusual.",
        "This is true if the patient\'s circumstances have changed. It is also important if the proposed care carries new risks. Regular updates ensure the [medical consent forms](/medical-consent-forms/) on file remain accurate and legally sound.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can a general medical consent form cover an entire course of treatment?",
      a: "It can cover similar, low-risk appointments, but each new problem or change in plan should prompt a fresh confirmation of [informed consent](/medical-consent-forms/).",
    },
    {
      q: "Do I need a witness signature on a general medical consent form?",
      a: "Not usually for routine care. A witness is more important for higher-risk procedures or for patients whose capacity is in question during the discussion.",
    },
    {
      q: "Is verbal consent enough for most GP appointments?",
      a: "Yes. Most routine consultations rely on verbal or implied consent. A written [medical consent form](/medical-consent-forms/) is most useful for standing arrangements or documented baselines.",
    },
    {
      q: "What happens if a patient signs the general form but then refuses a specific test?",
      a: "The general form does not override a specific refusal. Document the refusal separately. Note what was explained about the implications of declining the recommended test.",
    },
    {
      q: "Should the form mention data protection and confidentiality?",
      a: "Yes. It is good practice to include a separate line confirming the patient understands how their information may be shared. This keeps the permission distinct from treatment consent.",
    },
    {
      q: "Can this form be used in a private clinic as well as the NHS?",
      a: "Yes. The structure works in both settings. Private clinics should add details about fees and cancellation terms to the [consent template](/medical-consent-forms/) as needed.",
    },
  ],
};
