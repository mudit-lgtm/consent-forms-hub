import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Online Interview Consent Form",
  subtitle: "Consent for interviews conducted over Zoom, Teams, Meet or similar",
  fileStem: "online-interview-consent-form",
  blocks: [
    { t: "h", text: "Call details" },
    { t: "field", label: "Video platform used (Zoom, Teams, Meet, etc.)" },
    { t: "field", label: "Host name and organisation" },
    { t: "field", label: "Date and scheduled length of call" },

    { t: "h", text: "Recording of the call" },
    { t: "check", text: "I understand the platform will show an on-screen notice when recording starts." },
    { t: "check", text: "I agree to the call being recorded to the cloud." },
    { t: "check", text: "I agree to the call being recorded locally to the host's device only." },
    { t: "check", text: "I agree to the automatic chat log being kept as part of the record." },
    { t: "check", text: "I agree to the platform's auto-transcript being used as a record of the conversation." },

    { t: "h", text: "Screen sharing" },
    { t: "check", text: "I understand any screen I share during the call may be included in the recording." },

    { t: "h", text: "Data transfer" },
    { t: "field", label: "Country where the recording will be stored" },
    { t: "field", label: "Countries the video platform may transfer data through" },

    { t: "h", text: "Identity and connection" },
    { t: "field", label: "How identity was confirmed before the call" },
    { t: "check", text: "I understand that if the call disconnects and restarts, consent covers the resumed session on the same topic." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature (or typed name if signed electronically)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Host signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/online-interview-consent-form/",
  crumb: "Online interview consent",
  siloId: "interview",
  h1: "Online Interview Consent Form: Zoom, Teams and Video Call Templates",
  metaTitle: "Online Interview Consent Form (Zoom/Teams) | ConsentForms.xyz",
  metaDescription:
    "Free consent form for remote video-call interviews on Zoom, Teams or Meet, covering cloud recording, chat logs, auto-transcripts, data transfer and identity.",
  lede: [
    "This page covers interviews conducted over a video call — Zoom, Microsoft Teams, Google Meet or a similar platform — rather than an in-person conversation. The considerations are different: the platform itself records and stores data, chat logs and auto-transcripts are generated automatically, and the call may cross borders you would not think about in a face-to-face meeting.",
    "Download the template below, then read the sections underneath for what to check before you send it out ahead of a scheduled call.",
  ],
  templates: [template],
  sections: [
    {
      h2: "The host's recording notification is not the same as consent",
      body: [
        "Zoom, Teams and Meet all display an on-screen banner when a host starts recording. That notice tells a participant recording is happening, but a banner is not a considered agreement — it is a warning that arrives after the call has already begun. Send the consent form before the call, so the participant has actually decided in advance rather than reacting to a pop-up mid-conversation.",
        "If you plan to record, say so in the invitation and again verbally at the start of the call, even though the participant has already signed. It costs nothing and removes any doubt.",
      ],
    },
    {
      h2: "Cloud recording versus local recording",
      body: [
        "Most platforms let the host record either to the platform's own cloud storage or to a file on their local device. These are meaningfully different: a cloud recording is held on infrastructure run by the platform provider, often with its own retention settings and access controls, while a local recording sits wherever the host's device puts it.",
        "State which one applies. If it is a cloud recording, note how long the platform's own account retains it by default and whether you will download and delete the cloud copy after transcription.",
      ],
    },
    {
      h2: "Chat logs and auto-transcripts",
      body: [
        "Video platforms generate more than the recording itself. The in-call chat panel is usually saved automatically, and many platforms now produce a live or post-call transcript using automatic speech recognition. Both can capture information the participant did not think of as 'the interview' — a link pasted in chat, or a mistranscribed aside.",
        "Tell participants whether chat and auto-transcripts will be kept as part of the record, and give them the chance to agree to the recording without also agreeing to the chat log being retained.",
      ],
    },
    {
      h2: "Data transmission and international transfer",
      body: [
        "A video call is not a single, local event. Audio and video are transmitted through the platform's servers, which may be located in a different country from either participant, and recordings stored in the cloud may sit in a data centre in yet another jurisdiction. This matters more for some participants and organisations than others, but it is worth stating plainly rather than assuming nobody will ask.",
        "Where you can, name the country the recording will be stored in and the platform's general approach to cross-border processing, rather than leaving it unaddressed.",
      ],
    },
    {
      h2: "Screen sharing during the call",
      body: [
        "If either party shares a screen — a portfolio, a set of slides, a document — that content is captured in the recording exactly as it appeared. Warn participants before they share anything that they would not want kept on file indefinitely, and confirm shared screens are covered by the same consent as the spoken conversation.",
      ],
    },
    {
      h2: "Connection failures and re-consent",
      body: [
        "Video calls drop. When a call disconnects and is rejoined, decide in advance whether the original consent covers the resumed session or whether you need a fresh confirmation. For a short reconnection on the same topic within the same sitting, most participants would expect the original consent to stand; for a call rescheduled to a different day, ask again.",
        "State this explicitly on the form so nobody is left wondering whether a dropped call quietly restarted the recording without their knowledge.",
      ],
    },
    {
      h2: "Verifying identity remotely",
      body: [
        "In person, you can usually be confident about who you are talking to. Over a video call, that is less automatic, particularly for research recruited online or interviews arranged through intermediaries. Note on the form how identity was confirmed — a prior email exchange, a shared calendar booking through a verified account, or a video introduction — especially where the interview covers anything sensitive or where payment is involved.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does Zoom's on-screen recording notice count as consent?",
      a: "No. The notice tells a participant that recording has started, but it appears once the call is already under way and offers no real chance to decline in advance. Send a consent form before the call so the decision is made ahead of time, and treat the in-call notice as a courtesy reminder rather than the consent itself.",
    },
    {
      q: "Is cloud recording less secure than local recording?",
      a: "Not necessarily, but the two have different profiles. Cloud recordings rely on the platform's storage, access controls and retention settings, which you may not fully control. Local recordings depend on the security of the host's own device. State clearly which applies so the participant understands where their recording will actually sit.",
    },
    {
      q: "Do I need consent to keep the auto-generated transcript?",
      a: "Treat the auto-transcript as a separate item from the recording itself, since it can capture the conversation in a different, more easily searched format. Give participants a specific tick box for whether the auto-transcript may be retained, rather than assuming agreement to be recorded automatically covers it.",
    },
    {
      q: "What if the participant is in a different country from the interviewer?",
      a: "Say where the recording will be stored and note that the video platform may transmit or store data in other countries as part of its normal operation. You do not need to resolve every legal question on the form, but naming the storage location is a basic transparency step that costs little and answers an obvious question.",
    },
    {
      q: "If the call drops halfway through, do we need to get consent again?",
      a: "For a brief reconnection continuing the same conversation, the original consent generally still applies, and it helps to say so on the form in advance. If the interview is rescheduled to another day or the topic changes materially, ask for consent again rather than assuming it carries over indefinitely.",
    },
    {
      q: "How do I confirm who I am actually speaking to on a video call?",
      a: "Use whatever verification is already part of your process — a confirmed calendar booking, a prior email thread, or a known account login — and note on the consent record how identity was checked. This matters most where the interview covers sensitive topics or where the participant will be paid.",
    },
  ],
};
