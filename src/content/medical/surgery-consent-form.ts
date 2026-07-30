import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Surgery Consent Form",
  subtitle: "Operative consent covering the procedure, risks and anaesthesia",
  fileStem: "surgery-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Hospital number / NHS number" },
    { t: "field", label: "Consultant / surgeon name" },
    { t: "field", label: "Date and proposed date of surgery" },

    { t: "h", text: "Proposed procedure" },
    { t: "field", label: "Name of the operation or procedure" },
    { t: "field", label: "Side or site of the body, if relevant" },
    {
      t: "p",
      text: "The surgeon should describe the procedure in the patient's own understanding, including any procedure that may be needed in addition if the situation changes during surgery.",
    },
    { t: "field", label: "Any additional procedures that might become necessary during surgery" },

    { t: "h", text: "Anaesthesia" },
    { t: "field", label: "Type of anaesthesia proposed (general / regional / local / sedation)" },
    { t: "check", text: "The anaesthetist (or surgeon, for local anaesthesia) has explained the anaesthetic and its risks separately." },

    { t: "h", text: "Risks and information given" },
    { t: "check", text: "I have explained the intended benefits of this procedure." },
    { t: "check", text: "I have explained the material risks, including common and serious risks specific to this procedure." },
    { t: "check", text: "I have explained the reasonable alternatives, including not having the procedure." },
    { t: "check", text: "I have discussed what recovery and aftercare will involve." },
    { t: "field", label: "Specific risks discussed with this patient" },

    { t: "h", text: "Patient statement" },
    { t: "check", text: "I have understood the explanation given and have had my questions answered." },
    { t: "check", text: "I understand that a person may be present for training purposes and I consent / do not consent to this (delete as applicable)." },
    { t: "check", text: "I agree to the procedure described above, including the anaesthesia and any additional procedures discussed." },
    { t: "check", text: "I understand I can withdraw consent at any point before the procedure begins." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or person with legal authority to consent)" },
    { t: "field", label: "Printed name" },
    { t: "sig", label: "Surgeon signature confirming discussion took place" },
    { t: "field", label: "Printed name and role" },
    { t: "field", label: "Re-confirmation of consent on day of surgery (signature and date)" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/surgery-consent-form/",
  crumb: "Surgery consent form",
  siloId: "medical",
  h1: "Surgery Consent Form: Template and Guide to Operative Consent",
  metaTitle: "Surgery Consent Form Template — Operative Consent | ConsentForms.xyz",
  metaDescription:
    "Free surgery consent form template covering the procedure, anaesthesia and risk disclosure, with a guide to what makes operative consent valid before surgery.",
  lede: [
    "Consent for surgery sits at the highest end of the medical consent scale. The stakes are higher, the range of possible complications is wider, and the decision usually cannot be reversed once the operation has begun — all of which means the standard of information and understanding expected is correspondingly higher than for routine treatment.",
    "This page sets out a surgery-specific template, explains the two-stage consent process most hospitals use, and covers the areas — anaesthesia, additional procedures, and re-confirmation on the day — that are unique to operative consent.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why surgical consent is treated differently",
      body: [
        "Surgery involves anaesthesia and incisions that cannot be undone. Complications can range from minor to life-threatening. Courts and guidance expect a detailed, individualised discussion of risk compared to a [general medical consent form](/medical-consent-forms/general-medical-consent-form/) process.",
        "The test is whether this particular patient would attach significance to a risk. Surgeons must mention rare risks if relevant to the patient\'s concerns. This ensures true [informed medical consent](/medical-consent-forms/) is reached before the patient enters the operating theatre.",
      ],
    },
    {
      h2: "The two-stage consent process",
      body: [
        "Most surgical pathways use two distinct consent conversations. The [consent template](/medical-consent-forms/) reflects both stages rather than treating consent as a single event.",
      ],
      list: [
        "Consent for planning — taken in clinic well before the day of surgery to allow for reflection",
        "Confirmation on the day — a safety check that the patient still wishes to proceed and site is correct",
      ],
      after: [
        "If time has passed, the discussion should be repeated. This counts as fresh consent rather than a formality. This is similar to [qualitative interview consent](/qualitative-interview-consent-form/) where participants may change their minds over a long study.",
      ],
    },
    {
      h2: "Anaesthesia is a separate consent decision",
      body: [
        "Consent to surgery is not automatically consent to anaesthesia. The anaesthetist must explain the technique and risks separately. This discussion covers general, regional, or significant sedation options.",
        "For local anaesthesia, the surgical team may handle the discussion. It should still be recorded as its own line on the form. This maintains the standard of [medical consent forms](/medical-consent-forms/) documentation for complex procedures.",
      ],
    },
    {
      h2: "Additional or unplanned procedures",
      body: [
        "Surgeons may discover an additional procedure is needed during surgery. This should be anticipated and discussed in advance wherever foreseeable. Converting keyhole surgery to an open procedure is a common example.",
        "A broad phrase like 'anything else considered necessary' is not a substitute for specific discussion. Only genuinely unforeseeable findings should rely on the surgeon\'s judgement. These decisions are made in the patient\'s best interests during the operation.",
        "Discussion about [blood transfusion consent](/medical-consent-forms/blood-transfusion-consent-form/) should also occur if there is a risk of significant blood loss. This allows the patient to state their preferences while they have the capacity to do so.",
      ],
    },
    {
      h2: "Naming who will actually perform the surgery",
      body: [
        "Patients are entitled to know who will perform the operation. This is important in teaching hospitals where trainees may be involved. Senior surgeons supervise, but the trainee may perform parts of the procedure.",
        "If the surgeon differs from the consultant named in clinic, this must be shared. Record this on the form where practical. Transparency is a cornerstone of [informed consent](/medical-consent-forms/) in modern healthcare.",
      ],
    },
    {
      h2: "Consent for minors and adults lacking capacity",
      body: [
        "For children, a person with parental responsibility signs. This applies unless the young person is Gillick competent. Involve the child in age-appropriate explanations for planned surgery. This builds trust and reduces anxiety for the young patient.",
        "For adults lacking capacity, surgery proceeds in their best interests. Follow a rigorous best-interests process and document it carefully. This mirrors the care taken in [recording interview consent](/recording-interview-consent-form/) for vulnerable participants in research settings.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I withdraw consent after signing the surgical consent form?",
      a: "Yes. Signing is not irreversible. You can withdraw consent until the procedure begins. The surgical team must stop and discuss your concerns immediately.",
    },
    {
      q: "Why confirm consent again on the day of surgery?",
      a: "The initial form confirms your decision in principle. The day-of-surgery check ensures nothing has changed. It is a vital safety step for the [medical consent forms](/medical-consent-forms/) process.",
    },
    {
      q: "What if I am not told who will perform the operation?",
      a: "You are entitled to ask and be told honestly. If this matters to you, raise it before signing. Do not assume the named consultant will personally carry out every step.",
    },
    {
      q: "Does the surgeon have to list every possible complication?",
      a: "No. The standard is materiality. Common and serious risks, or risks specific to your concerns, should be discussed. A focused, relevant list is more useful than an exhaustive one.",
    },
    {
      q: "What if an unexpected finding requires a different procedure?",
      a: "If it was foreseeable, it should have been in the original consent. If genuinely unforeseeable, the surgeon may proceed only if it is in your best interests and must document it clearly.",
    },
    {
      q: "Do I need a separate form for the anaesthetic?",
      a: "Not always a separate document, but a separate discussion. Many hospitals combine them into one [informed consent](/medical-consent-forms/) form with distinct sections for the surgery and the anaesthetic.",
    },
  ],
};
