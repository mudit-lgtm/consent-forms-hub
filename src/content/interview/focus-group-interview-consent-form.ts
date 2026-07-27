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
  h1: "Focus Group Interview Consent Form",
  metaTitle: "Focus Group Consent Form Template (PDF & Word) | ConsentForms.xyz",
  metaDescription:
    "Free focus group interview consent form covering the limits of confidentiality in a group, a mutual pledge between participants, and speaker labelling in transcripts.",
  lede: [
    "A focus group is not a one-to-one interview, and its consent form has to say so plainly. Once a discussion involves several participants, the facilitator can promise confidentiality on their own behalf but cannot promise it on behalf of everyone else in the room.",
    "The template below is built around that difference. It asks participants to make a mutual pledge to each other, sets out ground rules for the session, and explains what happens to an individual's contribution if one person in the group later wants to withdraw.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why group confidentiality is different",
      body: [
        "In a one-to-one interview, only two people know what was said: the participant and the interviewer, both of whom sign a form setting out the rules. In a focus group, every participant hears everyone else's contribution. The facilitator can control what they do with the recording, but they cannot control what a participant repeats to a colleague after leaving the room.",
        "A consent form that glosses over this is misleading. It should say clearly that the facilitator will keep the discussion confidential to the extent they control it, and separately, that participants are being asked — not guaranteed — to do the same for each other.",
      ],
    },
    {
      h2: "The mutual confidentiality pledge",
      body: [
        "Rather than a single confidentiality clause aimed at the researcher, a focus group form needs a second clause aimed at the participants themselves: an agreement that whatever is said by others in the group stays in the group. This is sometimes called a mutual non-disclosure understanding, though it is a moral commitment rather than an enforceable contract.",
        "Have every participant tick this statement separately from the recording consent, so that it is unmistakably their own promise rather than something the facilitator is offering on their behalf.",
      ],
    },
    {
      h2: "Recording multiple voices",
      body: [
        "Audio recording a group is technically harder than recording a single voice, and the consent form should reflect that reality rather than pretend it is identical to a one-to-one recording.",
      ],
      list: [
        "State whether one microphone will capture the whole room or each participant will be recorded individually",
        "Note that overlapping speech may make some contributions hard to attribute precisely",
        "Confirm video recording separately from audio, since video makes every participant visually identifiable to anyone who later views the footage",
        "Explain who besides the facilitator will hear the raw recording, such as a second coder or transcriber",
      ],
    },
    {
      h2: "Identifying speakers in a transcript",
      body: [
        "Decide in advance how speakers will be labelled once the recording is transcribed, and say so on the form. Common approaches are anonymous letters (Participant A, B, C), role-based labels (Nurse 1, Manager 2), or first names only, retained in a separate key kept apart from the transcript.",
        "Whichever method you choose, tell participants that their voice itself may still be recognisable to the other people who were in the room, even if the written transcript uses a neutral label. That is a limitation of group settings that cannot be fully removed by careful labelling.",
      ],
    },
    {
      h2: "When one participant wants to withdraw",
      body: [
        "Individual withdrawal from a group recording is more complicated than withdrawal from a one-to-one interview, because the recording contains other people's contributions as well as the withdrawing participant's own. You typically cannot delete one voice from a shared audio file without affecting the rest of the session.",
        "The practical compromise, and the one reflected in the template, is to promise that a withdrawing participant's own comments will be excluded from analysis and any quotations wherever this is feasible, while being honest that the raw recording as a whole may need to be retained.",
      ],
    },
    {
      h2: "Setting ground rules before recording starts",
      body: [
        "A short set of ground rules, read aloud immediately before recording, does more to protect confidentiality than any clause on the form. Ask participants to speak one at a time, to avoid naming third parties who are not present, and to treat anything personal shared by another participant as private.",
      ],
      list: [
        "One person speaks at a time, to keep the recording usable",
        "No naming of people outside the group who have not consented",
        "Disagreement is fine; personal attacks are not",
        "What is shared in the room stays in the room",
      ],
    },
    {
      h2: "Group size and logistics on the form",
      body: [
        "Note the expected number of participants on the form itself. This is a small detail but it sets expectations correctly: a participant agreeing to a group of six is agreeing to a different level of exposure than one agreeing to a group of fourteen, and both differ from a one-to-one interview.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can a facilitator guarantee confidentiality in a focus group?",
      a: "Only partly. The facilitator can promise to keep the recording, transcript and their own notes confidential. They cannot guarantee that another participant will not repeat something said in the room. The form should separate these two promises rather than blur them into one confidentiality clause.",
    },
    {
      q: "What happens if one participant refuses to be recorded but others agree?",
      a: "In practice a focus group needs a single recording decision, since it is not possible to record some voices and not others in the same conversation. If one person declines, either run the session without recording and rely on note-taking, or invite that person to a separate one-to-one interview instead.",
    },
    {
      q: "How should I label speakers if I promised anonymity?",
      a: "Use neutral labels such as Participant A, B and C, or role-based labels agreed in advance, and keep any key linking labels to real names in a separate, restricted file. Tell participants on the form that this protects the written transcript, but their voice may still be recognisable to others who attended.",
    },
    {
      q: "Can one participant withdraw their comments from a group recording?",
      a: "Their individual comments can usually be excluded from analysis, quotations and the final report. The raw audio or video of the full session is harder to edit cleanly and may need to be retained, since removing one voice can distort or damage the rest of the recording.",
    },
    {
      q: "Should participants sign a mutual confidentiality pledge?",
      a: "Yes. It is good practice to have every participant separately agree, in writing, to keep what other people say in the group private. This is a personal undertaking between participants rather than something the researcher or facilitator can enforce, so it should be presented as its own tick box.",
    },
    {
      q: "Do ground rules need to be part of the signed form?",
      a: "The core rules — one speaker at a time, no naming outsiders, treat others' contributions as private — should appear on the form so participants have agreed to them in writing. Reading them aloud immediately before recording starts reinforces the written commitment and reminds everyone in the room.",
    },
  ],
};
