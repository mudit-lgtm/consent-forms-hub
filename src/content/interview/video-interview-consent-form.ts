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
  metaTitle: "Video Interview Consent Form | ConsentForms.xyz",
  metaDescription:
    "Free video interview consent form covering facial likeness, on-camera appearance, editing, subtitles, thumbnails and blurring options.",
  primaryKeyword: "video interview consent form",
  imageAlt: "Video interview consent form covering on-camera likeness and appearance permissions",
  hreflang: true,
  lede: [
    "A video interview consent form deals with the specific fact that video shows a person, not just quotes them. It covers facial likeness, what appears in the background behind the interviewee, how footage can be re-cut, and the secondary uses that come from having a moving image — thumbnails, still frames, subtitles and highlight clips.",
    "This guide covers the visual dimension of recording. It is distinct from [podcast interview consent form](/podcast-interview-consent-form/) needs. Use this to ensure your project has the right permissions.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Facial likeness is the core permission in a video interview consent form",
      body: [
        "Consenting to video means consenting to your face and body language being shown. This is more exposing than just audio.",
        "A video interview consent form should make this the first line. It should not be an unstated assumption. Ensure your [interview consent form](/interview-consent-form/) clearly defines visual rights.",
      ],
    },
    {
      h2: "What is visible in the background",
      body: [
        "Video shows whatever is behind the interviewee. This might include their home or office. It could reveal identifying documents or other people.",
        "Check the framing before recording. Offer a plain backdrop or blurred option. This is essential for maintaining privacy in professional settings.",
      ],
    },
    {
      h2: "Blurring and anonymised appearance",
      body: [
        "Some interviewees want to contribute but not be identifiable. Blurring the face or using silhouette are standard techniques. These must be applied consistently.",
        "State on the form if blurring is a firm requirement. It should be treated as non-negotiable by the editor. This is common in sensitive [media interview consent form](/journalism-interview-consent-form/) situations.",
      ],
    },
    {
      h2: "Editing and re-cutting footage",
      body: [
        "Video is edited heavily. This involves cutting between takes and reordering answers. The final video may not follow the original conversation order.",
        "The form should state that re-cutting is expected. It shouldn\'t require separate approval for every cut. However, reserve the interviewee\'s ability to flag concerns about meaning changes.",
      ],
    },
    {
      h2: "Subtitles, captions and thumbnails",
      body: [
        "Subtitles are near-universal today. They create a searchable text layer. Thumbnails are another concern as they are the first thing viewers see.",
        "Both should have their own tick boxes. This is a best practice found in any [recording interview consent form](/recording-interview-consent-form/). It ensures the participant knows exactly how they will be represented.",
      ],
    },
    {
      h2: "Reuse of still images",
      body: [
        "Frame grabs can be reused as social media posts or promotional stills. This is distinct from publishing the moving footage itself. Someone comfortable with video might dislike stills.",
        "State clearly if stills may be extracted. Define the purposes for these images. This provides a similar level of protection to a [passport consent form for minor](/travel-consent-forms/passport-consent-form-for-minor/) regarding identification.",
      ],
    },
    {
      h2: "Clips and highlight reels",
      body: [
        "Long interviews are often cut into short clips. These can read differently without context. Getting agreement for this secondary use is vital.",
        "This gives the interviewee a fair chance to weigh in. It prevents fifteen-second excerpts from circulating independently without their permission or the original context they provided.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is consenting to a video interview the same as consenting to be photographed?",
      a: "They overlap but are distinct. Video covers movement; still frames are often used for thumbnails. Confirm both uses explicitly.",
    },
    {
      q: "Can I ask for my face to be blurred after filming has already happened?",
      a: "You can ask, but it is harder to guarantee after publication. It is better to agree on blurring before recording starts.",
    },
    {
      q: "Does agreeing to the video mean I have also agreed to subtitles?",
      a: "No. Treat subtitles as a separate item. They create a searchable record that some people may want to avoid.",
    },
    {
      q: "Who chooses the thumbnail image, and can I have input?",
      a: "The publisher usually chooses, but you can ask to review it. This avoids unflattering frames being used as the main preview.",
    },
    {
      q: "Can a short clip of my interview be used without my separate agreement?",
      a: "It depends on the form. A well-drafted form addresses clips explicitly to avoid any ambiguity regarding secondary usage.",
    },
    {
      q: "What happens to my footage if I withdraw consent after the video is published?",
      a: "The publisher can re-edit their version, but they cannot recall downloaded copies. This is why withdrawal deadlines are so important.",
    },
  ],
};
