import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "General Waiver and Release Form",
  subtitle: "Adaptable release for activities, events and volunteer work",
  fileStem: "general-waiver-form",
  blocks: [
    { t: "h", text: "Participant details" },
    { t: "field", label: "Full legal name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Address" },
    { t: "field", label: "Phone number and email" },

    { t: "h", text: "Activity or event details" },
    { t: "field", label: "Name of activity, event or volunteer role" },
    { t: "field", label: "Organiser or host organisation" },
    { t: "field", label: "Date(s) and location of activity" },
    { t: "field", label: "Brief description of the activity" },

    { t: "h", text: "Acknowledgement of risk" },
    { t: "p", text: "I understand that participation in this activity carries inherent risks, including but not limited to physical injury, property damage and unforeseen accidents." },
    { t: "check", text: "I have read and understood the description of risks provided by the organiser." },
    { t: "check", text: "I voluntarily choose to participate and accept these risks." },
    { t: "check", text: "I confirm I am physically able to take part, or have disclosed any relevant conditions below." },

    { t: "h", text: "Release of liability" },
    { t: "p", text: "In consideration of being permitted to participate, I release the organiser, its staff and volunteers from liability for ordinary negligence, to the extent permitted by law in my jurisdiction." },
    { t: "check", text: "I understand this release does not exclude liability for gross negligence or intentional misconduct." },
    { t: "check", text: "I agree to follow all safety instructions given by the organiser during the activity." },

    { t: "h", text: "Health and emergency information" },
    { t: "field", label: "Relevant medical conditions or allergies" },
    { t: "field", label: "Emergency contact name and phone number" },
    { t: "check", text: "I authorise the organiser to seek emergency medical treatment on my behalf if I am unable to consent." },

    { t: "h", text: "Parent or guardian consent (if participant is a minor)" },
    { t: "field", label: "Parent/guardian full name" },
    { t: "field", label: "Relationship to participant" },
    { t: "check", text: "I confirm I have legal authority to sign this waiver on behalf of the minor named above." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Parent/guardian signature (if applicable)" },
    { t: "field", label: "Date signed" },
  ],
};

export const content: PageContent = {
  path: "/waiver-forms/general-waiver-form/",
  crumb: "General waiver form",
  siloId: "waiver",
  primaryKeyword: "general waiver form",
  imageAlt: "General waiver form being signed by a participant before a community event",
  hreflang: true,
  h1: "General Waiver Form: A Free, Adaptable Release for Any Activity",
  metaTitle: "General Waiver Form Template (Free) | ConsentForms.xyz",
  metaDescription:
    "A free general waiver form for activities, events and volunteer work, with a release form and authorization form structure adaptable to US, UK, Canadian, Australian and NZ organisers.",
  lede: [
    "A general waiver form is a flexible authorization form used by clubs, event organisers and volunteer coordinators when no more specific release fits the activity. It captures acknowledgement of risk, a release of ordinary negligence claims, and emergency contact details in one adaptable document.",
    "Because it is meant to cover many different activities, a general waiver form works best when the organiser fills in specific risk language for their own event rather than leaving generic wording untouched. This page explains what belongs in a general authorization form and where a more specialised release form is a better fit.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "When a general waiver form is the right choice",
      body: [
        "A general waiver form suits one-off community events, volunteer days, low-risk classes and gatherings where no single specialised template exists. It is the starting point most organisers reach for first.",
        "If your activity involves organised athletic competition, use the [sports waiver form](/waiver-forms/sports-waiver-form/) instead, since it addresses injury and concussion risk more specifically than a general release form can.",
        "For higher-risk pursuits such as climbing, watersports or motorised activities, the [liability waiver form](/waiver-forms/liability-waiver-form/) covers assumption of risk in more depth than this general authorization form.",
      ],
    },
    {
      h2: "What a general waiver form should say",
      body: [
        "The strongest template for a waiver form names the specific activity, states the general categories of risk involved, and asks the participant to confirm they read and understood that description before signing.",
        "Waiver sample forms and waiver example forms found online are useful starting points, but every one of them needs the activity-specific details filled in before it offers real protection. A generic authorization form template left untouched describes nothing about your actual event.",
      ],
      list: [
        "Name and description of the activity or event",
        "A plain-language summary of foreseeable risks",
        "A release of liability for ordinary negligence, worded to the applicable jurisdiction",
        "Emergency contact and relevant medical information",
        "Signature and date, with a parent or guardian line for minors",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada, Australia and New Zealand",
      body: [
        "A general waiver form is treated differently in each tier-1 market, so organisers running the same event across borders should not assume identical wording will hold up everywhere.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "Most states enforce a general waiver form against claims of ordinary negligence, but none will enforce it against gross negligence, recklessness or intentional harm, and state law on minors' waivers varies.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "Under the Unfair Contract Terms Act 1977 and Consumer Rights Act 2015, a UK release form cannot exclude liability for death or personal injury caused by negligence, so a general waiver form there mainly documents informed acceptance of risk.",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Canadian provinces differ in how strictly they enforce a general waiver form, Australian Consumer Law allows exclusions for genuinely dangerous recreational activities with a clear risk warning, and New Zealand's ACC scheme covers most injury claims regardless of what the waiver says.",
          ],
        },
      ],
    },
    {
      h2: "Volunteer work and one-off events",
      body: [
        "Volunteer coordinators often need a general authorization form covering both a liability release and basic emergency contact information, since volunteers may work with tools, vehicles or physical labour.",
        "This differs from a [general authorization form](/hipaa-consent-forms/) used for medical or data purposes; a volunteer waiver focuses on activity risk rather than information sharing, so keep the two documents separate.",
      ],
    },
    {
      h2: "Photography, filming and image use at events",
      body: [
        "Many general waiver forms bundle in a photo consent clause, but bundling can weaken both documents if a participant only partially agrees. It is usually clearer to pair this waiver with a dedicated [photo release form](/photo-release-forms/) for filming or promotional images.",
        "Separating the two documents also makes it easier to withdraw consent for image use later without affecting the underlying liability release.",
      ],
    },
    {
      h2: "Reviewing and reissuing a general waiver form",
      body: [
        "A general waiver form should be reviewed each time the activity, venue or organiser changes materially. An outdated release form describing a different event offers little protection if challenged.",
        "For recurring programmes, reissue the general waiver form each season and keep signed copies on file, alongside any related [waiver forms](/waiver-forms/) used for specific higher-risk sessions.",
      ],
    },
    {
      h2: "Common mistakes with a general waiver form",
      body: [
        "The most common error is copying generic wording without describing the actual activity, which courts in every tier-1 market view unfavourably when assessing whether a participant understood the risk.",
        "Another common mistake is collecting signatures after the activity begins rather than before, which can undermine the argument that consent was informed and voluntary.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the difference between a general waiver form and a liability waiver form?",
      a: "A general waiver form is a flexible template for varied low-to-moderate risk activities, while a liability waiver form is written for higher-risk pursuits with detailed assumption-of-risk language.",
    },
    {
      q: "Can a general waiver form cover a minor participant?",
      a: "Yes, with a parent or guardian signature, though enforceability against the minor's own future claim varies by US state and by country.",
    },
    {
      q: "Does a general authorization form need to mention specific risks?",
      a: "Yes. A general waiver form is stronger when it names the actual activity and describes its foreseeable risks rather than using vague, generic language.",
    },
    {
      q: "Is a general waiver form enforceable in the UK?",
      a: "It can document accepted risk, but it cannot exclude liability for death or personal injury caused by negligence under the Unfair Contract Terms Act 1977 and Consumer Rights Act 2015.",
    },
    {
      q: "Should photography consent be included in a general waiver form?",
      a: "It is better kept separate. Use a dedicated photo release form so participants can consent to image use independently of the liability release.",
    },
    {
      q: "How often should a general waiver form be updated?",
      a: "Review it whenever the activity, venue or organiser changes, and reissue it each season for recurring events to keep the risk description accurate.",
    },
  ],
};
