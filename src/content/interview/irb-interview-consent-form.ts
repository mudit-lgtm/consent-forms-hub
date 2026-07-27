import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "IRB Interview Consent Form",
  subtitle: "Consent form drafted for submission to an Institutional Review Board",
  fileStem: "irb-interview-consent-form",
  blocks: [
    { t: "h", text: "Protocol details" },
    { t: "field", label: "Study title" },
    { t: "field", label: "IRB protocol number" },
    { t: "field", label: "Principal investigator and department" },
    { t: "field", label: "Review category (exempt / expedited / full board)" },

    { t: "h", text: "Purpose and procedures" },
    { t: "field", label: "Purpose of the study (one paragraph)" },
    { t: "field", label: "What participation involves and expected duration" },

    { t: "h", text: "Participant statements" },
    { t: "check", text: "I have been given a copy of this consent form to keep." },
    { t: "check", text: "I understand the purpose of the study and what my participation involves." },
    { t: "check", text: "I understand participation is voluntary and I may withdraw at any time without penalty." },
    { t: "check", text: "I understand the foreseeable risks and benefits described to me." },
    { t: "check", text: "I agree to the interview being audio recorded." },
    { t: "check", text: "I agree to anonymised quotations being used in publications resulting from this study." },
    { t: "check", text: "I understand how to contact the research team with questions about the study." },
    { t: "check", text: "I understand how to contact the IRB office with questions about my rights as a participant." },

    { t: "h", text: "Contacts" },
    { t: "field", label: "Research team contact (name, phone, email)" },
    { t: "field", label: "IRB office contact (name, phone, email)" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Person obtaining consent" },
    { t: "field", label: "Name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/irb-interview-consent-form/",
  crumb: "IRB consent form",
  siloId: "interview",
  h1: "IRB Interview Consent Form: Template and Compliance Guide",
  metaTitle: "IRB Interview Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free IRB-ready interview consent form template with protocol number, review category, IRB office contact and Common Rule elements, plus a guide to what boards expect.",
  lede: [
    "An IRB interview consent form has to satisfy a reviewer as well as a participant. That means it needs specific administrative fields — a protocol number, a review category, contact details for the IRB office itself — on top of the plain-English explanation any participant needs to understand what they are agreeing to.",
    "This template is built around the elements US Institutional Review Boards commonly require under the Common Rule, so you can adapt it to your institution's exact wording rather than starting from a blank page.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why IRB forms look different from a general consent form",
      body: [
        "A general interview consent form only has to satisfy the participant. An IRB form also has to satisfy an administrative reviewer checking the document against a checklist, and it has to survive being read months or years later by an auditor who has no other context. That is why protocol numbers, review categories and named contacts matter here in a way they do not for, say, a podcast interview.",
      ],
    },
    {
      h2: "Protocol number and review category",
      body: [
        "Every IRB-approved study is assigned a protocol number once submitted, and that number should appear on the consent form used in the field — it is how the form is traced back to its approved version if a question arises later. The review category (exempt, expedited or full board) affects what the form needs to contain: exempt studies typically carry lighter documentation requirements, while full board review usually means a more detailed risk and benefit discussion is expected on the form itself.",
      ],
      list: [
        "Exempt: minimal risk, limited procedural detail usually required on the form",
        "Expedited: minor risk, single reviewer, still needs a full consent narrative",
        "Full board: greater than minimal risk, most detailed consent requirements",
      ],
    },
    {
      h2: "The Common Rule elements",
      body: [
        "The US federal policy for the protection of human subjects, commonly known as the Common Rule, sets out the basic elements a consent document should contain. Your IRB's template will reflect these, and this form's checklist follows the same structure.",
      ],
      list: [
        "A statement that the study involves research and an explanation of its purposes",
        "The expected duration of participation and a description of procedures",
        "A description of any reasonably foreseeable risks or discomforts",
        "A description of any expected benefits to the participant or others",
        "A statement about confidentiality and how records will be kept",
        "Contacts for questions about the research and about participants' rights",
        "A statement that participation is voluntary and can be withdrawn without penalty",
      ],
    },
    {
      h2: "Naming the IRB office, not just the research team",
      body: [
        "One requirement specific to this context is that participants must be given a way to contact the IRB office directly — separate from the research team — if they have questions about their rights or want to raise a concern about the study. Leaving this off the form, or only giving the researcher's own contact details, is one of the more common reasons boards send applications back for revision.",
      ],
    },
    {
      h2: "Common Rule compliance is a floor, not a ceiling",
      body: [
        "Meeting the Common Rule elements satisfies the federal minimum, but individual IRBs often add institution-specific requirements: a particular header format, mandatory statements about data storage location, or specific wording for studies involving audio recording. Always check your board's current template language before finalising a form, since wording that was acceptable last year may have been updated.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does every interview study need IRB approval?",
      a: "In the United States, most research involving human subjects conducted by an institution receiving federal funding needs some level of IRB review, even if the outcome is a determination that the study is exempt. Check with your institution's IRB before collecting any data, since retroactive approval is often not possible.",
    },
    {
      q: "What is the difference between exempt and expedited review?",
      a: "Exempt review applies to categories of minimal-risk research defined in federal regulations, such as certain educational or survey research, and involves lighter oversight. Expedited review applies to minimal-risk research that does not fit an exempt category and is reviewed by one or a small number of board members rather than the full board.",
    },
    {
      q: "Can I use a general consent form instead of an IRB-specific one?",
      a: "No. Most boards require the protocol number, IRB contact details and specific Common Rule language to appear on the document participants sign, and will not approve a study using a generic form that omits them.",
    },
    {
      q: "Who signs as the person obtaining consent?",
      a: "Whoever actually explains the study and answers the participant's questions in that session, which is not always the principal investigator. This person's signature confirms the explanation happened as described, separately from the participant's own signature.",
    },
    {
      q: "Does the participant need to keep a copy?",
      a: "Yes. Common Rule guidance expects participants to be given a copy of the signed consent form to keep, which is why the template includes a statement confirming this was done.",
    },
    {
      q: "What happens if I change the interview questions after approval?",
      a: "Material changes to procedures, recording methods or data uses usually require an amendment submitted to the IRB before you continue, since the approved consent form is tied to the approved protocol. Minor wording tweaks to open-ended interview questions are often not material, but check with your board rather than assuming.",
    },
  ],
};
