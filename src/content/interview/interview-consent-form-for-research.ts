import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Research Interview Consent Form",
  subtitle: "Consent form for participants in an academic or funded research study",
  fileStem: "interview-consent-form-for-research",
  blocks: [
    { t: "h", text: "Study details" },
    { t: "field", label: "Study title" },
    { t: "field", label: "Funder or sponsor (if any)" },
    { t: "field", label: "Data controller / institution" },
    { t: "field", label: "Principal investigator and contact details" },

    { t: "h", text: "Purpose and outputs" },
    {
      t: "p",
      text: "This interview forms part of a research study. Please read the participant information sheet provided alongside this form before you sign. It explains the aims of the study, how your data will be used, and what outputs will result.",
    },
    { t: "field", label: "Study aims (summary)" },
    { t: "field", label: "Planned outputs (e.g. journal article, report, conference paper)" },

    { t: "h", text: "Participant statements" },
    { t: "check", text: "I have read the participant information sheet and this consent form." },
    { t: "check", text: "I have had the opportunity to ask questions about the study." },
    { t: "check", text: "I understand my participation is voluntary and I may withdraw without giving a reason." },
    { t: "check", text: "I agree to the interview being audio recorded." },
    { t: "check", text: "I agree to anonymised quotations being used in outputs from this study." },
    { t: "check", text: "I agree to my anonymised data being archived for future research use." },
    { t: "check", text: "I understand who will have access to my data and how it will be stored." },

    { t: "h", text: "Data protection" },
    { t: "field", label: "Legal basis for processing (e.g. public task, legitimate interest)" },
    { t: "field", label: "How long data will be retained" },
    { t: "field", label: "Where data will be stored" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Researcher signature" },
    { t: "field", label: "Researcher name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/interview-consent-form-for-research/",
  crumb: "Research interview consent",
  siloId: "interview",
  h1: "Informed Consent Form for Research: Free Template and Guide",
  metaTitle: "Informed Consent Form for Research — Free Template",
  metaDescription:
    "Free informed consent form for research interviews: study aims, funding disclosure, data controller details and outputs, with a participant information sheet.",
  primaryKeyword: "informed consent form for research",
  imageAlt: "Informed consent form for research paired with a participant information sheet",
  hreflang: true,
  lede: [
    "An informed consent form for research works alongside a participant information sheet rather than replacing it. The sheet does the explaining; the consent form is the short, signed record that the explanation was given, understood, and accepted point by point.",
    "This version is built for academic and funded studies where you need to name a data controller, disclose funding, and describe what will come out of the research — a thesis chapter, a journal article, a public report — rather than a one-off recording with no defined output.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why an informed consent form for research needs an information sheet",
      body: [
        "Most ethics committees expect two documents, not one. The participant information sheet is where you explain the study in full. The [interview consent form](/interview-consent-form/) is deliberately short.",
        "It consists of a list of statements the participant ticks and signs. This confirms they have read the sheet and agree to specific uses of their data. This approach is standard for an informed consent form and for any [research consent form](/irb-interview-consent-form/) in academic settings.",
        "Keeping the two separate avoids forms that are too dense to read. A participant who ticks eight short, specific boxes has likely understood the terms better than one reading a two-page wall of text.",
      ],
    },
    {
      h2: "Naming the data controller and disclosing funding",
      body: [
        "Under data protection law, someone must be the party responsible for the participant\'s personal data. This is usually the university or research institution. Name this organisation on the form itself, not just in the sheet.",
        "If the study is funded by a charity or a commercial sponsor, say so. Funding source can affect how a participant feels about taking part. This level of transparency is often required for a valid [irb interview consent form](/irb-interview-consent-form/) submission, and it strengthens any [consent form for research](/dissertation-interview-consent-form/) reviewed by a committee.",
      ],
      list: [
        "Name the funder or sponsor explicitly",
        "Note any commercial interest the funder has in the outcome",
        "State whether the funder will see identifiable data or only aggregated findings",
      ],
    },
    {
      h2: "Describing research outputs specifically",
      body: [
        "Vague language such as 'results may be published' is not helpful. Be specific about intended outputs like a doctoral thesis, a peer-reviewed article, or a conference presentation. Each has different reach and permanence.",
        "If you are conducting professional research, such as a [ux interview consent form](/ux-interview-consent-form/), specify if findings will be shared internally or publicly. Participants may feel differently about a private report versus an open-access paper.",
      ],
      list: [
        "Peer-reviewed journal articles or book chapters",
        "Conference presentations and public reports",
        "Thesis or dissertation text in an open repository",
      ],
    },
    {
      h2: "Study aims and data archiving",
      body: [
        "The consent form should contain a few sentences that are specific enough that a participant understands the study\'s goals. 'A study examining remote teams' is better than 'a study about workplace communication'.",
        "Many institutions now expect anonymised data to be archived. This is a separate permission from taking part in the current study. Unlike [travel consent forms](/travel-consent-forms/), research data may be reused by others for years.",
      ],
    },
    {
      h2: "Legal basis and data protection detail",
      body: [
        "Public institutions typically rely on 'public task' as their legal basis for processing research data. Whichever applies, state it, along with retention periods and storage location. This satisfies both ethics reviewers and data protection officers.",
        "Ensuring these details are present protects the integrity of your research. It also provides participants with a clear understanding of their rights under current data protection legislation. Always keep a copy of the signed form for your records.",
      ],
    },
    {
      h2: "The four conditions behind a valid informed consent form",
      list: [
        "Capacity — the person is able to understand and weigh the decision at the time it is made",
        "Disclosure — they have been given the material information about what will happen and why",
        "Comprehension — they have actually understood what was disclosed, not just heard it",
        "Voluntariness — the decision is free of coercion, pressure or undue inducement",
      ],
      after: [
        "A consent form only ever documents that these conditions were addressed. It cannot create them on its own. The conversation before the signature is where informed consent actually happens.",
        "Establishing these four pillars is crucial for any [interview consent form](/interview-consent-form/). Without them, the legal and ethical validity of the participant\'s agreement may be challenged later.",
      ],
    },
    {
      h2: "Information sheet versus informed consent form: two documents",
      body: [
        "Treat the information sheet and the consent form as separate documents. The information sheet explains what the study involves and the risks. The informed interview consent form is short and confirms that the sheet was read.",
        "Combining the two often produces a form that people skim without reading. Separating them lets the information sheet be thorough while the research consent form stays short. If you need help drafting these, see [how to write an interview consent form](/interview-consent-form/).",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need both a participant information sheet and a consent form?",
      a: "For most academic and funded research, yes. Ethics committees expect the sheet to carry the full explanation and the form to carry only the short statements the participant agrees to.",
    },
    {
      q: "Who counts as the data controller on a university study?",
      a: "Usually the university or research institution itself. Confirm the exact wording your institution\'s data protection office expects before finalizing your forms.",
    },
    {
      q: "Do I have to disclose the exact grant amount?",
      a: "No. What matters is that the participant knows who funded the work and whether that funder has an interest in the outcome. The specific sum is rarely relevant.",
    },
    {
      q: "Can I reuse the same consent form for a follow-up study?",
      a: "Only if the follow-up covers the same purposes and outputs described originally. A genuinely new study needs its own consent process.",
    },
    {
      q: "What if a participant agrees to the interview but not to data archiving?",
      a: "That is a normal outcome if you use separate tick boxes. Include their material in the current study but exclude it from any archived dataset.",
    },
    {
      q: "Does this form work for interviews with people outside my institution?",
      a: "Yes, but check the legal basis for processing if the participant is in a different jurisdiction. Data protection obligations can vary significantly by location.",
    },
  ],
};