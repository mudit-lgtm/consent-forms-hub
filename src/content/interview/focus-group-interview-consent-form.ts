import type { PageContent } from "@/lib/page-content";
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
  h1: "Interviewee Consent Form for Focus Group Discussions",
  metaTitle: "Interviewee Consent Form for Focus Groups | ConsentForms.xyz",
  metaDescription:
    "Free focus group interviewee consent form covering the limits of confidentiality in a group, a mutual pledge between participants, and speaker labelling in transcripts.",
  primaryKeyword: "interviewee consent form",
  imageAlt: "Interviewee consent form signed before joining a recorded focus group discussion",
  hreflang: true,
  lede: [
    "A focus group is not a one-to-one interview, and the interviewee consent form has to say so plainly. Once a discussion involves several participants, the facilitator can promise confidentiality on their own behalf but not on behalf of everyone else in the room.",
    "The template below is built around that difference. It asks participants to make a mutual pledge to each other, sets out ground rules for the session, and explains what happens to an individual\'s contribution if one person in the group later wants to withdraw.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why an interviewee consent form for a group is different",
      body: [
        "In a one-to-one interview, only two people know what was said. The participant and the interviewer both sign an [interview consent form](/interview-consent-form/) setting out the rules. In a focus group, every participant hears everyone else\'s contribution.",
        "The facilitator can control what they do with the recording. However, they cannot control what a participant repeats to a colleague after leaving the room. A [recording interview consent form](/recording-interview-consent-form/) or [participant consent form](/interview-consent-form-template/) for a group must reflect this shared environment.",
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
        "If you are conducting this session remotely, you may need an [online interview consent form](/recording-interview-consent-form/) that covers digital privacy. For in-person groups, specify the hardware used to capture the discussion and how voices are attributed.",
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
        "Whichever method you choose, tell participants that their voice may still be recognisable. Other people in the room might identify them even if the written transcript uses a neutral label. This is a common risk in [qualitative interview consent form](/interview-consent-form-for-research/) scenarios.",
      ],
    },
    {
      h2: "When one participant wants to withdraw",
      body: [
        "Individual withdrawal from a group recording is complicated. The recording contains other people\'s contributions as well as the withdrawing participant\'s own. You typically cannot delete one voice from a shared audio file without affecting the rest.",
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
};