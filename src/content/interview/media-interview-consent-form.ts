import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Media / Broadcast Interview Consent Form",
  subtitle: "Contributor release for TV, news and broadcast production interviews",
  fileStem: "media-interview-consent-form",
  blocks: [
    { t: "h", text: "Production details" },
    { t: "field", label: "Programme, bulletin or production title" },
    { t: "field", label: "Broadcaster / production company" },
    { t: "field", label: "Producer name and contact" },
    { t: "field", label: "Date and location of filming" },

    { t: "h", text: "Contributor release" },
    { t: "check", text: "I agree to appear on camera and have my likeness, voice and words recorded for this production." },
    { t: "check", text: "I agree to being filmed as part of general b-roll or cutaway footage in addition to my direct interview." },
    { t: "check", text: "I understand my contribution may be edited, shortened or reordered for broadcast." },
    { t: "check", text: "I understand there is no right of approval over the final broadcast edit." },

    { t: "h", text: "Broadcast, syndication and archive use" },
    { t: "check", text: "I agree to my contribution being broadcast on the named programme's first transmission." },
    { t: "check", text: "I agree to my contribution being repeated, re-broadcast, or syndicated to other channels within the broadcaster's network." },
    { t: "check", text: "I agree to footage of my contribution being retained in the broadcaster's archive and reused in future productions, including retrospectives and anniversary programming." },
    { t: "check", text: "I agree to short extracts of my contribution being used in trailers and on-air promotion for this programme." },
    { t: "field", label: "Geographic or territorial limits on broadcast/syndication, if any" },

    { t: "h", text: "Compensation and expenses" },
    { t: "field", label: "Appearance fee or expenses agreed, if any" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Contributor signature" },
    { t: "field", label: "Contributor name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Producer signature" },
    { t: "field", label: "Producer name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/media-interview-consent-form/",
  crumb: "Media interview consent forms",
  siloId: "interview",
  h1: "Media / Broadcast Interview Consent Form: Free Template and Guide",
  metaTitle: "Media Interview Consent Form | ConsentForms.xyz",
  metaDescription:
    "Free media interview consent form covering on-camera likeness, b-roll, broadcaster network syndication, archive reuse and trailer clearance.",
  primaryKeyword: "media interview consent form",
  imageAlt: "Media interview consent form for broadcast contributor likeness and syndication rights",
  hreflang: true,
  lede: [
    "A media or broadcast interview consent form is a contributor release: the document a TV crew, news team or production company asks a contributor to sign before their footage is broadcast. It is built around production realities that print and podcast forms do not need to address — b-roll, syndication across a broadcaster's network, archive reuse years later, and clearance for trailers and repeats.",
    "This page deals only with broadcast and TV/news production concerns. If you are asking about voice-only recording or transcripts, see the podcast consent page; if you are asking about editing and framing of the footage itself for online video, see the video interview consent page.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why a media interview consent form needs its own release",
      body: [
        "Print and audio interviews are usually published once. A standard [interview consent form](/interview-consent-form/) covers basic usage, but broadcast footage behaves differently. A clip can appear in the original bulletin and get repeated later.",
        "It might be pulled into a regional feed or sit in an archive for a decade. A contributor release establishes how far this reuse goes. Similar to [medical consent forms](/medical-consent-forms/), these documents require clear terms for long-term data usage and storage.",
      ],
    },
    {
      h2: "Likeness in footage, including b-roll and cutaways",
      body: [
        "An interview is only part of what gets filmed. Crews shoot general b-roll, such as walking shots or reaction cutaways. This may include the contributor without them speaking on camera.",
        "This footage is used to cover edits and pace the story. It shows the contributor's likeness, so it needs its own line of consent. Do not assume it is covered by the sit-down [video interview consent form](/video-interview-consent-form/) terms.",
      ],
    },
    {
      h2: "Editing and no right of approval",
      body: [
        "Broadcast contributions are routinely cut down. Minutes of conversation become a handful of seconds. The content is reordered and placed alongside other contributors and narration.",
        "Your form should state clearly that there is no right of approval. Trimming and reordering are normal parts of production. They do not require separate sign-off. This is standard in [journalism interview consent forms](/journalism-interview-consent-form/) as well.",
      ],
    },
    {
      h2: "Syndication and reuse across the broadcaster's network",
      body: [
        "Many broadcasters operate multiple channels or affiliated outlets. A single piece of footage is often shared across all of them. Consent for 'this interview' can extend to every channel in that network.",
        "Contributors may want to limit broadcast to a specific programme or region. Any such limit needs to be written into the release. If your project is purely audio, consider a [podcast interview consent form](/podcast-interview-consent-form/) for more tailored terms.",
      ],
    },
    {
      h2: "Archive reuse and repeats",
      body: [
        "Footage is typically kept in an archive long after transmission. It can resurface years later in anniversary programming or retrospectives. It may also serve as background material for unrelated stories.",
        "A contributor should understand that filming usually means long-tail archive use. This is standard unless the release specifically limits reuse to a single window. Being clear about this up front prevents future disputes.",
      ],
    },
    {
      h2: "Clearance for trailers and on-air promotion",
      body: [
        "Broadcasters cut short promotional trailers ahead of transmission. These draw on the most striking moments of a contributor's footage. Clips are often taken out of their original context.",
        "Explicit clearance for promotional use is vital. It avoids a contributor being surprised to see themselves in an advert. This should be a separate tick box rather than folded into general broadcast consent.",
      ],
    },
    {
      h2: "Fees, expenses and the limits of the release",
      body: [
        "A contributor release documents rights to use footage. It is not for negotiating a full appearance fee. However, it is reasonable to note any agreed fee or expenses on the form.",
        "Expert commentators for news are typically not compensated. The form should reflect whatever has actually been agreed. Don't leave these points silent, as it can lead to confusion later about financial arrangements.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does signing a broadcast release mean I can never be shown again?",
      a: "No. Most permit repeats and archive use unless you write in a specific limit. Check the wording carefully before you sign.",
    },
    {
      q: "What is b-roll and why does it need separate consent?",
      a: "B-roll is supplementary footage like walking shots. It is a distinct filming activity from the interview and needs its own permission.",
    },
    {
      q: "Can I ask to see the finished piece before it airs?",
      a: "You can ask, but broadcasters rarely offer editorial approval. They may agree to flag factual inaccuracies, but the final edit is theirs.",
    },
    {
      q: "What does syndication across a broadcaster's network mean?",
      a: "It means your contribution can be shared with sister channels and partner platforms owned by the same company, not just one show.",
    },
    {
      q: "How long is broadcast footage typically kept in an archive?",
      a: "Many broadcasters keep footage indefinitely as part of their historical archive. Requesting a fixed deletion date is very unusual.",
    },
    {
      q: "Is appearing in a trailer a bigger commitment than the programme?",
      a: "Legally no, but you are more exposed. Trailers reach a wider audience, which is why promotional use usually needs a separate tick.",
    },
  ],
};
