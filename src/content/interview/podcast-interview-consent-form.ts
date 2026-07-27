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
  metaTitle: "Podcast Interview Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free podcast guest consent form covering episode release, Spotify and Apple distribution, back catalogue availability, editing, sponsorship, transcripts and promo clips.",
  lede: [
    "A podcast interview consent form is a release: it confirms that a guest agrees to have their recorded conversation published as an episode, distributed across podcast platforms, and potentially kept available indefinitely once it is live. It matters more for podcasts than for many other interview formats because episodes are rarely taken down once released and often earn money through sponsorship.",
    "This page focuses on what is specific to podcasting — release and distribution rights, back catalogue permanence, editing, monetisation, transcripts and promo clips. General recording and anonymity questions are covered on the main interview consent form page; this one assumes the guest will be identified and the episode published.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why podcasts need a release, not just recording consent",
      body: [
        "Agreeing to be recorded and agreeing to have the recording published are two different permissions, and a podcast consent form should separate them clearly. A guest might be entirely comfortable talking into a microphone but assume, reasonably or not, that they will get a chance to hear the episode before it goes out. Stating the release terms in writing before recording removes that ambiguity and gives the show a clean rights record if the episode is later licensed, compiled into a \"best of\", or repurposed as video.",
      ],
    },
    {
      h2: "Distribution across Spotify, Apple Podcasts and RSS",
      body: [
        "Once an episode is published to a show's RSS feed, it is automatically pulled into every platform that subscribes to that feed — Spotify, Apple Podcasts, and dozens of smaller apps and aggregators the host may never interact with directly. A guest signing a release should understand that consenting to publication means consenting to this automatic, wide distribution, not just appearing on the host's own website or a single named platform.",
      ],
    },
    {
      h2: "Perpetual availability of the back catalogue",
      body: [
        "Unlike a live broadcast, a podcast episode typically stays available for as long as the show exists, and many shows keep their entire back catalogue live rather than archiving older episodes. Guests should be told this plainly: there is usually no fixed expiry date, and removal after publication is a manual, discretionary step for the host rather than an automatic or guaranteed one.",
        "If a guest wants a firm removal date or a review after a set period, that needs to be agreed and written into the form before recording, because it is not the default behaviour of most podcast platforms.",
      ],
    },
    {
      h2: "Editing rights and the final cut",
      body: [
        "Most podcasts reserve full editorial control over the final edit — cutting for length, removing tangents, adjusting pacing, and sometimes rearranging the order of the conversation for narrative flow. A consent form should say whether the guest gets any input into the edit at all. Offering an informal, non-binding chance to flag factual errors before release is common and reasonable; promising full editorial approval is rarely practical for a regularly scheduled show and should not be implied if it will not actually be honoured.",
      ],
    },
    {
      h2: "Sponsorship, advertising and monetisation",
      body: [
        "Podcast episodes are commonly monetised through pre-roll adverts, sponsor reads, and platform subscription tiers, and this can happen on episodes recorded well before any sponsorship deal existed. Guests should understand upfront that they will not automatically receive a share of this revenue, and any exception — a paid appearance fee or revenue share — should be agreed and documented separately from the consent form itself, in a proper written agreement.",
      ],
    },
    {
      h2: "Transcripts and text publication",
      body: [
        "Many podcasts publish a written transcript alongside the audio for accessibility and search visibility. A transcript is a durable, searchable, quotable text version of everything said, including anything that would have been forgivable as an off-the-cuff remark in audio form. Guests who are comfortable with the audio being published are not automatically comfortable with a searchable transcript, so this should be a separate tick box, with an option to review the transcript for accuracy before it goes live.",
      ],
    },
    {
      h2: "Clips, social media and promotional use",
      body: [
        "Short clips pulled from an episode and posted to social media reach a different, often much larger audience than the full episode itself, and are frequently the piece of content a guest is most likely to be recognised from. Get explicit agreement for this use rather than assuming that consent to publish the full episode automatically covers separately edited promotional clips carrying the guest's name, voice and likeness.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need a written release for every podcast guest?",
      a: "It is good practice for any guest who is not also a co-host or regular contributor, especially once the show carries sponsorship or has a public audience. Casual, unpublished pilot recordings carry less risk, but as soon as an episode is scheduled for release, a signed release protects both the show and the guest.",
    },
    {
      q: "Can a guest ask for an episode to be taken down after it is published?",
      a: "They can ask, and many hosts will accommodate a reasonable request, but removal is not automatic or guaranteed once an episode has propagated to platforms like Spotify and Apple Podcasts through the RSS feed. The consent form should be honest that this is a discretionary favour, not a contractual right, unless the show commits to one in writing.",
    },
    {
      q: "Does the guest own any part of the recording?",
      a: "Typically no — the release form assigns the necessary rights to publish and distribute the recording to the podcast, unless the two parties agree otherwise in writing. The guest retains rights over their own likeness and name for uses beyond what the release covers, such as unrelated commercial use of their voice.",
    },
    {
      q: "Should transcripts be covered by a separate consent line?",
      a: "Yes. A transcript is a distinct, more permanent and more searchable form of publication than audio, and some guests are comfortable with one but not the other. Treat transcript publication as its own tick box rather than assuming it is bundled into general episode consent.",
    },
    {
      q: "Who is responsible if a sponsor's advert runs next to a controversial guest's episode?",
      a: "That is an editorial and commercial decision for the show, not something the guest consent form resolves. The form's job is only to confirm the guest understood that sponsorship may appear around their episode and that they will not automatically receive a share of that revenue.",
    },
    {
      q: "Can a guest limit how promotional clips are used?",
      a: "Yes, if agreed before recording. A guest can ask that clips only be used on specific platforms, only for a limited period, or not created at all, and this should be written into the form as a separate condition rather than left as an assumption on either side.",
    },
  ],
};
