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
  metaTitle: "Media Interview Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free broadcast contributor release covering on-camera likeness, b-roll, syndication across a broadcaster's network, archive reuse and trailer clearance.",
  lede: [
    "A media or broadcast interview consent form is a contributor release: the document a TV crew, news team or production company asks a contributor to sign before their footage is broadcast. It is built around production realities that print and podcast forms do not need to address — b-roll, syndication across a broadcaster's network, archive reuse years later, and clearance for trailers and repeats.",
    "This page deals only with broadcast and TV/news production concerns. If you are asking about voice-only recording or transcripts, see the podcast consent page; if you are asking about editing and framing of the footage itself for online video, see the video interview consent page.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why broadcast needs its own release form",
      body: [
        "Print and audio interviews are usually published once, in one place. Broadcast footage behaves differently: a single interview clip can appear in the original bulletin, get repeated later the same day, be pulled into a different regional feed, sit in an archive for a decade, and then resurface in a retrospective documentary. A contributor release exists to establish, at the point of filming, how far that reuse is allowed to go.",
      ],
    },
    {
      h2: "Likeness in footage, including b-roll and cutaways",
      body: [
        "A contributor's direct, on-camera interview answers are only part of what gets filmed. Crews often also shoot general b-roll — walking shots, establishing shots, reaction cutaways — that may include the contributor without them speaking on camera at all. This footage is used to cover edits and pace the story, and it still shows the contributor's likeness, so it needs its own line of consent rather than being assumed to be covered by consent to the sit-down interview.",
      ],
    },
    {
      h2: "Editing and no right of approval",
      body: [
        "Broadcast contributions are routinely cut down from many minutes of conversation to a handful of usable seconds, reordered, and placed alongside other contributors and narration the interviewee never saw. A consent form should state clearly that there is no right of approval over the finished edit, and that trimming, reordering and juxtaposition with other material are normal parts of broadcast production rather than something requiring separate sign-off.",
      ],
    },
    {
      h2: "Syndication and reuse across the broadcaster's network",
      body: [
        "Many broadcasters operate more than one channel, regional opt-out, or affiliated outlet, and a single piece of footage is often shared across all of them rather than staying with the programme that originally commissioned it. Consent given for \"this interview\" can, unless limited, extend to every channel and platform in that broadcaster's network. Where a contributor wants to limit broadcast to a specific programme, region or platform, that limit needs to be written into the release, not assumed.",
      ],
    },
    {
      h2: "Archive reuse and repeats",
      body: [
        "Broadcast footage is typically retained in an archive long after first transmission and can resurface years later in anniversary programming, retrospectives, or as background material for an unrelated story on the same topic. A contributor should understand that agreeing to be filmed usually means agreeing to this long-tail archive use as well as the original broadcast, unless the release specifically limits reuse to a single transmission window.",
      ],
    },
    {
      h2: "Clearance for trailers and on-air promotion",
      body: [
        "Broadcasters commonly cut short promotional trailers ahead of a programme's transmission, and these trailers draw on the most striking moments of a contributor's footage — sometimes taken out of the context the interview was originally given in. Getting explicit clearance for promotional use, separate from clearance for the programme itself, avoids a contributor being surprised to see themselves in an advert for a show before it has even aired.",
      ],
    },
    {
      h2: "Fees, expenses and the limits of the release",
      body: [
        "A contributor release documents rights to use the footage; it is not the place to negotiate a full appearance fee agreement, though it is reasonable to note any agreed fee or expenses on the form for the record. Contributors providing expert commentary for news, as opposed to paid talent appearances, are typically not compensated, and the form should reflect whatever has actually been agreed rather than staying silent on the point.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does signing a broadcast release mean I can never be shown again after the first transmission?",
      a: "No — most broadcast releases explicitly permit repeats, syndication within the broadcaster's network, and future archive use unless the form states a specific limit. If you want your appearance restricted to a single transmission, that condition needs to be agreed and written into the release before filming.",
    },
    {
      q: "What is b-roll and why does it need separate consent?",
      a: "B-roll is supplementary footage — walking shots, establishing shots, general activity — filmed to give editors material to cut away to during a story. It often includes the contributor even when they are not speaking, so it is a distinct filming activity from the sit-down interview and should be covered by its own line on the release.",
    },
    {
      q: "Can I ask to see the finished piece before it airs?",
      a: "You can ask, but broadcasters generally do not offer contributors editorial approval over the final cut, for the same reasons print outlets do not offer copy approval. A producer may agree informally to flag factual inaccuracies for correction, but that is different from a right to approve the edit.",
    },
    {
      q: "What does syndication across a broadcaster's network actually mean in practice?",
      a: "It means your contribution can be shared with sister channels, regional variants, affiliated stations or partner platforms owned or contracted by the same broadcaster, not just the single programme you were originally filmed for. This is common practice and, unless the release limits it, is generally covered by standard consent wording.",
    },
    {
      q: "How long is broadcast footage typically kept in an archive?",
      a: "There is no universal rule — many broadcasters keep footage indefinitely as part of their historical archive, since it has ongoing editorial and commercial value. If you want a fixed deletion date, that is an unusual request that needs explicit agreement and should be written into the release rather than assumed.",
    },
    {
      q: "Is appearing in a trailer a bigger commitment than appearing in the programme itself?",
      a: "Not legally bigger, but practically more exposed, because a trailer is designed to be seen by a much wider audience ahead of the programme and often uses a single dramatic clip out of its original context. That is why trailer and promotional use is worth a separate tick box rather than being folded into general broadcast consent.",
    },
  ],
};
