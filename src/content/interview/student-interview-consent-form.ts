import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Student Interview Consent Form",
  subtitle: "Consent form for school, college and undergraduate coursework interviews",
  fileStem: "student-interview-consent-form",
  blocks: [
    { t: "h", text: "Project details" },
    { t: "field", label: "Assignment or project title" },
    { t: "field", label: "Student name and class/course" },
    { t: "field", label: "Teacher or tutor name" },

    { t: "h", text: "Purpose" },
    {
      t: "p",
      text: "This interview is being carried out as part of a school, college or coursework assignment. It is low-risk and supervised by the named teacher or tutor.",
    },
    { t: "field", label: "Brief description of the assignment" },

    { t: "h", text: "Participant statements" },
    { t: "check", text: "I understand this interview is for a coursework assignment and may be seen by a teacher or tutor for marking." },
    { t: "check", text: "I agree to take part voluntarily and understand I can stop at any time." },
    { t: "check", text: "I agree to the interview being audio or video recorded." },
    { t: "check", text: "I agree to my name being used in the finished project." },
    { t: "check", text: "I agree to my answers being used anonymously only." },
    { t: "check", text: "I understand the finished project may be displayed or presented publicly (e.g. in class, at an exhibition, or online)." },

    { t: "h", text: "Parental or guardian permission (required if interviewee is under 18)" },
    { t: "field", label: "Parent/guardian name" },
    { t: "check", text: "As parent/guardian, I give permission for my child to be interviewed for this project." },
    { t: "sig", label: "Parent/guardian signature" },
    { t: "field", label: "Date" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Interviewee signature (if 18 or over)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Student (interviewer) signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/student-interview-consent-form/",
  crumb: "Student interview consent",
  siloId: "interview",
  h1: "Student Interview Consent Form: Free Template for Coursework",
  metaTitle: "Student Interview Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free interview consent form for school, college and undergraduate coursework projects, with parental permission for minors, tutor oversight and public display of work.",
  lede: [
    "Most school and college interview projects are low-risk: a student interviewing a family member, a classmate, or a local contact for a coursework assignment that a tutor will mark. The consent form needed here is much shorter than an academic research form, but it still has to cover two things schools and colleges routinely ask for — tutor oversight and, where the interviewee is under 18, parental permission.",
    "This template is written for that setting: plain language, no ethics-board terminology, and specific attention to interviewing family or classmates and to the fact that the finished project may be marked, displayed, or shown publicly.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why a full research consent form is usually overkill here",
      body: [
        "A funded academic study needs data controllers, retention schedules and ethics committee references. A GCSE media project or a first-year undergraduate assignment does not. The risk profile is different, the audience is different, and using a heavyweight academic form for a classroom project tends to confuse both the interviewer and the person being interviewed. A shorter, plainer form that still covers the essentials — what it is for, whether it will be recorded, whether names are used, and who is supervising — does the job better.",
      ],
    },
    {
      h2: "Tutor and teacher oversight",
      body: [
        "Because the student is not yet a professional researcher, it helps to name the supervising teacher or tutor on the form. This gives the interviewee a point of contact if they have concerns, and it also gives the school or college a record that the assignment was properly supervised, which matters if the project is later selected for display or the interviewee raises a query.",
      ],
    },
    {
      h2: "Interviewing family members or classmates",
      body: [
        "A large share of school and college interview assignments involve people the student already knows well — a parent, a grandparent, a friend, a classmate. This is worth naming explicitly on or alongside the form, since familiarity can make consent feel like a formality when it should not be. A relative agreeing informally over dinner is not the same as a relative reading a short, specific form and signing it; the form protects both parties if the interview material is later shared more widely than expected.",
      ],
    },
    {
      h2: "Parental permission where the interviewee is a minor",
      body: [
        "If the person being interviewed is under 18, a parent or guardian should give permission in addition to the young person's own agreement to take part. Keep this section short and specific: what the interview is for, whether it will be recorded, and whether the finished project might be shown beyond the classroom. Two signatures — the young interviewee's assent and the parent's consent — give a clearer record than either alone.",
      ],
      list: [
        "State plainly who will see the finished project",
        "Ask separately about recording and about public display",
        "Keep the language accessible to both the parent and the young person",
      ],
    },
    {
      h2: "Marking, display and going beyond the classroom",
      body: [
        "Coursework does not always stay in the classroom. It may be marked by an external moderator, entered into a school exhibition, presented at an open evening, or posted to a class blog or portfolio site. Each of these is a wider audience than the interviewee may have imagined when they agreed to help with 'a school project', so the form should ask specifically about public display rather than assuming that 'for my coursework' covers everything that might follow.",
      ],
    },
    {
      h2: "Anonymity is harder in a small school community",
      body: [
        "Promising anonymity within a small school, college or local community is often unrealistic — a description like 'a teacher at my school' or 'my next-door neighbour' can be identifiable to anyone who knows the context, even without a name attached. Be honest with the interviewee about how identifiable an anonymised answer might realistically be, rather than offering a blanket promise the format cannot deliver.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do school and college projects really need a consent form?",
      a: "Most schools and colleges expect one wherever an interview will be recorded, quoted by name, or displayed beyond the classroom, even for a low-risk assignment. A short form takes a few minutes and creates a clear record that both the interviewee and the tutor can refer back to.",
    },
    {
      q: "Does a family member need to sign a consent form too?",
      a: "Yes, if the interview will be recorded, quoted or used in a project that might be shown to others. Familiarity does not remove the need for clear, specific consent, and a short form prevents any later confusion about what was agreed.",
    },
    {
      q: "What age needs parental permission?",
      a: "As a general rule, anyone under 18 should have a parent or guardian sign in addition to giving their own agreement, though some schools set the threshold at 16 for lower-risk classroom activities. Check your school or college's own policy, since this varies.",
    },
    {
      q: "Can the student interviewer sign the form themselves?",
      a: "Yes, the student conducting the interview should sign to confirm they explained the project and its intended use. If the student interviewer is themselves under 18, some schools also ask a teacher to countersign, particularly where the project will be displayed publicly.",
    },
    {
      q: "What if the teacher wants to use the project as an example for future classes?",
      a: "That is a separate use from marking the current assignment and should be agreed to explicitly, ideally at the time the original consent is given rather than assumed afterwards. Add a specific tick box if this is a realistic possibility for your assignment.",
    },
    {
      q: "Is a verbal 'yes' enough for a low-stakes classroom interview?",
      a: "It is better than nothing, but a short written form is still worth using wherever the interview will be recorded or the project might be shown beyond the classroom, since a written record avoids disputes about what was actually agreed once the assignment is finished and marked.",
    },
  ],
};
