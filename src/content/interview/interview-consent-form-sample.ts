import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Filled-In Interview Consent Form Sample",
  subtitle: "A worked example: a researcher interviewing independent café owners",
  fileStem: "interview-consent-form-sample",
  blocks: [
    { t: "h", text: "Interview details" },
    { t: "p", text: "Project: Independent Café Ownership in Post-Pandemic High Streets, University research project" },
    { t: "p", text: "Interviewer: Priya Anand, Department of Geography, Fenwick University" },
    { t: "p", text: "Contact: p.anand@fenwick-university.ac.uk / 01632 960 555" },
    { t: "p", text: "Date and location: 14 March, at the participant\'s café premises" },

    { t: "h", text: "Purpose of the interview" },
    {
      t: "p",
      text: "Purpose: To understand how independent café owners adapted their business models between 2020 and 2023, for a peer-reviewed journal article and a public summary report.",
    },

    { t: "h", text: "Participant statements (all boxes ticked in this example)" },
    { t: "check", text: "I have read and understood the purpose of this interview and have had the chance to ask questions." },
    { t: "check", text: "I take part voluntarily and understand I may stop at any time." },
    { t: "check", text: "I understand I may decline to answer any question without giving a reason." },
    { t: "check", text: "I agree to the interview being audio recorded." },
    { t: "check", text: "I agree to the recording being transcribed into written notes." },
    { t: "check", text: "I agree to direct quotations being used, attributed to my first name and business only." },
    { t: "check", text: "I understand I may withdraw my contribution up to 30 April, after which the article will be in production." },

    { t: "h", text: "How the information will be handled" },
    { t: "p", text: "Access: Priya Anand and her supervisor, Dr. Helen Ross, only." },
    { t: "p", text: "Retention: Audio and transcript kept for five years after publication, per university policy." },
    { t: "p", text: "Destruction: Securely deleted from encrypted university storage in April 2029." },

    { t: "h", text: "Signatures" },
    { t: "p", text: "Participant signature: [signed] — Marcus Ollerton" },
    { t: "field", label: "Participant name (printed)" },
    { t: "p", text: "Date: 14 March" },
    { t: "p", text: "Interviewer signature: [signed] — Priya Anand" },
    { t: "field", label: "Interviewer name (printed)" },
    { t: "p", text: "Date: 14 March" },
  ],
};

export const content: PageContent = {
  path: "/interview-consent-form-sample/",
  crumb: "Sample",
  siloId: "interview",
  h1: "Consent Form Example for Research: A Fully Completed Sample",
  metaTitle: "Consent Form Example for Research (Filled-In) | ConsentForms.xyz",
  metaDescription:
    "See a complete, filled-in interview consent form for a real research scenario, with field-by-field notes on why each entry was written that way and common filling-in mistakes.",
  primaryKeyword: "consent form example for research",
  imageAlt: "Completed consent form example for research showing every field filled in",
  hreflang: true,
  lede: [
    "A blank template shows you what to ask. This consent form example for research shows what a good answer actually looks like: a university researcher, Priya, interviewing an independent café owner, Marcus, for a study on post-pandemic high streets.",
    "The download below is the completed form itself, with every field written out. The sections after it explain why each entry was worded the way it was, and where interviewers most often get the wording wrong.",
  ],
  templates: [template],
  sections: [
    {
      h2: "The research consent form example scenario",
      body: [
        "Priya is a researcher interviewing business owners for a journal article. The interview is low risk but Marcus is talking about his finances. He wants control over how he is quoted.",
        "This is a common middle ground between an anonymous [research consent form](/interview-consent-form-for-research/) and a high-profile media interview. For a general overview, see our [interview consent form](/interview-consent-form/) guide.",
      ],
    },
    {
      h2: "Why the purpose line is written that way",
      body: [
        "Notice the purpose field names both outputs: the article and the report. If Priya uses the interview in a conference talk not mentioned, she has gone beyond the agreement.",
        "Naming every output at the time of consent avoids problems. It gives Marcus a real basis for deciding whether to take part. If you are drafting your own, check [how to write an interview consent form](/how-to-write-an-interview-consent-form/).",
      ],
    },
    {
      h2: "Why attribution and withdrawal deadlines matter",
      body: [
        "Marcus agreed to be identified by his first name and his business. This is a middle option between anonymity and full attribution. It is common in local research to make the piece feel real.",
        "The form gives a specific withdrawal date. A vague 'any time' would be dishonest because removing a quote after typesetting is not realistic. This specificity is as important as it is in [medical consent forms](/medical-consent-forms/).",
        "Providing a clear date tied to a production milestone is honest. It ensures the participant knows exactly how long they have to change their mind before the work is published.",
      ],
    },
    {
      h2: "Storage and access considerations",
      body: [
        "Access is limited to two named people. This makes the commitment checkable. If a participant asks who has heard their recording, a vague team reference is much harder to answer honestly.",
        "Retention is tied to university policy rather than a guess, much like a [participant consent form](/participant-interview-consent-form/) or a [simple interview consent form](/simple-interview-consent-form/) would handle basic data. The destruction method is also explicitly stated for clarity.",
      ],
      list: [
        "Access is limited to two named people — Priya and her supervisor",
        "Retention is tied to a university policy figure (five years)",
        "Destruction gives both a method and a date",
      ],
    },
    {
      h2: "Common mistakes when filling in a form",
      body: [
        "Writing 'confidential' without saying what that means is a frequent error. Ticking the recording box but forgetting the transcription box also causes confusion. These small details can lead to large disputes.",
        "Leaving the purpose field generic is a major cause of scope disputes. Always update contact details for the new project. If you are capturing video, ensure you use a [video interview consent form](/video-interview-consent-form/) instead.",
      ],
      list: [
        "Writing 'confidential' without practical definitions",
        "Forgetting to address transcription separately from recording",
        "Leaving the purpose field generic ('research purposes')",
        "Using old contact details from previous projects",
        "Forgetting to date both signature lines",
      ],
    },
    {
      h2: "What was not needed in this sample",
      body: [
        "This is a low-risk interview about a business topic. It does not need a distress protocol or a safeguarding contact. Adding irrelevant clauses makes participants take the risk more seriously than it warrants.",
        "Use this filled-in example as a check against your own drafts. Your project name and attribution choice will differ. The value is in seeing how specific, dated and checkable good answers look.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is this a real interview or a fictional example?",
      a: "It is entirely fictional, created to illustrate what a well-completed form looks like. Priya, Marcus and Fenwick University do not exist.",
    },
    {
      q: "Why does the sample name a specific supervisor?",
      a: "Naming individuals makes the access commitment checkable. A vague team reference is harder to answer honestly if a participant asks who heard the recording.",
    },
    {
      q: "Could Marcus have agreed to audio recording but refused transcription?",
      a: "Yes, and that is why the two permissions are separate tick boxes. Some participants are comfortable being recorded but uneasy about a written transcript.",
    },
    {
      q: "What would change if Marcus wanted full anonymity instead?",
      a: "The attribution box would be reworded. The purpose and outputs sections would need review to make sure no other field makes him identifiable by implication.",
    },
    {
      q: "Why is there no payment or incentive field filled in?",
      a: "Marcus was not offered one. Leaving the field blank is ambiguous, so it should either be deleted or explicitly marked 'none'.",
    },
    {
      q: "Can I use this sample for my ethics committee?",
      a: "You can use it as an illustration of good practice. However, most committees will want to see your own project\'s specific details rather than a fictional example.",
    },
  ],
};