import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Recording Consent Form (Interview)",
  subtitle: "Consent focused on capture, storage and deletion of the recording",
  fileStem: "recording-interview-consent-form",
  blocks: [
    { t: "h", text: "Recording details" },
    { t: "field", label: "Interview title or reference" },
    { t: "field", label: "Person or organisation making the recording" },
    { t: "field", label: "Date and location of recording" },

    { t: "h", text: "What is being captured" },
    { t: "check", text: "I agree to my voice being audio recorded." },
    { t: "check", text: "I agree to my image being video recorded." },
    { t: "check", text: "I understand recording will start and stop only with my knowledge." },

    { t: "h", text: "File handling" },
    { t: "field", label: "File format(s) used (e.g. WAV, MP4)" },
    { t: "field", label: "Storage location (device, server, cloud provider)" },
    { t: "check", text: "I understand the recording file will be encrypted at rest." },
    { t: "field", label: "Named individuals with access to the raw file" },
    { t: "check", text: "I agree to the recording being sent to a transcription service." },
    { t: "field", label: "Name of transcription service (if used)" },

    { t: "h", text: "Retention and deletion" },
    { t: "field", label: "Retention period before deletion" },
    { t: "check", text: "I understand I can request deletion of the recording before that date." },
    { t: "field", label: "How a deletion request should be made" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Recordist / interviewer signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/recording-interview-consent-form/",
  crumb: "Recording consent",
  siloId: "interview",
  h1: "Recording Consent Form for Interviews: Template and Guide",
  metaTitle: "Recording Consent Form for Interviews | ConsentForms.xyz",
  metaDescription:
    "Free recording consent form for interviews covering capture, storage, encryption, access, retention and deletion. Download PDF or Word.",
  primaryKeyword: "recording consent form for interviews",
  imageAlt: "Recording consent form for interviews covering capture, storage and deletion",
  hreflang: true,
  lede: [
    "A recording consent form for interviews deals only with the recording itself: the moment you press capture, the file that results, and what happens to it until deletion. It does not cover interview technique or question design.",
    "Download the template below to manage your digital media. Use the sections underneath to fill in storage and retention details. This is essential for a proper [interview consent form](/interview-consent-form/) process.",
  ],
  templates: [template],
  sections: [
    {
      h2: "A recording consent form for interviews starts with a separate decision to capture",
      body: [
        "Someone can agree to talk to you and still decline to be recorded. Treat \'will you speak with me\' and \'may I record this\' as two different questions asked in order.",
        "If the answer to the second is no, you can still take handwritten notes. However, you should confirm that is acceptable. This is a [simple interview consent form](/interview-consent-form-template/) approach that works for low-risk chats.",
        "Record the format separately: audio only, video only, or both. A participant who is comfortable with their voice may not want their face on file. See our [video interview consent form](/video-interview-consent-form/) for visual-specific details.",
      ],
    },
    {
      h2: "One-party and two-party consent",
      body: [
        "In some places, one person can lawfully record without telling others. In other jurisdictions, every party must agree. Rules vary by location and whether the call is in-person or a [online interview consent form](/recording-interview-consent-form/) situation.",
        "Whatever the legal minimum is, asking for recorded consent is the safer practice. It produces evidence you will want later if anyone asks whether they agreed to the session.",
      ],
    },
    {
      h2: "Where the file is stored",
      body: [
        "State plainly whether the recording sits on a local device or a cloud platform. Participants are entitled to know where it lives. This affects who else might be able to reach it.",
        "Managing these files is as sensitive as handling [medical consent forms](/medical-consent-forms/) records. Data privacy is a core part of the participant\'s rights and your professional responsibility.",
      ],
      list: [
        "Local device only, not synced to any cloud service",
        "Internal, access-controlled server or drive",
        "Named third-party cloud storage or recording platform",
      ],
    },
    {
      h2: "Encryption and technical protection",
      body: [
        "A recording of someone\'s voice or face is personal data. It deserves the same technical care as any other sensitive file. State whether the file is encrypted at rest or during transfer.",
        "If you cannot honestly say the file is encrypted, do not write that it is. It is better to describe your actual safeguards accurately than to overstate protection.",
      ],
    },
    {
      h2: "Who may access the recording",
      body: [
        "List the specific people or roles who can open the raw file. Avoid vague references to \'the team\'. A participant should picture exactly who might hear their voice.",
      ],
      subs: [
        {
          h3: "Internal access",
          body: ["Name each person by role and explain why they need the file. This might include review, editing, or quality checking."],
        },
        {
          h3: "External access",
          body: ["If a transcription service will handle the file, name them. Confirm whether they retain their own copy afterwards."],
        },
      ],
    },
    {
      h2: "Retention period",
      body: [
        "Give a specific length of time for retention. Avoid open-ended phrases like \'as long as necessary\'. A fixed period, like twelve months after publication, is something a participant can evaluate.",
      ],
    },
    {
      h2: "Deletion on request",
      body: [
        "Explain how a participant can ask for deletion before the retention period ends. Deletion of the raw file does not automatically remove a printed quote, so be specific about what deletion covers.",
        "Confirm a realistic response time for deletion requests. Make sure you provide a contact person who receives and processes these requests promptly.",
      ],
    },
    {
      h2: "Sending the recording for transcription",
      body: [
        "Many recordings leave your direct control when uploaded to a transcription service. Name the service on the form. Note whether audio is deleted from their systems once the text version returns.",
        "If you use an automated tool, mention that machine-learning systems may process the audio. This is a distinct step from a human simply typing up notes.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need separate consent for audio and video recording?",
      a: "Yes. A participant may be comfortable with an audio recording but reluctant to be filmed. Two tick boxes let them choose.",
    },
    {
      q: "What is the difference between one-party and two-party recording consent?",
      a: "One-party means one person agrees; two-party means everyone must agree. This depends on your location and interview method.",
    },
    {
      q: "Should the recording be encrypted?",
      a: "Wherever practical, yes. Encryption reduces risk if a device is lost. State the actual protection used on the consent form.",
    },
    {
      q: "Can I send the recording to an automated transcription tool?",
      a: "Only if the participant agreed. Automated tools process audio through third-party systems, which should be its own tick box.",
    },
    {
      q: "How long should I keep the raw recording?",
      a: "Long enough to complete the work plus a buffer for disputes. Many teams settle on twelve to twenty-four months after completion.",
    },
    {
      q: "What happens if someone asks me to delete their recording after it has been transcribed?",
      a: "Delete the raw file and remove identifiers from the transcript if requested. Explain clearly what deletion can and cannot undo.",
    },
  ],
};
