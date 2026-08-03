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
  metaTitle: "Online Interview Consent Form (Zoom) | ConsentForms.xyz",
  metaDescription:
    "Free online interview consent form for Zoom, Teams or Meet calls, covering cloud recording, chat logs, auto-transcripts and data transfer.",
  primaryKeyword: "online interview consent form",
  imageAlt: "Online interview consent form for Zoom, Teams and Google Meet video calls",
  hreflang: true,
  lede: [
    "This page covers interviews conducted over a video call — Zoom, Microsoft Teams, Google Meet or a similar platform — rather than an in-person conversation. The considerations are different: the platform itself records and stores data, chat logs and auto-transcripts are generated automatically, and the call may cross borders you would not think about in a face-to-face meeting.",
    "Download the template below, then read the sections underneath for what to check before you send it out ahead of a scheduled call.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why an online interview consent form is not the same as the host's recording notice",
      body: [
        "Zoom, Teams and Meet all display an on-screen banner when recording starts. This notice tells a participant recording is happening. However, a banner is not a considered [interview consent form](/interview-consent-form/) agreement.",
        "It is a warning that arrives after the call has already begun. Send the form before the call starts. This ensures the participant has decided in advance rather than reacting to a pop-up.",
        "You might also need a [recording interview consent form](/recording-interview-consent-form/) for broader audio rights. Verbal confirmation at the start is also a good practice.",
      ],
    },
    {
      h2: "Cloud recording versus local recording",
      body: [
        "Most platforms let the host record to cloud storage or a local file. These are meaningfully different. Cloud recordings are held on infrastructure run by the provider, with their own retention settings.",
        "A local recording sits wherever the host's device puts it. State which one applies on your form. If using a cloud service, note how long the account retains it by default.",
        "For complex international projects, you might also require [travel consent forms](/travel-consent-forms/) if the interview involves logistical planning across borders, though data transfer is usually the main concern here.",
      ],
    },
    {
      h2: "Chat logs and auto-transcripts",
      body: [
        "Video platforms generate more than the recording itself. The in-call chat panel is usually saved automatically. Many platforms now produce a live transcript using automatic speech recognition.",
        "Both can capture information the participant did not think of as part of the talk. For example, a link pasted in chat or a mistranscribed aside. This is vital for a [ux interview consent form](/ux-interview-consent-form/) where every interaction matters.",
        "Tell participants whether chat and auto-transcripts will be kept. Give them the chance to agree to the recording without agreeing to chat log retention. Separating these permissions is essential.",
      ],
    },
    {
      h2: "Data transmission and international transfer",
      body: [
        "A video call is not a single, local event. Audio and video are transmitted through servers that may be in different countries. Recordings stored in the cloud may sit in yet another jurisdiction.",
        "This matters for some organisations more than others. State the storage location plainly rather than assuming nobody will ask. You should name the country the recording will be stored in if possible.",
      ],
    },
    {
      h2: "Screen sharing during the call",
      body: [
        "If either party shares a screen, that content is captured in the recording. Warn participants before they share anything private. Confirm shared screens are covered by the same consent.",
        "This is particularly relevant for a [focus-group interview consent form](/focus-group-interview-consent-form/) where multiple people might share content. Ensuring everyone understands visual capture is a key ethical step.",
      ],
    },
    {
      h2: "Connection failures and re-consent",
      body: [
        "Video calls drop frequently. Decide in advance whether original consent covers a resumed session. For a short reconnection on the same topic, most participants expect consent to stand.",
        "If a call is rescheduled to a different day, ask again. State this explicitly on the form. Nobody should wonder if a dropped call quietly restarted recording without their knowledge.",
      ],
    },
    {
      h2: "Verifying identity remotely",
      body: [
        "In person, you are confident about who you are talking to. Over a video call, that is less automatic. This is especially true for research recruited online via social media.",
        "Note how identity was confirmed. This could be a prior email exchange or a verified account. This matters most where the interview covers sensitive topics or where payment is involved.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does Zoom's on-screen recording notice count as consent?",
      a: "No. It tells a participant recording has started but offers no chance to decline in advance. Use a proper form before the call.",
    },
    {
      q: "Is cloud recording less secure than local recording?",
      a: "Not necessarily. Cloud rely on platform controls, while local depends on the host's device security. State which you use clearly.",
    },
    {
      q: "Do I need consent to keep the auto-generated transcript?",
      a: "Yes. Treat it as a separate item. Give participants a specific tick box for whether the auto-transcript may be retained.",
    },
    {
      q: "What if the participant is in a different country?",
      a: "Say where recording will be stored. Note the platform may transmit data internationally as part of its normal operation.",
    },
    {
      q: "If the call drops, do we need to get consent again?",
      a: "For a brief reconnection, the original consent usually stands. If you reschedule to another day, ask for fresh consent.",
    },
    {
      q: "How do I confirm who I am speaking to on a video call?",
      a: "Use calendar bookings, email threads, or known account logins. Note the verification method on your consent record for audits.",
    },
  ],
};
