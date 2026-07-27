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
  h1: "Recording Interview Consent Form: Template and Guide",
  metaTitle: "Recording Interview Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free consent form for recording an interview, covering capture, storage, encryption, access, retention, deletion and transcription. Download PDF or Word.",
  lede: [
    "This page deals only with the recording itself: the moment you press capture, the file that results, and everything that happens to that file until it is deleted. It does not cover interview technique or question design — only the mechanics of consent to record and what you owe the participant once the recording exists.",
    "Download the template below, then use the sections underneath to fill in the storage, access and retention details accurately before you hand the form to anyone.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Consent to capture is a separate decision from consent to be interviewed",
      body: [
        "Someone can agree to talk to you and still decline to be recorded. Treat 'will you speak with me' and 'may I record this' as two different questions, asked in that order. If the answer to the second is no, you can still take handwritten notes, but you should say so and confirm that is acceptable too.",
        "Record the format separately: audio only, video only, or both. A participant who is comfortable with their voice being kept may not want their face on file, particularly if the recording will outlive the immediate project.",
      ],
    },
    {
      h2: "One-party and two-party consent, as a general concept",
      body: [
        "In some places, one person in the conversation can lawfully record it without telling the other party. In others, every party must agree before recording starts. Rules vary by jurisdiction and by whether the call is a phone call, an in-person meeting or a video call, so treat this as background awareness rather than a substitute for checking the position that applies to you.",
        "Whatever the legal minimum is where you are, asking for recorded consent every time is the safer and more transparent practice, and it produces the evidence you will want later if anyone asks whether they agreed.",
      ],
    },
    {
      h2: "Where the file is stored",
      body: [
        "State plainly whether the recording sits on a local device, an internal server, or a third-party cloud platform, and name the provider if one is used. Participants are entitled to know not just that a recording exists but where it physically or logically lives, because that affects who else might reasonably be able to reach it.",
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
        "A recording of someone's voice or face is personal data, and it deserves the same technical care as any other sensitive file. State whether the file is encrypted at rest, whether transfer between devices happens over an encrypted connection, and whether the file is password protected if emailed or shared.",
        "If you cannot honestly say the file is encrypted, do not write that it is. It is better to describe your actual, more modest safeguards accurately than to overstate protection you are not providing.",
      ],
    },
    {
      h2: "Who may access the recording",
      body: [
        "List the specific people or roles who can open the raw file, not a vague reference to 'the team'. A participant should be able to picture exactly who might hear their voice: the interviewer, one named editor, a transcriber, and no one else, for example.",
      ],
      subs: [
        {
          h3: "Internal access",
          body: ["Name each person by role and explain why they need the file, such as review, editing or quality checking."],
        },
        {
          h3: "External access",
          body: ["If a transcription service or contractor will handle the file, name them and confirm whether they retain their own copy afterwards."],
        },
      ],
    },
    {
      h2: "Retention period",
      body: [
        "Give a specific length of time, not an open-ended 'as long as necessary'. A fixed retention period — say, twelve months after the project ends, or until a report is published plus one year — is something a participant can actually evaluate.",
      ],
    },
    {
      h2: "Deletion on request",
      body: [
        "Explain how a participant can ask for their recording to be deleted before the standard retention period ends, and what happens if the recording has already been used to produce a transcript, quote or publication. Deletion of the raw audio or video file does not automatically remove a quote that has already been printed, so be specific about what deletion actually covers.",
        "Confirm a realistic response time for deletion requests and who receives them.",
      ],
    },
    {
      h2: "Sending the recording for transcription",
      body: [
        "Many recordings leave your direct control the moment they are uploaded to a transcription service, whether that is an automated tool or a human transcriber. Name the service on the form, and note whether the audio is deleted from the transcription provider's systems once the text version comes back.",
        "If you use an automated transcription tool, mention that the audio may be processed by machine-learning systems as part of generating the text, since that is a distinct step from a human simply typing up notes.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need separate consent for audio and video recording?",
      a: "It is good practice to ask separately. A participant may be entirely comfortable with an audio recording of their voice but reluctant to be filmed. Two tick boxes on the same form let them agree to one and not the other, rather than forcing an all-or-nothing choice.",
    },
    {
      q: "What is the difference between one-party and two-party recording consent?",
      a: "One-party consent means a single participant in the conversation can lawfully record it. Two-party (or all-party) consent means every person in the conversation must agree before recording begins. Which applies depends on where you are and how the interview is conducted, so check the position for your situation rather than assuming.",
    },
    {
      q: "Should the recording be encrypted?",
      a: "Wherever practical, yes. Encryption at rest and in transit reduces the risk if a device is lost or a file is intercepted. State the actual protection you use on the consent form rather than a generic assurance, so the participant knows what is really being done to protect the file.",
    },
    {
      q: "Can I send the recording to an automated transcription tool?",
      a: "Only if the participant has agreed to it, and only if you tell them which service you are using. Automated tools process audio through third-party systems, which is a meaningfully different step from a colleague typing notes, so it should be its own tick box on the form.",
    },
    {
      q: "How long should I keep the raw recording?",
      a: "Long enough to complete the work it was made for, plus a reasonable buffer for verification or dispute, and no longer. Many teams settle on twelve to twenty-four months after project completion, then delete the raw file while keeping any anonymised transcript that resulted from it.",
    },
    {
      q: "What happens if someone asks me to delete their recording after it has been transcribed?",
      a: "Delete the raw audio or video file as requested, and remove identifying details from the transcript if that is what they are asking for. If material has already been published or quoted elsewhere, explain clearly what deletion can and cannot undo, so the request is handled honestly rather than with a vague promise.",
    },
  ],
};
