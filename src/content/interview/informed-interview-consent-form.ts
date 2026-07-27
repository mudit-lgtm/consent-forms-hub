import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Informed Interview Consent Form",
  subtitle: "Consent form paired with a separate information sheet and comprehension check",
  fileStem: "informed-interview-consent-form",
  blocks: [
    { t: "h", text: "Confirmation of information provided" },
    { t: "check", text: "I confirm I have received and read the accompanying information sheet." },
    { t: "check", text: "I have had the opportunity to ask questions and received satisfactory answers." },
    { t: "check", text: "I have been able to discuss this decision with someone else if I wished to." },

    { t: "h", text: "Comprehension check (interviewer completes with participant)" },
    { t: "field", label: "In your own words, what is this interview for?" },
    { t: "field", label: "In your own words, what will happen to the recording?" },
    { t: "field", label: "In your own words, how can you withdraw?" },
    {
      t: "p",
      text: "If the participant cannot answer these in a way that matches the information sheet, pause and re-explain before continuing.",
    },

    { t: "h", text: "Disclosure of risks and discomforts" },
    { t: "field", label: "Foreseeable risks or discomforts of taking part" },
    { t: "field", label: "What support is available if the participant becomes distressed" },

    { t: "h", text: "Voluntariness" },
    { t: "check", text: "I am taking part of my own free will, without pressure from anyone connected to this project." },
    { t: "check", text: "I understand that declining or withdrawing will not affect any service, relationship or benefit I am entitled to." },

    { t: "h", text: "Capacity" },
    { t: "check", text: "The interviewer confirms they have no reason to doubt this participant's capacity to consent." },
    { t: "field", label: "If capacity is in doubt, note the process followed (e.g. consultee advice)" },

    { t: "h", text: "Recording and use permissions" },
    { t: "check", text: "I agree to the interview being recorded." },
    { t: "check", text: "I agree to quotations being used as described in the information sheet." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Interviewer signature, confirming the process above was followed" },
    { t: "field", label: "Interviewer name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/informed-interview-consent-form/",
  crumb: "Informed consent",
  siloId: "interview",
  h1: "Informed Interview Consent Form: Capacity, Comprehension and Disclosure",
  metaTitle: "Informed Interview Consent Form Guide | ConsentForms.xyz",
  metaDescription:
    "A guide to genuinely informed interview consent — capacity, comprehension, voluntariness and risk disclosure — with a template pairing an information sheet and a comprehension check.",
  lede: [
    "'Informed consent' is a specific standard, not a synonym for 'signed form'. It means the participant had the capacity to decide, was given the information needed to decide, understood that information, and agreed without pressure. A signature can exist without any of those four conditions being met.",
    "This page focuses on how to build informed consent into an interview process deliberately, rather than assuming a well-written form guarantees it. The downloadable template pairs a consent form with a short comprehension check and a separate information sheet reference.",
  ],
  templates: [template],
  sections: [
    {
      h2: "The four conditions of informed consent",
      list: [
        "Capacity — the person is able to understand and weigh the decision at the time it is made",
        "Disclosure — they have been given the material information about what will happen and why",
        "Comprehension — they have actually understood what was disclosed, not just heard it",
        "Voluntariness — the decision is free of coercion, pressure or undue inducement",
      ],
      after: [
        "A consent form only ever documents that these conditions were addressed. It cannot create them on its own — the conversation before the signature is where informed consent actually happens.",
      ],
    },
    {
      h2: "Information sheet versus consent form: two different documents",
      body: [
        "Treat the information sheet and the consent form as separate documents doing separate jobs. The information sheet explains, in full, what the study or interview involves, what the risks are, how data will be used, and who to contact with concerns. The consent form is short and confirms that the sheet was read, understood and agreed to.",
        "Combining the two into one long document tends to produce a form that people skim and sign without reading, because the permissions are buried among paragraphs of explanation. Separating them lets the information sheet be as thorough as it needs to be while the consent form stays short enough to actually be read.",
      ],
    },
    {
      h2: "Disclosure: what counts as material information",
      body: [
        "Not every fact about a study needs to be on the form, but anything a reasonable participant would want to know before deciding belongs in the information sheet. This includes foreseeable discomfort, not just physical risk — an interview about a bereavement or a redundancy can be distressing even though nothing hazardous is happening physically.",
      ],
      list: [
        "What topics will be covered, including any that may be sensitive",
        "How long the interview will realistically take",
        "Any way the findings could be used against the participant's interests, even indirectly",
        "Who funds or commissions the work, if that could affect how the participant views its purpose",
        "What support is available if the interview causes distress",
      ],
    },
    {
      h2: "Comprehension: checking understanding, not just delivering information",
      body: [
        "Reading a script aloud satisfies disclosure but not comprehension. A short comprehension check — asking the participant to explain, in their own words, what the interview is for and how they can withdraw — reveals gaps that a straight read-through misses. This is sometimes called a teach-back check: the participant teaches the information back to you, and you correct any mismatch before proceeding.",
        "This matters most where language barriers, low literacy, unfamiliarity with research processes, or a stressful context might mean someone nods along without absorbing the detail. A two-minute comprehension check is far cheaper than discovering after publication that a participant did not understand what they had agreed to.",
      ],
    },
    {
      h2: "Voluntariness: recognising subtle pressure",
      body: [
        "Coercion is not always obvious. A participant who depends on the interviewer's organisation for a service, employment or care may feel unable to refuse even when no explicit pressure is applied. The informed consent form should state plainly that declining has no effect on any service or relationship, and interviewers in this position should consider having someone unconnected to the relationship obtain consent instead.",
      ],
    },
    {
      h2: "Capacity: what to do when it is in doubt",
      body: [
        "Most interview participants have straightforward capacity to consent, and a blanket capacity assessment is unnecessary. But where capacity is genuinely in question — due to acute illness, cognitive impairment, or significant distress — do not proceed on a signature alone. Seek advice from an appropriate professional or, in a research context, follow your institution's consultee process before continuing.",
      ],
    },
    {
      h2: "Documenting the process, not just the outcome",
      body: [
        "A form that only records 'yes, they signed' loses the evidence that the process was followed properly. The template on this page includes a comprehension check and an interviewer confirmation that capacity was not in doubt, so the record shows how consent was reached, not just that it was.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is a comprehension check necessary for every interview?",
      a: "No. For a short, low-risk interview with a participant who clearly understands the process, a comprehension check adds little. It becomes important where the topic is sensitive, the participant may have limited literacy or language fluency, or the interview happens under time or emotional pressure.",
    },
    {
      q: "What is the difference between an information sheet and a consent form?",
      a: "The information sheet is the full explanation of the interview — purpose, risks, data use, contacts — usually a page or more. The consent form is the short document confirming that the sheet was read, understood, and agreed to, with tick boxes for specific permissions.",
    },
    {
      q: "Who decides if a participant lacks capacity to consent?",
      a: "Not the interviewer alone, unless they are appropriately trained. Where capacity is genuinely in doubt, involve a relevant professional, ethics adviser or, in formal research, a consultee process defined by your institution's policy, before proceeding with the interview.",
    },
    {
      q: "How do I disclose risk without making a low-risk interview sound alarming?",
      a: "Describe the specific, realistic discomfort rather than a generic warning. For example, 'some people find it upsetting to discuss job loss' is honest and proportionate, whereas a long list of unlikely hazards can make participants distrust the process without adding useful information.",
    },
    {
      q: "Can informed consent be given verbally instead of in writing?",
      a: "Yes, provided the same four conditions are met and the process is documented — for example, by recording the consent statement and comprehension check at the start of the audio. Verbal informed consent is not a lower standard, just a different record-keeping method.",
    },
    {
      q: "Does a signed informed consent form protect against all later complaints?",
      a: "No single document guarantees that, and this page is not legal advice. A well-documented process that shows disclosure, a comprehension check and voluntary agreement is stronger evidence of genuine informed consent than a signature alone, but disputes can still arise regardless of the paperwork.",
    },
  ],
};
