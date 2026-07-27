import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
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
  lede: [
    "An interview consent form is the short written record that proves the person you interviewed understood what the conversation was for, agreed to be recorded, and knew what would happen to their words afterwards. It protects the participant first and the interviewer second.",
    "Below you can download a free general-purpose template in PDF and editable Word format, then read the full guide to adapting it — or jump straight to the specialised version for your situation, whether that is academic research, a podcast, a newsroom interview or a UX study.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What an interview consent form is",
      body: [
        "A consent form is not a contract that transfers ownership of someone's story. It is a record of an informed decision. The participant reads what you plan to do, decides whether they are comfortable with it, and signs to say so. If your form does not give them enough information to make that decision, it is not really consent — it is just a signature.",
        "That distinction matters because most of the situations where consent forms fail are not disputes about whether a signature exists. They are disputes about whether the person understood that their name would be printed, that the audio would be published, or that a quote would appear in a national newspaper. A form written in plain language, listing each permission separately, prevents almost all of those arguments.",
      ],
    },
    {
      h2: "When you need one",
      body: [
        "You need a signed consent form whenever an interview will be recorded, quoted, published, or held as data about an identifiable person. In practice that means almost every research interview, every broadcast or published interview, and every recorded user-research session.",
      ],
      list: [
        "Academic research, including undergraduate projects, dissertations and funded studies",
        "Any study going through an ethics committee or Institutional Review Board",
        "Journalism where the interviewee may be quoted or named",
        "Podcast and video interviews that will be distributed publicly",
        "Product and UX research sessions where screen or voice recordings are captured",
        "Oral history, community projects and archival recordings",
      ],
      after: [
        "The main exception is a genuinely informal, unrecorded conversation that will never be quoted or stored. Even then, verbal consent noted in your own records is worth having.",
      ],
    },
    {
      h2: "What every interview consent form must contain",
      body: [
        "Whatever the context, the same nine elements appear in every defensible consent form. Our template includes all of them, and you should keep all of them when you adapt it.",
      ],
      list: [
        "Who is conducting the interview, their organisation, and how to contact them",
        "What the interview is for, in one or two sentences of plain language",
        "What will happen during the interview and roughly how long it will take",
        "Whether the session will be audio recorded, video recorded, or both",
        "How the material will be used — publication, thesis, broadcast, internal report",
        "Whether the participant will be named, pseudonymised or fully anonymous",
        "Who will have access to the raw recording, and how long it will be kept",
        "The right to skip questions, stop the interview, and withdraw afterwards",
        "Signature and date lines for both the participant and the interviewer",
      ],
    },
    {
      h2: "Use separate tick boxes, not one blanket agreement",
      body: [
        "The single most useful improvement you can make to a consent form is to split permissions into individual tick boxes. Someone may be happy to be recorded but not to be named. They may accept an anonymous quote in a thesis but not a clip in a promotional video. A single 'I agree to everything' checkbox forces them to refuse the whole interview to protect one preference.",
        "Granular boxes also give you a usable record months later. When you are deciding whether a particular quote can be attributed, the form answers the question immediately instead of sending you back to your memory of the conversation.",
      ],
    },
    {
      h2: "Anonymity, pseudonyms and attribution",
      body: [
        "Be precise about which of the three you are offering. Full anonymity means nothing in the published output could identify the participant, including job titles or distinctive details of their story. A pseudonym means you replace their name but the account remains theirs. Attribution means their real name appears.",
        "Never promise full anonymity in a small community or a single organisation unless you have thought about indirect identification. 'A senior nurse at a district hospital' can be entirely identifiable to the people who work there. Say what you will actually do rather than offering blanket reassurance.",
      ],
    },
    {
      h2: "Recording, storage and deletion",
      body: [
        "Consent to be interviewed is not consent to be recorded, and consent to be recorded is not consent to indefinite storage. State where recordings will be held, who can open them, and the date or event that triggers deletion — usually a fixed number of years after publication, or the end of a project.",
        "If you are covered by the UK GDPR or its EU equivalent, this section is doing double duty: it is both your ethical commitment and part of your transparency obligation to the data subject. Keep it accurate rather than aspirational.",
      ],
    },
    {
      h2: "Withdrawal, and the honest deadline",
      body: [
        "Participants should be able to withdraw, but you cannot pull a quote out of a printed journal or a published episode. The fix is to state a realistic cut-off: withdrawal is possible up to the point where the material enters analysis, layout or release. Write that date on the form and honour it.",
        "A vague promise that someone can 'withdraw at any time' is a promise you will eventually break, which is worse than an honest limitation stated up front.",
      ],
    },
    {
      h2: "Interviewing minors and vulnerable adults",
      body: [
        "Where the participant is under the age of majority, a parent or legal guardian signs the consent form and the young person signs a shorter assent statement in language they can read. Both go in the file. For adults who lack capacity to consent, seek advice from the relevant ethics or safeguarding lead before proceeding — a signature alone does not solve that problem.",
      ],
    },
    {
      h2: "Choose the right version for your interview",
      body: [
        "The general template above works for most situations, but each specialised page below adjusts the wording, the permission boxes and the retention language for one specific context. Start from the closest match rather than editing the general form heavily.",
      ],
      list: [
        "Research and academia: research, IRB, qualitative, dissertation and student versions",
        "Publishing and media: journalism, podcast, media and video versions",
        "Format and method: recording, online interview and simple one-page versions",
        "Product research: the UX interview version, written around session recording tools",
      ],
    },
  ],
  faqs: [
    {
      q: "Is an interview consent form legally required?",
      a: "It depends on the context. There is no universal law that says every interview needs a signed form, but data protection law, employer policy, publisher requirements and ethics committee rules each impose their own obligations, and together they cover most recorded interviews. A signed form is also the only practical evidence that consent was given.",
    },
    {
      q: "Can I take verbal consent instead?",
      a: "Yes, in situations where a signature is impractical — a telephone interview, a participant who cannot write, or fieldwork where paper is unrealistic. Record the consent statement at the start of the audio, read the same points aloud that the written form contains, and note the date in your own records.",
    },
    {
      q: "Does the interviewer need to sign as well?",
      a: "Yes. The interviewer's signature confirms that the explanation was actually given and that the commitments about storage, anonymity and use were made by a specific, identifiable person.",
    },
    {
      q: "How long should I keep signed consent forms?",
      a: "Keep the form for at least as long as you hold the interview material itself, and usually longer. Many institutions specify five to ten years after publication. Store the signed forms separately from anonymised transcripts so that the two cannot be casually re-linked.",
    },
    {
      q: "Can a participant change their mind after signing?",
      a: "They can withdraw up to the deadline stated on the form. After publication, removal is often impossible, which is exactly why the deadline should be written down and explained before the interview starts.",
    },
    {
      q: "Do I need a new form for a follow-up interview?",
      a: "If the follow-up covers the same project, the same uses and the same recording arrangements, a dated note confirming that consent still stands is usually enough. If anything has changed — a new publication venue, video instead of audio — take fresh consent.",
    },
  ],
};
