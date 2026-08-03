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
  h1: "IRB Research Consent Form: Template and Compliance Guide",
  metaTitle: "IRB Research Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free IRB-ready interview consent form template with protocol number, review category, IRB office contact and Common Rule elements, plus a guide to what boards expect.",
  primaryKeyword: "research consent form",
  imageAlt: "IRB research consent form with protocol number and review category fields",
  hreflang: true,
  lede: [
    "An IRB research consent form has to satisfy a reviewer as well as a participant. That means it needs specific administrative fields — a protocol number, a review category, contact details for the IRB office itself — on top of the plain-English explanation any participant needs to understand what they are agreeing to.",
    "This template is built around the elements US Institutional Review Boards commonly require under the Common Rule, so you can adapt it to your institution's exact wording rather than starting from a blank page.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why an IRB research consent form differs from a general consent form",
      body: [
        "A general [interview consent form](/interview-consent-form/) only has to satisfy the participant. An IRB form also has to satisfy an administrative reviewer checking the document against a checklist.",
        "It must survive being read months or years later by an auditor who has no other context. This is why protocol numbers and named contacts matter here. A [consent form for research](/dissertation-interview-consent-form/) needs this rigour more than a podcast does, similar to [medical consent forms](/medical-consent-forms/) used in clinical trials.",
      ],
    },
    {
      h2: "Protocol number and review category",
      body: [
        "Every IRB-approved study is assigned a protocol number once submitted. That number should appear on the consent form used in the field. It is how the form is traced back to its approved version.",
        "The review category (exempt, expedited or full board) affects what the form needs to contain. Exempt studies typically carry lighter documentation requirements. Full board review usually means a more detailed risk discussion is expected.",
        "If you are conducting a [qualitative interview](/qualitative-interview-consent-form/), ensure your category matches your data collection method. Using the wrong category can lead to delays in your approval process.",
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
        "The US federal policy for the protection of human subjects is known as the Common Rule. It sets out the basic elements a consent document should contain. Your IRB's template will reflect these requirements.",
        "This is particularly important for [student interview consent forms](/student-interview-consent-form/) where the researcher is still learning compliance. This form's checklist follows the same federal structure used by most institutions.",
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
        "Participants must be given a way to contact the IRB office directly. This must be separate from the research team. This allows them to raise concerns about their rights independently.",
        "Leaving this off the form is a common mistake. Boards often send applications back for revision for this reason. Provide the participant with a [participant interview consent form](/participant-interview-consent-form/) guide so they understand these rights.",
      ],
    },
    {
      h2: "Common Rule compliance is a floor, not a ceiling",
      body: [
        "Meeting the Common Rule elements satisfies the federal minimum. However, individual IRBs often add institution-specific requirements. This might include mandatory statements about data storage location or specific audio recording wording.",
        "Always check your board's current template language before finalising a form. Wording that was acceptable last year may have been updated. Compliance requires staying current with local institutional policy changes.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does every interview study need IRB approval?",
      a: "Most research involving human subjects at federally funded institutions needs IRB review. Check with your board before starting.",
    },
    {
      q: "What is the difference between exempt and expedited review?",
      a: "Exempt review applies to minimal-risk research like certain surveys. Expedited review applies to minimal-risk research reviewed by one member.",
    },
    {
      q: "Can I use a general consent form instead of an IRB-specific one?",
      a: "No. Boards require specific protocol numbers and contact details that generic forms omit. Always use the board-approved version.",
    },
    {
      q: "Who signs as the person obtaining consent?",
      a: "Whoever explains the study and answers questions in that session. Their signature confirms the explanation happened as described.",
    },
    {
      q: "Does the participant need to keep a copy?",
      a: "Yes. Common Rule guidance expects participants to be given a copy of the signed form for their own records.",
    },
    {
      q: "What happens if I change the interview questions after approval?",
      a: "Material changes usually require an amendment submitted to the IRB. Minor wording tweaks in open-ended interviews may not require this.",
    },
  ],
};
