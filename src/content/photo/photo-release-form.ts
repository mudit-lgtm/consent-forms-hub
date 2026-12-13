import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Photo Release Form",
  subtitle: "General usage rights for a photograph across print, web and advertising",
  fileStem: "photo-release-form",
  blocks: [
    { t: "h", text: "Subject details" },
    { t: "field", label: "Full legal name of subject" },
    { t: "field", label: "Date of birth (if minor)" },
    { t: "field", label: "Address" },
    { t: "field", label: "Phone number and email" },

    { t: "h", text: "Photograph details" },
    { t: "field", label: "Description of photograph(s) or shoot" },
    { t: "field", label: "Date and location taken" },
    { t: "field", label: "Photographer or organisation name" },

    { t: "h", text: "Usage rights granted" },
    { t: "check", text: "Website and online marketing" },
    { t: "check", text: "Print materials (brochures, flyers, posters)" },
    { t: "check", text: "Paid advertising (print or digital)" },
    { t: "check", text: "Social media accounts" },
    { t: "check", text: "Internal training or archival use only" },
    { t: "field", label: "Geographic scope of use (worldwide, national, local)" },
    { t: "field", label: "Duration of usage rights (or indefinite)" },

    { t: "h", text: "Identification and credit" },
    { t: "check", text: "I agree to be identified by name alongside the photograph" },
    { t: "check", text: "I prefer to remain unnamed in any caption" },
    { t: "field", label: "Photo credit line, if applicable" },

    { t: "h", text: "Compensation" },
    { t: "field", label: "Compensation offered, if any (fee, print, or none)" },

    { t: "h", text: "Consent statement" },
    { t: "check", text: "I grant permission for my photograph to be used as described above." },
    { t: "check", text: "I understand I may withdraw consent for future use at any time in writing." },
    { t: "check", text: "I release the photographer and organisation from claims arising from lawful use of the image." },

    { t: "h", text: "Parent or guardian (if subject is a minor)" },
    { t: "field", label: "Parent/guardian full name" },
    { t: "field", label: "Relationship to subject" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Subject or parent/guardian signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Photographer/organisation representative signature" },
  ],
};

export const content: PageContent = {
  path: "/photo-release-forms/photo-release-form/",
  crumb: "Photo release form",
  siloId: "photo",
  primaryKeyword: "photo release form",
  imageAlt: "Photo release form granting usage rights for a photograph in print and online",
  hreflang: true,
  h1: "Photo Release & Photography Consent Form: Free Template",
  metaTitle: "Photo Release & Photography Consent Form (Free)",
  metaDescription:
    "Free photo release and photography consent form covering print, web and advertising rights and being photographed at events, schools or clinics.",
  lede: [
    "A photo release form is a signed agreement in which a subject grants a photographer, business or publisher the right to use their photograph in specified ways, such as a website, a brochure or a paid advertisement. It is the broadest document in this silo, useful whenever the goal is simply to secure usage rights rather than to record consent for a specific event or commercial licensing deal.",
    "This page explains what usage rights to spell out, how long a release should last, and how a photo release form differs from the more specific documents covered elsewhere in this consent form and release form family.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "What a photo release form actually grants",
      body: [
        "Signing a photo release form does not transfer copyright in the image, which normally stays with the photographer; it grants the organisation permission to use the subject's likeness in agreed ways.",
        "A well-drafted image consent form, also known as a picture consent form or media consent form, separates categories of use so the subject knows exactly where their likeness might appear in print or online.",
        "Vague wording like 'any purpose' is harder to enforce and more likely to be challenged later, so list specific channels rather than relying on a single blanket clause.",
      ],
    },
    {
      h2: "Photo release waivers and common names",
      body: [
        "A photo release waiver is another common name for a short agreement that records permission to use an identifiable person's likeness. Organisations may also call it a picture release form, photo authorization, or consent form for photographs; the important question is what use the signer actually approves.",
        "This free photo release form is designed for general print, web, advertising, and social media permissions. If the purpose is permission to take photographs during a session, use the photography-permission section below instead. If both still images and filming are involved, review the [photo and video release form](/photo-release-forms/video-release-form/) option.",
      ],
    },
    {
      h2: "Scope, duration and geographic reach",
      body: [
        "A picture consent form should state whether rights are worldwide or limited to a specific country, and whether use is indefinite or tied to a campaign with a defined end date.",
        "Businesses running a short seasonal promotion often set a fixed expiry, while a school yearbook programme may prefer indefinite internal use paired with separate consent for external publicity.",
      ],
      list: [
        "Website and online marketing use",
        "Printed brochures, posters and signage",
        "Paid digital or print advertising campaigns",
        "Social media posting, addressed further on the [social media photo consent form](/photo-release-forms/social-media-photo-consent-form/) page",
        "Internal archival or training use only",
      ],
    },
    {
      h2: "Photo release forms for businesses versus schools",
      body: [
        "A business collecting customer testimonial photos usually wants marketing-focused usage rights and may offer a small incentive or discount in exchange for a signed image consent form.",
        "A school photographing pupils for a website or prospectus instead needs guardian consent, often layered so that internal use, printed materials, and public website photos each require a separate checkbox.",
        "Clubs and gyms sit somewhere between the two, frequently reusing a media consent form or general release annually rather than obtaining a fresh signature for every individual event or training session.",
      ],
    },
    {
      h2: "Compensation, credit and copies of the image",
      body: [
        "Some subjects expect a photo credit line, a copy of the finished image, or a small fee in exchange for signing, and this should be agreed and written into the release rather than promised verbally.",
        "Commercial photography with paid models is usually better served by a full [model release form](/photo-release-forms/model-release-form/), which sets out compensation and licensing terms in more detail than a general release.",
      ],
    },
    {
      h2: "Withdrawing consent after signing",
      body: [
        "Most tier-1 privacy frameworks allow a subject to withdraw consent for future use of their photograph, even after signing a photo release form, though material already published in fixed formats may remain in circulation.",
        "Organisations should log withdrawal requests and remove the photo from any digital library so it is not accidentally reused in a later campaign or publication.",
      ],
    },
    {
      h2: "Photo release forms versus video release forms",
      body: [
        "A still photograph and a video recording raise slightly different consent issues, since video may capture voice, movement and extended context that a single photo does not.",
        "If your project involves filming rather than still images, use a [video release form](/photo-release-forms/video-release-form/) instead, since it addresses distribution channels such as broadcast and streaming that a photo release does not cover.",
      ],
    },
    {
      h2: "Photography permission before a session",
      body: [
        "A consent for photography form should be offered before a session, event, or appointment begins. It gives the subject a genuine choice about being photographed and records the purpose in plain language instead of relying on a sign at the venue entrance.",
        "A photography permission form is especially useful for school portraits, clinic documentation, workplace headshots, and community events. Ask separately about public publication, because consent to take a photograph does not automatically grant every later usage right; a photo release form handles that broader decision.",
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
      h2: "Declining to be photographed",
      body: [
        "A photography consent form should make clear that declining does not affect treatment, enrolment, employment or entry to an event, since consent obtained under implied pressure is weaker consent.",
        "Practical alternatives include seating declining attendees away from the main camera area, or issuing a visible marker such as a lanyard so photographers can identify who has opted out during a busy event.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a photo release form give away copyright in the image?",
      a: "No. Copyright normally stays with the photographer. A photo release form only grants the organisation permission to use the subject's likeness in the ways described.",
    },
    {
      q: "How long should a photo release form remain valid?",
      a: "State a specific duration or campaign end date where possible. Indefinite releases are common for archival or internal use but should still be reviewable on request.",
    },
    {
      q: "Can a business use a customer photo in an advert without a release?",
      a: "Generally no, if the person is identifiable and the use is commercial. A signed photo release form or image consent form protects the business from later disputes.",
    },
    {
      q: "What is the difference between a photo release and a photography consent form?",
      a: "A photo release covers how an existing photograph may be used. A photography consent form covers permission to take the photograph in the first place, such as at an event or clinic.",
    },
    {
      q: "Can a subject ask for a photo to be removed later?",
      a: "Yes, most frameworks allow withdrawal for future use. Already-printed materials may not be recoverable, but digital use should stop once consent is withdrawn.",
    },
    {
      q: "Do minors need a different photo release form?",
      a: "A parent or legal guardian should sign on behalf of a minor. Many schools also ask the child to acknowledge the form once they are old enough to understand it.",
    },
    {
      q: "Is a witness required on a photo release form?",
      a: "Not usually for general use, but higher-value commercial deals benefit from a witness signature, similar to the extra formality used in a [model release form](/photo-release-forms/model-release-form/).",
    },
    {
      q: "Is a photo release waiver the same as a photo release form?",
      a: "Usually, yes. Photo release waiver, picture release form, and photo release form are often used for the same general permission document. Read the actual usage clauses rather than relying on the title alone.",
    },
    {
      q: "What are consent forms for photographs used for?",
      a: "They record permission before an organisation publishes or otherwise uses an identifiable person's image. The form should name the intended channels, such as a website, print campaign, advertising, or social media.",
    },
    {
      q: "Can I use a free photo release form for both photographs and video?",
      a: "Only if it clearly covers moving images, audio, editing, and the intended distribution. For a project involving filming, use a dedicated [video release form](/photo-release-forms/video-release-form/) so those rights are not left unclear.",
    },
  ],
};
