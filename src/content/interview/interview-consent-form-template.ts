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
  h1: "Interview Consent Form Template: Blank, Editable and Ready to Adapt",
  metaTitle: "Interview Consent Form Template (Editable) | ConsentForms.xyz",
  metaDescription:
    "Download a blank, adaptable interview consent form template in PDF and Word, with guidance on what to customise, what to delete, and how to version it across a team.",
  lede: [
    "This is a master template, not a finished form. It is deliberately built with more clauses than most interviews need, so that you can delete rows rather than write new ones from scratch. Treat it as a starting document you will edit once per project, not a form you fill in as it stands.",
    "Below the download you will find guidance on which sections to keep, which to cut, how to format the same template differently for print and for digital sign-off, and how to manage versions once more than one person on your team is using it.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why start from a template rather than a blank page",
      body: [
        "Every defensible consent form contains the same handful of elements: who is asking, what for, what recording will happen, what happens to the material, and how someone withdraws. Writing that from scratch each time invites you to forget one of them, usually the withdrawal deadline or the storage period. A template with all the elements already present, grouped under clear headings, means your editing job is subtraction and light rewriting rather than composition.",
        "The template on this page is grouped in blocks — project details, purpose, core permissions, recording permissions, attribution permissions, optional clauses, storage, signatures — precisely so you can decide block by block whether it applies to your interview.",
      ],
    },
    {
      h2: "What to customise every time",
      list: [
        "The project or publication name and the one-line purpose statement — never leave the placeholder wording in a form you send out",
        "The interviewer's name, organisation and contact details for this specific project, not a previous one",
        "The withdrawal deadline, which should be a real date or a real trigger event, not a copied-over guess",
        "The storage duration and who has access, matched to your actual data policy rather than the template's example wording",
        "The version number and date in the header, updated each time you change the wording",
      ],
    },
    {
      h2: "What you can safely delete",
      body: [
        "Most interviews do not need every clause in the master template. Deleting rows that do not apply makes the form shorter and easier to read, and it removes any ambiguity about permissions you never intended to ask for.",
      ],
      list: [
        "Video recording permission, if you are only ever recording audio",
        "Transcription permission, if you will not produce a written transcript",
        "The payment/incentive field, if no incentive is offered",
        "The translator field, if the interview is conducted directly in a shared language",
        "The parent/guardian block, for projects that only ever involve adult participants",
      ],
      after: [
        "Do not delete the core permissions block — voluntary participation, the right to skip questions, and the right to stop — even for low-risk interviews. These three lines cost nothing and remove almost all later disputes about pressure or discomfort.",
      ],
    },
    {
      h2: "Formatting for print versus digital sign-off",
      subs: [
        {
          h3: "Printed forms",
          body: [
            "Keep signature lines wide enough for a pen signature and leave the date field separate rather than combined with the name line. Print on a single sheet where possible; a form that runs to a second page is more likely to be left unsigned on the back page.",
          ],
        },
        {
          h3: "Digital sign-off",
          body: [
            "If you are collecting consent through a form tool or e-signature platform, convert each tick box into its own required field rather than a single combined checkbox, and make sure the participant receives a copy of what they agreed to, not just a confirmation email.",
          ],
        },
      ],
    },
    {
      h2: "Versioning the template across a team",
      body: [
        "Once more than one interviewer is using the same base template, small local edits accumulate quickly and someone ends up interviewing on an out-of-date version. Keep a single master copy in a shared location, name each exported version with a date suffix, and record what changed between versions in a short changelog rather than relying on memory.",
      ],
      list: [
        "Store the master as an editable file, not a scanned or flattened PDF",
        "Name exports clearly, for example interview-consent-v3-2024-06.docx",
        "Note who approved each version, especially where an ethics committee or legal reviewer has signed it off",
        "Retire old versions from shared drives so interviewers cannot accidentally reuse them",
      ],
    },
    {
      h2: "Adjusting the template for different research contexts",
      body: [
        "The same base structure works for a one-off journalism interview and a multi-year longitudinal study, but the emphasis shifts. A single interview needs a tight purpose statement and a firm withdrawal date. A longitudinal study needs a note about how consent will be revisited at each wave, since permissions agreed at the first meeting should not be assumed to cover interviews years later.",
      ],
    },
    {
      h2: "Common template-editing mistakes",
      list: [
        "Leaving bracketed placeholder text such as [insert project name] in a form that gets signed",
        "Changing the wording of a permission box without changing what it actually asks for, so the tick no longer matches the text",
        "Deleting the interviewer signature line because it feels redundant — it is not, since it fixes accountability on a specific named person",
        "Forgetting to update the retention period after switching data storage providers",
      ],
    },
  ],
  faqs: [
    {
      q: "Should I edit the PDF or the Word version of the template?",
      a: "Edit the Word version. PDFs are meant for distribution once the wording is final; editing text directly in a PDF is fiddly and easy to get wrong. Make your changes in Word, proofread the result, then export a clean PDF for signing or printing.",
    },
    {
      q: "How much can I change before it stops being a valid consent form?",
      a: "There is no fixed limit — what matters is that the final version still covers purpose, voluntariness, recording, use, storage and withdrawal in plain language. As long as those elements survive your edits, you can restructure headings, reorder sections or change the tone freely.",
    },
    {
      q: "Do I need a lawyer or ethics reviewer to approve my edited template?",
      a: "For low-risk interviews, no. For anything going through an institutional ethics process, funded research, or interviews involving sensitive topics or vulnerable participants, get the edited version reviewed before it is used, since committees often have their own required wording.",
    },
    {
      q: "Can I reuse one edited template across several different projects?",
      a: "Only if the purpose, recording arrangements and storage details are genuinely identical, which is rare. It is safer to treat each project as needing its own version, even if that version is 90% the same as the last one, so the project name and purpose statement are never mismatched.",
    },
    {
      q: "What file format should the final signed form be kept in?",
      a: "Keep a PDF of the signed form, since it cannot be edited after the fact and preserves exactly what the participant agreed to. Keep the editable master separately so future projects can start from a clean, unsigned version.",
    },
    {
      q: "Is it acceptable to shorten the template to one page?",
      a: "Yes, provided you have not simply removed clauses you did not want to think about. See the simple one-page version linked from this site if your interviews are consistently low-risk and you want a shorter starting point rather than trimming this one every time.",
    },
  ],
};
