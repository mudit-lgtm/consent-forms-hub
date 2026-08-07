import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "UX Research Interview Consent Form",
  subtitle: "Consent for usability sessions, screen recording and stakeholder readouts",
  fileStem: "ux-interview-consent-form",
  blocks: [
    { t: "h", text: "Session details" },
    { t: "field", label: "Product or study name" },
    { t: "field", label: "Researcher name and organisation" },
    { t: "field", label: "Session date and expected length" },

    { t: "h", text: "What will be captured" },
    { t: "check", text: "I agree to my voice being recorded, including my think-aloud commentary." },
    { t: "check", text: "I agree to my screen activity being recorded." },
    { t: "check", text: "I agree to my webcam video being recorded." },
    { t: "check", text: "I agree to the recording being processed by a session replay or research tool." },
    { t: "field", label: "Name of session replay / recording tool used" },

    { t: "h", text: "Observers" },
    { t: "check", text: "I understand named observers or note-takers may watch this session live." },
    { t: "field", label: "Names or roles of observers permitted to watch" },

    { t: "h", text: "Confidentiality" },
    { t: "check", text: "I understand this session relates to an unreleased product and agree not to share details I see." },
    { t: "check", text: "I agree to sign a separate non-disclosure agreement if provided." },

    { t: "h", text: "Use of clips" },
    { t: "check", text: "I agree to short anonymised clips of this session being shown in internal readouts." },
    { t: "check", text: "I agree to anonymised clips being included in stakeholder decks beyond the immediate research team." },
    { t: "check", text: "I do not agree to any clip of me being shown outside the research team." },

    { t: "h", text: "Incentive" },
    { t: "field", label: "Incentive offered and how/when it will be paid" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Researcher signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/ux-interview-consent-form/",
  crumb: "UX interview consent",
  siloId: "interview",
  h1: "User Research Participant Consent Form for UX Interviews",
  metaTitle: "User Research Participant Consent Form | ConsentForms.xyz",
  metaDescription:
    "Free user research participant consent form for UX interviews, covering screen/voice capture, think-aloud, observers, NDAs and session replay tools.",
  primaryKeyword: "user research participant consent form",
  imageAlt: "User research participant consent form for UX interviews and usability testing",
  hreflang: true,
  lede: [
    "A user research participant consent form for UX interviews raises questions a standard interview form does not cover: you record a screen as well as a voice, other people may watch live, and the product may be confidential.",
    "This guide covers usability research specifically. Use the template to tailor observer lists and clip permissions. This is more specialised than a [standard interview consent form](/interview-consent-form/).",
  ],
  templates: [template],
  sections: [
    {
      h2: "A user research participant consent form must cover screen capture plus voice",
      body: [
        "Usability sessions record both the screen and spoken commentary. Treat these as separate permissions. Someone might be comfortable narrating thoughts but uneasy about recording their screen.",
        "If a webcam is recording the face, give it a separate tick box. Many studies only need audio. Refer to the [recording interview consent form](/recording-interview-consent-form/) for general file handling guidelines.",
        "Just as [x-ray consent forms](/medical-consent-forms/x-ray-consent-form/) focus on specific imaging tech, UX forms focus on the technical capture of user behavior and digital interaction.",
      ],
    },
    {
      h2: "Think-aloud commentary is recorded speech",
      body: [
        "The think-aloud method asks participants to narrate their thoughts. It can feel informal, but it is recorded and analysed. Explain this plainly to every [participant interview consent form](/interview-consent-form-template/) signer.",
        "Running commentary, including frustrated asides, will be part of the research record. These may be quoted even if they don\'t feel like considered statements.",
      ],
    },
    {
      h2: "Confidential products and NDAs",
      body: [
        "Testing unreleased features usually means seeing confidential material. A non-disclosure agreement (NDA) and a consent form do different jobs and should not be merged.",
        "The NDA restricts what the participant may say. The consent form governs what you may do with the recording. Present both clearly during the session setup.",
      ],
    },
    {
      h2: "Observers and note-takers watching live",
      body: [
        "Managers, designers, or engineers often observe sessions live. This can happen through a shared video link or from another room during an [online interview consent form](/recording-interview-consent-form/) session.",
        "Participants are entitled to know that others are watching. You should state roughly who those people are and what their roles are in the project.",
      ],
      list: [
        "Name the roles, not just headcounts (e.g., \'lead designer\')",
        "State if observers see the participant\'s face or just screen",
        "Confirm if observers ask questions or watch silently",
      ],
    },
    {
      h2: "Session replay tools",
      body: [
        "Many teams route recordings through dedicated research repositories. Name the tool on the form. The participant\'s data is subject to that vendor\'s storage practices.",
        "If the tool auto-generates highlights or transcripts, mention that too. Transparency about technology is a key part of modern research ethics.",
      ],
    },
    {
      h2: "Anonymised clips in stakeholder decks",
      body: [
        "Short clips are persuasive but easy to overreach on. Separate permissions for internal research review, wider internal readouts, and leadership presentations.",
        "Anonymised video usually means blurring the face. Be specific about what anonymisation involves. Simply omitting a name is rarely enough for a recognisable clip.",
      ],
    },
    {
      h2: "Incentives and payment",
      body: [
        "State the incentive clearly on the form. This includes the amount and voucher type. Confirm that payment does not depend on answering every question.",
        "Withdrawing partway through should not put the incentive at risk. Making this explicit protects the voluntariness of the whole session and your ethical standing.",
      ],
    },
  ],
  faqs: [
    {
      q: "Should screen recording and voice recording be separate consent items?",
      a: "Yes. This lets participants agree to narrating their thoughts without necessarily sharing their screen, which might contain personal information.",
    },
    {
      q: "Does signing an NDA also cover recording consent?",
      a: "No. They serve different purposes. One covers what the user says; the other covers what you record and how you use it.",
    },
    {
      q: "Do I need to tell participants that people are watching the session live?",
      a: "Yes. Transparency is vital. Participants should never find out later that more people were present than they were told about.",
    },
    {
      q: "What counts as an anonymised clip?",
      a: "A genuinely anonymised clip blurs the face and removes on-screen identifiers. If they are recognisable, get explicit permission first.",
    },
    {
      q: "Can I use clips from a session replay tool in a stakeholder deck?",
      a: "Only if the participant agreed to that use. Offer this as a separate tick box and respect their selection.",
    },
    {
      q: "Does the incentive depend on completing the whole session?",
      a: "No. Consent must be voluntary. Withholding payment for withdrawal can be seen as coercion, undermining the validity of the consent.",
    },
  ],
};
