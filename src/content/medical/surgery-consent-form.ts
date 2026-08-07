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
  metaTitle: "Surgery Consent Form Template — Operative Consent",
  metaDescription:
    "Free surgery consent form template covering the procedure, anaesthesia and risk disclosure, with a guide to what makes an operation consent form valid before surgery.",
  primaryKeyword: "surgery consent form",
  imageAlt: "Surgery consent form template with procedure, anaesthesia and risk disclosure fields",
  hreflang: true,
  lede: [
    "Consent for surgery sits at the highest end of the medical consent scale. The stakes are higher, the range of possible complications is wider, and the decision usually cannot be reversed once the operation has begun — all of which means the standard expected of a surgery consent form and the conversation behind it is correspondingly higher than for routine treatment.",
    "This page sets out a surgery-specific template, sometimes called an operation consent form, explains the two-stage consent process most hospitals use as a consent form before surgery, and covers the areas — anaesthesia, additional procedures, and re-confirmation on the day — that are unique to operative consent.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why surgical consent is treated differently",
      body: [
        "Surgery involves anaesthesia and incisions that cannot be undone, and complications can range from minor to life-threatening. Guidance across the US, UK, Canada and Australia expects a detailed, individualised risk discussion beyond what a [general medical consent form](/medical-consent-forms/general-medical-consent-form/) requires.",
        "The test is whether this particular patient would attach significance to a risk. Surgeons must mention rare risks if relevant to the patient's concerns, so that genuine informed consent in healthcare is reached before the patient enters the operating theatre.",
      ],
    },
    {
      h2: "The two-stage consent process on an operation consent form",
      body: [
        "Most surgical pathways use two distinct consent conversations, and the surgery consent form template reflects both stages rather than treating consent as a single event.",
      ],
      list: [
        "Consent for planning — taken in clinic well before the day of surgery to allow for reflection",
        "Confirmation on the day — a safety check that the patient still wishes to proceed and the site is correct",
      ],
      after: [
        "If time has passed, the discussion should be repeated as fresh consent rather than a formality, similar to how [qualitative interview consent](/interview-consent-form-for-research/) is re-confirmed when participants may change their minds over a long study.",
      ],
    },
    {
      h2: "Anaesthesia is a separate consent decision",
      body: [
        "Consent to surgery is not automatically consent to anaesthesia. The anaesthetist must explain the technique and risks separately, covering general, regional, or significant sedation options on the consent form before surgery.",
        "For local anaesthesia, the surgical team may handle the discussion, but it should still be recorded as its own line on the form to maintain a consistent standard across medical consent forms for complex procedures.",
      ],
    },
    {
      h2: "Additional or unplanned procedures",
      body: [
        "Surgeons may discover an additional procedure is needed during surgery. This should be anticipated and discussed in advance wherever foreseeable — converting keyhole surgery to an open procedure is a common example.",
        "A broad phrase like 'anything else considered necessary' is not a substitute for specific discussion. Only genuinely unforeseeable findings should rely on the surgeon's judgement, made in the patient's best interests during the operation.",
        "Discussion about [blood transfusion consent](/medical-consent-forms/blood-transfusion-consent-form/) should also occur if there is a risk of significant blood loss, so the patient can state preferences while they still have capacity.",
      ],
    },
    {
      h2: "Naming who will actually perform the surgery",
      body: [
        "Patients are entitled to know who will perform the operation. This matters in teaching hospitals where trainees may be involved and senior surgeons supervise but the trainee performs parts of the procedure.",
        "If the surgeon differs from the consultant named in clinic, this must be shared and recorded on the form where practical. Transparency is a cornerstone of any informed consent form in healthcare.",
      ],
    },
    {
      h2: "Consent for minors and adults lacking capacity",
      body: [
        "For children, a parent or legal guardian signs the surgery consent form unless the young person meets a recognised mature-minor standard. Involve the child in age-appropriate explanations for planned surgery to build trust and reduce anxiety.",
        "For adults lacking capacity, surgery proceeds in their best interests through a documented, rigorous decision-making process, mirroring the care taken in [recording interview consent](/recording-interview-consent-form/) for vulnerable participants in research settings.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "State law typically requires a parent or guardian signature for a minor's surgery consent form, with hospital ethics committees or courts involved for adults who lack a healthcare proxy or advance directive.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "NHS trusts apply the Mental Capacity Act for adults lacking capacity and the Gillick test for competent young people, with best-interests decisions documented by the surgical team.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial consent legislation governs substitute decision-makers for adults lacking capacity, and hospitals follow provincial rules on mature-minor consent for surgery.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "State guardianship tribunals and the Marion's Case standard guide consent for adults lacking capacity and for minors facing significant surgical decisions.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can I withdraw consent after signing the surgical consent form?",
      a: "Yes. Signing is not irreversible. You can withdraw consent until the procedure begins, and the surgical team must stop and discuss your concerns immediately.",
    },
    {
      q: "Why confirm consent again on the day of surgery?",
      a: "The initial form confirms your decision in principle. The day-of-surgery check ensures nothing has changed and is a vital safety step in the surgery consent form process.",
    },
    {
      q: "What if I am not told who will perform the operation?",
      a: "You are entitled to ask and be told honestly. If this matters to you, raise it before signing rather than assuming the named consultant will personally carry out every step.",
    },
    {
      q: "Does the surgeon have to list every possible complication?",
      a: "No. The standard is materiality. Common and serious risks, or risks specific to your concerns, should be discussed — a focused, relevant list is more useful than an exhaustive one.",
    },
    {
      q: "What if an unexpected finding requires a different procedure?",
      a: "If it was foreseeable, it should have been in the original consent. If genuinely unforeseeable, the surgeon may proceed only if it is in your best interests and must document it clearly.",
    },
    {
      q: "Do I need a separate form for the anaesthetic?",
      a: "Not always a separate document, but a separate discussion. Many hospitals combine them into one operation consent form with distinct sections for the surgery and the anaesthetic.",
    },
  ],
};
