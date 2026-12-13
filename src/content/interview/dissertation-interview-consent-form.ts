import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Dissertation Interview Consent Form",
  subtitle: "Consent form for interviews conducted as part of a masters or PhD thesis",
  fileStem: "dissertation-interview-consent-form",
  blocks: [
    { t: "h", text: "Project details" },
    { t: "field", label: "Thesis or dissertation title" },
    { t: "field", label: "Student name and programme" },
    { t: "field", label: "Supervisor name" },
    { t: "field", label: "University ethics approval reference" },

    { t: "h", text: "Purpose" },
    { t: "field", label: "Brief description of the research question" },

    { t: "h", text: "Participant statements" },
    { t: "check", text: "I have read the information sheet and understand the purpose of this study." },
    { t: "check", text: "I understand this interview is being conducted for a student thesis, supervised by the named supervisor." },
    { t: "check", text: "I understand my participation is voluntary and I may withdraw without giving a reason." },
    { t: "check", text: "I agree to the interview being audio recorded and transcribed." },
    { t: "check", text: "I agree to anonymised quotations appearing in the thesis." },
    { t: "check", text: "I agree to the thesis, including my anonymised quotations, being deposited in the university\'s open repository." },
    { t: "check", text: "I understand my data may be retained by the university after the student has graduated." },
    { t: "check", text: "I understand a summary of the findings may be discussed at the student\'s viva voce examination." },

    { t: "h", text: "Data protection" },
    { t: "field", label: "Who will have access to my data during and after the study" },
    { t: "field", label: "How long my data will be retained" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Student researcher signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/dissertation-interview-consent-form/",
  crumb: "Dissertation interview consent",
  siloId: "interview",
  h1: "Dissertation & Student Interview Consent Form: Free Template",
  metaTitle: "Dissertation & Student Interview Consent Form",
  metaDescription:
    "Free consent form for dissertation, masters, PhD and student coursework interviews, covering supervisor sign-off, ethics approval and data retention.",
  primaryKeyword: "consent form for research",
  imageAlt: "Consent form for research fieldwork used in a masters or PhD dissertation",
  hreflang: true,
  lede: [
    "A consent form for research fieldwork on a dissertation has to account for things a general form does not: the student conducting the interview is supervised, ethics approval usually comes from a university committee, and the eventual output — a thesis — often ends up permanently and publicly archived in an institutional repository.",
    "This template is built for masters and PhD fieldwork specifically, including the supervisor\'s name, the ethics approval reference, and a clear statement about what happens to participant data once the student has graduated and moved on.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Naming the supervisor on the consent form for research",
      body: [
        "Participants are agreeing to be interviewed by a student. It is reasonable for them to know who is overseeing that work academically. Naming the supervisor on the [interview consent form](/interview-consent-form/) gives participants a point of accountability beyond the student.",
        "This transparency is also typically expected by university ethics committees reviewing the application. It ensures that the [informed consent form](/interview-consent-form-for-research/) meets the rigorous standards required for academic research involving human participants, and it mirrors what a [research consent form](/irb-interview-consent-form/) expects.",
      ],
    },
    {
      h2: "University ethics approval, not a standalone IRB",
      body: [
        "Most dissertation research goes through a departmental or faculty research ethics committee. While this differs from a separate institutional review board, the underlying principles are similar. Record the approval reference number on the form so it can be traced.",
        "You should use whatever wording your particular committee\'s template requires. This varies more between universities than it does for IRB-governed studies. If you are unsure, consult our [interview consent form guide](/interview-consent-form/) for layout tips.",
      ],
    },
    {
      h2: "Thesis deposit in an open repository",
      body: [
        "Many universities require completed theses to be deposited in an institutional or national open-access repository. This is often permanent, with no option to withdraw the copy later. This is materially different from [medical consent forms](/medical-consent-forms/) where data might be handled differently.",
        "Participants should understand this public archiving before they agree to being quoted. Unlike a journal article that might be updated or retracted, a thesis deposit forms a permanent record of the student\'s academic work and the data collected.",
      ],
      list: [
        "Explain that the thesis is likely to be publicly accessible online indefinitely",
        "Confirm whether an embargo period is available and for how long",
        "State clearly that anonymised quotations will form part of that permanent record",
      ],
    },
    {
      h2: "Data retention after the student graduates",
      body: [
        "A student\'s access to university systems typically ends when they graduate. However, the data they collected does not simply disappear. It is usually retained by the university under its normal research data policy, sometimes for several years.",
        "A [participant interview consent form](/interview-consent-form-template/) should make this clear. Participants should know that the person they spoke to may no longer be the person responsible for their data, and who the university\'s continuing point of contact will be.",
      ],
    },
    {
      h2: "Discussion at the viva",
      body: [
        "For PhD research specifically, findings may be discussed at the viva voce examination. This includes anonymised material drawn from [qualitative interview consent form](/interview-consent-form-for-research/) sessions. The examination is conducted in front of internal and external examiners.",
        "This is a limited, professional audience rather than public disclosure. However, it is still a use of the participant\'s material that is worth naming explicitly. It ensures the participant is fully aware of how their contributions will be evaluated.",
      ],
    },
    {
      h2: "Practical differences from a funded research project",
      body: [
        "Dissertation fieldwork is usually unfunded, single-researcher, and time-limited to the length of the degree. That changes a few practical details. There is rarely a research team to hand data to if the student is unreachable.",
        "Building in the supervisor or department as an ongoing contact matters more here than in a larger project. Ensure your form reflects these institutional realities. For a practical worked example, see the [interview consent form template](/interview-consent-form-template/), which you can adapt for student use.",
      ],
    },
    {
      h2: "Tutor and teacher oversight",
      body: [
        "Since the student is not a professional researcher, name the supervising teacher on the form. This gives the interviewee a point of contact for any concerns.",
        "It also gives the school a record that the assignment was properly supervised. This is vital if the project is displayed publicly or if questions arise later.",
      ],
    },
    {
      h2: "Interviewing family members or classmates",
      body: [
        "Many student assignments involve family or friends. Familiarity can make consent feel like a mere formality, but it should still be documented properly on a student interview consent form.",
        "A relative reading a specific form and signing it is different from an informal chat. The form protects both parties if the material is shared more widely.",
      ],
    },
    {
      h2: "Parental permission where the interviewee is a minor",
      body: [
        "If the interviewee is under 18, a parent should give permission alongside the young person\'s agreement. This ensures the safeguarding and legal requirements for working with minors are met.",
        "Keep this section short and specific. Explain what the interview is for and whether it will be recorded. Two signatures provide a clearer record than either alone.",
      ],
      list: [
        "State plainly who will see the finished project",
        "Ask separately about recording and public display",
        "Keep the language accessible to both parent and child",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a dissertation interview need formal ethics approval?",
      a: "Almost always, yes. Universities generally require ethics approval for any research involving human participants, including undergraduate, masters and PhD dissertations, even where the study is low-risk.",
    },
    {
      q: "Why does the supervisor need to be named on the consent form?",
      a: "Naming the supervisor gives the participant a point of academic accountability beyond the student. Most university ethics committees expect this as standard practice to ensure proper oversight of student researchers.",
    },
    {
      q: "Can a participant withdraw after the thesis has been submitted?",
      a: "Generally only up to a stated deadline, such as the point of thesis submission or repository deposit. Once a thesis is deposited in an open repository, removing or altering it is often impractical.",
    },
    {
      q: "What happens to my data once the student graduates?",
      a: "Responsibility for the data usually transfers to the university under its research data retention policy. The consent form should state who that continuing point of contact is and how long the data will be kept.",
    },
    {
      q: "Will my interview be discussed at the student\'s viva?",
      a: "For PhD research, findings drawn from interviews may be discussed with examiners at the viva voce examination. This is a private academic discussion rather than public disclosure, but it should be mentioned on the consent form.",
    },
    {
      q: "Is a masters dissertation consent form different from a PhD one?",
      a: "The core elements are the same, but PhD fieldwork more often involves a formal viva and a longer ethics review process. Adjust the viva reference and the level of ethics detail to match your specific programme\'s requirements.",
    },
  ],
};