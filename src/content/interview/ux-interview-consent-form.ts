import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "UX Research Interview Consent Form",
  subtitle: "Consent for usability sessions, screen recording and stakeholder readouts",
  fileStem: "ux-interview-consent-form",
  blocks: [
    { t: "h", text: "Session details" },
    { t: "field", label: "Product or study name" },
    { t: "field", label: "Researcher name and organisation" },
    { t: "field", label: "Session date and expected length" },

    { t: "h", text: "What will be captured" },
    { t: "check", text: "I agree to my voice being recorded, including my think-aloud commentary." },
    { t: "check", text: "I agree to my screen activity being recorded." },
    { t: "check", text: "I agree to my webcam video being recorded." },
    { t: "check", text: "I agree to the recording being processed by a session replay or research tool." },
    { t: "field", label: "Name of session replay / recording tool used" },

    { t: "h", text: "Observers" },
    { t: "check", text: "I understand named observers or note-takers may watch this session live." },
    { t: "field", label: "Names or roles of observers permitted to watch" },

    { t: "h", text: "Confidentiality" },
    { t: "check", text: "I understand this session relates to an unreleased product and agree not to share details I see." },
    { t: "check", text: "I agree to sign a separate non-disclosure agreement if provided." },

    { t: "h", text: "Use of clips" },
    { t: "check", text: "I agree to short anonymised clips of this session being shown in internal readouts." },
    { t: "check", text: "I agree to anonymised clips being included in stakeholder decks beyond the immediate research team." },
    { t: "check", text: "I do not agree to any clip of me being shown outside the research team." },

    { t: "h", text: "Incentive" },
    { t: "field", label: "Incentive offered and how/when it will be paid" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Researcher signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/ux-interview-consent-form/",
  crumb: "UX interview consent",
  siloId: "interview",
  h1: "UX Interview Consent Form: Templates for Usability and Product Research",
  metaTitle: "UX Interview Consent Form — Usability Research | ConsentForms.xyz",
  metaDescription:
    "Free consent form for UX and usability interviews, covering screen and voice capture, think-aloud, observers, NDAs, session replay tools and anonymised clips.",
  lede: [
    "UX research sessions raise questions a standard interview form does not cover: you are usually recording a screen as well as a voice, other people may be watching live, the product itself might be confidential, and clips of the session often end up in front of people who were never in the room.",
    "This page is written specifically for product and usability research. Download the template below, then use the sections beneath it to tailor the observer list, NDA wording and clip permissions to your study.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Screen capture plus voice is two things, not one",
      body: [
        "A usability session typically records the participant's screen and their spoken commentary at the same time. Treat these as separate permissions on the form. Someone might be comfortable narrating their thoughts but uneasy about their full screen — including open tabs, personal bookmarks or notifications — being captured on video.",
        "If the webcam is also recording the participant's face, give that its own tick box too. Many usability studies only need screen and audio, and adding a facial recording that nobody asked for is an easy way to make a participant uncomfortable for no research benefit.",
      ],
    },
    {
      h2: "Think-aloud commentary is still recorded speech",
      body: [
        "The think-aloud method asks participants to narrate their thoughts as they use a product. It can feel informal, almost like muttering to yourself, but it is being recorded and analysed in exactly the same way as a formal answer to a question. Explain this plainly: their running commentary, including frustrated asides, will be part of the research record and may be quoted, even if it does not feel like a considered statement at the time.",
      ],
    },
    {
      h2: "Confidential products and how an NDA interacts with consent",
      body: [
        "Testing an unreleased feature usually means the participant sees something confidential. A non-disclosure agreement and a consent form do different jobs and should not be merged into one document: the NDA restricts what the participant may say about the product afterwards, while the consent form governs what you may do with their recording. Present both, and make clear that agreeing to be recorded does not automatically satisfy the confidentiality commitment, and vice versa.",
      ],
    },
    {
      h2: "Observers and note-takers watching live",
      body: [
        "It is common practice for product managers, designers or engineers to observe a usability session as it happens, sometimes from another room or via a shared video link. Participants are entitled to know that people beyond the interviewer are watching in real time, and roughly who those people are.",
      ],
      list: [
        "Name the roles, not just headcounts — for example, 'the lead designer and two engineers from the feature team'",
        "State whether observers can see the participant's face as well as their screen",
        "Confirm whether observers can ask follow-up questions or are watching silently",
      ],
    },
    {
      h2: "Session replay tools",
      body: [
        "Many teams route recordings through a dedicated session replay or research repository tool rather than storing raw files themselves. Name the tool on the consent form, because the participant's data is now also subject to that vendor's own storage and retention practices, not just yours. If the tool auto-generates highlights, tags or transcripts, mention that too.",
      ],
    },
    {
      h2: "Anonymised clips in readouts and stakeholder decks",
      body: [
        "Short clips are one of the most persuasive things a research team can show, and also the easiest permission to overreach on. Separate three levels clearly: clips shown only within the immediate research team, clips shown in internal readouts to a wider but still internal audience, and clips included in decks that might travel further, such as leadership presentations or external partner meetings.",
        "'Anonymised' for a video clip usually means blurring the face and removing any on-screen identifying detail, not simply omitting the participant's name while their voice and appearance remain in the clip. Be specific about what anonymisation actually involves before you promise it.",
      ],
    },
    {
      h2: "Incentives and payment",
      body: [
        "State the incentive clearly on the form — amount, voucher type, or product credit — along with when and how it will be paid. Confirm that payment does not depend on the participant answering every question or agreeing to every permission on the form; withdrawing partway through, or declining a particular tick box, should not put the incentive at risk. Making that explicit protects the voluntariness of the whole session.",
      ],
    },
  ],
  faqs: [
    {
      q: "Should screen recording and voice recording be separate consent items?",
      a: "Yes. A participant can be comfortable narrating their thoughts while using a product but less comfortable having their entire screen, including other open tabs or personal content, captured on video. Separate tick boxes let them agree to one without the other, rather than forcing an all-or-nothing decision.",
    },
    {
      q: "Does signing an NDA also cover recording consent?",
      a: "No. An NDA restricts what the participant can say about a confidential product afterwards. A consent form governs what you may record and do with their session. They serve different purposes and should be presented as two separate documents, even if signed at the same sitting.",
    },
    {
      q: "Do I need to tell participants that people are watching the session live?",
      a: "Yes. Name the observers by role, note whether they can see the participant's face as well as their screen, and say whether they are silent or may ask questions. Participants should never discover after the fact that more people were present than they were told about.",
    },
    {
      q: "What counts as an anonymised clip?",
      a: "A genuinely anonymised clip has the participant's face blurred and any on-screen identifying detail removed, not just their name omitted from a caption. If a clip still shows a recognisable face or voice, it is not anonymised, and you should get separate, explicit permission before including it in any deck.",
    },
    {
      q: "Can I use clips from a session replay tool in a stakeholder deck?",
      a: "Only if the participant agreed to that specific use. Agreeing to be recorded for internal research review is not the same as agreeing to appear in a deck shown to leadership or external partners. Offer these as separate tick boxes and respect whichever level the participant selects.",
    },
    {
      q: "Does the incentive depend on completing the whole session?",
      a: "It should not. State on the form that the incentive is paid regardless of whether the participant withdraws partway through or declines a specific permission, such as facial recording. Tying payment to full completion undermines the voluntary nature of the consent you are asking for.",
    },
  ],
};
