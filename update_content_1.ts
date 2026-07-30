import { writeFileSync } from 'fs';

const dissertation = `import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Dissertation Interview Consent Form",
  subtitle: "Consent form for interviews conducted as part of a masters or PhD thesis",
  fileStem: "dissertation-interview-consent-form",
  blocks: [
    { t: "h", text: "Project details" },
    { t: "field", label: "Thesis or dissertation title" },
    { t: "field", label: "Student name and programme" },
    { t: "field", label: "Supervisor name" },
    { t: "field", label: "University ethics approval reference" },

    { t: "h", text: "Purpose" },
    { t: "field", label: "Brief description of the research question" },

    { t: "h", text: "Participant statements" },
    { t: "check", text: "I have read the information sheet and understand the purpose of this study." },
    { t: "check", text: "I understand this interview is being conducted for a student thesis, supervised by the named supervisor." },
    { t: "check", text: "I understand my participation is voluntary and I may withdraw without giving a reason." },
    { t: "check", text: "I agree to the interview being audio recorded and transcribed." },
    { t: "check", text: "I agree to anonymised quotations appearing in the thesis." },
    { t: "check", text: "I agree to the thesis, including my anonymised quotations, being deposited in the university\\'s open repository." },
    { t: "check", text: "I understand my data may be retained by the university after the student has graduated." },
    { t: "check", text: "I understand a summary of the findings may be discussed at the student\\'s viva voce examination." },

    { t: "h", text: "Data protection" },
    { t: "field", label: "Who will have access to my data during and after the study" },
    { t: "field", label: "How long my data will be retained" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Student researcher signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/dissertation-interview-consent-form/",
  crumb: "Dissertation interview consent",
  siloId: "interview",
  h1: "Dissertation Interview Consent Form: Free Template for Students",
  metaTitle: "Dissertation Interview Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free interview consent form template for masters and PhD fieldwork, covering supervisor sign-off, university ethics approval, thesis repository deposit and data retention.",
  lede: [
    "A dissertation interview consent form has to account for things a general research form does not: the student conducting the interview is supervised, the ethics approval usually comes from a university committee rather than a standalone board, and the eventual output — a thesis — often ends up permanently and publicly archived in an institutional repository.",
    "This template is built for masters and PhD fieldwork specifically, including the supervisor\\'s name, the ethics approval reference, and a clear statement about what happens to participant data once the student has graduated and moved on.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Naming the supervisor on the form",
      body: [
        "Participants are agreeing to be interviewed by a student. It is reasonable for them to know who is overseeing that work academically. Naming the supervisor on the [interview consent form](/interview-consent-form/) gives participants a point of accountability beyond the student.",
        "This transparency is also typically expected by university ethics committees reviewing the application. It ensures that the [informed interview consent form](/informed-interview-consent-form/) meets the rigorous standards required for academic research involving human participants.",
      ],
    },
    {
      h2: "University ethics approval, not a standalone IRB",
      body: [
        "Most dissertation research goes through a departmental or faculty research ethics committee. While this differs from a separate institutional review board, the underlying principles are similar. Record the approval reference number on the form so it can be traced.",
        "You should use whatever wording your particular committee\\'s template requires. This varies more between universities than it does for IRB-governed studies. If you are unsure, consult our guide on [how to write an interview consent form](/how-to-write-an-interview-consent-form/) for layout tips.",
      ],
    },
    {
      h2: "Thesis deposit in an open repository",
      body: [
        "Many universities require completed theses to be deposited in an institutional or national open-access repository. This is often permanent, with no option to withdraw the copy later. This is materially different from [medical consent forms](/medical-consent-forms/) where data might be handled differently.",
        "Participants should understand this public archiving before they agree to being quoted. Unlike a journal article that might be updated or retracted, a thesis deposit forms a permanent record of the student\\'s academic work and the data collected.",
      ],
      list: [
        "Explain that the thesis is likely to be publicly accessible online indefinitely",
        "Confirm whether an embargo period is available and for how long",
        "State clearly that anonymised quotations will form part of that permanent record",
      ],
    },
    {
      h2: "Data retention after the student graduates",
      body: [
        "A student\\'s access to university systems typically ends when they graduate. However, the data they collected does not simply disappear. It is usually retained by the university under its normal research data policy, sometimes for several years.",
        "A [participant interview consent form](/participant-interview-consent-form/) should make this clear. Participants should know that the person they spoke to may no longer be the person responsible for their data, and who the university\\'s continuing point of contact will be.",
      ],
    },
    {
      h2: "Discussion at the viva",
      body: [
        "For PhD research specifically, findings may be discussed at the viva voce examination. This includes anonymised material drawn from [qualitative interview consent form](/qualitative-interview-consent-form/) sessions. The examination is conducted in front of internal and external examiners.",
        "This is a limited, professional audience rather than public disclosure. However, it is still a use of the participant\\'s material that is worth naming explicitly. It ensures the participant is fully aware of how their contributions will be evaluated.",
      ],
    },
    {
      h2: "Practical differences from a funded research project",
      body: [
        "Dissertation fieldwork is usually unfunded, single-researcher, and time-limited to the length of the degree. That changes a few practical details. There is rarely a research team to hand data to if the student is unreachable.",
        "Building in the supervisor or department as an ongoing contact matters more here than in a larger project. Ensure your form reflects these institutional realities. For a practical example, see our [interview consent form sample](/interview-consent-form-sample/) adapted for student use.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a dissertation interview need formal ethics approval?",
      a: "Almost always, yes. Universities generally require ethics approval for any research involving human participants, including undergraduate, masters and PhD dissertations, even where the study is low-risk.",
    },
    {
      q: "Why does the supervisor need to be named on the consent form?",
      a: "Naming the supervisor gives the participant a point of academic accountability beyond the student. Most university ethics committees expect this as standard practice to ensure proper oversight of student researchers.",
    },
    {
      q: "Can a participant withdraw after the thesis has been submitted?",
      a: "Generally only up to a stated deadline, such as the point of thesis submission or repository deposit. Once a thesis is deposited in an open repository, removing or altering it is often impractical.",
    },
    {
      q: "What happens to my data once the student graduates?",
      a: "Responsibility for the data usually transfers to the university under its research data retention policy. The consent form should state who that continuing point of contact is and how long the data will be kept.",
    },
    {
      q: "Will my interview be discussed at the student\\'s viva?",
      a: "For PhD research, findings drawn from interviews may be discussed with examiners at the viva voce examination. This is a private academic discussion rather than public disclosure, but it should be mentioned on the consent form.",
    },
    {
      q: "Is a masters dissertation consent form different from a PhD one?",
      a: "The core elements are the same, but PhD fieldwork more often involves a formal viva and a longer ethics review process. Adjust the viva reference and the level of ethics detail to match your specific programme\\'s requirements.",
    },
  ],
};`;

const focusGroup = `import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Focus Group Interview Consent Form",
  subtitle: "Consent to take part in a recorded group discussion",
  fileStem: "focus-group-interview-consent-form",
  blocks: [
    { t: "h", text: "Focus group details" },
    { t: "field", label: "Project or study name" },
    { t: "field", label: "Facilitator name and organisation" },
    { t: "field", label: "Contact email / telephone" },
    { t: "field", label: "Date, location and expected number of participants" },

    { t: "h", text: "Purpose of the group discussion" },
    {
      t: "p",
      text: "You are invited to take part in a group discussion with other participants. Please read the statements below carefully, since some of them concern what other people in the room will hear, not just what the facilitator records.",
    },
    { t: "field", label: "Short description of the discussion topic" },

    { t: "h", text: "Participant statements" },
    { t: "check", text: "I take part voluntarily and understand I may leave at any time." },
    { t: "check", text: "I understand the facilitator cannot guarantee what other participants will do with what I say outside this room." },
    {
      t: "check",
      text: "I agree to keep what other participants say in this group confidential and not to repeat it outside the session.",
    },
    { t: "check", text: "I agree to the discussion being audio recorded." },
    { t: "check", text: "I agree to the discussion being video recorded." },
    { t: "check", text: "I understand my voice may be identifiable to other participants in the room even if I am anonymised in the write-up." },
    { t: "check", text: "I agree to be quoted anonymously in the final report, without my name attached." },
    {
      t: "check",
      text: "I understand that if I withdraw after the session, my individual comments cannot always be removed from a group recording, though they will be excluded from analysis where possible.",
    },
    { t: "field", label: "Withdrawal deadline" },

    { t: "h", text: "Group ground rules" },
    {
      t: "p",
      text: "The following rules apply to everyone in the room and are read aloud before recording starts: speak one at a time, respect disagreement, and treat anything personal shared by another participant as confidential.",
    },
    { t: "field", label: "Any additional ground rules for this session" },

    { t: "h", text: "How your information will be handled" },
    { t: "field", label: "Who will have access to the recording" },
    { t: "field", label: "How long the material will be kept" },
    { t: "field", label: "How speakers will be labelled in the transcript (e.g. Participant A, B, C)" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Facilitator signature" },
    { t: "field", label: "Facilitator name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/focus-group-interview-consent-form/",
  crumb: "Focus group consent form",
  siloId: "interview",
  h1: "Focus Group Interview Consent Form",
  metaTitle: "Focus Group Consent Form Template (PDF & Word) | ConsentForms.xyz",
  metaDescription:
    "Free focus group interview consent form covering the limits of confidentiality in a group, a mutual pledge between participants, and speaker labelling in transcripts.",
  lede: [
    "A focus group is not a one-to-one interview, and its consent form has to say so plainly. Once a discussion involves several participants, the facilitator can promise confidentiality on their own behalf but cannot promise it on behalf of everyone else in the room.",
    "The template below is built around that difference. It asks participants to make a mutual pledge to each other, sets out ground rules for the session, and explains what happens to an individual\\'s contribution if one person in the group later wants to withdraw.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why group confidentiality is different",
      body: [
        "In a one-to-one interview, only two people know what was said. The participant and the interviewer both sign an [interview consent form](/interview-consent-form/) setting out the rules. In a focus group, every participant hears everyone else\\'s contribution.",
        "The facilitator can control what they do with the recording. However, they cannot control what a participant repeats to a colleague after leaving the room. A [recording interview consent form](/recording-interview-consent-form/) for a group must reflect this shared environment.",
      ],
    },
    {
      h2: "The mutual confidentiality pledge",
      body: [
        "A focus group form needs a clause aimed at the participants themselves. This is an agreement that whatever is said by others in the group stays in the group. This is often called a mutual non-disclosure understanding.",
        "This is a moral commitment rather than an enforceable contract. Have every participant tick this statement separately. This ensures it is unmistakably their own promise rather than something the facilitator offers on their behalf. See [how to write an interview consent form](/how-to-write-an-interview-consent-form/) for more on specific clauses.",
      ],
    },
    {
      h2: "Recording multiple voices",
      body: [
        "Audio recording a group is technically harder than recording a single voice. The consent form should reflect this reality. It is not identical to a one-to-one recording where only one microphone is used.",
        "If you are conducting this session remotely, you may need an [online interview consent form](/online-interview-consent-form/) that covers digital privacy. For in-person groups, specify the hardware used to capture the discussion and how voices are attributed.",
      ],
      list: [
        "State whether one microphone will capture the whole room or each participant will be recorded individually",
        "Note that overlapping speech may make some contributions hard to attribute precisely",
        "Confirm video recording separately from audio if applicable",
        "Explain who besides the facilitator will hear the raw recording",
      ],
    },
    {
      h2: "Identifying speakers in a transcript",
      body: [
        "Decide in advance how speakers will be labelled once the recording is transcribed. Common approaches are anonymous letters like Participant A or B. You might also use role-based labels such as Nurse 1 or Manager 2.",
        "Whichever method you choose, tell participants that their voice may still be recognisable. Other people in the room might identify them even if the written transcript uses a neutral label. This is a common risk in [qualitative interview consent form](/qualitative-interview-consent-form/) scenarios.",
      ],
    },
    {
      h2: "When one participant wants to withdraw",
      body: [
        "Individual withdrawal from a group recording is complicated. The recording contains other people\\'s contributions as well as the withdrawing participant\\'s own. You typically cannot delete one voice from a shared audio file without affecting the rest.",
        "The practical compromise is to promise that their comments will be excluded from analysis. Be honest that the raw recording as a whole may need to be retained for context. This differs from [travel consent forms](/travel-consent-forms/) where individual permissions are usually binary.",
      ],
    },
    {
      h2: "Setting ground rules before recording starts",
      body: [
        "A short set of ground rules does more to protect confidentiality than any clause. Read them aloud immediately before recording. Ask participants to speak one at a time and to avoid naming third parties who are not present.",
        "Encourage respect for disagreement and personal privacy. These rules reinforce the [informed interview consent form](/informed-interview-consent-form/) process. They transform the written agreement into a shared social contract for the duration of the session.",
      ],
      list: [
        "One person speaks at a time to keep the recording usable",
        "No naming of people outside the group who have not consented",
        "Disagreement is fine; personal attacks are not",
        "What is shared in the room stays in the room",
      ],
    },
  ],
  faqs: [
    {
      q: "Can a facilitator guarantee confidentiality in a focus group?",
      a: "Only partly. The facilitator can promise to keep the recording and transcript confidential, but they cannot guarantee that another participant will not repeat something said in the room.",
    },
    {
      q: "What happens if one participant refuses to be recorded but others agree?",
      a: "In practice, a focus group needs a single recording decision. If one person declines, either run the session without recording or invite that person to a separate interview.",
    },
    {
      q: "How should I label speakers if I promised anonymity?",
      a: "Use neutral labels such as Participant A and B. Keep any key linking labels to real names in a separate, restricted file to maintain anonymity in the final report.",
    },
    {
      q: "Can one participant withdraw their comments from a group recording?",
      a: "Their individual comments can be excluded from analysis and quotations. However, the raw audio of the full session is harder to edit and may need to be retained.",
    },
    {
      q: "Should participants sign a mutual confidentiality pledge?",
      a: "Yes. It is good practice to have every participant agree in writing to keep what others say private. This is a personal undertaking between participants.",
    },
    {
      q: "Do ground rules need to be part of the signed form?",
      a: "Yes. The core rules should appear on the form so participants agree to them in writing. Reading them aloud reinforces the written commitment.",
    },
  ],
};`;

const howToWrite = `import type { PageContent } from "@/lib/page-content";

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
        "Every form opens with who is asking and how to reach them. This is not filler. It is what lets a participant check your credentials or raise a concern later. This is a core part of an [interview consent form](/interview-consent-form/).",
        "Clearly stating your affiliation and contact information builds trust. It ensures that the [participant interview consent form](/participant-interview-consent-form/) feels professional and accountable from the very first line.",
      ],
      subs: [
        {
          h3: "Example wording",
          body: [
            "\\"This interview is being conducted by [name], on behalf of [organisation], for the purpose of [project name]. If you have questions before, during or after the interview, contact [email/phone].\\"",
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
            "\\"This interview is part of a study looking at how nurses manage overnight shift handovers. Your answers will be used to write a report for [audience].\\"",
          ],
        },
      ],
    },
    {
      h2: "Write the permission clauses as separate, tickable statements",
      body: [
        "This is the heart of the form. Each distinct thing you might do with the material needs its own line and tick box. Do not combine them into one long sentence that forces an all-or-nothing choice.",
        "For example, a [recording interview consent form](/recording-interview-consent-form/) should separate audio from video. This granularity respects the participant\\'s boundaries and allows them to consent to only the formats they feel comfortable with.",
      ],
      subs: [
        {
          h3: "Example wording",
          body: [
            "\\"I agree to the interview being audio recorded.\\"",
            "\\"I agree to direct quotations being used, attributed to my name.\\"",
            "\\"I agree to direct quotations being used anonymously only.\\"",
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
            "\\"You may withdraw your contribution at any time up to [date or event]. After this point, your contribution may already be in use and cannot be removed.\\"",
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
            "\\"Recordings will be stored on [system] and accessed only by [named roles]. They will be deleted [timeframe].\\"",
          ],
        },
      ],
    },
    {
      h2: "Close with clear signature lines",
      body: [
        "End with printed name, signature and date fields for the participant. Add a matching block for the interviewer. The interviewer\\'s signature confirms the explanation was actually delivered by a real person.",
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
      a: "First person, from the participant\\'s point of view — \\"I agree to...\\" rather than \\"the participant agrees to...\\". This makes each tick box read as their own statement.",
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
      a: "Either works as long as it is specific. A fixed date suits known schedules; an event like \\"before the manuscript is submitted\\" suits less predictable timelines.",
    },
    {
      q: "Can I reuse the same form across different interviews?",
      a: "Yes, provided the purpose and recording format are the same. If any details change, update the form rather than relying on verbal clarification.",
    },
  ],
};`;

writeFileSync('src/content/interview/dissertation-interview-consent-form.ts', dissertation);
writeFileSync('src/content/interview/focus-group-interview-consent-form.ts', focusGroup);
writeFileSync('src/content/interview/how-to-write-an-interview-consent-form.ts', howToWrite);
