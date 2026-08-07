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
  h1: "Informed Consent Form Example for Student Coursework Interviews",
  metaTitle: "Informed Consent Form Example for Coursework | ConsentForms.xyz",
  metaDescription:
    "A free informed consent form example for school, college and undergraduate coursework interviews, with parental permission for minors, tutor oversight and public display.",
  primaryKeyword: "informed consent form example",
  imageAlt: "Informed consent form example used for a school or college coursework interview",
  hreflang: true,
  lede: [
    "This informed consent form example fits most school and college interview projects: a student interviewing a family member, a classmate, or a local contact for a coursework assignment a tutor will mark. It is shorter than an academic research form but still covers tutor oversight and, where the interviewee is under 18, parental permission.",
    "This template is written for educational settings. It uses plain language and addresses specific needs like interviewing family or public display of work. For more advanced academic work, you might need a [dissertation interview consent form](/dissertation-interview-consent-form/).",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why a short informed consent form example is usually enough here",
      body: [
        "A funded academic study needs data controllers and ethics committee references. A school or undergraduate assignment does not. The risk profile and audience are different.",
        "Using a heavyweight form for a classroom project confuses everyone. A [simple interview consent form](/interview-consent-form-template/) that covers the essentials — purpose, recording, and supervision — works much better for students.",
        "This approach ensures that an [informed consent form](/informed-interview-consent-form/) is obtained without overwhelming the participant with technical jargon that they don\'t need to know, unlike a full [research consent form](/interview-consent-form-for-research/).",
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
        "If the interviewee is under 18, a parent should give permission alongside the young person\'s agreement. Similar to a [child travel consent form](/travel-consent-forms/child-travel-consent-form/), this ensures legal requirements are met.",
        "Keep this section short and specific. Explain what the interview is for and whether it will be recorded. Two signatures provide a clearer record than either alone.",
      ],
      list: [
        "State plainly who will see the finished project",
        "Ask separately about recording and public display",
        "Keep the language accessible to both parent and child",
      ],
    },
    {
      h2: "Marking, display and going beyond the classroom",
      body: [
        "Coursework does not always stay in the classroom. It might be marked by external moderators or entered into a school exhibition or posted online.",
        "Each is a wider audience than the interviewee may have imagined. The form should ask specifically about public display. Refer to our [recording interview consent form](/recording-interview-consent-form/) guide for storage advice.",
      ],
    },
    {
      h2: "Anonymity is harder in a small school community",
      body: [
        "Promising anonymity in a small school is often unrealistic. A description like \'my next-door neighbour\' can be identifiable to locals even without a name.",
        "Be honest with the interviewee about this reality. Avoid offering blanket promises the format cannot deliver. This maintains the integrity of the [interview consent form](/interview-consent-form/) process.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do school and college projects really need a consent form?",
      a: "Yes. Most institutions expect one if an interview is recorded or quoted. A short form creates a clear record for both parties.",
    },
    {
      q: "Does a family member need to sign a consent form too?",
      a: "Yes. Familiarity does not remove the need for clear consent. A form prevents later confusion about what was agreed.",
    },
    {
      q: "What age needs parental permission?",
      a: "Generally, anyone under 18 needs a parent\'s signature. Some schools set the threshold at 16, so check your local policy.",
    },
    {
      q: "Can the student interviewer sign the form themselves?",
      a: "Yes. The student signs to confirm they explained the project. Teachers may also countersign for public projects.",
    },
    {
      q: "What if the teacher wants to use the project as an example for future classes?",
      a: "This should be agreed to explicitly. Add a specific tick box if this is a possibility for your assignment.",
    },
    {
      q: "Is a verbal 'yes' enough for a low-stakes classroom interview?",
      a: "A written form is better. It avoids disputes once the assignment is finished. It is more reliable than a verbal agreement.",
    },
  ],
};
