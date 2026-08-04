import type { PageContent } from "@/lib/page-content";
import { interviewTemplate } from "./pillar";

export const content: PageContent = {
  path: "/how-to-write-an-interview-consent-form/",
  crumb: "How to write an interview consent form",
  siloId: "interview",
  h1: "How to Write an Interview Consent Form",
  metaTitle: "How to Write an Interview Consent Form | ConsentForms.xyz",
  metaDescription:
    "How to write an interview consent form: a clause-by-clause walkthrough with example wording, layout advice and notes on version control.",
  primaryKeyword: "how to write an interview consent form",
  imageAlt: "Step-by-step guide on how to write an interview consent form",
  hreflang: true,
  lede: [
    "Learning how to write an interview consent form is mostly a question of order and precision: say who is asking, what they want to do, what the participant can refuse, and how to prove it happened. This guide walks through each clause in order, with example wording you can adapt.",
    "It assumes you are building your own form rather than using a ready-made template, perhaps because your project has unusual requirements. If a standard template will do, our other pages cover research, journalism, podcasts and other specific contexts.",
  ],
  templates: [interviewTemplate],
  sections: [
    {
      h2: "How to write an interview consent form: start with the identification block",
      body: [
        "Every form opens with who is asking and how to reach them. This is not filler. It is what lets a participant check your credentials or raise a concern later. This is a core part of an [interview consent form](/interview-consent-form/).",
        "Clearly stating your affiliation and contact information builds trust. It ensures that the [participant interview consent form](/participant-interview-consent-form/) feels professional and accountable from the very first line.",
      ],
      subs: [
        {
          h3: "Example wording",
          body: [
            "\"This interview is being conducted by [name], on behalf of [organisation], for the purpose of [project name]. If you have questions before, during or after the interview, contact [email/phone].\"",
          ],
        },
        {
          h3: "What to avoid",
          list: [
            "Listing only an organisation name with no named individual",
            "Burying contact details at the end of the form instead of the top",
          ],
          body: [],
        },
      ],
    },
    {
      h2: "State the purpose in one plain sentence",
      body: [
        "Participants should understand why they are being asked to talk to you. Avoid academic or corporate jargon even if the rest of your documentation uses it. Use simple language that a layperson can easily grasp.",
        "A clear purpose statement is essential for [informed interview consent form](/informed-interview-consent-form/) compliance. It allows the participant to make an educated decision about their involvement in your project.",
      ],
      subs: [
        {
          h3: "Example wording",
          body: [
            "\"This interview is part of a study looking at how nurses manage overnight shift handovers. Your answers will be used to write a report for [audience].\"",
          ],
        },
      ],
    },
    {
      h2: "Write the permission clauses as separate, tickable statements",
      body: [
        "This is the heart of the form. Each distinct thing you might do with the material needs its own line and tick box. Do not combine them into one long sentence that forces an all-or-nothing choice.",
        "For example, a [recording interview consent form](/recording-interview-consent-form/) should separate audio from video. This granularity respects the participant\'s boundaries and allows them to consent to only the formats they feel comfortable with.",
      ],
      subs: [
        {
          h3: "Example wording",
          body: [
            "\"I agree to the interview being audio recorded.\"",
            "\"I agree to direct quotations being used, attributed to my name.\"",
            "\"I agree to direct quotations being used anonymously only.\"",
          ],
        },
        {
          h3: "Why granularity matters",
          body: [
            "A participant might accept recording but refuse attribution. Or they might accept a written quote but refuse video. Splitting the clauses lets them say yes to some things and no to others.",
          ],
        },
      ],
    },
    {
      h2: "Cover withdrawal with a specific deadline",
      body: [
        "Vague withdrawal language causes many disputes. State a concrete point after which withdrawal is no longer practically possible. This is more honest than a promise you cannot keep once material is published.",
        "Unlike [medical consent forms](/medical-consent-forms/) where withdrawal might have different implications, interview data often becomes part of a fixed publication. Setting a clear date protects both the researcher and the participant.",
      ],
      subs: [
        {
          h3: "Example wording",
          body: [
            "\"You may withdraw your contribution at any time up to [date or event]. After this point, your contribution may already be in use and cannot be removed.\"",
          ],
        },
      ],
    },
    {
      h2: "Explain storage and access honestly",
      body: [
        "Write down where the recording will be kept and who can open it. If you do not yet know these details precisely, decide before you send the form. Participants have a right to know how their data is secured.",
        "Whether you are using a [qualitative interview consent form](/qualitative-interview-consent-form/) or a simpler version, data safety is paramount. Specify the retention period and the destruction method to be used.",
      ],
      subs: [
        {
          h3: "Example wording",
          body: [
            "\"Recordings will be stored on [system] and accessed only by [named roles]. They will be deleted [timeframe].\"",
          ],
        },
      ],
    },
    {
      h2: "Close with clear signature lines",
      body: [
        "End with printed name, signature and date fields for the participant. Add a matching block for the interviewer. The interviewer\'s signature confirms the explanation was actually delivered by a real person.",
        "This step finalized the agreement. It provides a legal and ethical record that both parties understood the terms. Ensure the date is clearly marked to establish when the consent was granted.",
      ],
    },
    {
      h2: "Readability, layout and length",
      body: [
        "Aim for language a reasonably literate adult can read once and understand. Avoid nested sub-clauses and passive constructions. Use 'I understand that' instead of 'it is understood that' for clarity.",
        "Keep the form to one or two sides of A4. Long forms are read less carefully. A concise document ensures that the participant actually absorbs the information before signing.",
      ],
      list: [
        "Short sentences, one idea per tick box",
        "Headings that match the conversation: purpose, permissions, storage, signatures",
        "Enough white space that fields are easy to find and fill in by hand",
      ],
    },
  ],
  faqs: [
    {
      q: "How long should an interview consent form be?",
      a: "One page is ideal, two at most. Length should scale with genuine complexity, such as multiple recording formats, rather than a desire to sound thorough.",
    },
    {
      q: "Should I write the form in the first person or third person?",
      a: "First person, from the participant\'s point of view — \"I agree to...\" rather than \"the participant agrees to...\". This makes each tick box read as their own statement.",
    },
    {
      q: "What reading level should the form target?",
      a: "Write for a general adult reader. Avoid nested clauses and jargon specific to your field, even if your other project documents use that language freely.",
    },
    {
      q: "How do I test whether my form is actually clear?",
      a: "Give the draft to a colleague who was not involved in writing it. Ask them to explain what they think each section means in their own words.",
    },
    {
      q: "Do I need to version-control a consent form?",
      a: "Yes. Label each revision with a version number and date. If a question arises later, you need the exact wording the participant signed.",
    },
    {
      q: "Should the withdrawal clause have a fixed date or an event?",
      a: "Either works as long as it is specific. A fixed date suits known schedules; an event like \"before the manuscript is submitted\" suits less predictable timelines.",
    },
    {
      q: "Can I reuse the same form across different interviews?",
      a: "Yes, provided the purpose and recording format are the same. If any details change, update the form rather than relying on verbal clarification.",
    },
  ],
};