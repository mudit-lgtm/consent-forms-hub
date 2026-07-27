import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Interview Consent Form for Participants",
  subtitle: "Written in plain language for the person being interviewed",
  fileStem: "participant-interview-consent-form",
  blocks: [
    { t: "h", text: "About this interview" },
    { t: "field", label: "Who is interviewing you and their contact details" },
    { t: "field", label: "What the interview is about, in one or two sentences" },
    { t: "field", label: "How long it should take" },

    { t: "h", text: "What you are agreeing to" },
    { t: "check", text: "I understand what this interview is for and I have been able to ask questions about it." },
    { t: "check", text: "I am taking part because I want to, not because I feel I have to." },
    { t: "check", text: "I understand I can skip any question I do not want to answer." },
    { t: "check", text: "I understand I can stop the interview at any point." },
    { t: "check", text: "I agree to being recorded (audio and/or video, as described to me)." },
    { t: "check", text: "I agree to my words being used as described to me." },

    { t: "h", text: "What happens to your answers" },
    { t: "field", label: "How your answers will be used" },
    { t: "field", label: "Will your name be used, changed, or kept out entirely?" },
    { t: "field", label: "Who will be able to see or hear the recording" },
    { t: "field", label: "How long your answers will be kept" },

    { t: "h", text: "Your rights" },
    { t: "field", label: "How to withdraw and by what date" },
    { t: "field", label: "Who to contact with a question or complaint" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Your signature" },
    { t: "field", label: "Your name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Interviewer signature" },
  ],
};

export const content: PageContent = {
  path: "/participant-interview-consent-form/",
  crumb: "For participants",
  siloId: "interview",
  h1: "Interview Consent Form for Participants: A Plain-English Guide",
  metaTitle: "Interview Consent Form for Participants | ConsentForms.xyz",
  metaDescription:
    "A plain-English consent form and guide written for the person being interviewed — what you're agreeing to, what happens to your answers, and how to withdraw.",
  lede: [
    "If someone has asked you to sign an interview consent form, this page is written for you rather than for the researcher or interviewer. It explains, in plain terms, what the form is actually asking you to agree to and what your rights are once you sign it.",
    "You can download a plain-language template below to bring to your interview, and read through the sections underneath to understand what each part of a form like this means before you put your name on one.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What you are actually being asked to agree to",
      body: [
        "A consent form is not a legal trap, and it is not asking you to sign away control of your life story. It is a record that someone explained the interview to you clearly enough for you to make a real decision, and that you made that decision freely. If anything on the form is unclear, that is a sign to ask, not a sign to sign anyway and hope for the best.",
        "In practice you are usually agreeing to some combination of: being recorded, having your words used in a particular way, and being identified in a particular way — by name, by a changed name, or not at all. Each of these should be spelled out separately, not bundled into one vague sentence.",
      ],
    },
    {
      h2: "You do not have to answer everything",
      body: [
        "Agreeing to be interviewed does not mean you have signed up to answer every question that comes up. You can say 'I'd rather not answer that' to any single question without ending the interview, and you can stop the whole interview at any point if you change your mind. A properly written consent form should say this in plain terms, and a reasonable interviewer will respect it without pushing back.",
      ],
    },
    {
      q: "placeholder",
    } as unknown as never,
  ],
  faqs: [],
};
