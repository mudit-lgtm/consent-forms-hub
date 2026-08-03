import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Video Release Form",
  subtitle: "Consent for filming and distribution of footage across broadcast, streaming and web",
  fileStem: "video-release-form",
  blocks: [
    { t: "h", text: "Subject details" },
    { t: "field", label: "Full legal name of subject" },
    { t: "field", label: "Date of birth (if minor)" },
    { t: "field", label: "Address" },
    { t: "field", label: "Phone number and email" },

    { t: "h", text: "Footage details" },
    { t: "field", label: "Description of footage or production" },
    { t: "field", label: "Date and location filmed" },
    { t: "field", label: "Production company or organisation name" },
    { t: "field", label: "Approximate running time subject appears in" },

    { t: "h", text: "Distribution channels approved" },
    { t: "check", text: "Broadcast television" },
    { t: "check", text: "Streaming platforms" },
    { t: "check", text: "Website and online marketing" },
    { t: "check", text: "Social media accounts" },
    { t: "check", text: "Paid advertising campaigns" },
    { t: "field", label: "Geographic scope of distribution" },
    { t: "field", label: "Duration of distribution rights" },

    { t: "h", text: "Voice and audio consent" },
    { t: "check", text: "I consent to my voice being recorded and included in the footage." },
    { t: "check", text: "I consent to my name or title appearing on screen or in captions." },

    { t: "h", text: "Compensation" },
    { t: "field", label: "Compensation offered, if any" },

    { t: "h", text: "Consent statement" },
    { t: "check", text: "I grant permission for the footage described above to be recorded, edited and distributed as specified." },
    { t: "check", text: "I understand editing may alter context and I have had the opportunity to ask about how footage will be used." },
    { t: "check", text: "I understand I may withdraw consent for future distribution at any time in writing." },
    { t: "check", text: "I release the production company from claims arising from lawful use of the footage." },

    { t: "h", text: "Parent or guardian (if subject is a minor)" },
    { t: "field", label: "Parent/guardian full name" },
    { t: "field", label: "Relationship to subject" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Subject or parent/guardian signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Production representative signature" },
  ],
};

export const content: PageContent = {
  path: "/photo-release-forms/video-release-form/",
  crumb: "Video release form",
  siloId: "photo",
  primaryKeyword: "video release form",
  imageAlt: "Video release form signed before footage is distributed on broadcast and streaming platforms",
  hreflang: true,
  h1: "Video Release Form: Free Template for Filming and Footage Distribution",
  metaTitle: "Video Release Form Template (Free) | ConsentForms.xyz",
  metaDescription:
    "A free video release form covering filming, voice recording and footage distribution across broadcast, streaming and social media, with a fill-online option.",
  lede: [
    "A video release form is a signed agreement that permits a production company, business or school to record someone on camera and distribute the resulting footage through channels such as broadcast, streaming, a website or social media. It goes further than a video consent form for a single appearance, because moving footage typically captures voice, movement and extended context that a still photo does not.",
    "This page explains how a video release form and release form differs from a still photo release, what to specify about footage release scope, and how to handle voice recording, editing and long-term distribution across broadcast and online platforms.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "Why video needs its own release form",
      body: [
        "Video captures more than a photograph: voice, movement, body language and surrounding context all appear in footage in ways that raise separate media consent questions.",
        "A subject might be comfortable appearing in a still image but uneasy about their voice or unscripted comments being broadcast, so a video release form should ask about these elements separately rather than lumping them into one generic clause.",
        "Editing also changes context in video far more than cropping a photograph does, so a footage release should acknowledge that the final cut may differ from what was filmed on the day.",
      ],
    },
    {
      h2: "Distribution channels: broadcast, streaming and online",
      body: [
        "A video release form should list every channel the footage might reach, since consent for a company training video does not automatically cover a public streaming release or paid advertising campaign.",
      ],
      list: [
        "Broadcast television, including news and documentary use",
        "Streaming platforms such as a company's own video library or third-party services",
        "Website embedding and online marketing pages",
        "Social media accounts, addressed further for photos on the [social media photo consent form](/photo-release-forms/social-media-photo-consent-form/) page",
        "Paid advertising campaigns across digital and broadcast media",
      ],
    },
    {
      h2: "Voice recording and on-screen identification",
      body: [
        "Recording someone's voice alongside their image raises its own media consent question, since voice can be as identifying as a face and some jurisdictions treat it as separate personal data.",
        "A video release form should state whether the subject's name or title will appear on screen or in captions, and whether interview answers may be edited or shortened before broadcast.",
      ],
    },
    {
      h2: "Compensation for video appearances",
      body: [
        "Paid actors, presenters and interview subjects usually expect compensation terms in writing, distinct from an unpaid customer testimonial video shot for a company website.",
        "Where footage will be licensed commercially or resold to third parties, a [model release form](/photo-release-forms/model-release-form/) style compensation clause is often more appropriate than a simple unpaid consent form and release form.",
      ],
    },
    {
      h2: "Filming children and vulnerable subjects on video",
      body: [
        "Filming a minor requires guardian consent, and many schools separate consent for internal training footage from consent for any footage intended for public distribution or fundraising campaigns.",
        "Clinics and care settings filming patients or residents should treat video release with the same care as [medical consent forms](/medical-consent-forms/), since footage can reveal more clinical detail than a single photograph.",
      ],
    },
    {
      h2: "Withdrawing consent for distributed footage",
      body: [
        "Withdrawing consent for a video is often more complicated than for a photo, since broadcast footage may already have aired and streaming platforms can take time to remove a video after a takedown request.",
        "A video release form should set realistic expectations: future distribution can usually stop promptly, but already-broadcast or widely shared footage may remain in circulation despite a later withdrawal request.",
      ],
    },
  ],
  faqs: [
    {
      q: "How is a video release form different from a photo release form?",
      a: "A video release form covers moving footage, voice recording and editing, and typically lists distribution channels such as broadcast and streaming that a still photo release does not address.",
    },
    {
      q: "Does a video release form need to mention voice recording separately?",
      a: "Yes. Voice can be treated as separate personal data in some jurisdictions, so the form should ask explicitly whether the subject consents to their voice being recorded and distributed.",
    },
    {
      q: "Can footage be edited after someone signs a video release form?",
      a: "Usually yes, within the scope agreed. The release should acknowledge that editing may shorten or reframe the footage compared with what was originally filmed.",
    },
    {
      q: "Do I need separate releases for broadcast and social media distribution?",
      a: "It is best practice to list each channel explicitly. A release covering internal training use does not automatically extend to public broadcast or paid advertising.",
    },
    {
      q: "Can someone withdraw consent after a video has aired?",
      a: "Future distribution can usually be stopped, but already-broadcast or widely shared footage may not be fully recoverable, so set realistic expectations in the release.",
    },
    {
      q: "Do minors need parental consent to appear in a video?",
      a: "Yes, a parent or guardian should sign on a minor's behalf, and schools often separate consent for internal footage from consent for public or fundraising distribution.",
    },
    {
      q: "Should paid presenters sign a different document than unpaid interview subjects?",
      a: "Paid appearances usually need clearer compensation and licensing terms, closer to a [model release form](/photo-release-forms/model-release-form/), while unpaid subjects can use a simpler video release.",
    },
  ],
};
