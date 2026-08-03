import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Interview Consent Form for Participants",
  subtitle: "Written in plain language for the person being interviewed",
  fileStem: "participant-interview-consent-form",
  blocks: [
    { t: "h", text: "About this interview" },
    { t: "field", label: "Who is interviewing you and their contact details" },
    { t: "field", label: "What the interview is about, in one or two sentences" },
    { t: "field", label: "How long it should take" },

    { t: "h", text: "What you are agreeing to" },
    { t: "check", text: "I understand what this interview is for and I have been able to ask questions about it." },
    { t: "check", text: "I am taking part because I want to, not because I feel I have to." },
    { t: "check", text: "I understand I can skip any question I do not want to answer." },
    { t: "check", text: "I understand I can stop the interview at any point." },
    { t: "check", text: "I agree to being recorded (audio and/or video, as described to me)." },
    { t: "check", text: "I agree to my words being used as described to me." },

    { t: "h", text: "What happens to your answers" },
    { t: "field", label: "How your answers will be used" },
    { t: "field", label: "Will your name be used, changed, or kept out entirely?" },
    { t: "field", label: "Who will be able to see or hear the recording" },
    { t: "field", label: "How long your answers will be kept" },

    { t: "h", text: "Your rights" },
    { t: "field", label: "How to withdraw and by what date" },
    { t: "field", label: "Who to contact with a question or complaint" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Your signature" },
    { t: "field", label: "Your name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Interviewer signature" },
  ],
};

export const content: PageContent = {
  path: "/participant-interview-consent-form/",
  crumb: "For participants",
  siloId: "interview",
  h1: "Participant Consent Form: A Plain-English Guide for Interviewees",
  metaTitle: "Participant Consent Form for Interviews | ConsentForms.xyz",
  metaDescription:
    "A plain-English participant consent form and guide for the person being interviewed — what you're agreeing to, what happens to your answers, and how to withdraw.",
  primaryKeyword: "participant consent form",
  imageAlt: "Participant consent form written in plain language for the person being interviewed",
  hreflang: true,
  lede: [
    "If someone has asked you to sign a participant consent form, this page is written for you rather than for the researcher or interviewer. It explains, in plain terms, what the form is actually asking you to agree to and what your rights are once you sign it.",
    "You can download a plain-language template below to bring to your interview, and read through the sections underneath to understand what each part of a form like this means before you put your name on one.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What a participant consent form is actually asking you to agree to",
      body: [
        "A consent form is not a legal trap. It is not asking you to sign away control of your life story. It is a record that someone explained the [interview consent form](/interview-consent-form/) to you clearly.",
        "You are signing to show you made a real decision freely. If anything on the form is unclear, ask questions. Do not sign anyway and hope for the best. This is just like a [general medical consent form](/medical-consent-forms/general-medical-consent-form/) where clarity is key.",
        "You are usually agreeing to being recorded and having your words used in a particular way, similar to what a [research consent form](/interview-consent-form-for-research/) or [interviewee consent form](/interview-consent-form-sample/) requests. These should be spelled out separately, not bundled into one vague sentence.",
      ],
    },
    {
      h2: "You do not have to answer everything",
      body: [
        "Agreeing to be interviewed does not mean you must answer every question. You can skip any specific question without ending the session. You can also stop the whole conversation at any point.",
        "A properly written [informed interview consent form](/informed-interview-consent-form/) should say this in plain terms. A reasonable interviewer will respect your boundaries without pushing back. They should not make you feel awkward for using these rights.",
      ],
    },
    {
      h2: "What happens to your answers afterwards",
      body: [
        "Ask exactly what will happen to the recording once the interview finishes. Will it be a report, an article, or used inside a company? Will your real name appear, or will it be changed or left out?",
        "These are different outcomes with different consequences. A good form answers each one on its own. You are entitled to a clear answer, not a vague reassurance. See our guide on [what is an interview consent form](/what-is-an-interview-consent-form/) for more on your data rights.",
        "It is also reasonable to ask who will see the raw recording. Find out how long it will be kept before deletion. If the form does not say, ask before you put your name on it.",
      ],
    },
    {
      h2: "Being recorded is a separate decision from being interviewed",
      body: [
        "You can agree to speak to someone without agreeing to be recorded. The form should treat these as two different questions. If you prefer notes were taken by hand, say so to the interviewer.",
        "Many interviewers are happy to accommodate that request. If they are not, that tells you something worth knowing before you go further. You should never feel pressured into a recording method you dislike.",
      ],
    },
    {
      h2: "How to ask a question or raise a concern",
      body: [
        "A proper consent form gives you a named contact and a way to reach them. This must be separate from the interviewer sitting in front of you. This matters if you think of a question later.",
        "You might become uncomfortable with something that was recorded. You may want to check what happened to your answers weeks later. If the form has no contact details, ask for them before signing.",
      ],
    },
    {
      h2: "How to withdraw, and what withdrawing actually means",
      body: [
        "You should be told how you can withdraw your participation and by what date. Withdrawing usually means telling the contact you no longer want your interview used. They should then stop using your material.",
        "Be aware that withdrawal has a practical limit. Once something has already been published or printed, it is often impossible to pull it back. A form that is honest about this limit is more trustworthy.",
      ],
      list: [
        "Ask what the withdrawal deadline is, as a specific date rather than a vague phrase",
        "Ask what happens to material already used before you asked to withdraw",
        "Ask how you actually make the request — an email address or phone number",
      ],
    },
    {
      h2: "Signing electronically or on paper",
      body: [
        "Whether you sign on paper or online, the same standard applies. You should have had the chance to read the whole thing and ask questions. You must receive a copy for your own records.",
        "If nobody offers you a copy, ask for one before you leave. It is your evidence of what you agreed to. It is just as important for you as it is for the interviewer.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I have to sign the consent form to be interviewed?",
      a: "Usually yes, if it will be recorded or quoted. The form protects you by giving you a written record of what you agreed to.",
    },
    {
      q: "What if I don't understand something on the form?",
      a: "Ask before you sign. A reasonable interviewer should be able to explain any part of the form in plain terms.",
    },
    {
      q: "Can I ask for my name to be kept out of it?",
      a: "Yes. The form should offer this as a specific option. You can choose your real name, a pseudonym, or no identifier.",
    },
    {
      q: "What happens if I want to stop halfway through?",
      a: "You can stop at any point for any reason. You do not need to explain yourself to the interviewer.",
    },
    {
      q: "Can I change my mind after the interview is over?",
      a: "Yes, up until the stated deadline. After publication, removal may be impossible, so check the cut-off date first.",
    },
    {
      q: "Who do I contact if I have a complaint?",
      a: "The form should list a contact separate from the interviewer. Use that person if you are unhappy with the process.",
    },
  ],
};
