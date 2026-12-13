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
  h1: "General Medical & Patient Consent Form: Routine Examination and Treatment",
  metaTitle: "General Medical & Patient Consent Form Template",
  metaDescription:
    "Free general medical and patient consent form covering routine examination, treatment, patient rights and communication, with guidance on scope and wording.",
  primaryKeyword: "general medical consent form",
  imageAlt: "General medical consent form template showing scope of treatment and signature fields",
  hreflang: true,
  lede: [
    "A patient consent form covers the everyday clinical contact that makes up most of a patient's time with a doctor's office, walk-in clinic or outpatient department: examinations, minor procedures, prescribing decisions and routine follow-up. It is deliberately broad, which means it is also deliberately limited — it should never be stretched to cover anything with a material risk of serious harm.",
    "This page explains exactly where that line sits, what a general medical consent form should and should not be used for, how a medical consent form for minor patients differs, and how to word each section so broad consent still reflects a real, specific conversation rather than a rubber stamp.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What counts as 'general' treatment on a patient consent form",
      body: [
        "A [general medical consent form](/medical-consent-forms/) is appropriate for care that is low-risk, familiar and reversible, where patients can understand the implications without a lengthy risk discussion.",
      ],
      list: [
        "Physical examination as part of a routine appointment",
        "Minor wound care, dressing changes and simple injections",
        "Starting or adjusting a well-established medication",
        "Screening tests such as blood pressure checks or standard blood tests",
        "Straightforward minor procedures under local anaesthetic",
      ],
      after: [
        "The common thread is that none of these carries a realistic chance of significant harm. As soon as a procedure moves outside that description, this informed consent in healthcare tool is the wrong one to use.",
      ],
    },
    {
      h2: "Where the general form stops being appropriate",
      body: [
        "Step up to a procedure-specific form as soon as certain risks apply. Using a general patient consent form for these situations is a common source of complaints, because specific risks were never separately disclosed.",
        "Consider a [surgery consent form](/medical-consent-forms/surgery-consent-form/) or a dedicated consent form before surgery for more invasive tasks, so the patient is fully aware of the potential consequences and recovery expectations before the procedure begins.",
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
        "The most important line on a general form states what it covers. Vague language such as 'consent to treatment as required' invites disputes; be concrete about the visit and the presenting problem.",
        "Instead of 'I consent to treatment', write 'I consent to examination and the treatment of [specific problem]'. This gives the patient and clinician the same, specific understanding of what was agreed.",
        "Treat each new problem as requiring its own fresh confirmation. Even under a broad structure, specifics matter, and the form should state explicitly that surgery and higher-risk procedures are excluded.",
      ],
    },
    {
      h2: "Consent for children: the medical consent form for minor patients",
      body: [
        "For a medical consent form for minor patients, a parent or legal guardian signs, subject to any mature-minor exception recognised where the clinic operates. Practices often collect consent at registration for ongoing routine care.",
        "This might cover growth checks, minor injury treatment, or a related [vaccine consent form](/medical-consent-forms/vaccine-consent-form/) discussion. It should be refreshed periodically and never used to cover non-routine care for the child.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "Most states require parental or guardian signature on a medical consent form for minor patients, with statutory exceptions in many states for reproductive health, mental health or substance-use treatment that a minor can consent to alone.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "NHS practice allows a young person under 16 to consent independently if judged Gillick competent for that specific decision, even without a parent present.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial health consent statutes generally assess capacity rather than age, so a mature minor may be able to sign for themselves under provincial guidance.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "Australian clinics apply the Gillick-derived standard from Marion's Case, alongside Privacy Act rules on collecting a minor's health information from parents or the child directly.",
          ],
        },
      ],
    },
    {
      h2: "Recording information-sharing consent",
      body: [
        "Forms often cover agreement to share clinical information with other professionals. This is a separate permission from consent to treatment itself and should be presented as its own tick box on the patient consent form.",
        "Folding it silently into treatment wording can lead to confusion. The patient should see clearly what they are agreeing to, which supports trust between the patient and the healthcare provider.",
      ],
    },
    {
      h2: "Keeping the form current",
      body: [
        "A form signed at registration does not stay valid indefinitely. Treat it as a baseline understanding of routine care, and confirm consent afresh, verbally and in notes, for anything new or unusual.",
        "This matters if the patient's circumstances have changed, or if the proposed care carries new risks. Regular updates keep the medical consent forms on file accurate and legally sound.",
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
      h2: "Covering communication and financial matters",
      body: [
        "Because this form is often the only document a patient signs before ongoing care begins, it is a practical place to record communication preferences and fee or cancellation policies.",
        "Keep these administrative acknowledgements visually separate from the clinical consent section, so patients are not confused about what they are agreeing to for treatment versus billing.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can a general medical consent form cover an entire course of treatment?",
      a: "It can cover similar, low-risk appointments, but each new problem or change in plan should prompt a fresh confirmation of informed consent.",
    },
    {
      q: "Do I need a witness signature on a patient consent form?",
      a: "Not usually for routine care. A witness is more important for higher-risk procedures or for patients whose capacity is in question during the discussion.",
    },
    {
      q: "Is verbal consent enough for most routine appointments?",
      a: "Yes. Most routine consultations rely on verbal or implied consent. A written patient consent form is most useful for standing arrangements or documented baselines.",
    },
    {
      q: "What happens if a patient signs the general form but then refuses a specific test?",
      a: "The general form does not override a specific refusal. Document the refusal separately, noting what was explained about the implications of declining the recommended test.",
    },
    {
      q: "Should the form mention data protection and confidentiality?",
      a: "Yes. It is good practice to include a separate line confirming the patient understands how their information may be shared, keeping that permission distinct from treatment consent.",
    },
    {
      q: "Who signs a medical consent form for minor patients?",
      a: "A parent or legal guardian signs in most cases, unless the minor meets a recognised mature-minor or Gillick-competence standard for that specific decision.",
    },
  ],
};
