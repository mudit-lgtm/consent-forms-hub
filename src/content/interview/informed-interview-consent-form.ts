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
    { t: "check", text: "The interviewer confirms they have no reason to doubt this participant\'s capacity to consent." },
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
  h1: "Informed Consent Form: Capacity, Comprehension and Disclosure",
  metaTitle: "Informed Consent Form Guide for Interviews | ConsentForms.xyz",
  metaDescription:
    "A guide to genuinely informed interview consent — capacity, comprehension, voluntariness and risk disclosure — with a template pairing an information sheet and a comprehension check.",
  primaryKeyword: "informed consent form",
  imageAlt: "Informed consent form with a comprehension check completed before an interview",
  hreflang: true,
  lede: [
    "An informed consent form documents a specific standard, not just a signature. It means the participant had the capacity to decide, was given the information needed, understood it, and agreed without pressure. A signature alone can exist without any of those four conditions.",
    "This page focuses on how to build informed consent into an interview process deliberately, rather than assuming a well-written form guarantees it. The downloadable template pairs a consent form with a short comprehension check and a separate information sheet reference.",
  ],
  templates: [template],
  sections: [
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
        "Combining the two often produces a form that people skim without reading. Separating them lets the information sheet be thorough while the [research consent form](/interview-consent-form-for-research/) stays short. If you need help drafting these, see [how to write an interview consent form](/how-to-write-an-interview-consent-form/).",
      ],
    },
    {
      h2: "Disclosure: what counts as material information",
      body: [
        "Anything a reasonable participant would want to know before deciding belongs in the information sheet. This includes foreseeable discomfort, not just physical risk. This is a common requirement in [irb interview consent form](/irb-interview-consent-form/) guidelines.",
        "An interview about bereavement or redundancy can be distressing even if nothing hazardous happens physically. You must disclose what topics will be covered and how long the session will take.",
      ],
      list: [
        "What topics will be covered, including any that may be sensitive",
        "How long the interview will realistically take",
        "Any way findings could be used against the participant\'s interests",
        "Who funds or commissions the work",
        "What support is available if the interview causes distress",
      ],
    },
    {
      h2: "Comprehension: checking understanding",
      body: [
        "Reading a script aloud satisfies disclosure but not comprehension. A short check — asking the participant to explain the interview in their own words — reveals gaps. This is sometimes called a teach-back check.",
        "This matters most where language barriers or low literacy might be present. It is also important for a [recording interview consent form](/recording-interview-consent-form/) where technical details might be confusing. A two-minute check is far better than a later dispute.",
      ],
    },
    {
      h2: "Voluntariness: recognising subtle pressure",
      body: [
        "Coercion is not always obvious. A participant who depends on the interviewer for care may feel unable to refuse. This is similar to dynamics seen in [medical consent forms](/medical-consent-forms/) where patients might feel pressured.",
        "The form should state that declining has no effect on any service or relationship. Interviewers should consider having someone unconnected to the relationship obtain consent. This ensures the decision is truly voluntary and free from undue influence.",
      ],
    },
    {
      h2: "Capacity and documenting the process",
      body: [
        "Most participants have straightforward capacity to consent. However, where capacity is in question due to illness or distress, do not proceed on a signature alone. Seek advice from an appropriate professional or ethics adviser.",
        "A form that only records 'yes' loses the evidence of a proper process. Our template includes a comprehension check to show how consent was reached. This documentation is essential for maintaining high ethical standards throughout the project.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is a comprehension check necessary for every interview?",
      a: "No. For a low-risk interview with a participant who clearly understands the process, it adds little. It is important when the topic is sensitive or the participant has limited literacy.",
    },
    {
      q: "What is the difference between an information sheet and a consent form?",
      a: "The information sheet is the full explanation of the interview. The consent form is the short document confirming that the sheet was read and agreed to, with specific permissions.",
    },
    {
      q: "Who decides if a participant lacks capacity to consent?",
      a: "Not the interviewer alone. Where capacity is in doubt, involve a relevant professional or follow your institution\'s consultee process before proceeding.",
    },
    {
      q: "How do I disclose risk without making a low-risk interview sound alarming?",
      a: "Describe the specific, realistic discomfort rather than a generic warning. Honest and proportionate descriptions are better than a long list of unlikely hazards.",
    },
    {
      q: "Can informed consent be given verbally instead of in writing?",
      a: "Yes, provided the same four conditions are met and the process is documented. Verbal consent is not a lower standard, just a different record-keeping method.",
    },
    {
      q: "Does a signed informed consent form protect against all later complaints?",
      a: "No single document guarantees that. A well-documented process showing disclosure and comprehension is strong evidence, but disputes can still arise regardless of paperwork.",
    },
  ],
};