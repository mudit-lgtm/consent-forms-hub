import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Interview Consent Form Template",
  subtitle: "A blank master template built for editing before you print or send it out",
  fileStem: "interview-consent-form-template",
  blocks: [
    { t: "h", text: "Project details — replace before use" },
    { t: "field", label: "Project or publication name" },
    { t: "field", label: "Version number and date" },
    { t: "field", label: "Interviewer name and organisation" },
    { t: "field", label: "Contact email / telephone" },

    { t: "h", text: "Purpose (edit this section for your project)" },
    {
      t: "p",
      text: "You are being invited to take part in an interview. Please read this form, ask any questions, and tick the boxes that describe what you agree to.",
    },
    { t: "field", label: "One or two sentences describing the purpose" },

    { t: "h", text: "Core permissions — keep unless irrelevant" },
    { t: "check", text: "I understand the purpose of this interview and have had the chance to ask questions." },
    { t: "check", text: "I take part voluntarily and may stop at any time without giving a reason." },
    { t: "check", text: "I may decline to answer any question." },

    { t: "h", text: "Recording permissions — delete rows you do not need" },
    { t: "check", text: "I agree to the interview being audio recorded." },
    { t: "check", text: "I agree to the interview being video recorded." },
    { t: "check", text: "I agree to the recording being transcribed." },

    { t: "h", text: "Attribution permissions — delete rows you do not need" },
    { t: "check", text: "I agree to direct quotations being attributed to my name." },
    { t: "check", text: "I agree to direct quotations being used anonymously only." },

    { t: "h", text: "Optional clauses — add only if relevant" },
    { t: "field", label: "Payment or incentive, if any" },
    { t: "field", label: "Translator or interpreter used, if any" },
    { t: "field", label: "Parent/guardian name, if participant is a minor" },

    { t: "h", text: "Storage and withdrawal" },
    { t: "field", label: "Who will have access to the material" },
    { t: "field", label: "How long the material will be kept" },
    { t: "field", label: "Withdrawal deadline" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Interviewer signature" },
    { t: "field", label: "Interviewer name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/interview-consent-form-template/",
  crumb: "Template",
  siloId: "interview",
  h1: "Consent Form Template for Research: Blank, Editable Interview Form",
  metaTitle: "Consent Form Template for Research (Editable)",
  metaDescription:
    "Download a blank, editable consent form template for research interviews in PDF and Word, with a filled-in example and guidance on what to customise.",
  primaryKeyword: "consent form template for research",
  imageAlt: "Blank consent form template for research ready to customise before an interview",
  hreflang: true,
  lede: [
    "This consent form template for research is a master document, not a finished form. It has more clauses than most interviews need, so you delete rows rather than writing new ones from scratch, keeping the process quick.",
    "Below the download you will find guidance on which sections to keep, which to cut, how to format the same template differently for print and for digital sign-off, and how to manage versions once more than one person on your team is using it.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why a research consent form template beats a blank page",
      body: [
        "Every defensible [interview consent form](/interview-consent-form/) contains the same handful of elements. You must define who is asking and what recording will happen. You also need to explain what happens to the material and how someone withdraws.",
        "Writing that from scratch each time invites you to forget one of them. Usually, this is the withdrawal deadline or the storage period. Using a template ensures all elements are present and grouped under clear headings.",
        "Your editing job becomes subtraction and light rewriting rather than composition. This is much faster than starting from nothing, and it works just as well as a starting point for a general [research consent form](/interview-consent-form-for-research/) or a participant consent form.",
      ],
    },
    {
      h2: "What to customise every time",
      list: [
        "The project or publication name and the one-line purpose statement — never leave placeholder wording",
        "The interviewer's name, organisation and contact details for this specific project",
        "The withdrawal deadline, which should be a real date or a real trigger event",
        "The storage duration and who has access, matched to your actual data policy",
        "The version number and date in the header, updated each time you change wording",
      ],
    },
    {
      h2: "What you can safely delete",
      body: [
        "Most interviews do not need every clause in the master template. Deleting rows that do not apply makes the form shorter. It also removes any ambiguity about permissions you never intended to ask for.",
        "If you find this template too long, you can trim it down for low-risk projects, keeping only the purpose, voluntary-participation and signature clauses. Trimming the master is usually the safest approach for most users.",
      ],
      list: [
        "Video recording permission, if you are only ever recording audio",
        "Transcription permission, if you will not produce a written transcript",
        "The payment/incentive field, if no incentive is offered",
        "The translator field, if the interview is conducted directly in a shared language",
        "The parent/guardian block, for projects that only ever involve adult participants",
      ],
      after: [
        "Do not delete the core permissions block. This includes voluntary participation, the right to skip questions, and the right to stop. These lines cost nothing and remove almost all later disputes.",
      ],
    },
    {
      h2: "Formatting for print versus digital sign-off",
      subs: [
        {
          h3: "Printed forms",
          body: [
            "Keep signature lines wide enough for a pen signature. Leave the date field separate rather than combined with the name line. Print on a single sheet where possible.",
            "A form that runs to a second page is risky. It is more likely to be left unsigned on the back page. Keeping it compact is essential for high completion rates.",
          ],
        },
        {
          h3: "Digital sign-off",
          body: [
            "You may be collecting consent through an e-signature platform. Convert each tick box into its own required field rather than a single checkbox. This ensures [informed consent](/interview-consent-form-for-research/) is captured properly.",
            "Make sure the participant receives a copy of what they agreed to. This should not just be a confirmation email. It must include the full text of their agreements.",
          ],
        },
      ],
    },
    {
      h2: "Versioning the template across a team",
      body: [
        "Small local edits accumulate quickly when many interviewers use the same base. Someone ends up interviewing on an out-of-date version. Keep a single master copy in a shared location.",
        "Name each exported version with a date suffix. Record what changed between versions in a short changelog. This is more reliable than relying on memory — see the [interview consent form guide](/interview-consent-form/) for what each clause is for.",
      ],
      list: [
        "Store the master as an editable file, not a scanned or flattened PDF",
        "Name exports clearly, for example interview-consent-v3-2024-06.docx",
        "Note who approved each version, especially where a committee has signed it off",
        "Retire old versions from shared drives so interviewers cannot accidentally reuse them",
      ],
    },
    {
      h2: "Adjusting the template for different research contexts",
      body: [
        "The same base structure works for a one-off interview and a multi-year study. However, the emphasis shifts significantly. A single interview needs a tight purpose statement and a firm withdrawal date.",
        "A longitudinal study needs a note about how consent will be revisited. Permissions agreed at the first meeting should not be assumed to cover interviews years later. The [interview consent form guide](/interview-consent-form/) explains these distinctions in more depth.",
      ],
    },
    {
      h2: "Common template-editing mistakes",
      list: [
        "Leaving bracketed placeholder text such as [insert project name] in a signed form",
        "Changing the wording of a permission box without changing the actual request",
        "Deleting the interviewer signature line — it fixes accountability on a named person",
        "Forgetting to update the retention period after switching data storage providers",
      ],
    },
    {
      h2: "Why the purpose line is written that way",
      body: [
        "Notice the purpose field names both outputs: the article and the report. If Priya uses the interview in a conference talk not mentioned, she has gone beyond the agreement.",
        "Naming every output at the time of consent avoids problems. It gives Marcus a real basis for deciding whether to take part. If you are drafting your own, check [how to write an interview consent form](/interview-consent-form/).",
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
  ],
  faqs: [
    {
      q: "Should I edit the PDF or the Word version of the template?",
      a: "Edit the Word version. PDFs are for distribution once wording is final. Editing text directly in a PDF is fiddly and easy to get wrong.",
    },
    {
      q: "How much can I change before it stops being a valid consent form?",
      a: "What matters is that the final version covers purpose, recording, use, storage and withdrawal in plain language. You can change tone freely.",
    },
    {
      q: "Do I need a lawyer or ethics reviewer to approve my edited template?",
      a: "For low-risk interviews, no. For funded research or sensitive topics, get the edited version reviewed before use to ensure institutional compliance.",
    },
    {
      q: "Can I reuse one edited template across several different projects?",
      a: "Only if the purpose and storage are identical. It is safer to treat each project as needing its own version with specific details.",
    },
    {
      q: "What file format should the final signed form be kept in?",
      a: "Keep a PDF of the signed form. It cannot be edited after the fact and preserves exactly what the participant agreed to.",
    },
    {
      q: "Is it acceptable to shorten the template to one page?",
      a: "Yes, provided you have not removed essential clauses. Shorter forms can improve participation in low-risk studies.",
    },
  ],
};
