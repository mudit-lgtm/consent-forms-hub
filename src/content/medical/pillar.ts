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
  h1: "Medical Consent Form Templates and a Complete Guide",
  metaTitle: "Medical Consent Form — Free Templates (PDF & Word)",
  metaDescription:
    "Free medical consent form templates in PDF and Word, plus a guide to valid consent, who can sign, capacity, and record-keeping across the US, UK, Canada and Australia.",
  primaryKeyword: "medical consent form",
  imageAlt: "Medical consent form template with patient signature and clinician sign-off fields",
  hreflang: true,
  lede: [
    "A medical consent form is the written record that a patient, or someone with lawful authority to decide for them, was told what a specific examination or treatment involves and agreed to it freely. It is not the consent itself — the conversation between clinician and patient is — but it is the evidence that the conversation happened and was understood.",
    "Below you can download a free general-purpose medical consent form template in PDF and editable Word format, then read the full guide to what makes consent valid, who is entitled to sign a patient consent form, and how records should be kept — or go straight to a specialised version for surgery, dental care, vaccination, blood transfusion or X-ray imaging.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What makes consent valid on a medical consent form",
      body: [
        "Consent is only legally and ethically sound when three conditions are met. Miss any one of them and a signature on a medical consent form does not amount to valid consent, no matter how complete the paperwork looks.",
      ],
      list: [
        "Capacity — the person understands, retains, and weighs up the specific choice in front of them",
        "Information — they have been told what is proposed, its purpose, risks, benefits, and reasonable alternatives",
        "Voluntariness — the decision is made freely, without pressure from family, staff, or timing",
      ],
      after: [
        "Capacity is decision-specific and time-specific. A patient can have capacity to consent to a blood test but lack it for a [surgery consent form](/medical-consent-forms/surgery-consent-form/) decision made the same day. Always assess capacity against the actual choice being made.",
      ],
    },
    {
      h2: "The difference between consent and a signed patient consent form",
      body: [
        "A signature proves that a document was signed. It does not, on its own, prove that consent was informed or voluntary. Clinicians sometimes treat the paperwork as if it were the safeguard for the patient.",
        "The real safeguard is the conversation the paperwork summarizes. Use the form as a checklist during or after that discussion, with enough detail that the substance of the conversation is captured clearly.",
        "This practice supports genuine [informed consent](/medical-consent-forms/general-medical-consent-form/) rather than a rubber stamp. It gives both the clinic and the patient a reliable record if questions about the treatment arise later.",
      ],
    },
    {
      h2: "Who signs when the patient cannot decide",
      body: [
        "In most cases, the patient signs the medical consent form for themselves. Where they cannot, rules differ by jurisdiction and by the procedure involved, such as [vaccine consent form](/medical-consent-forms/vaccine-consent-form/) requirements for minors.",
      ],
      list: [
        "Adults with capacity: the patient signs for themselves — no one else can consent on their behalf",
        "Children and young people: a parent or legal guardian signs a medical consent form for minor patients, subject to any mature-minor exception",
        "Adults lacking capacity: treatment proceeds in the patient's best interests, guided by an agent, proxy or court-appointed decision-maker",
        "Emergencies: where delay would cause harm, treatment proceeds under necessity with the reasoning documented clearly",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "Most states allow a mature-minor doctrine or specific statutory exceptions — such as consent to reproductive health or substance-abuse treatment — that let a minor sign their own medical consent form for defined services.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "Under NHS guidance, a young person under 16 who is judged Gillick competent for that specific decision can consent without a parent's signature.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Consent law is provincial. Several provinces apply a 'mature minor' standard assessed by capacity rather than a fixed age, consistent with PIPEDA's approach to personal health information.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "Australian courts apply the Gillick-derived test recognised in Marion's Case, alongside Privacy Act obligations governing how a minor's health information is collected and shared.",
          ],
        },
      ],
    },
    {
      h2: "Written, verbal and implied consent",
      body: [
        "Not every interaction needs a signed form. A patient extending an arm for a blood-pressure cuff gives implied consent. A spoken 'yes' is enough for many routine, low-risk procedures in a clinical setting.",
        "A written patient consent form is appropriate as risk or complexity increases, including [dental treatment consent form](/medical-consent-forms/dental-treatment-consent-form/) procedures or invasive imaging. It is a proportionate response to risk, not a default for every visit.",
      ],
    },
    {
      h2: "Record-keeping: what to keep and for how long",
      body: [
        "A signed medical consent form should sit alongside contemporaneous clinical notes. If the two ever disagree, the notes are usually treated as the more reliable account, since they describe the discussion in greater detail.",
      ],
      list: [
        "Keep the completed form in the patient's permanent clinical record",
        "Note the date, time and who was present, including any interpreters",
        "Follow the applicable records retention schedule, often a minimum of several years for adults",
        "Document any withdrawal of consent rather than destroying the original form",
      ],
      after: [
        "Proper records support legal compliance and patient safety. They also matter if a patient moves between clinics or requires [travel consent forms](/travel-consent-forms/) for a trip involving medical care abroad.",
      ],
    },
    {
      h2: "Refusal is a decision that must be recorded",
      body: [
        "An adult with capacity has the right to refuse treatment, including life-sustaining care. A refusal should be documented with the same care as a completed medical consent form, noting what was explained and the risks of refusing.",
        "Confirming that the patient understood those risks is essential. Do not treat a refusal as a gap in the paperwork — it is a specific choice that deserves a clear, [informed interview consent](/informed-interview-consent-form/) style record.",
      ],
    },
    {
      h2: "Choosing the right form for your situation",
      body: [
        "The general template above covers routine examination and treatment. Each specialised page below adjusts the wording for a particular context. Start from the closest match rather than heavily rewriting the general form.",
      ],
      list: [
        "General Medical Consent — routine examination and everyday clinical contact",
        "Surgery Consent Form — operative procedures and anaesthesia disclosure",
        "Dental Treatment — extractions, root canals and cosmetic dentistry",
        "Vaccine Consent — immunisation and dose recording",
        "Blood Transfusion — [blood products and refusal](/medical-consent-forms/blood-transfusion-consent-form/)",
        "X-Ray Consent — [radiographic imaging and pregnancy checks](/medical-consent-forms/x-ray-consent-form/)",
      ],
    },
  ],
  faqs: [
    {
      q: "Is a signed consent form legally required for every medical procedure?",
      a: "No. Law requires valid consent — informed, voluntary, and given by someone with capacity. A written medical consent form is the best way to evidence this as risk and complexity increase.",
    },
    {
      q: "Can a family member sign a consent form for an adult patient?",
      a: "No. Relatives cannot automatically consent for an adult who lacks capacity. Treatment proceeds in the patient's best interests unless a valid healthcare power of attorney exists.",
    },
    {
      q: "What is Gillick competence and when does it apply?",
      a: "It is a legal test used in the UK and Australia to decide if a minor has enough maturity to consent to their own treatment. Assessment is made on a decision-by-decision basis.",
    },
    {
      q: "How much detail about risk does a clinician have to give?",
      a: "Patients should be told about any risk a reasonable person would consider significant, including risks this specific patient would likely attach importance to.",
    },
    {
      q: "Does consent given before a procedure last forever?",
      a: "No. Consent relates to specific treatment. If there is a significant delay or the patient's condition changes, informed consent should be confirmed again on an updated medical consent form.",
    },
    {
      q: "What should happen if a patient cannot read or write?",
      a: "The explanation should be given fully. The patient can indicate agreement with a mark witnessed by a second person. Inability to sign is not a reason to skip consent.",
    },
  ],
};
