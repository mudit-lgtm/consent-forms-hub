import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Sports Waiver and Participation Consent Form",
  subtitle: "Injury risk acknowledgement and fitness declaration for athletes",
  fileStem: "sports-waiver-form",
  blocks: [
    { t: "h", text: "Athlete details" },
    { t: "field", label: "Full legal name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Team, club or league" },
    { t: "field", label: "Position or event" },

    { t: "h", text: "Fitness declaration" },
    { t: "check", text: "I confirm I am physically fit to participate in this sport." },
    { t: "field", label: "Relevant medical conditions, injuries or surgeries" },
    { t: "field", label: "Current medications" },
    { t: "check", text: "I have disclosed any condition that could affect my safety during play." },

    { t: "h", text: "Injury and concussion risk acknowledgement" },
    { t: "p", text: "I understand that this sport carries a risk of injury, including sprains, fractures, and head injuries such as concussion." },
    { t: "check", text: "I have received and understood concussion safety information provided by the organiser." },
    { t: "check", text: "I agree to report any head injury symptoms immediately and follow return-to-play protocols." },
    { t: "check", text: "I understand repeated head injuries can carry serious long-term risks." },

    { t: "h", text: "Release of liability" },
    { t: "p", text: "In consideration of being permitted to participate, I release the organiser, coaches and venue from liability for ordinary negligence, to the extent permitted by law." },
    { t: "check", text: "I understand this release does not cover gross negligence or intentional misconduct." },
    { t: "check", text: "I agree to follow coaching instructions and posted safety rules." },

    { t: "h", text: "Junior athlete section (if under 18)" },
    { t: "field", label: "Parent/guardian full name" },
    { t: "field", label: "Relationship to athlete" },
    { t: "check", text: "I confirm I have legal authority to consent on behalf of this junior athlete." },
    { t: "check", text: "I authorise emergency medical treatment, including concussion assessment, if I cannot be reached." },

    { t: "h", text: "Emergency contact" },
    { t: "field", label: "Emergency contact name and phone number" },
    { t: "field", label: "Preferred hospital or clinic, if known" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Athlete signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Parent/guardian signature (if applicable)" },
    { t: "field", label: "Date signed" },
  ],
};

export const content: PageContent = {
  path: "/waiver-forms/sports-waiver-form/",
  crumb: "Sports waiver form",
  siloId: "waiver",
  primaryKeyword: "sports waiver form",
  imageAlt: "Sports waiver form signed by a junior athlete and parent before a competition",
  hreflang: true,
  h1: "Sports Waiver Form: Injury Risk, Concussion Consent and Fitness Declaration",
  metaTitle: "Sports Waiver Form Template (Free) | ConsentForms.xyz",
  metaDescription:
    "A free sports waiver form covering injury risk, concussion consent and fitness declarations, built as a consent form for sports participation across US, UK, Canadian, Australian and NZ leagues.",
  lede: [
    "A sports waiver form is a consent form for sports participation that records a fitness declaration, an acknowledgement of injury and concussion risk, and a liability release before an athlete takes the field. Clubs and leagues in the US, UK, Canada, Australia and New Zealand rely on it for both adult and junior athletes.",
    "Unlike a general release form, a sports waiver form must address specific hazards such as collision, overexertion and head injury, and junior athletes typically need a parent or guardian's separate signature. This page covers what to include and how enforceability differs by country.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "Why a sports waiver form needs more than a generic release",
      body: [
        "A sports waiver form has to name the specific physical risks of the sport, since a vague [general waiver form](/waiver-forms/general-waiver-form/) rarely covers collision sports, contact drills or high-speed events adequately.",
        "Leagues that run multiple sports should tailor the liability release for each one; a form written for swimming will not adequately describe the risks of rugby or ice hockey, and courts look at whether the wording matches the actual activity.",
      ],
    },
    {
      h2: "Concussion and head injury acknowledgement",
      body: [
        "A modern sports waiver form should include a dedicated concussion section, since head injury litigation has become a major factor in youth and adult sport across all five tier-1 markets covered here.",
        "The acknowledgement should confirm the athlete or parent received concussion information, understands return-to-play protocols, and agrees to report symptoms immediately rather than continuing to play through them.",
      ],
      list: [
        "A plain-language description of concussion symptoms",
        "A commitment to report symptoms before returning to play",
        "Reference to the league's own return-to-play protocol",
        "Acknowledgement of long-term risks associated with repeated head injury",
      ],
    },
    {
      h2: "Junior athletes and youth sports consent",
      body: [
        "A youth sports consent form needs more than a signature line: it should combine the liability release with a separate parental consent section, similar in structure to the [field trip waiver form](/waiver-forms/field-trip-waiver-form/) used for school excursions.",
        "Several US states limit how far a parent's signature can bind a minor's own future injury claim, so a waiver form template for sports aimed at youth leagues should not be treated as an absolute shield against liability.",
        "An athletic waiver template for a junior programme should also capture emergency treatment authorisation, so coaches can act quickly during away fixtures when a parent is not present.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada, Australia and New Zealand",
      body: [
        "Enforceability of a sports waiver form differs sharply by country, and international tours or exchange competitions should account for this.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "State law governs how far a sports waiver form can go; most states enforce it against ordinary negligence claims, but not against gross negligence, and youth sports waivers face extra scrutiny.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "The Unfair Contract Terms Act 1977 and Consumer Rights Act 2015 prevent a sports waiver form from excluding liability for death or personal injury caused by negligence, so UK clubs use the form mainly to document informed risk acceptance.",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Canadian provinces vary on enforcement of recreational sport releases; Australian Consumer Law permits exclusions for genuinely dangerous recreational activities with a proper risk warning; and New Zealand's ACC scheme covers most sporting injuries on a no-fault basis regardless of the waiver.",
          ],
        },
      ],
    },
    {
      h2: "Fitness declarations and medical disclosure",
      body: [
        "A sports waiver form should ask the athlete to confirm they are fit to participate and to disclose relevant medical conditions, since undisclosed conditions can complicate emergency treatment during competition.",
        "This section works alongside, not instead of, a separate [medical consent form](/medical-consent-forms/) if the event also requires authorisation for on-site treatment or medication administration.",
      ],
    },
    {
      h2: "Insurance and organiser responsibilities",
      body: [
        "A sports waiver form reduces certain legal exposure but does not replace liability insurance, which remains essential for leagues and clubs regardless of how carefully the release form is worded.",
        "Organisers should also maintain first-aid coverage and trained staff at events; a signed waiver does not excuse a failure to provide reasonable safety supervision during a match or training session.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a sports waiver form cover concussion claims?",
      a: "It can document that the athlete understood concussion risk and return-to-play protocols, but it does not exclude liability for gross negligence in managing a known head injury.",
    },
    {
      q: "Can a parent sign a sports waiver form for a junior athlete?",
      a: "Yes, but several US states limit how far this binds the child's own future claim, and other countries apply their own tests, so it should not be treated as absolute protection.",
    },
    {
      q: "Is a sports waiver form enforceable in the UK?",
      a: "It cannot exclude liability for death or personal injury caused by negligence under UK law, but it remains useful evidence that risks were explained and accepted.",
    },
    {
      q: "Should a sports waiver form be sport-specific?",
      a: "Yes. A waiver written for one sport rarely covers the specific risks of another, so leagues running multiple sports should tailor the wording for each.",
    },
    {
      q: "Does New Zealand's ACC scheme change how sports waivers work?",
      a: "Yes. ACC provides no-fault compensation for most sporting injuries, so a New Zealand sports waiver form mainly documents informed consent to risk rather than blocking a claim.",
    },
    {
      q: "How often should a sports waiver form be renewed?",
      a: "At least once per season, and whenever the sport's rules, venue or level of contact changes materially.",
    },
  ],
};
