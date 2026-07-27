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
    { t: "p", text: "Date and location: 14 March, at the participant's café premises" },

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
  h1: "Interview Consent Form Sample: A Fully Completed Worked Example",
  metaTitle: "Interview Consent Form Sample (Filled-In Example) | ConsentForms.xyz",
  metaDescription:
    "See a complete, filled-in interview consent form for a real research scenario, with field-by-field notes on why each entry was written that way and common filling-in mistakes.",
  lede: [
    "A blank template shows you what to ask. A filled-in sample shows you what a good answer actually looks like. This page walks through one complete, fictional example: a university researcher, Priya, interviewing an independent café owner, Marcus, for a study on post-pandemic high streets.",
    "The download below is the completed form itself, with every field written out. The sections after it explain why each entry was worded the way it was, and where interviewers most often get the wording wrong.",
  ],
  templates: [template],
  sections: [
    {
      h2: "The scenario behind this sample",
      body: [
        "Priya is a postgraduate researcher interviewing small business owners for a journal article and a shorter public report. The interview is low risk but not trivial — Marcus is talking about his finances and decisions during a difficult period, and he wants some control over how he is quoted. This is a common, realistic middle ground: not anonymous academic data collection, not a high-profile media interview, but somewhere in between.",
      ],
    },
    {
      h2: "Why the purpose line is written that way",
      body: [
        "Notice the purpose field names both outputs — the journal article and the public summary report — rather than just 'academic research'. If Priya later wants to use the interview in a conference talk that was not mentioned on the form, she has gone beyond what Marcus agreed to. Naming every intended output at the time of consent avoids that problem and gives Marcus a real basis for deciding whether to take part.",
      ],
    },
    {
      h2: "Why attribution is 'first name and business only', not full name",
      body: [
        "Marcus agreed to be identified by his first name and the name of his café, not his full legal name. This is a middle option between full anonymity and full attribution, and it is common in local business research: readers can picture a real place without the piece reading like an anonymous composite. Priya wrote the exact wording of what was agreed directly into the tick box rather than leaving 'attribution' vague, which is why the box text names the specific limit.",
      ],
    },
    {
      h2: "Why the withdrawal deadline is a specific date",
      body: [
        "The form says Marcus can withdraw up to 30 April, the point at which the article moves into production. A vague 'you can withdraw at any time' would have been dishonest, since removing a quote after a journal has typeset the piece is not realistic. Giving a specific date, tied to a real production milestone, is both more honest and more useful to Marcus, who now knows exactly how long he has to change his mind.",
      ],
    },
    {
      h2: "Field-by-field notes on the storage and access section",
      list: [
        "Access is limited to two named people — Priya and her supervisor — not a vague 'the research team', so Marcus knows exactly who can hear the recording",
        "Retention is tied to a university policy figure (five years) rather than an unsupported guess",
        "Destruction gives both a method (secure deletion from encrypted storage) and a date, so the commitment is checkable rather than aspirational",
      ],
    },
    {
      h2: "Common mistakes when filling in a form like this",
      list: [
        "Writing 'confidential' without saying what that means in practice — confidential to whom, and for how long",
        "Ticking the audio recording box but forgetting to also tick or address the transcription box, leaving it unclear whether written notes are permitted",
        "Leaving the purpose field generic ('research purposes') instead of naming the actual outputs, which is the single biggest cause of scope disputes later",
        "Filling in the interviewer's contact details from an old project instead of updating them for the new one",
        "Forgetting to date both signature lines, which matters if the interview and the signing happen on different days",
      ],
    },
    {
      h2: "What Priya did not need to include",
      body: [
        "This is a low-risk interview about a business topic, not a sensitive personal one, so the form does not need a distress protocol, a signposting-to-support clause, or a safeguarding contact. Adding those clauses to every form regardless of relevance makes participants take the risk more seriously than it warrants and lengthens a form that should stay quick to read.",
      ],
    },
    {
      h2: "Adapting this sample to your own interview",
      body: [
        "Use this filled-in example as a check against your own drafts rather than copying the wording directly — your project name, outputs, retention period and attribution choice will all differ. The value of the sample is in seeing how specific, dated and checkable good answers look, not in reusing Marcus and Priya's particular details.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is this a real interview or a fictional example?",
      a: "It is entirely fictional, created to illustrate what a well-completed form looks like in practice. Priya, Marcus and Fenwick University do not exist. Use it as a model for wording and structure, not as a source to cite.",
    },
    {
      q: "Why does the sample name a specific supervisor rather than 'the research team'?",
      a: "Naming individuals rather than teams makes the access commitment checkable. If a participant later asks who has heard their recording, a vague team reference is much harder to answer honestly than a list of two named people who were told about it at the time of consent.",
    },
    {
      q: "Could Marcus have agreed to audio recording but refused transcription?",
      a: "Yes, and that is exactly why the two permissions are separate tick boxes on the form. Some participants are comfortable being recorded but uneasy about a written transcript existing, often because a transcript is easier to search and quote from than an audio file.",
    },
    {
      q: "What would change if Marcus wanted full anonymity instead?",
      a: "The attribution box would be reworded to something like 'quotations may be used but must not identify me or my business', and the purpose and outputs sections would need review to make sure no other field — such as the café's location — makes him identifiable by implication.",
    },
    {
      q: "Why is there no payment or incentive field filled in?",
      a: "Marcus was not offered one. Leaving the field blank on a real form is ambiguous — it should either be deleted or explicitly marked 'none', which is the convention this sample follows implicitly by omitting the field entirely once it does not apply.",
    },
    {
      q: "Can I use this exact filled-in form as evidence of best practice for my ethics committee?",
      a: "You can use it as an illustration of good field-level practice, but most committees will want to see your own project's names, dates and retention periods rather than a fictional example, so treat this as a teaching aid rather than a template to submit directly.",
    },
  ],
};
