import type { PageContent } from "@/lib/page-content";
import { interviewTemplate } from "./pillar";

export const content: PageContent = {
  path: "/what-is-an-interview-consent-form/",
  crumb: "What is an interview consent form?",
  siloId: "interview",
  h1: "What Is an Interview Consent Form?",
  metaTitle: "What Is an Interview Consent Form? | ConsentForms.xyz",
  metaDescription:
    "What is an interview consent form? A plain-English explanation of who signs it, when you need one, and what it does not cover, like NDAs.",
  primaryKeyword: "what is an interview consent form",
  imageAlt: "Diagram explaining what is an interview consent form and who signs it",
  hreflang: true,
  lede: [
    "What is an interview consent form? It is a short document recording an informed decision: proof that a participant understood what an interview involved — recording, publication, quoting, storage — and agreed to take part before the conversation happened, not after.",
    "The idea is rooted in ethics and respect. Informed consent means a person cannot agree to something they were never told about. This page explains the concept separately from the practical task of [how to write an interview consent form](/how-to-write-an-interview-consent-form/).",
  ],
  templates: [interviewTemplate],
  sections: [
    {
      h2: "What is an interview consent form, exactly?",
      body: [
        "A standard [interview consent form](/interview-consent-form/) does three things. It states what will happen. It gives the participant a chance to say no. It records that this happened before the interview.",
        "It is usually one or two pages with short statements to tick. It includes a place for signatures. The content depends on what you plan to do with the material.",
      ],
    },
    {
      h2: "The idea of informed consent",
      body: [
        "Informed consent means a person agreed because they understood the terms. They weren\'t rushed or misled. It requires information and the freedom to decline.",
        "This means telling someone what the interview is for and how their words will be used. A form that skips these is not securing [informed interview consent](/informed-interview-consent-form/), even with a signature.",
      ],
    },
    {
      h2: "Its ethical and legal purpose",
      body: [
        "Ethically, the form respects a participant\'s autonomy over their story. Legally, it serves purposes like ethics requirements or data protection obligations. It supports professional editorial standards.",
        "None of these are guaranteed by the form alone. A badly written form that nobody reads satisfies none of them. This is true whether it is for an interview or for [medical consent forms](/medical-consent-forms/) used in healthcare.",
      ],
    },
    {
      h2: "Who signs it",
      body: [
        "Two parties normally sign. The participant confirms their agreement. The interviewer confirms the explanation was given. If the participant is a child, a parent signs on their behalf.",
      ],
    },
    {
      h2: "When you need one",
      body: [
        "You need a form whenever an interview is recorded or published. This covers research, journalism, podcasts, and UX sessions. You can start with a [simple interview consent form](/interview-consent-form-template/) for low-risk projects.",
      ],
      list: [
        "Interviews for university ethics committees or IRBs",
        "Journalism where the interviewee is named or quoted",
        "Podcasts or video intended for public release",
        "Recorded product or user research sessions",
        "Oral history and community archive projects",
      ],
    },
    {
      h2: "When you probably do not need one",
      body: [
        "Informal chats never recorded or quoted usually fall outside this need. Quick chats at conferences or gathering background context often don\'t require paper. Still, noting verbal permission is sensible.",
        "The test is whether identifiable data will be kept. If not, a formal document might be unnecessary. However, always err on the side of transparency and respect.",
      ],
    },
    {
      h2: "What it is not",
      body: [
        "A consent form is not a copyright assignment. It does not transfer ownership of words. Rights in what someone says are a separate legal question.",
        "It is also not a non-disclosure agreement (NDA). An NDA restricts what a participant says to others. A consent form restricts what the interviewer does with the recording.",
      ],
    },
    {
      h2: "Consent form versus release form",
      body: [
        "A consent form is signed before the interview. It focuses on agreement to take part. A release form is often signed after and focuses on usage rights.",
        "Many practical templates blend these elements. They ask for consent to take part and permission for specific uses. This is fine if each permission is stated clearly.",
      ],
    },
    {
      h2: "Common misconceptions",
      body: [
        "Misunderstandings recur often. A signature doesn\'t mean unlimited future use. Consent is always scoped to what the form describes.",
      ],
      list: [
        "Verbal agreement for interview doesn\'t always cover recording",
        "Anonymising a quote doesn\'t remove the need for initial consent",
        "Participants usually have a withdrawal window after signing",
        "Forms are not one-size-fits-all and should be tailored",
      ],
    },
  ],
  faqs: [
    {
      q: "Is an interview consent form a legal contract?",
      a: "It functions like a documented agreement. It proves informed consent was given on stated terms before the interview took place.",
    },
    {
      q: "Does a consent form give me copyright over what someone says?",
      a: "No. Consent to be recorded is different from ownership. Address extensive reproduction rights separately and explicitly.",
    },
    {
      q: "What is the difference between consent and assent?",
      a: "Consent is given by an adult with legal capacity. Assent is a simplified agreement given by a child alongside parental consent.",
    },
    {
      q: "Do I need a consent form for an unrecorded, informal chat?",
      a: "Usually not, if nothing will be quoted or kept as data. A brief note of verbal permission is a sensible middle ground.",
    },
    {
      q: "Is a consent form the same as a non-disclosure agreement?",
      a: "No. They point in opposite directions. Consent limits the interviewer; NDAs limit the participant. Some situations need both.",
    },
    {
      q: "Can someone withdraw consent after signing?",
      a: "Usually yes, up to a stated deadline. After publication, withdrawal may not be possible, which is why clear deadlines matter.",
    },
  ],
};
