import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

export const interviewTemplate: ConsentTemplate = {
  title: "Interview Consent Form",
  subtitle: "General-purpose consent to take part in a recorded interview",
  fileStem: "interview-consent-form",
  blocks: [
    { t: "h", text: "Interview details" },
    { t: "field", label: "Project or publication name" },
    { t: "field", label: "Interviewer name and organisation" },
    { t: "field", label: "Contact email / telephone" },
    { t: "field", label: "Date and location of interview" },

    { t: "h", text: "Purpose of the interview" },
    {
      t: "p",
      text: "You are being invited to take part in an interview. Before you agree, please read the statements below and tick each box you consent to. You can ask questions at any point, and you do not have to answer anything you would rather not discuss.",
    },
    { t: "field", label: "Short description of the interview's purpose" },

    { t: "h", text: "Participant statements" },
    {
      t: "check",
      text: "I have read and understood the purpose of this interview and have had the chance to ask questions.",
    },
    { t: "check", text: "I take part voluntarily and understand I may stop at any time." },
    {
      t: "check",
      text: "I understand I may decline to answer any question without giving a reason.",
    },
    { t: "check", text: "I agree to the interview being audio recorded." },
    { t: "check", text: "I agree to the interview being video recorded." },
    { t: "check", text: "I agree to the recording being transcribed into written notes." },
    { t: "check", text: "I agree to direct quotations being used, attributed to my name." },
    { t: "check", text: "I agree to direct quotations being used anonymously only." },
    {
      t: "check",
      text: "I understand I may withdraw my contribution up to the date stated below, after which the material may already be in use.",
    },
    { t: "field", label: "Withdrawal deadline" },

    { t: "h", text: "How your information will be handled" },
    {
      t: "p",
      text: "Recordings and notes will be stored securely and accessed only by the people named on this form. Personal details will be kept separately from the interview material where anonymity has been requested.",
    },
    { t: "field", label: "Who will have access to the material" },
    { t: "field", label: "How long the material will be kept" },
    { t: "field", label: "When and how the material will be destroyed" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Interviewer signature" },
    { t: "field", label: "Interviewer name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/interview-consent-form/",
  crumb: "Interview consent forms",
  siloId: "interview",
  h1: "Interview Consent Form: Free Templates and Complete Guide",
  metaTitle: "Interview Consent Form — Free Templates (PDF & Word) | ConsentForms.xyz",
  metaDescription:
    "Free interview consent form templates in PDF and Word, plus a plain-English guide to what the form must contain, who signs it and how to store recordings.",
  primaryKeyword: "interview consent form",
  imageAlt: "Interview consent form template signed by a participant before a recorded interview",
  hreflang: true,
  lede: [
    "An interview consent form is the short written record that proves the person you interviewed understood what the conversation was for, agreed to be recorded, and knew what would happen to their words afterwards. It protects the participant first and the interviewer second.",
    "Below you can download a free general-purpose template in PDF and editable Word format, then read the full guide to adapting it — or jump straight to the specialised version for your situation, whether that is academic research, a podcast, a newsroom interview or a UX study.",
  ],
  templates: [interviewTemplate],
  sections: [
    {
      h2: "What an interview consent form is",
      body: [
        "A consent form is not a contract that transfers ownership of someone's story. It is a record of an informed decision. The participant reads what you plan to do, decides whether they are comfortable, and signs to say so.",
        "If your form does not give enough information, it is not really consent. It is just a signature. This distinction matters because most form failures are not about missing signatures. They are about misunderstandings of [what is an interview consent form](/what-is-an-interview-consent-form/).",
        "Disputes often arise because the person did not realise their name would be printed. They might not have known the audio would be published. A form written in plain language prevents these arguments before they start.",
      ],
    },
    {
      h2: "When you need one",
      body: [
        "You need a signed form whenever an interview will be recorded or published. It is also required when you hold data about an identifiable person. This applies to almost every research session or broadcast interview.",
        "Knowing [how to write an interview consent form](/how-to-write-an-interview-consent-form/) is a vital skill for modern researchers. Like [medical consent forms](/medical-consent-forms/), these documents ensure legal and ethical compliance across different sectors.",
      ],
      list: [
        "Academic research, including undergraduate projects and funded studies",
        "Any study going through an ethics committee or Institutional Review Board",
        "Journalism where the interviewee may be quoted or named in print",
        "Podcast and video interviews that will be distributed to the public",
        "Product and UX research sessions where recordings are captured, often using a participant consent form",
        "Oral history, community projects and archival recordings",
      ],
      after: [
        "The main exception is a genuinely informal, unrecorded conversation. Even then, verbal consent noted in your own records is worth having. It provides a basic layer of protection for both parties.",
      ],
    },
    {
      h2: "What every interview consent form must contain",
      body: [
        "Whatever the context, the same elements appear in every defensible form. You can use an [interview consent form template](/interview-consent-form-template/) as a reliable starting point. This ensures you do not miss critical legal clauses.",
      ],
      list: [
        "Who is conducting the interview and how to contact them",
        "What the interview is for, in one or two sentences of plain language",
        "What will happen during the interview and roughly how long it takes",
        "Whether the session will be audio recorded, video recorded, or both",
        "How the material will be used — publication, thesis, or internal report",
        "Whether the participant will be named or anonymous",
        "Who will have access to the recording and how long it is kept",
        "The right to skip questions, stop the interview, and withdraw",
        "Signature and date lines for both participant and interviewer",
      ],
    },
    {
      h2: "Use separate tick boxes, not one blanket agreement",
      body: [
        "The most useful improvement is to split permissions into individual tick boxes. Someone may be happy to be recorded but not to be named. They may accept a thesis quote but not a promotional clip.",
        "A single 'I agree to everything' checkbox is too restrictive. It forces them to refuse the whole interview to protect one preference. Granular boxes also give you a usable record months later.",
      ],
    },
    {
      h2: "Anonymity, pseudonyms and attribution",
      body: [
        "Be precise about which of the three you are offering. Full anonymity means nothing in the output could identify the participant. A pseudonym means you replace their name but the account remains theirs.",
        "Never promise full anonymity in a small community. A 'senior nurse at a district hospital' can be identifiable to colleagues. If your project involves international study, check [travel consent forms](/travel-consent-forms/) for related privacy standards.",
      ],
    },
    {
      h2: "Recording, storage and deletion",
      body: [
        "Consent to be interviewed is not consent to be recorded. Consent to be recorded is not consent to indefinite storage. State where recordings will be held and who can open them.",
        "Define the date or event that triggers deletion. This is usually a fixed number of years after publication. Keeping this accurate is an essential part of your transparency obligation to the participant.",
      ],
    },
    {
      h2: "Withdrawal, and the honest deadline",
      body: [
        "Participants should be able to withdraw, but practical limits exist. You cannot pull a quote out of a printed journal. The fix is to state a realistic cut-off date.",
        "Withdrawal is possible up to the point where material enters analysis or release. Write that date on the form clearly. A vague promise of 'at any time' is a promise you will likely break.",
      ],
    },
    {
      h2: "Interviewing minors and vulnerable adults",
      body: [
        "Where the participant is a minor, a parent or legal guardian signs the form. The young person signs a shorter assent statement. Both documents must be kept in the project file.",
        "For adults who lack capacity, seek advice from a safeguarding lead. A signature alone does not solve the ethical problem of capacity. Extra precautions are always necessary in these cases.",
      ],
    },
    {
      h2: "Choose the right version for your interview",
      body: [
        "The general template works for most situations. However, specialised pages adjust wording for specific contexts. Start from the closest match rather than editing the general form heavily.",
      ],
      list: [
        "Research and academia: research consent form, IRB, qualitative research consent form, and student versions",
        "Publishing and media: journalism, podcast, media and video versions",
        "Format and method: recording, online interview and simple one-page versions",
        "Product research: the UX interview version for session recording",
      ],
    },
  ],
  faqs: [
    {
      q: "Is an interview consent form legally required?",
      a: "It depends on the context, but data protection laws and ethics rules usually make a signed form the only practical evidence of consent.",
    },
    {
      q: "Can I take verbal consent instead?",
      a: "Yes, when a signature is impractical. Record the consent statement at the start of the audio and read the main points aloud.",
    },
    {
      q: "Does the interviewer need to sign as well?",
      a: "Yes. The interviewer's signature confirms they provided the explanation and committed to the storage and anonymity terms.",
    },
    {
      q: "How long should I keep signed consent forms?",
      a: "Keep them for at least as long as the interview material. Many institutions require retention for five to ten years after publication.",
    },
    {
      q: "Can a participant change their mind after signing?",
      a: "They can withdraw up to the deadline. After publication, removal is often impossible, so the deadline must be explained up front.",
    },
    {
      q: "Do I need a new form for a follow-up interview?",
      a: "If the project and uses are identical, a dated note is enough. If any arrangements change, such as switching to video, take fresh consent.",
    },
  ],
};
