import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Simple Interview Consent Form",
  subtitle: "A stripped-down one-page form for quick, low-risk interviews",
  fileStem: "simple-interview-consent-form",
  blocks: [
    { t: "h", text: "Interview details" },
    { t: "field", label: "Interviewer name and purpose of interview" },
    { t: "field", label: "Date" },

    { t: "h", text: "Agreement" },
    { t: "check", text: "I agree to take part in this interview and understand I can stop at any time." },
    { t: "check", text: "I agree to the interview being recorded." },
    { t: "check", text: "I agree to my comments being quoted, without using my full name." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "sig", label: "Interviewer signature" },
  ],
};

export const content: PageContent = {
  path: "/simple-interview-consent-form/",
  crumb: "Simple form",
  siloId: "interview",
  h1: "Simple Interview Consent Form: A One-Page Version for Low-Risk Interviews",
  metaTitle: "Simple Interview Consent Form (One Page) | ConsentForms.xyz",
  metaDescription:
    "A stripped-down one-page simple interview consent form for quick, low-risk interviews, with guidance on plain-language wording and what to cut.",
  primaryKeyword: "simple interview consent form",
  imageAlt: "Simple interview consent form, a one-page template for low-risk interviews",
  hreflang: true,
  lede: [
    "Not every interview needs a multi-page form with a dozen tick boxes. A short conversation for a local newsletter, a quick vox pop, or a five-minute chat for an internal case study can often be covered by a single page with three or four lines on it, as long as those lines cover the essentials.",
    "This guide provides a genuinely short template. It explains what is safe to leave out and flags situations where you should step up to a fuller [interview consent form](/interview-consent-form/).",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "When a simple interview consent form is enough",
      body: [
        "A simple form is appropriate when the interview is low-risk and brief. The participant should be an adult who can weigh up what they are agreeing to.",
        "The test is the stakes, not just length. A short chat about a sensitive [general medical consent form](/medical-consent-forms/general-medical-consent-form/) topic is never low-risk. Use short forms for non-sensitive topics.",
      ],
      list: [
        "Vox pops and short opinion quotes for local media",
        "Quick customer feedback interviews with no sensitive content",
        "Internal case-study interviews with colleagues about work",
        "Short community event interviews where quotes are lightly used",
      ],
    },
    {
      h2: "What can safely be cut",
      body: [
        "The full [interview consent form sample](/interview-consent-form-sample/) includes clauses for complex situations. Cutting them is reasonable when they do not apply, not just as a shortcut.",
        "You must still ensure that the participant understands their rights. This is the core of [informed interview consent form](/informed-interview-consent-form/) principles, regardless of document length.",
      ],
      list: [
        "Separate video recording permission if taking audio only",
        "Detailed storage schedules if not retaining recordings",
        "Formal withdrawal deadlines replaced with verbal understanding",
        "Separate interviewer signature for informal internal chats",
      ],
      after: [
        "What should never be cut is the participant\'s agreement to take part. They must understand they can stop at any time. Clarity about recording and quoting remains essential.",
      ],
    },
    {
      h2: "Plain-language wording that still does the job",
      body: [
        "A simple form should read like something you would actually say. Short, direct sentences carry the same weight as longer clauses. They are more likely to be read properly.",
        "Reviewing [how to write an interview consent form](/how-to-write-an-interview-consent-form/) can help you simplify the language further without losing the legal or ethical intent of the document.",
      ],
      list: [
        "Instead of \'I hereby consent to the utilisation\' — write \'I agree my answers can be used.\'",
        "Instead of \'Participation is voluntary\' — write \'I know I can stop at any time.\'",
        "Instead of \'Identifying information may be redacted\' — write \'You will not be named.\'",
      ],
    },
    {
      h2: "Verbal consent on the record",
      body: [
        "For very quick interviews, even a one-page paper form can be impractical. In these cases, record a short verbal consent statement at the start of the audio.",
        "State your name and purpose clearly. Ask whether they agree to be recorded and quoted. Get a clear spoken \'yes\' on the recording before proceeding with questions.",
        "Keep a brief written note afterwards. Note the date, name, and what was agreed. This is a record independent of the recording itself, providing extra security for your files.",
      ],
    },
    {
      h2: "When a simple form is not enough",
      body: [
        "Step up to a fuller form as soon as the situation becomes complex. Simple forms in sensitive situations are common causes of later disputes because risks weren\'t explained.",
      ],
      list: [
        "Sensitive topics like health, trauma, or legal trouble",
        "Interviews published widely rather than used internally",
        "Data for formal research requiring ethics approval",
        "Participants who are minors or lack capacity to consent",
        "Keeping the recording for an extended period",
      ],
    },
    {
      h2: "A middle ground: adding one clause",
      body: [
        "If your interview is mostly low-risk but touches on one sensitive point, you don\'t need a full template. Add a single extra line addressing that one specific issue.",
        "For example, add a note that a particular topic can be skipped. This maintains the brevity of the form while still providing the necessary protections for the participant.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is a one-page consent form legally weaker than a longer one?",
      a: "Not inherently. What matters is covering agreement, voluntariness, and clarity about recording. Clear language is often stronger than vague legalese.",
    },
    {
      q: "Can I use a simple form for a research interview?",
      a: "Usually not. Ethics committees require more detail on storage, retention, and withdrawal. Simple forms are better for journalism and internal use.",
    },
    {
      q: "What if a participant asks a question the simple form doesn't cover?",
      a: "Answer it verbally and add a handwritten note to the form. If it comes up often, add a new line to your template.",
    },
    {
      q: "Should a simple form still have a date field?",
      a: "Yes. A date establishes when consent was given. This is vital if a dispute arises later, especially for informal interviews.",
    },
    {
      q: "Is verbal consent recorded on tape enough on its own?",
      a: "It is enough for low-risk situations, but a separate written note is worthwhile in case the recording is lost or corrupted.",
    },
    {
      q: "Can I upgrade a simple form mid-interview if the conversation turns sensitive?",
      a: "Yes. Pause and explain the shift. Confirm verbally that the participant is comfortable continuing and note their response.",
    },
  ],
};
