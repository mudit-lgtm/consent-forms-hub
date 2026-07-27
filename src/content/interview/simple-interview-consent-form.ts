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
    "A stripped-down one-page interview consent form for quick, low-risk situations, with guidance on what can safely be cut, plain-language wording, and when a simple form is not enough.",
  lede: [
    "Not every interview needs a multi-page form with a dozen tick boxes. A short conversation for a local newsletter, a quick vox pop, or a five-minute chat for an internal case study can often be covered by a single page with three or four lines on it, as long as those lines cover the essentials.",
    "This page sets out a genuinely short template, explains exactly what it is safe to leave out, and — just as importantly — flags the situations where a simple form is the wrong tool and you should step up to a fuller one.",
  ],
  templates: [template],
  sections: [
    {
      h2: "When a one-page form is enough",
      body: [
        "A simple form is appropriate when the interview is low-risk, brief, on an everyday topic, and the participant is an adult who can straightforwardly weigh up what they are agreeing to. The test is not the length of the interview but the stakes: a five-minute chat about a sensitive medical experience is not low-risk just because it is short.",
      ],
      list: [
        "Vox pops and short opinion quotes for local media",
        "Quick customer or user feedback interviews with no sensitive content",
        "Internal case-study interviews with colleagues about everyday work topics",
        "Short community or event interviews where quotes will be lightly used",
      ],
    },
    {
      h2: "What can safely be cut",
      body: [
        "The full template on the pillar page includes clauses for situations a simple interview will rarely encounter. Cutting them is reasonable when they genuinely do not apply, not as a shortcut to avoid writing them.",
      ],
      list: [
        "Separate video recording permission, if you are only ever taking audio or notes",
        "A detailed storage and destruction schedule, if you are not retaining recordings beyond immediate use",
        "A formal withdrawal deadline clause, replaced with a simple verbal understanding that they can ask you not to use their comments before publication",
        "Separate interviewer signature and organisational letterhead, for informal or internal interviews",
      ],
      after: [
        "What should never be cut, even from a one-page form, is the participant's agreement to take part, their understanding that they can stop, and clarity about whether they will be recorded and quoted.",
      ],
    },
    {
      h2: "Plain-language wording that still does the job",
      body: [
        "A simple form should read like something you would actually say out loud, not a shrunken version of legal phrasing. Short, direct sentences carry the same weight as longer clauses and are far more likely to be read properly in the time available.",
      ],
      list: [
        "Instead of 'I hereby consent to the utilisation of my responses' — write 'I agree that my answers can be used.'",
        "Instead of 'I acknowledge that participation is voluntary and may be terminated at my discretion' — write 'I know I can stop at any time.'",
        "Instead of 'Identifying information may be redacted at the discretion of the interviewer' — write 'You will not be named unless you say that's okay.'",
      ],
    },
    {
      h2: "Verbal consent on the record, without paper",
      body: [
        "For very quick interviews — a street interview, a phone call, a doorstep conversation — even a one-page paper form can be impractical. In these cases, record a short verbal consent statement at the start of the audio instead: state your name and purpose, ask whether they agree to be recorded and quoted, and get a clear spoken 'yes' on the recording.",
        "Keep a brief written note afterwards — date, name if given, and what was agreed — so there is a record independent of the recording itself. This is not a lesser form of consent; it is the same information captured through a different, faster medium.",
      ],
    },
    {
      h2: "When a simple form is not enough",
      body: [
        "Step up to a fuller form as soon as any of the following apply. Using a simple form in these situations is the most common cause of later disputes, because the participant was never told about a risk or use that later became relevant.",
      ],
      list: [
        "The topic is sensitive — health, trauma, legal trouble, family conflict, employment disputes",
        "The interview will be published or broadcast widely, rather than used internally or quietly",
        "You are collecting data for a formal research project or anything requiring ethics approval",
        "The participant is a minor or may lack capacity to consent",
        "You plan to keep the recording for an extended period or use it for more than one purpose",
      ],
    },
    {
      h2: "A middle ground: adding one clause without losing brevity",
      body: [
        "If your interview is mostly low-risk but touches on one sensitive point, you do not need to switch to the full template. Add a single extra line addressing that one issue — for example, an explicit note that a particular topic can be skipped — while keeping the rest of the form short.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is a one-page consent form legally weaker than a longer one?",
      a: "Not inherently. What matters is whether it covers agreement to take part, understanding that participation is voluntary, and clarity about recording and quoting. A short form that covers those clearly is stronger than a long form full of vague or generic language.",
    },
    {
      q: "Can I use a simple form for a research interview?",
      a: "Usually not on its own. Most ethics committees and institutions require the fuller set of elements — storage, retention, withdrawal deadlines and named contacts — so a simple one-page form is better suited to journalism, internal work and casual interviews rather than formal research.",
    },
    {
      q: "What if a participant asks a question the simple form doesn't cover?",
      a: "Answer it verbally and, if it is significant, add a short handwritten note to the form recording the question and your answer. If the same question comes up repeatedly, that is a sign the form itself needs an extra line rather than relying on verbal explanations each time.",
    },
    {
      q: "Should a simple form still have a date field?",
      a: "Yes. A date costs nothing to include and is often the only way to establish when consent was given if a dispute arises later, particularly for interviews conducted quickly or informally with no other paper trail.",
    },
    {
      q: "Is verbal consent recorded on tape enough on its own, with no written note?",
      a: "It is enough for many low-risk situations, but keeping a brief separate written note is still worthwhile. If the recording is ever lost, corrupted, or excerpted in a way that cuts the consent statement, the note is your only remaining evidence that consent was given.",
    },
    {
      q: "Can I upgrade a simple form mid-interview if the conversation turns sensitive?",
      a: "Yes, and you should. Pause, explain that the topic has moved into more sensitive territory, and confirm verbally that the participant is still comfortable continuing on that basis. Note the pause and the participant's response, even if you do not have a fuller form to hand.",
    },
  ],
};
