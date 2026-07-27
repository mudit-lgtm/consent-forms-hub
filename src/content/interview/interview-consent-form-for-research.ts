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
  h1: "Interview Consent Form for Research: Free Template and Guide",
  metaTitle: "Interview Consent Form for Research — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free research interview consent form template covering study aims, funding disclosure, data controller details and research outputs, paired with a participant information sheet.",
  lede: [
    "A research interview consent form works alongside a participant information sheet rather than replacing it. The information sheet does the explaining; the consent form is the short, signed record that the explanation was given, understood, and accepted point by point.",
    "This version is built for academic and funded studies where you need to name a data controller, disclose funding, and describe what will come out of the research — a thesis chapter, a journal article, a public report — rather than a one-off recording with no defined output.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why research consent forms are paired with an information sheet",
      body: [
        "Most ethics committees expect two documents, not one. The participant information sheet is where you explain the study in full: background, what taking part involves, risks, benefits, and contact details for complaints. The consent form is deliberately short — a list of statements the participant ticks and signs to confirm they have read the sheet and agree to specific uses of their data.",
        "Keeping the two separate avoids a common failure mode: consent forms that try to explain the whole study and end up too dense to read carefully. A participant who signs a two-page wall of text has not necessarily understood it. A participant who ticks eight short, specific boxes almost certainly has.",
      ],
    },
    {
      h2: "Naming the data controller",
      body: [
        "Under data protection law, someone has to be identifiable as the party responsible for the participant's personal data — usually the university or research institution employing the principal investigator, not the researcher personally. Name this organisation on the form itself, not just in the information sheet, since the form is the document participants are most likely to keep.",
      ],
    },
    {
      h2: "Disclosing funding and sponsorship",
      body: [
        "If the study is funded — by a research council, a charity, a commercial sponsor, or an internal grant — say so on the form. Funding source can affect how a participant feels about taking part, particularly if the funder has a commercial interest in the findings. Disclosure here is a matter of transparency, not just good practice for publication.",
      ],
      list: [
        "Name the funder or sponsor explicitly, even if the amount is confidential",
        "Note any commercial interest the funder has in the outcome",
        "State whether the funder will see identifiable data or only aggregated findings",
      ],
    },
    {
      h2: "Describing research outputs specifically",
      body: [
        "Vague language such as 'the results may be published' tells a participant almost nothing useful. Be specific: a doctoral thesis deposited in a repository, a peer-reviewed article, a conference presentation, an internal report to the funder. Each of these has different reach and permanence, and participants may feel differently about each.",
      ],
      list: [
        "Peer-reviewed journal articles or book chapters",
        "Conference presentations, which may include slides shown to an audience",
        "Public reports or policy briefings",
        "Thesis or dissertation text, often deposited in an open repository",
      ],
    },
    {
      h2: "Study aims: enough detail to be meaningful",
      body: [
        "The consent form does not need the full literature review, but the one or two sentences it does contain should be specific enough that a participant understands what kind of conclusions the study is aiming for, not just the topic area. 'A study about workplace communication' is thin. 'A study examining how remote teams handle disagreement, to inform management training materials' gives the participant something real to consent to.",
      ],
    },
    {
      h2: "Archiving data for future research",
      body: [
        "Many funders and institutions now expect anonymised data to be archived and made available for secondary use by other researchers. This is a separate permission from taking part in the current study, and it should have its own tick box. Explain, briefly, what archiving means in practice — where the data will sit, who can request access, and whether it will be fully anonymised or only pseudonymised.",
      ],
    },
    {
      h2: "Legal basis and data protection detail",
      body: [
        "Public institutions typically rely on 'public task' or 'public interest' as their legal basis for processing research data; some private or charitable bodies rely on legitimate interests. Whichever applies, state it, along with retention periods and storage location. This section satisfies both the ethics reviewer and, separately, your institution's data protection obligations.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need both a participant information sheet and a consent form?",
      a: "For most academic and funded research, yes. Ethics committees generally expect the information sheet to carry the full explanation of the study and the consent form to carry only the short, specific statements the participant agrees to. Submitting a consent form without an accompanying information sheet is a common reason for ethics applications being sent back.",
    },
    {
      q: "Who counts as the data controller on a university study?",
      a: "Usually the university or research institution itself, not the individual researcher, since the institution holds ultimate responsibility for how personal data is processed. Confirm the exact wording your institution's data protection office expects, as some prefer the faculty or department to be named alongside the university.",
    },
    {
      q: "Do I have to disclose the exact grant amount?",
      a: "No. What matters for consent purposes is that the participant knows who funded the work and whether that funder has an interest in the outcome. The specific sum is rarely relevant to their decision and is not typically required on the form itself.",
    },
    {
      q: "Can I reuse the same consent form for a follow-up study?",
      a: "Only if the follow-up covers the same purposes, outputs and data uses that the original form described. A genuinely new study, even with the same participants, needs its own consent process, since the original form did not cover it.",
    },
    {
      q: "What if a participant agrees to the interview but not to data archiving?",
      a: "That is a normal and manageable outcome if you have used separate tick boxes. Include their interview material in the current study's outputs as agreed, but exclude it from any archived dataset intended for secondary use by other researchers.",
    },
    {
      q: "Does this form work for interviews with people outside my institution?",
      a: "Yes, with one adjustment: check the legal basis for processing carefully if the participant is based in a different jurisdiction, since data protection obligations can vary by location. The rest of the form's structure — aims, outputs, funding, archiving — applies regardless of where the participant is based.",
    },
  ],
};
