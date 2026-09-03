import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Photography Consent Form",
  subtitle: "Consent to be photographed at an event, school, clinic or workplace",
  fileStem: "photography-consent-form",
  blocks: [
    { t: "h", text: "Event or setting details" },
    { t: "field", label: "Name of event, school, clinic or workplace" },
    { t: "field", label: "Date and location" },
    { t: "field", label: "Photographer or staff member taking photographs" },

    { t: "h", text: "Subject details" },
    { t: "field", label: "Full legal name of subject" },
    { t: "field", label: "Date of birth (if minor)" },
    { t: "field", label: "Relationship to organisation (student, patient, employee, attendee)" },

    { t: "h", text: "Consent for being photographed" },
    { t: "check", text: "I consent to being photographed during this event or visit." },
    { t: "check", text: "I understand photographs may be used for the purposes described below." },
    { t: "check", text: "I understand I can decline to be photographed without affecting my treatment, enrolment or attendance." },

    { t: "h", text: "Purposes of use" },
    { t: "check", text: "Internal records only" },
    { t: "check", text: "School or clinic newsletter or website" },
    { t: "check", text: "Public marketing or promotional materials" },
    { t: "check", text: "Social media accounts" },
    { t: "field", label: "Any other specific purpose" },

    { t: "h", text: "Data protection acknowledgement" },
    { t: "check", text: "I understand my photograph is personal data and will be stored and used according to the organisation's privacy policy." },
    { t: "check", text: "I understand I may withdraw consent at any time by contacting the organisation in writing." },

    { t: "h", text: "Parent or guardian (if subject is a minor)" },
    { t: "field", label: "Parent/guardian full name" },
    { t: "field", label: "Relationship to subject" },
    { t: "field", label: "Contact phone number and email" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Subject or parent/guardian signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Staff member or photographer signature" },
  ],
};

export const content: PageContent = {
  path: "/photo-release-forms/photography-consent-form/",
  crumb: "Photography consent form",
  siloId: "photo",
  primaryKeyword: "photography consent form",
  imageAlt: "Photography consent form signed before photographs are taken at a school event",
  hreflang: true,
  h1: "Photography Consent Form: Permission to Be Photographed at an Event, School or Clinic",
  metaTitle: "Photography Consent Form Template (Free) | ConsentForms.xyz",
  metaDescription:
    "A free photography consent form for schools, clinics, workplaces and events, covering US, UK, Canadian, Australian and NZ consent rules before photos are taken.",
  lede: [
    "A photography consent form is signed before photographs are taken, not afterwards, and it records that a person or their guardian agreed to be photographed at a specific event, school, clinic or workplace. This differs from a general photo release form, which usually deals with how an already-taken picture may be published rather than whether taking it was permitted at all.",
    "This page covers consent forms for photographs used by schools running open days, clinics documenting patient visits, employers at conferences, and event organisers, along with what United States, United Kingdom, Canadian, Australian and New Zealand rules expect before a camera is even raised.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "When a photography consent form is required",
      body: [
        "A photography consent form protects both the subject and the organisation by settling the question of permission before an image exists, rather than negotiating usage rights after the fact.",
        "Schools running an open day, clinics photographing a procedure for training, and employers documenting a conference all benefit from asking attendees to sign consent forms for photographs at check-in.",
        "This is distinct from a [photo release form](/photo-release-forms/photo-release-form/), which more often applies once a specific usable image already exists and needs a publication decision.",
      ],
    },
    {
      h2: "Photography permission before a session",
      body: [
        "A consent for photography form should be offered before a session, event, or appointment begins. It gives the subject a genuine choice about being photographed and records the purpose in plain language instead of relying on a sign at the venue entrance.",
        "A photography permission form is especially useful for school portraits, clinic documentation, workplace headshots, and community events. Ask separately about public publication, because consent to take a photograph does not automatically grant every later usage right; a [photo release form](/photo-release-forms/photo-release-form/) handles that broader decision.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada, Australia and New Zealand",
      body: [
        "Expectations around consent for photography vary sharply by jurisdiction and setting, so check the framework relevant to your school, clinic or workplace before an event.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "US right of publicity law is state-specific, and some states treat photographing someone in a private clinical setting very differently from photographing them at a public event, so a photography consent form should match local practice.",
            "Healthcare settings additionally need to consider HIPAA, since a patient photograph can be protected health information requiring its own [HIPAA consent form](/hipaa-consent-forms/).",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "Photographing an identifiable person creates personal data under UK GDPR and the Data Protection Act 2018, so schools and NHS settings usually need a documented lawful basis, most often consent captured on a picture consent form before the camera is used.",
            "NHS trusts typically separate consent for clinical photography from consent for any wider publicity use, echoing the layered approach used in [NHS consent forms](/nhs-consent-forms/).",
          ],
        },
        {
          h3: "Canada",
          body: [
            "PIPEDA requires meaningful consent before personal information, including a photograph, is collected for a purpose the subject would not reasonably expect, so a photography consent form should state the purpose clearly at the outset.",
            "In Quebec, the Civil Code's right to one's own image means consent is expected even for photographs taken for internal or archival purposes, not only for external publication.",
          ],
        },
        {
          h3: "Australia and New Zealand",
          body: [
            "Australia's Privacy Act 1988 treats a recognisable photograph as personal information once it is collected in a professional or clinical context, so many organisations obtain consent before, not after, taking the picture.",
            "New Zealand's Privacy Act 2020 sets a comparable expectation, meaning schools and clinics across both countries generally run similar photography consent processes.",
          ],
        },
      ],
    },
    {
      h2: "Photography consent in schools",
      body: [
        "Schools commonly collect a single consent form for photographs at enrolment covering the school year, layered so parents can approve internal use while declining public website or social media use.",
        "Photography at sports days, plays and trips should still respect any earlier opt-out, so staff need a simple way to check status before a specific shoot, not just a filing cabinet record checked once a year.",
      ],
      list: [
        "Internal yearbook and classroom display use",
        "Newsletter or printed prospectus use",
        "Public school website use",
        "Social media posting, addressed on the [social media photo consent form](/photo-release-forms/social-media-photo-consent-form/) page",
      ],
    },
    {
      h2: "Photography consent in clinics and workplaces",
      body: [
        "Clinics photographing a patient for treatment records, training, or before-and-after documentation need explicit consent separate from general treatment consent, since the photograph itself is a distinct piece of sensitive data.",
        "Employers photographing staff at conferences or internal events should clarify whether images might appear in external recruitment marketing, since a candid conference photo consent form rarely covers that broader use automatically.",
      ],
    },
    {
      h2: "Declining to be photographed",
      body: [
        "A photography consent form should make clear that declining does not affect treatment, enrolment, employment or entry to an event, since consent obtained under implied pressure is weaker consent.",
        "Practical alternatives include seating declining attendees away from the main camera area, or issuing a visible marker such as a lanyard so photographers can identify who has opted out during a busy event.",
      ],
    },
    {
      h2: "What to do once photographs exist",
      body: [
        "Once photography has taken place under a signed consent form, publication decisions should still follow the specific purposes the subject agreed to, rather than the broadest possible reading of the form.",
        "If a new use arises later, such as reusing an old school photo in a fresh prospectus, treat it like a fresh [photo release form](/photo-release-forms/photo-release-form/) decision rather than assuming the original consent still applies.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the difference between a photography consent form and a photo release form?",
      a: "A photography consent form covers permission to take a photograph in the first place. A photo release form covers how an existing photograph may later be published or used.",
    },
    {
      q: "Do schools need consent before every photography session?",
      a: "Many schools collect a single annual consent form for photographs, but should still respect any opt-out at individual events like sports days or school plays.",
    },
    {
      q: "Can a patient refuse to be photographed in a clinic?",
      a: "Yes. Declining should never affect treatment. Clinics should obtain a separate photography consent form distinct from general treatment consent for any clinical images.",
    },
    {
      q: "Is a photography consent form required under UK GDPR?",
      a: "A documented lawful basis is required, and consent is the most common choice for identifiable photographs, so most UK schools and clinics use a written consent form.",
    },
    {
      q: "What happens if someone withdraws consent for photography later?",
      a: "Future photography and use should stop once consent is withdrawn. Already-published materials may not be recoverable, so log withdrawal requests promptly.",
    },
    {
      q: "Does a workplace need consent to photograph employees at a conference?",
      a: "Generally yes, especially if photos may be used externally in recruitment or marketing. Clarify the intended use on the photography consent form before the event.",
    },
    {
      q: "Are photography consent rules different for children?",
      a: "Yes. A parent or guardian typically signs on a child's behalf, and schools often separate internal use from any public website or social media use for extra protection.",
    },
    {
      q: "What is a photograph consent form?",
      a: "It is a written record that a person, or their parent or guardian, agreed to be photographed for a stated purpose. It is normally completed before the camera is used and should not be confused with a later publication release.",
    },
    {
      q: "When should I use a photography permission form?",
      a: "Use one before a school, clinic, workplace, event, or portrait session when an identifiable person will be photographed. State whether the images are for records, internal communications, marketing, social media, or another specific purpose.",
    },
  ],
};
