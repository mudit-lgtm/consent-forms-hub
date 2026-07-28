import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Medical Consent Form",
  subtitle: "General-purpose consent to examination and treatment",
  fileStem: "medical-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "NHS number / patient reference" },
    { t: "field", label: "Clinician name and role" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed treatment" },
    {
      t: "p",
      text: "Describe the examination, investigation or treatment being proposed, in language the patient can be expected to understand.",
    },
    { t: "field", label: "Description of proposed examination or treatment" },

    { t: "h", text: "Information given to the patient" },
    { t: "check", text: "I have explained the proposed treatment, including its intended benefits." },
    { t: "check", text: "I have explained the material risks and any serious or frequently occurring side effects." },
    { t: "check", text: "I have explained the reasonable alternatives, including the option of no treatment." },
    { t: "check", text: "I have answered the patient's questions to the best of my ability." },

    { t: "h", text: "Patient statement" },
    { t: "check", text: "I confirm I have understood the explanation given to me." },
    { t: "check", text: "I have had the opportunity to ask questions and these have been answered satisfactorily." },
    { t: "check", text: "I understand I can withdraw my consent at any time before the treatment begins." },
    { t: "check", text: "I agree to the examination or treatment described above." },

    { t: "h", text: "Interpreter or support" },
    { t: "field", label: "Interpreter name (if used)" },
    { t: "field", label: "Details of any other person present to support the patient" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or person with parental responsibility / legal authority)" },
    { t: "field", label: "Printed name" },
    { t: "field", label: "Relationship to patient (if not the patient)" },
    { t: "sig", label: "Clinician signature" },
    { t: "field", label: "Printed name and role" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/",
  crumb: "Medical consent forms",
  siloId: "medical",
  h1: "Medical Consent Forms: Free Templates and a Complete Guide",
  metaTitle: "Medical Consent Forms — Free Templates (PDF & Word) | ConsentForms.xyz",
  metaDescription:
    "Free medical consent form templates in PDF and Word, plus a plain-English guide to valid consent, who can sign, capacity, and record-keeping for clinics and patients.",
  lede: [
    "A medical consent form is the written record that a patient (or someone with lawful authority to decide for them) was given the information they needed, understood it, and agreed to a specific examination or treatment of their own free will. It is not the consent itself — the conversation is — but it is the evidence that the conversation happened properly.",
    "Below you can download a free general-purpose template in PDF and editable Word format, then read the full guide to what makes consent valid, who is entitled to sign, and how records should be kept — or go straight to a specialised version for general treatment, surgery or dental care.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What makes consent valid",
      body: [
        "Consent is only legally and ethically sound when three conditions are all met at the same time. Miss any one of them and a signature on a form does not amount to consent, however complete the paperwork looks.",
      ],
      list: [
        "Capacity — the person understands, retains, weighs up and communicates a decision about the specific choice in front of them, at the time it is made",
        "Information — they have been told what is proposed, its purpose, the material risks, the likely benefits, and any reasonable alternatives, including doing nothing",
        "Voluntariness — the decision is made freely, without pressure from family, staff, timing or circumstance",
      ],
      after: [
        "Capacity is decision-specific and time-specific. A patient can have capacity to consent to a blood test but lack it, at the same moment, to weigh up a complex surgical decision explained too quickly or in unfamiliar language. Always assess capacity against the actual decision being made, not against a general impression of the person.",
      ],
    },
    {
      h2: "The difference between consent and a signed form",
      body: [
        "A signature proves that a document was signed. It does not, by itself, prove that consent was informed or voluntary. Clinicians sometimes rely on the paperwork as if it were the safeguard, when the safeguard is actually the conversation that the paperwork is meant to summarise.",
        "The most defensible practice is to treat the form as a checklist completed during or immediately after the discussion, with enough detail — in the clinician's own words, not a generic tick — that someone reading it later can see roughly what was actually said.",
      ],
    },
    {
      h2: "Who signs, when the patient is not the one deciding",
      body: [
        "In most cases the patient signs for themselves. Where they cannot, the following order generally applies in UK practice, though local policy and the specific procedure will determine the exact process.",
      ],
      list: [
        "Adults with capacity: the patient signs for themselves. No one else — including a spouse or adult child — can consent on their behalf.",
        "Children and young people: a person with parental responsibility signs, unless the young person is assessed as Gillick competent for the specific decision, in which case they may consent themselves.",
        "Adults who lack capacity: no one can sign 'on behalf of' an adult in the way a parent signs for a child. Treatment proceeds in the patient's best interests, following the relevant capacity legislation, and any signature from family or an attorney under a valid Lasting Power of Attorney for health and welfare should record their role accurately rather than implying they are the patient.",
        "Emergencies: where a patient with capacity cannot be reached and delay would cause harm, treatment can proceed under necessity, with the reasoning documented clearly rather than a form invented after the fact.",
      ],
    },
    {
      h2: "Written, verbal and implied consent",
      body: [
        "Not every interaction needs a signed form. A patient extending their arm for a blood pressure cuff is giving implied consent through their actions. A short verbal explanation followed by a spoken 'yes' is enough for many routine, low-risk procedures.",
        "A written, signed form becomes appropriate as risk, complexity or invasiveness increases — general anaesthesia, surgery, procedures with a realistic chance of significant harm, and any situation where a later dispute about what was agreed would be genuinely damaging. The form is a proportionate response to risk, not a bureaucratic default for every contact with a patient.",
      ],
    },
    {
      h2: "Record-keeping: what to keep and for how long",
      body: [
        "A signed consent form should sit alongside, not instead of, contemporaneous clinical notes describing the discussion. If the form and the notes ever disagree, the notes are usually treated as the more reliable account of what was actually said.",
      ],
      list: [
        "Keep the completed form in the patient's permanent clinical record, not a separate administrative file that might be discarded",
        "Note the date, time and who was present, including any interpreter or supporting adult",
        "Record retention periods generally follow NHS or local clinical records retention schedules — commonly a minimum of eight years for adult records, and until a child's 25th or 26th birthday for paediatric records — but always confirm the specific schedule that applies to your setting",
        "If consent is later withdrawn or a decision is changed, document the change rather than destroying or altering the original form",
      ],
    },
    {
      h2: "Refusal is also a decision that must be recorded",
      body: [
        "An adult with capacity has the right to refuse treatment, including life-sustaining treatment, even where clinicians disagree with the decision. A refusal should be documented with the same care as a consent — what was explained, what the risks of refusing are, and confirmation that the patient understood them — rather than treated as a gap in the paperwork.",
      ],
    },
    {
      h2: "Choosing the right form for your situation",
      body: [
        "The general template above covers routine examination and treatment. Each specialised page below adjusts the wording and the specific risks disclosed for one particular context — start from the closest match rather than heavily rewriting the general form.",
      ],
      list: [
        "General Medical Consent Form — routine examination, minor treatment and everyday clinical contact",
        "Surgery Consent Form — operative procedures, anaesthesia and the higher standard of disclosure that surgery requires",
        "Dental Treatment Consent Form — extractions, fillings, root canal work and cosmetic dental procedures",
        "Vaccine Consent Form — immunisation, screening questions and dose recording",
        "Blood Transfusion Consent Form — consent to blood products, including the option to refuse",
        "X-Ray Consent Form — radiographic imaging, pregnancy checks and radiation dose",
      ],
    },
  ],
  faqs: [
    {
      q: "Is a signed consent form legally required for every medical procedure?",
      a: "No. UK law does not set a single rule that every procedure needs a signed form. What is required is valid consent — informed, voluntary, and given by someone with capacity — and a written form becomes the sensible way to evidence that as risk and complexity increase, particularly for anything involving anaesthesia or a realistic chance of significant harm.",
    },
    {
      q: "Can a family member sign a consent form for an adult patient?",
      a: "Not in the way a parent signs for a child. UK law does not give spouses, adult children or other relatives the automatic right to consent on behalf of an adult who lacks capacity. Treatment instead proceeds in the patient's best interests, and only someone with a valid Lasting Power of Attorney for health and welfare, or a court-appointed deputy with the relevant authority, can make certain decisions on the patient's behalf.",
    },
    {
      q: "What is Gillick competence and when does it apply?",
      a: "It is the legal test used in England and Wales to decide whether a young person under 16 has enough maturity and understanding to consent to their own treatment for a specific decision. A young person judged Gillick competent for that decision can consent to it themselves, even if a parent disagrees, though the assessment must be made decision-by-decision rather than as a general judgement about the young person.",
    },
    {
      q: "How much detail about risk does a clinician have to give?",
      a: "The patient should be told about any risk that a reasonable person in their position would consider significant, and any risk that this particular patient would be likely to attach importance to, even if a clinician would not routinely mention it to someone else. This is a materiality test, not a requirement to list every conceivable complication regardless of relevance.",
    },
    {
      q: "Does consent given before a procedure last forever?",
      a: "No. Consent relates to the specific treatment discussed at the time. If there is a significant delay before the procedure goes ahead, if the patient's condition changes, or if the proposed treatment itself changes, consent should be confirmed again rather than assumed to still apply.",
    },
    {
      q: "What should happen if a patient cannot read or write?",
      a: "The explanation should still be given fully, ideally with an interpreter or supporting adult present where needed, and the patient can indicate agreement verbally or with a mark witnessed by a second person, who signs to confirm what was explained and agreed. The inability to sign in the usual way is not a reason to skip the consent process.",
    },
  ],
};
