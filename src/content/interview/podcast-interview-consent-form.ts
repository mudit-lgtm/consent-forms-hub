import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Podcast Interview Consent Form",
  subtitle: "Release form for guests appearing on a recorded and distributed podcast episode",
  fileStem: "podcast-interview-consent-form",
  blocks: [
    { t: "h", text: "Episode details" },
    { t: "field", label: "Podcast name and episode title/number" },
    { t: "field", label: "Host name and production company" },
    { t: "field", label: "Contact email" },
    { t: "field", label: "Recording date" },
    { t: "field", label: "Planned or actual publication date" },

    { t: "h", text: "Release and distribution" },
    { t: "check", text: "I grant permission for this recording to be edited into an episode and published on the podcast's usual distribution platforms (including Spotify, Apple Podcasts and RSS feed)." },
    { t: "check", text: "I understand the episode may remain available indefinitely as part of the show's back catalogue once published." },
    { t: "check", text: "I understand the podcast may edit the recording for length, clarity or pacing, and I do not require approval of the final edit." },
    { t: "check", text: "I would like to review the final cut before release (non-binding request, subject to production schedule)." },

    { t: "h", text: "Monetisation and promotion" },
    { t: "check", text: "I understand the episode may carry sponsorship, advertising or other monetisation and I will not receive a share of that revenue unless separately agreed in writing." },
    { t: "check", text: "I agree that short clips of my appearance may be used to promote the episode on social media and other channels." },
    { t: "check", text: "I agree to my name, likeness and voice being used in promotional material for this episode." },

    { t: "h", text: "Transcript and text use" },
    { t: "check", text: "I agree that a written transcript of this episode may be published alongside the audio." },
    { t: "check", text: "I would like the opportunity to review the transcript for factual accuracy before it is published." },

    { t: "h", text: "Withdrawal" },
    {
      t: "p",
      text: "You may withdraw consent up to the date the episode is published. Once an episode has been released to distribution platforms, it is technically difficult to recall and later removal cannot be guaranteed.",
    },
    { t: "field", label: "Withdrawal deadline" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Guest signature" },
    { t: "field", label: "Guest name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Host/producer signature" },
    { t: "field", label: "Host/producer name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/podcast-interview-consent-form/",
  crumb: "Podcast interview consent forms",
  siloId: "interview",
  h1: "Podcast Interview Consent Form: Free Template and Guide",
  metaTitle: "Podcast Interview Consent Form | ConsentForms.xyz",
  metaDescription:
    "Free podcast interview consent form covering episode release, Spotify/Apple distribution, back catalogue availability, editing and sponsorship.",
  primaryKeyword: "podcast interview consent form",
  imageAlt: "Podcast interview consent form covering episode release and distribution rights",
  hreflang: true,
  lede: [
    "A podcast interview consent form is a release: it confirms that a guest agrees to have their recorded conversation published as an episode, distributed across podcast platforms, and potentially kept available indefinitely once it is live. It matters more for podcasts than for many other interview formats because episodes are rarely taken down once released and often earn money through sponsorship.",
    "This guide focuses on what is specific to digital audio production. This includes release and distribution rights, back catalogue permanence, editing, monetisation, and transcripts. While you can find a [standard interview consent form](/interview-consent-form/) for general needs, this page assumes identification and public release.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why a podcast interview consent form is a release, not just recording consent",
      body: [
        "Agreeing to be recorded and agreeing to have the recording published are two different permissions. A podcast interview consent form should separate these permissions clearly to avoid confusion.",
        "A guest might be comfortable talking into a microphone but assume they will get a chance to hear the episode before it goes out. Stating terms in writing removes that ambiguity.",
        "This gives the show a clean rights record if the episode is later licensed or compiled into a \'best of\' feature. Unlike many [medical consent forms](/medical-consent-forms/) which focus on privacy, media releases focus on the right to distribute content.",
      ],
    },
    {
      h2: "Distribution across Spotify, Apple Podcasts and RSS",
      body: [
        "Once an episode is published to a show\'s RSS feed, it is automatically pulled into every platform that subscribes to that feed. This includes Spotify, Apple Podcasts, and dozens of smaller aggregators.",
        "A guest signing a [media interview consent form](/journalism-interview-consent-form/) should understand that consenting to publication means consenting to this wide distribution. It is not just appearing on a single website.",
      ],
    },
    {
      h2: "Perpetual availability of the back catalogue",
      body: [
        "Unlike a live broadcast, a podcast episode typically stays available for as long as the show exists. Many shows keep their entire back catalogue live rather than archiving older episodes.",
        "Guests should be told this plainly: there is usually no fixed expiry date. Removal after publication is a manual, discretionary step for the host rather than an automatic or guaranteed one.",
        "If a guest wants a firm removal date, that needs to be agreed beforehand. You should write this into an [interview consent form template](/interview-consent-form-template/) before the recording begins.",
      ],
    },
    {
      h2: "Editing rights and the final cut",
      body: [
        "Most podcasts reserve full editorial control over the final edit. This includes cutting for length, removing tangents, adjusting pacing, and sometimes rearranging the conversation for narrative flow.",
        "A consent form should say whether the guest gets any input into the edit. Offering a chance to flag factual errors is common. However, promising full editorial approval is rarely practical for a regularly scheduled show.",
      ],
    },
    {
      h2: "Sponsorship, advertising and monetisation",
      body: [
        "Podcast episodes are commonly monetised through pre-roll adverts, sponsor reads, and platform subscription tiers. This can happen on episodes recorded well before any sponsorship deal existed.",
        "Guests should understand they will not automatically receive a share of this revenue. Any exception, such as a paid appearance fee, should be documented separately from the [recording interview consent form](/recording-interview-consent-form/).",
      ],
    },
    {
      h2: "Transcripts and text publication",
      body: [
        "Many podcasts publish a written transcript alongside the audio for accessibility. A transcript is a durable, searchable, quotable text version of everything said. This includes off-the-cuff remarks that might be forgiven in audio.",
        "Guests comfortable with audio are not always comfortable with searchable text. This should be a separate tick box on the form. It should also include an option to review the transcript for accuracy before it goes live.",
      ],
    },
    {
      h2: "Clips, social media and promotional use",
      body: [
        "Short clips pulled from an episode reach a different, often much larger audience than the full episode. They are frequently the piece of content a guest is most likely to be recognised from.",
        "Get explicit agreement for this use. Do not assume that consent to publish the full episode covers separately edited promotional clips carrying the guest\'s name, voice, and likeness.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need a written release for every podcast guest?",
      a: "It is good practice for any guest who is not also a co-host. As explained in our guide on [what is an interview consent form](/what-is-an-interview-consent-form/), a signed release protects both the show and the guest from future disputes.",
    },
    {
      q: "Can a guest ask for an episode to be taken down after it is published?",
      a: "They can ask, and many hosts will accommodate a reasonable request. However, removal is not automatic once an episode has propagated to platforms through the RSS feed.",
    },
    {
      q: "Does the guest own any part of the recording?",
      a: "Typically no. The release form assigns the necessary rights to publish and distribute the recording to the podcast, unless the two parties agree otherwise in writing.",
    },
    {
      q: "Should transcripts be covered by a separate consent line?",
      a: "Yes. A transcript is more permanent and searchable than audio. Treat transcript publication as its own tick box rather than assuming it is bundled into general episode consent.",
    },
    {
      q: "Who is responsible if a sponsor's advert runs next to a controversial guest's episode?",
      a: "That is an editorial decision for the show. The form\'s job is to confirm the guest understood that sponsorship may appear and that they will not receive a share of that revenue.",
    },
    {
      q: "Can a guest limit how promotional clips are used?",
      a: "Yes, if agreed before recording. A guest can ask that clips only be used on specific platforms. This should be written into the form as a separate condition.",
    },
  ],
};
