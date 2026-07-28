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
        "Surgery typically involves general or regional anaesthesia, a period where the patient cannot make further decisions, incisions and interventions that cannot be undone, and a realistic possibility of complications ranging from minor to life-threatening. Because of this, the courts and professional guidance expect a more detailed, more individualised discussion of risk than for routine care.",
        "The relevant test is not whether a clinician would routinely mention a risk to the average patient, but whether this particular patient would attach significance to it — including risks a surgeon might consider rare, if that patient's circumstances or concerns make it relevant to them.",
      ],
    },
    {
      h2: "The two-stage consent process",
      body: [
        "Most surgical pathways use two distinct consent conversations, and the template above reflects both stages rather than treating consent as a single event.",
      ],
      list: [
        "Consent for planning — usually taken in clinic or during a pre-assessment appointment, well before the day of surgery, when the patient has time to consider the decision and ask further questions",
        "Confirmation on the day of surgery — a second, shorter check that nothing has changed, that the patient still wishes to proceed, and that the correct procedure and site are confirmed as part of the surgical safety checklist",
      ],
      after: [
        "If a significant amount of time has passed between the two stages, or if the patient's condition or the proposed procedure has changed, the discussion should be repeated in enough detail to count as fresh consent rather than a formality.",
      ],
    },
    {
      h2: "Anaesthesia is a separate consent decision",
      body: [
        "Consent to surgery is not automatically consent to a particular type of anaesthesia. Where general or regional anaesthesia is planned, the anaesthetist should explain the anaesthetic technique, its own risks, and any alternatives, separately from the surgeon's explanation of the operation itself. For local anaesthesia administered by the surgical team directly, this can be folded into the main discussion, but it should still be recorded as its own line on the form.",
      ],
    },
    {
      h2: "Additional or unplanned procedures",
      body: [
        "Surgeons sometimes discover, once an operation has begun, that an additional or different procedure is needed. Consent for this should be anticipated and discussed in advance wherever it can reasonably be foreseen — for example, converting a keyhole procedure to open surgery, or removing an unexpected finding during the operation.",
        "What cannot be done is treating a broad, unspecific phrase such as 'and anything else considered necessary' as a substitute for discussing the additional procedures that are realistically foreseeable. Only genuinely unforeseeable findings should rely on the surgeon's judgement in the patient's best interests during the operation itself.",
      ],
    },
    {
      q_placeholder: "",
      h2: "Naming who will actually perform the surgery",
      body: [
        "Patients are entitled to know who will be carrying out the operation, particularly in a teaching hospital where a senior surgeon may supervise while a trainee performs some or all of the procedure. If the person performing the surgery is likely to differ from the consultant named in clinic, this should be discussed and, where practical, recorded on the form.",
      ],
    },
    {
      h2: "Consent for minors and adults lacking capacity undergoing surgery",
      body: [
        "For children, a person with parental responsibility signs unless the young person is Gillick competent for that specific decision, and for planned, non-urgent surgery it is good practice to involve the child in an age-appropriate explanation regardless of who signs. For an adult who lacks capacity, surgery should only proceed where it is in their best interests, following a proper best-interests process, and this should be documented with the same rigour as consent from a patient who can decide for themselves.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I withdraw consent after signing the surgical consent form but before the operation?",
      a: "Yes. Signing the form is not irreversible. A patient can withdraw consent at any point up to the moment the procedure actually begins, and the surgical team should stop and discuss the withdrawal rather than proceeding on the strength of an earlier signature.",
    },
    {
      q: "Why do I have to confirm consent again on the day of surgery if I already signed a form earlier?",
      a: "The pre-clinic form confirms your decision in principle, made with time to reflect. The day-of-surgery check confirms nothing has changed, that you still wish to proceed, and that the team has the correct patient, procedure and site — it is a safety step as much as a legal one, and is standard practice before any operation.",
    },
    {
      q: "What if I am not told who will actually be performing the operation?",
      a: "You are entitled to ask, and to be told honestly, including in teaching hospitals where a trainee may perform some or all of the procedure under supervision. If this matters to you, raise it explicitly before signing rather than assuming the named consultant will personally carry out every step.",
    },
    {
      q: "Does the surgeon have to list every possible complication, however rare?",
      a: "No. The standard is materiality, not an exhaustive list of every theoretically possible outcome. Common risks, serious risks even if rare, and any risk that this specific patient would reasonably attach importance to should be discussed — a list so long it becomes unreadable is not more informative than a focused, relevant one.",
    },
    {
      q: "What happens if an unexpected finding requires a different procedure during surgery?",
      a: "If it was reasonably foreseeable, it should have been discussed and included in the original consent. If it was genuinely unforeseeable and there is no time to wake the patient and discuss it, the surgeon may proceed only where it is clearly in the patient's best interests, and must document the reasoning clearly afterwards.",
    },
    {
      q: "Do I need a separate form for the anaesthetic?",
      a: "Not always a separate document, but a separate, clearly recorded discussion. Many hospitals combine anaesthetic consent into the same surgical form, provided the anaesthetist's explanation and the patient's agreement to the anaesthetic technique are recorded distinctly from the consent to the operation itself.",
    },
  ],
};
