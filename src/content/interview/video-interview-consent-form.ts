import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Video Interview Consent Form",
  subtitle: "On-camera appearance and image release for recorded video interviews",
  fileStem: "video-interview-consent-form",
  blocks: [
    { t: "h", text: "Recording details" },
    { t: "field", label: "Project or channel name" },
    { t: "field", label: "Interviewer / videographer name and contact" },
    { t: "field", label: "Date and location of filming" },
    { t: "field", label: "Planned publishing platform (e.g. YouTube, website, social media)" },

    { t: "h", text: "On-camera appearance" },
    { t: "check", text: "I agree to my face and likeness being recorded on camera." },
    { t: "check", text: "I agree to my physical appearance and the background/setting I am filmed in being shown in the published video." },
    { t: "check", text: "I would prefer my face to be blurred or obscured in the published video." },
    { t: "check", text: "I agree to on-screen text captions or lower-third graphics identifying me by name." },

    { t: "h", text: "Editing and re-use of footage" },
    { t: "check", text: "I understand the footage may be edited, re-cut, reordered or combined with other footage for the final video." },
    { t: "check", text: "I agree that still images (frame grabs) from this footage may be used as thumbnails, article images or promotional stills." },
    { t: "check", text: "I agree to subtitles or captions of my spoken words being generated and published with the video." },
    { t: "check", text: "I agree to short clips of this footage being reused in other videos or highlight reels." },

    { t: "h", text: "Withdrawal and corrections" },
    {
      t: "p",
      text: "You may request removal or re-editing of your appearance up to the withdrawal deadline below. Once published, full removal from all platforms and any downstream reuploads cannot be guaranteed.",
    },
    { t: "field", label: "Withdrawal deadline" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Interviewee signature" },
    { t: "field", label: "Interviewee name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Interviewer/videographer signature" },
    { t: "field", label: "Interviewer/videographer name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/video-interview-consent-form/",
  crumb: "Video interview consent forms",
  siloId: "interview",
  h1: "Video Interview Consent Form: Free Template and Guide",
  metaTitle: "Video Interview Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free video interview consent form covering facial likeness, on-camera appearance, editing and re-cutting, subtitles, thumbnails, still images and blurring options.",
  lede: [
    "A video interview consent form deals with the specific fact that video shows a person, not just quotes them. It covers facial likeness, what appears in the background behind the interviewee, how footage can be re-cut, and the secondary uses that come from having a moving image — thumbnails, still frames, subtitles and highlight clips.",
    "This page is about the visual and editing dimension of video specifically. It does not cover broadcast syndication across a TV network, which is dealt with on the media interview consent page, or podcast distribution and monetisation, which has its own page.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Facial likeness is the core permission",
      body: [
        "Consenting to a video interview means consenting to your face, expressions and body language being captured and shown to viewers — a different and more exposing permission than consenting to your words being quoted in text or heard as audio. Some interviewees are comfortable with the latter but not the former. A video-specific consent form should make this the first and most explicit line, rather than treating it as an unstated assumption that comes bundled with agreeing to be interviewed at all.",
      ],
    },
    {
      h2: "What is visible in the background",
      body: [
        "A video interview also shows whatever is behind and around the interviewee — their home, office, or a location that may reveal more than intended, such as identifying documents, other people, or a recognisable address. Part of getting proper consent is checking the framing and background with the interviewee before recording, and, where useful, offering a plain backdrop or blurred background option rather than only asking about their face.",
      ],
    },
    {
      h2: "Blurring and anonymised appearance",
      body: [
        "Where an interviewee wants to contribute on camera but not be visually identifiable, blurring the face (or using shadow, silhouette, or voice-only with a static image) is a standard technique, but it needs to be agreed and applied consistently across every published version of the footage, including clips and reuploads. State on the form whether blurring is a firm requirement or a preference, since a firm requirement should be treated as non-negotiable by the editor at every stage of production.",
      ],
    },
    {
      h2: "Editing and re-cutting footage",
      body: [
        "Video is edited more heavily than most other interview formats: cutting between takes, reordering answers, inserting cutaway shots, and adjusting pacing for a final video that may bear little structural resemblance to the order the conversation actually happened in. A consent form should state plainly that this kind of re-cutting is expected and does not require separate approval, while reserving the interviewee's ability to flag concerns about meaning being changed rather than merely reordered.",
      ],
    },
    {
      h2: "Subtitles, captions and thumbnails",
      body: [
        "Subtitles and captions are near-universal on published video today, generated automatically or manually from the spoken interview, and they create a searchable, quotable text layer similar to a transcript. Thumbnails are a related but separate concern: platforms like YouTube typically use a single still frame, often showing a mid-word facial expression, as the default preview image, and this image is what most viewers see before deciding whether to watch at all. Both are worth their own tick boxes rather than being assumed as part of general video consent.",
      ],
    },
    {
      h2: "Reuse of still images pulled from footage",
      body: [
        "Beyond thumbnails, a frame grab from video footage can be reused as an article image, a social media post, or a promotional still, and this is a form of image use distinct from publishing the moving footage itself. An interviewee who is comfortable appearing in a moving, contextualised video clip may feel differently about a single still image being used out of context. State clearly whether stills may be extracted and reused, and for what purposes.",
      ],
    },
    {
      h2: "Clips and highlight reels",
      body: [
        "Longer video interviews are frequently cut into short clips for social media or combined into highlight reels alongside other interviewees, and a clip taken out of the full conversation's context can read very differently from the original answer. Getting agreement for this secondary use, separate from consent to the full video, gives the interviewee a fair chance to weigh in before a fifteen-second excerpt of their answer starts circulating independently of the context they gave it in.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is consenting to a video interview the same as consenting to be photographed?",
      a: "They overlap but are not identical. Video consent covers moving footage, including expressions and movement over time, and often extends to still frames pulled from that footage as thumbnails or images. If stills will be used separately and prominently, it is worth confirming that use explicitly rather than assuming video consent automatically covers it.",
    },
    {
      q: "Can I ask for my face to be blurred after filming has already happened?",
      a: "You can ask, and many producers will accommodate it if the footage has not yet been published, but blurring after wide publication is far harder to guarantee across every copy, reupload and cached version. It is far more reliable to agree blurring before recording so it can be built into the edit from the start.",
    },
    {
      q: "Does agreeing to the video mean I have also agreed to subtitles?",
      a: "Not automatically — treat subtitles and captions as a separate line item, since they create a searchable text record of everything said, similar in effect to a transcript. Some interviewees are comfortable being seen and heard but less comfortable with a permanently searchable text version of their words.",
    },
    {
      q: "Who chooses the thumbnail image, and can I have input?",
      a: "The publisher or editor typically chooses the thumbnail, often an automatically suggested frame, but there is no reason you cannot ask to review or suggest thumbnail options as part of the consent discussion, particularly if you are concerned about an unflattering mid-expression frame being used by default.",
    },
    {
      q: "Can a short clip of my interview be used without my separate agreement?",
      a: "It depends on what the consent form covers. If the form only mentions publication of the full video, using a standalone clip elsewhere is a separate use that arguably needs its own consent. Well-drafted video consent forms address clips and highlight reels explicitly to avoid this ambiguity.",
    },
    {
      q: "What happens to my footage if I withdraw consent after the video is published?",
      a: "The publisher can normally remove or re-edit the version they control, but they cannot guarantee removal from copies already downloaded, reuploaded, cached or shared elsewhere online. This is why the withdrawal deadline on the form matters — after publication, full removal is best-effort rather than guaranteed.",
    },
  ],
};
