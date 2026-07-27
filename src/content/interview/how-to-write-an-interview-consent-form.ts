import type { PageContent } from "@/lib/page-content";

export const content: PageContent = {
  path: "/how-to-write-an-interview-consent-form/",
  crumb: "How to write an interview consent form",
  siloId: "interview",
  h1: "How to Write an Interview Consent Form",
  metaTitle: "How to Write an Interview Consent Form | ConsentForms.xyz",
  metaDescription:
    "A clause-by-clause walkthrough for writing your own interview consent form, with example wording, layout advice, a pre-flight checklist and notes on version control.",
  lede: [
    "Writing a consent form from scratch is mostly a question of order and precision: say who is asking, what they want to do, what the participant can refuse, and how to prove all of that happened. This guide walks through each clause in the order it should appear, with short example wording you can adapt directly.",
    "It assumes you are building your own form rather than using a ready-made template, perhaps because your project has unusual requirements. If a standard template will do, our other pages cover research, journalism, podcasts and other specific contexts.",
  ],
  sections: [
    {
      h2: "Start with the identification block",
      body: [
        "Every form opens with who is asking and how to reach them. This is not filler — it is what lets a participant check your credentials or raise a concern later.",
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
        "Participants should be able to read the purpose statement once and understand why they are being asked to talk to you. Avoid academic or corporate jargon here even if the rest of your project documentation uses it.",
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
        "This is the heart of the form. Each distinct thing you might do with the material — record audio, record video, quote by name, quote anonymously, use in a specific publication — needs its own line and its own tick box, not one combined sentence.",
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
            "A participant might accept recording but refuse attribution, or accept a written quote but refuse video. Splitting the clauses lets them say yes to some things and no to others without withdrawing from the interview altogether.",
          ],
        },
      ],
    },
    {
      h2: "Cover withdrawal with a specific deadline",
      body: [
        "Vague withdrawal language causes more disputes than almost any other clause. State a concrete point after which withdrawal is no longer practically possible, rather than an open-ended promise you cannot keep once material is published.",
      ],
      subs: [
        {
          h3: "Example wording",
          body: [
            "\"You may withdraw your contribution at any time up to [date or event, e.g. two weeks after the interview / before the article is submitted for editing]. After this point, your contribution may already be in use and cannot be removed.\"",
          ],
        },
      ],
    },
    {
      h2: "Explain storage and access honestly",
      body: [
        "Write down where the recording will actually be kept, who can open it, and when it will be deleted. If you do not yet know these details precisely, decide before you send the form rather than leaving this section approximate.",
      ],
      subs: [
        {
          h3: "Example wording",
          body: [
            "\"Recordings will be stored on [system] and accessed only by [named roles]. They will be deleted [timeframe, e.g. three years after publication].\"",
          ],
        },
      ],
    },
    {
      h2: "Close with clear signature lines",
      body: [
        "End with printed name, signature and date fields for the participant, and a matching block for the interviewer. The interviewer's own signature is often skipped, but it is what confirms the explanation was actually delivered by a real, identifiable person rather than assumed.",
      ],
    },
    {
      h2: "Readability, layout and length",
      body: [
        "Aim for language a reasonably literate adult can read once and understand, roughly the reading level of a tabloid newspaper rather than a legal contract. Avoid nested sub-clauses and passive constructions such as 'it is understood that'; write 'I understand that' instead.",
        "Keep the form to one or two sides of A4. A three-page consent form for a twenty-minute interview signals that something has gone wrong with the drafting, and long forms are read less carefully, not more.",
      ],
      list: [
        "Short sentences, one idea per tick box",
        "Headings that match the order of the conversation: purpose, permissions, storage, signatures",
        "Enough white space that fields are easy to find and fill in by hand",
      ],
    },
    {
      h2: "Test the form on a colleague before you use it",
      body: [
        "Hand the draft to someone unfamiliar with the project and ask them to explain back to you, in their own words, what they think they would be agreeing to. Gaps between what you meant and what they understood are exactly the gaps a real participant would fall into.",
        "This single step catches more problems than any amount of internal review, because the person reviewing it already knows the project too well to notice ambiguity.",
      ],
    },
    {
      h2: "Pre-flight checklist and version control",
      body: [
        "Before printing or sending the form, run through a short checklist, and once it is finalised, treat it like any other controlled document.",
      ],
      list: [
        "Named contact and organisation appear at the top",
        "Purpose is stated in one plain sentence",
        "Every permission has its own tick box",
        "Withdrawal deadline is specific, not open-ended",
        "Storage, access and deletion are described accurately",
        "Both participant and interviewer have signature lines",
        "A colleague has read it and understood it correctly",
      ],
      after: [
        "Date and version-number the form itself (for example, 'v1.2 — March 2024') in a footer, and keep old versions on file. If a dispute arises months later, you need to know precisely which wording a given participant actually signed, not just the current version on your computer.",
      ],
    },
  ],
  faqs: [
    {
      q: "How long should an interview consent form be?",
      a: "One page is ideal, two at most. Length should scale with genuine complexity, such as multiple recording formats or several publication channels, not with a desire to sound thorough. A long form is read less carefully, which defeats the purpose of asking for informed consent.",
    },
    {
      q: "Should I write the form in the first person or third person?",
      a: "First person, from the participant's point of view — \"I agree to...\" rather than \"the participant agrees to...\". This makes each tick box read as the participant's own statement rather than a description written about them, which is both clearer and more accurate.",
    },
    {
      q: "What reading level should the form target?",
      a: "Write for a general adult reader, roughly the level of a mainstream newspaper rather than an academic paper or legal contract. Avoid nested clauses, passive voice and jargon specific to your field, even if your other project documents use that language freely.",
    },
    {
      q: "How do I test whether my form is actually clear?",
      a: "Give the draft to a colleague who was not involved in writing it and ask them to explain, unprompted, what they think each section means. Any mismatch between their explanation and your intention is a wording problem worth fixing before a real participant sees the form.",
    },
    {
      q: "Do I need to version-control a consent form?",
      a: "Yes, once it is in active use. Label each revision with a version number and date, and keep superseded versions on file. If a question arises later about what a specific participant agreed to, you need the exact wording they signed, not just your current draft.",
    },
    {
      q: "Should the withdrawal clause have a fixed date or an event?",
      a: "Either works, as long as it is specific. A fixed date suits interviews with a known publication schedule; an event such as 'before the manuscript is submitted' suits projects with a less predictable timeline. What matters is that the participant can tell, without asking you, whether withdrawal is still possible.",
    },
    {
      q: "Can I reuse the same form across different interviews?",
      a: "Yes, provided the purpose, recording format and intended use are genuinely the same each time. If any of those details change between interviews, update the form rather than relying on verbal clarification, since the written form is what you can point to later.",
    },
  ],
};
