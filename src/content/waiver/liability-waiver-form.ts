import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Liability Waiver and Assumption of Risk Form",
  subtitle: "Assumption of risk and release for higher-risk activities",
  fileStem: "liability-waiver-form",
  blocks: [
    { t: "h", text: "Participant details" },
    { t: "field", label: "Full legal name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Address" },
    { t: "field", label: "Phone number and email" },

    { t: "h", text: "Activity details" },
    { t: "field", label: "Name of activity or facility" },
    { t: "field", label: "Date(s) of participation" },
    { t: "field", label: "Location" },

    { t: "h", text: "Assumption of risk" },
    { t: "p", text: "I understand this activity involves inherent risks, including but not limited to serious injury, equipment failure and, in rare cases, death." },
    { t: "check", text: "I have read the specific risk disclosure provided for this activity." },
    { t: "check", text: "I voluntarily assume all inherent risks associated with participation." },
    { t: "check", text: "I confirm I am not participating under the influence of drugs or alcohol." },

    { t: "h", text: "Release of liability and negligence carve-out" },
    { t: "p", text: "In consideration of being permitted to participate, I release the organiser and its staff from liability for ordinary negligence, to the extent permitted under applicable law." },
    { t: "check", text: "I understand this release does not apply to gross negligence, recklessness or intentional misconduct." },
    { t: "check", text: "I understand enforceability of this release may vary depending on my state, province or country." },

    { t: "h", text: "Equipment and instruction acknowledgement" },
    { t: "check", text: "I have received instruction on the safe use of any equipment provided." },
    { t: "check", text: "I agree to inspect equipment before use and report any defects immediately." },

    { t: "h", text: "Emergency and medical information" },
    { t: "field", label: "Relevant medical conditions or allergies" },
    { t: "field", label: "Emergency contact name and phone number" },
    { t: "check", text: "I authorise emergency medical treatment if I am unable to consent." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Witness signature" },
    { t: "field", label: "Date signed" },
  ],
};

export const content: PageContent = {
  path: "/waiver-forms/liability-waiver-form/",
  crumb: "Liability waiver form",
  siloId: "waiver",
  primaryKeyword: "liability waiver form",
  imageAlt: "Liability waiver form being reviewed and signed before a high-risk activity",
  hreflang: true,
  h1: "Liability Waiver Form: General Release, Assumption of Risk and Legal Limits",
  metaTitle: "Liability Waiver Form Template (Free)",
  metaDescription:
    "Free liability waiver form for events, volunteering and higher-risk activities: assumption of risk, negligence carve-outs and enforceability by country.",
  lede: [
    "A liability waiver form asks a participant to formally assume the inherent risks of a higher-risk activity and to release the organiser from claims of ordinary negligence before those risks materialise. It is the strongest form of release form covered in this silo, but it is not absolute in any of the five tier-1 markets discussed here.",
    "This page explains what an assumption of risk clause should say, why every liability waiver form has enforceability limits, and how the rules differ between the US, UK, Canada, Australia and New Zealand.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "What makes a liability waiver form different from a general release",
      body: [
        "A liability waiver form is used for activities with meaningfully higher injury risk, such as climbing, watersports, motorsports or adventure tourism, where a generic release would understate the danger.",
        "It goes further by requiring the participant to explicitly assume named risks, rather than simply acknowledging that risk exists, which makes the release form more specific and more defensible if challenged.",
      ],
    },
    {
      h2: "Assumption of risk: what it means and what it requires",
      body: [
        "Assumption of risk is a legal concept in which the participant knowingly accepts a specific danger rather than the organiser removing it. For this to hold up, the liability waiver form must describe the actual risk, not a generic warning.",
        "Courts across the US, UK, Canada, Australia and New Zealand generally require that the risk described was genuinely understood by the signer, so technical or vague language weakens the assumption of risk defence considerably.",
      ],
      list: [
        "Name the specific activity and its known hazards",
        "State that serious injury or death is a possible outcome",
        "Confirm the participant had the opportunity to ask questions before signing",
        "Include a witness signature where the activity carries elevated risk",
      ],
    },
    {
      h2: "Enforceability limits: negligence carve-outs",
      body: [
        "Every liability waiver form has a ceiling. It can generally shift liability for the ordinary, foreseeable risks of an activity, but not for the organiser's own careless or reckless conduct that goes beyond those inherent risks.",
        "A negligence carve-out clause, stating that the release does not apply to gross negligence or intentional misconduct, is now standard practice and reflects how courts actually interpret these documents.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada, Australia and New Zealand",
      body: [
        "A liability waiver form's practical strength depends heavily on which country's law applies, and cross-border activity providers should not assume one version works everywhere.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "US state law generally enforces a liability waiver form against ordinary negligence claims but not against gross negligence, recklessness or intentional harm; several states also refuse to enforce a waiver signed for a minor.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "Under the Unfair Contract Terms Act 1977 and the Consumer Rights Act 2015, a liability waiver form cannot exclude liability for death or personal injury caused by negligence, so its main value is documenting informed risk acceptance.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Canadian provinces differ: courts in Ontario and British Columbia have upheld clearly worded liability waivers for recreational activities, while other provinces apply stricter consumer protection limits on what can be excluded.",
          ],
        },
        {
          h3: "Australia and New Zealand",
          body: [
            "Australian Consumer Law permits providers of genuinely dangerous recreational activities to exclude liability where a clear risk warning was given, while New Zealand's ACC scheme replaces most personal-injury lawsuits with no-fault compensation, limiting what any liability waiver form needs to achieve.",
          ],
        },
      ],
    },
    {
      h2: "Equipment, instruction and third-party risk",
      body: [
        "A liability waiver form should address equipment use directly, since defective or poorly maintained equipment often falls outside the assumption of risk a participant can reasonably make.",
        "If instructors or third-party contractors are involved, the release form should name them where possible, since some jurisdictions require named parties to be covered explicitly for the release to extend to them.",
      ],
    },
    {
      h2: "Pairing a liability waiver with other documents",
      body: [
        "For events involving minors, pair this document with the [parental consent form for school trips](/travel-consent-forms/parental-consent-form-for-travel/) structure or a dedicated parental consent section, since a liability waiver form alone is unlikely to bind a child's own future claim.",
        "Activities involving image capture should use a separate [photo release form](/photo-release-forms/), and any on-site medical treatment authorisation should reference our [medical consent forms](/medical-consent-forms/) guidance rather than being folded into the liability release.",
      ],
    },
    {
      h2: "Volunteer work and one-off events",
      body: [
        "Volunteer coordinators often need a general authorization form covering both a liability release and basic emergency contact information, since volunteers may work with tools, vehicles or physical labour.",
        "This differs from an authorization form used for medical or data purposes (see [HIPAA authorization](/hipaa-consent-forms/hipaa-authorization-form/)); a volunteer waiver focuses on activity risk rather than information sharing, so keep the two documents separate.",
      ],
    },
    {
      h2: "Common mistakes with a waiver form",
      body: [
        "The most common error is copying generic wording without describing the actual activity, which courts in every tier-1 market view unfavourably when assessing whether a participant understood the risk.",
        "Another common mistake is collecting signatures after the activity begins rather than before, which can undermine the argument that consent was informed and voluntary.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can a liability waiver form exclude all responsibility for injury?",
      a: "No. In every tier-1 market covered here, a liability waiver form cannot exclude liability for gross negligence, recklessness or intentional misconduct, only ordinary negligence at most.",
    },
    {
      q: "Is a liability waiver form enforceable in the UK?",
      a: "Not for negligence causing death or personal injury, under the Unfair Contract Terms Act 1977 and Consumer Rights Act 2015. It still helps document informed risk acceptance.",
    },
    {
      q: "Do all Canadian provinces treat a liability waiver form the same way?",
      a: "No. Ontario and British Columbia have upheld clear recreational waivers, but other provinces apply stricter consumer protection rules limiting what can be excluded.",
    },
    {
      q: "How does Australian Consumer Law affect a liability waiver form?",
      a: "It allows providers of genuinely dangerous recreational activities to exclude liability where a clear risk warning was given before the activity began.",
    },
    {
      q: "Does New Zealand still need a liability waiver form given ACC?",
      a: "Yes, though its role shifts. ACC covers most personal-injury claims on a no-fault basis, so the waiver mainly documents informed consent to risk rather than blocking litigation.",
    },
    {
      q: "Should a liability waiver form name the specific risks involved?",
      a: "Yes. Vague or generic risk language weakens the assumption of risk defence; naming the actual hazards of the activity makes the release more defensible.",
    },
    {
      q: "Can a liability waiver form bind a minor participant?",
      a: "It varies by state, province and country. Several US states will not enforce a parental waiver against the child's own future claim, so pair it with additional parental consent documentation.",
    },
  ],
};
