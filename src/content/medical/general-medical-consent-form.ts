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
        "A general medical consent form is appropriate for care that is low-risk, familiar and reversible, and where the patient can reasonably be expected to understand the implications without a lengthy, itemised risk discussion.",
      ],
      list: [
        "Physical examination as part of a routine appointment",
        "Minor wound care, dressing changes and simple injections",
        "Starting or adjusting a well-established medication",
        "Screening tests such as blood pressure, urine dipstick or standard blood tests",
        "Straightforward, low-risk minor procedures carried out under local anaesthetic in a GP or outpatient setting",
      ],
      after: [
        "The common thread is that none of these carries a realistic chance of significant, lasting harm on its own. As soon as a procedure moves outside that description, a general form is the wrong tool.",
      ],
    },
    {
      h2: "Where the general form stops being appropriate",
      body: [
        "Step up to a procedure-specific consent form as soon as any of the following apply. Using a general form for these situations is the most common source of later complaints, because the specific risks of that procedure were never separately disclosed.",
      ],
      list: [
        "Any procedure requiring general, regional or significant sedation anaesthesia",
        "Surgery of any kind, including day-case procedures",
        "Anything with a material risk of significant, permanent or life-altering harm",
        "Administration of blood or blood products",
        "Procedures involving ionising radiation above routine diagnostic levels",
        "Any treatment the patient has specifically asked to discuss in more depth before agreeing",
      ],
    },
    {
      h2: "Wording the scope of consent clearly",
      body: [
        "The single most important line on a general form is the one that states what it does and does not cover. Vague language such as 'consent to treatment as required' invites disputes later about whether a specific procedure was actually covered. Be concrete about the visit, the presenting problem, and the type of care being consented to.",
      ],
      list: [
        "Instead of 'I consent to treatment' — write 'I consent to examination and the treatment of [specific problem] as discussed today.'",
        "Instead of 'ongoing consent for future visits' — treat each new presenting problem, however minor, as requiring its own fresh confirmation, even under the same broad form structure.",
        "State explicitly on the form that surgery, anaesthesia and higher-risk procedures are excluded and require separate consent.",
      ],
    },
    {
      h2: "Consent for children and routine care",
      body: [
        "For children under 16, a person with parental responsibility signs unless the young person has been assessed as Gillick competent for that specific decision. Many practices ask a parent to sign a general consent form covering routine childhood care — such as growth checks, minor injury treatment or standard vaccination discussion — at registration, but this should be refreshed periodically and never used to cover anything beyond genuinely routine care.",
      ],
    },
    {
      h2: "Recording information sharing consent",
      body: [
        "General medical consent forms often also cover a patient's agreement to share relevant clinical information with other professionals involved in their care — for example, a referral letter to a specialist. This is a separate permission from consent to treatment itself and should be presented as its own tick box rather than folded silently into treatment wording, so the patient can see clearly what they are agreeing to.",
      ],
    },
    {
      h2: "Keeping the form current",
      body: [
        "A general consent form signed at registration does not stay valid indefinitely for every future interaction. Treat it as a baseline understanding of routine, low-risk care, and confirm consent afresh — verbally, and in the clinical notes — for anything new, unusual, or where the patient's circumstances have changed since the form was signed.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can a general medical consent form cover an entire course of treatment?",
      a: "It can cover a series of genuinely similar, low-risk appointments — for example, repeat dressing changes for the same wound — but each new presenting problem or change in the treatment plan should prompt a fresh confirmation of consent, even if a new form is not physically completed each time.",
    },
    {
      q: "Do I need a witness signature on a general medical consent form?",
      a: "Not usually, for routine low-risk care. A witness becomes more important for higher-risk procedures, for patients whose capacity is in question, or where the patient signs with a mark rather than a full signature.",
    },
    {
      q: "Is verbal consent enough for most GP appointments?",
      a: "Yes. Most routine GP consultations rely on verbal or implied consent rather than a signed form, and that is appropriate. A written general consent form is most useful at registration, for standing arrangements, or where a practice wants a documented baseline for routine care.",
    },
    {
      q: "What happens if a patient signs the general form but then refuses a specific test?",
      a: "The general form does not override a specific refusal. Document the refusal separately, note what was explained about the implications of declining, and do not treat the earlier broad signature as overriding the patient's more recent, specific decision.",
    },
    {
      q: "Should the form mention data protection and confidentiality?",
      a: "It is good practice to include a short, separate line confirming the patient understands how their information may be shared with other professionals involved in their care, distinct from consent to the treatment itself, so both permissions are recorded clearly and individually.",
    },
    {
      q: "Can this form be used in a private clinic as well as the NHS?",
      a: "Yes, the structure works in both settings. Private clinics should still add their own specific details — fees, cancellation terms, and the identity of the treating clinician — but the core consent elements of information, understanding and voluntary agreement are the same regardless of setting.",
    },
  ],
};
