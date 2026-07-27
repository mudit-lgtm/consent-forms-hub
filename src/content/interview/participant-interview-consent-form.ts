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
        "A consent form is not a legal trap, and it is not asking you to sign away control of your life story. It is a record that someone explained the interview to you clearly enough for you to make a real decision, and that you made that decision freely. If anything on the form is unclear, that is a reason to ask, not a reason to sign anyway and hope for the best.",
        "In practice you are usually agreeing to some combination of: being recorded, having your words used in a particular way, and being identified in a particular way — by your real name, by a changed name, or not at all. Each of these should be spelled out separately, not bundled into one vague sentence you either accept or refuse in full.",
      ],
    },
    {
      h2: "You do not have to answer everything",
      body: [
        "Agreeing to be interviewed does not mean you have signed up to answer every question that comes up. You can say you would rather not answer a particular question without ending the interview, and you can stop the whole conversation at any point if you change your mind. A properly written consent form should say this in plain terms, and a reasonable interviewer will respect it without pushing back or making you feel awkward for using it.",
      ],
    },
    {
      h2: "What happens to your answers afterwards",
      body: [
        "Ask, and expect to be told, exactly what will happen to the recording or notes once the interview finishes. Will it be written up as a report, quoted in an article, used inside a company, or kept as raw data for a research project? Will your real name appear, or will it be changed, or left out completely? These are different outcomes with different consequences for you, and a good form answers each one on its own rather than leaving you to guess.",
        "It is also reasonable to ask who, specifically, will be able to see or hear the raw recording, and for how long it will be kept before it is deleted. If the form does not say, ask before you sign — you are entitled to a clear answer, not a vague reassurance.",
      ],
    },
    {
      h2: "Being recorded is a separate decision from being interviewed",
      body: [
        "You can agree to speak to someone without agreeing to be recorded, and the form should treat these as two different questions. If you would rather notes were taken by hand instead of a recording being made, say so — many interviewers are happy to accommodate that, and if they are not, that itself tells you something worth knowing before you go further.",
      ],
    },
    {
      h2: "How to ask a question or raise a concern",
      body: [
        "A proper consent form gives you a named contact and a way to reach them, separate from the interviewer sitting in front of you. This matters if you think of a question afterwards, if you become uncomfortable with something that was recorded, or if you simply want to check what happened to your answers weeks or months later. If the form you have been given has no contact details on it at all, that is worth asking about before you sign.",
      ],
    },
    {
      h2: "How to withdraw, and what withdrawing actually means",
      body: [
        "You should be told, in writing, how you can withdraw your participation and by what date this is possible. Withdrawing usually means telling the named contact that you no longer want your interview used, after which they should stop using your material for anything not already finished or published.",
        "Be aware that withdrawal has a practical limit. Once something has already been published, printed, or included in a report that has gone out, it is often genuinely impossible to pull it back, however much the person handling your data would like to. A form that is honest about this limit, rather than promising unlimited withdrawal at any time, is more trustworthy, not less.",
      ],
      list: [
        "Ask what the withdrawal deadline is, in a specific date rather than a vague phrase",
        "Ask what happens to material already used before you asked to withdraw",
        "Ask how you actually make the request — an email address or phone number, not just 'contact us'",
      ],
    },
    {
      h2: "Signing electronically or on paper",
      body: [
        "Whether you sign on paper or type your name into an online form, the same standard applies: you should have had the chance to read the whole thing, ask questions, and receive a copy for your own records, either printed or emailed to you. If nobody offers you a copy, ask for one before you leave or close the window. It is your evidence of what you agreed to, just as much as it is theirs.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I have to sign the consent form to be interviewed?",
      a: "Usually, yes, if the interview will be recorded, quoted or used in any research, report or publication. The form exists to protect you as much as the interviewer, by giving you a written record of what you agreed to. If you are not comfortable with what it says, you can ask for changes or decline to take part.",
    },
    {
      q: "What if I don't understand something on the form?",
      a: "Ask before you sign. A reasonable interviewer expects questions and should be able to explain any part of the form in plain terms. If they cannot or will not explain a section clearly, treat that as useful information about how the rest of the process is likely to go.",
    },
    {
      q: "Can I ask for my name to be kept out of it?",
      a: "Yes, and the form should offer this as a specific option rather than an afterthought. You can usually choose between your real name being used, a changed name, or no identifying details at all. Say which you want clearly, and check the final version reflects your choice before it is published.",
    },
    {
      q: "What happens if I want to stop halfway through the interview?",
      a: "You can stop at any point, for any reason, without needing to explain yourself. Whatever you have already said up to that point is typically handled according to the same rules on the form, unless you separately ask for it to be deleted, which you are entitled to request.",
    },
    {
      q: "Can I change my mind after the interview is over?",
      a: "Usually yes, up until a stated deadline, which should be written on the form. After that point, or after your words have already been published or used in something already finished, it may not be possible to remove them. Ask what the actual cut-off is rather than assuming you can withdraw at any time indefinitely.",
    },
    {
      q: "Who do I contact if I have a complaint?",
      a: "The form should give you a named person or contact point separate from the interviewer themselves. Use that contact if you are unhappy with how the interview was conducted or how your material has been used. If no contact is given on the form you were handed, ask for one before you sign.",
    },
    {
      q: "Will I get a copy of the form I signed?",
      a: "You should. Ask for a printed copy on the day, or a scanned or emailed version afterwards, and keep it somewhere you can find it. It is the clearest record of exactly what you agreed to, and it is useful if any question comes up later about what was or was not covered.",
    },
  ],
};
