import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const oneParentTemplate: ConsentTemplate = {
  title: "Minor Travel Consent Form — Travelling With One Parent",
  subtitle: "Consent from the non-travelling parent or guardian",
  fileStem: "minor-travel-consent-form-one-parent",
  blocks: [
    { t: "h", text: "Child's details" },
    { t: "field", label: "Full legal name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Passport number and country of issue" },

    { t: "h", text: "Travelling parent" },
    { t: "field", label: "Full name" },
    { t: "field", label: "Relationship to child" },
    { t: "field", label: "Passport number" },

    { t: "h", text: "Travel details" },
    { t: "field", label: "Departure and return dates" },
    { t: "field", label: "Destination(s) and transit countries" },
    { t: "field", label: "Purpose of travel" },

    { t: "h", text: "Non-travelling parent's consent" },
    { t: "field", label: "Full name of non-travelling parent/guardian" },
    { t: "field", label: "Relationship to child" },
    { t: "check", text: "I confirm I hold parental responsibility for the child named above." },
    { t: "check", text: "I give permission for my child to travel internationally with the parent named above on the dates and to the destination(s) stated." },
    { t: "check", text: "I understand this consent applies only to the specific trip described above." },
    { t: "field", label: "Contact phone number and email for the duration of the trip" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Non-travelling parent/guardian signature" },
    { t: "field", label: "Date signed" },
    { t: "field", label: "Notary name and stamp (if notarised)" },
  ],
};

const noParentTemplate: ConsentTemplate = {
  title: "Minor Travel Consent Form — Travelling Without Either Parent",
  subtitle: "Consent from both parents/guardians for travel with a guardian, relative or group leader",
  fileStem: "minor-travel-consent-form-no-parent",
  blocks: [
    { t: "h", text: "Child's details" },
    { t: "field", label: "Full legal name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Passport number and country of issue" },

    { t: "h", text: "Accompanying adult" },
    { t: "field", label: "Full name" },
    { t: "field", label: "Relationship to child (relative, family friend, group leader)" },
    { t: "field", label: "Passport number or ID number" },
    { t: "field", label: "Contact phone number for duration of trip" },

    { t: "h", text: "Travel details" },
    { t: "field", label: "Departure and return dates" },
    { t: "field", label: "Destination(s) and transit countries" },
    { t: "field", label: "Purpose of travel" },
    { t: "field", label: "Accommodation address at destination" },

    { t: "h", text: "Parents'/guardians' consent" },
    { t: "field", label: "Full name of parent/guardian 1" },
    { t: "check", text: "I confirm I hold parental responsibility for the child named above and give permission for this trip." },
    { t: "field", label: "Full name of parent/guardian 2 (if applicable)" },
    { t: "check", text: "I confirm I hold parental responsibility for the child named above and give permission for this trip." },
    { t: "check", text: "We authorise the accompanying adult named above to make emergency medical decisions if we cannot be reached." },
    { t: "field", label: "Emergency contact number(s) for both parents/guardians" },

    { t: "h", text: "Medical information" },
    { t: "field", label: "Known allergies or medical conditions" },
    { t: "field", label: "Regular medication (if any)" },
    { t: "field", label: "GP name and contact details" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Parent/guardian 1 signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Parent/guardian 2 signature" },
    { t: "field", label: "Date signed" },
    { t: "field", label: "Notary name and stamp (if notarised)" },
  ],
};

export const content: PageContent = {
  path: "/travel-consent-forms/minor-travel-consent-form/",
  crumb: "Minor travel consent form",
  siloId: "travel",
  h1: "Minor Travel Consent Form: One Parent Travelling, or Neither Parent",
  metaTitle: "Minor Travel Consent Form — One Parent / No Parent | ConsentForms.xyz",
  metaDescription:
    "Two free minor travel consent templates: consent from a non-travelling parent when a child travels with one parent, and joint consent when a child travels without either parent.",
  lede: [
    "A minor is treated very differently by border officials depending on whether one parent is present, both are absent, or the child is travelling entirely alone, and the consent paperwork should reflect that difference rather than using a single generic letter for every case. This page covers the two scenarios that sit above ordinary two-parent family travel: a child travelling with only one of their parents, and a child travelling with neither parent — accompanied instead by a relative, family friend, guardian, or unaccompanied altogether.",
    "Each scenario has its own template below, because the two situations carry different risks in the eyes of an airline or immigration official, and the wording that reassures one does not necessarily reassure the other.",
  ],
  templates: [oneParentTemplate, noParentTemplate],
  sections: [
    {
      h2: "Why single-parent travel gets extra scrutiny",
      body: [
        "A child travelling internationally with only one parent is, from a border official's point of view, indistinguishable at a glance from a child being taken across a border by one parent without the other's knowledge — a pattern associated with parental abduction. This is precisely why many countries and airlines ask, or in some cases require, the travelling parent to carry written consent from the parent who is not present.",
        "The letter for this scenario should identify the travelling parent by name, confirm the non-travelling parent's relationship and legal authority to consent, and give specific dates and destinations rather than a general statement of permission. Some countries go further and specify a particular format or require the letter to be apostilled or authenticated through their embassy — always check the specific destination's current requirements before travelling.",
      ],
    },
    {
      h2: "When neither parent is travelling",
      body: [
        "A child travelling with a grandparent, aunt or uncle, family friend, or as part of a group led by a non-relative sits at the higher end of scrutiny, because neither parent is present to be asked directly if anything seems amiss. Both parents (or all legal guardians) should generally sign this version of the letter, since consent from only one parent may not be considered sufficient when neither parent is actually present during the trip.",
        "This template also needs more practical detail than the one-parent version — an accommodation address, emergency contacts, and explicit authorisation for the accompanying adult to consent to emergency medical treatment if the parents cannot be reached quickly. Airlines running unaccompanied minor programmes for children travelling completely alone typically have their own separate paperwork and fee structure in addition to any parental consent letter, so check the specific airline's unaccompanied minor policy if no adult is accompanying the child at all.",
      ],
    },
    {
      h2: "Unaccompanied minors: a related but separate process",
      body: [
        "Where a child is travelling entirely alone — not accompanied by any adult, even for part of the journey — most airlines require enrolment in a formal unaccompanied minor service, with its own consent forms, fees, and procedures for handover at departure and collection at arrival. This is generally handled directly through the airline rather than the general consent letter described on this page, though a parental consent letter can still be useful supporting documentation at immigration.",
      ],
    },
    {
      h2: "Getting both parents' consent when co-parenting is difficult",
      body: [
        "Where parents are separated and communication is strained, obtaining a second signature can be the hardest practical step in preparing to travel. It is worth raising travel plans as early as possible, providing full details (dates, destination, accompanying adult, accommodation) in writing, and being prepared to adjust plans if the other parent has a legitimate objection, rather than waiting until close to departure and treating consent as a formality.",
        "If a parent cannot be reached, or consistently refuses consent without reasonable grounds, this is a situation for legal advice or, if necessary, a court application rather than proceeding without consent or relying on a forged or backdated letter, both of which carry serious legal risk.",
      ],
    },
    {
      h2: "Matching the letter to what will actually be checked",
      body: [
        "Whichever version applies, keep the same practical habits: state specific dates and destinations, carry the original (not just a photo), keep a notarised copy where relevant, and reissue the letter if travel plans change. Consider also carrying photocopies of the consenting parent(s)' identification alongside the letter, since some checks compare signatures or details against a form of ID.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a single parent always need written consent from the other parent to travel with their child?",
      a: "Not universally by law in every country, but many airlines and border authorities routinely ask for it, and some destination countries explicitly require it. It is best treated as expected practice for most international trips with only one parent present, even where it is not a strict legal mandate everywhere.",
    },
    {
      q: "Do both parents need to sign the letter for a child travelling with a grandparent?",
      a: "Generally yes. Since neither parent is present during the trip, most guidance recommends both parents (or all legal guardians) sign, so that consent does not rest on the word of only one parent for a trip neither of them is supervising directly.",
    },
    {
      q: "What if the non-travelling parent refuses to sign?",
      a: "A refusal should be taken seriously rather than worked around. If there is no legitimate reason for the refusal, this may need to be resolved through discussion or, ultimately, a court application — proceeding without consent, or using a falsified letter, carries serious legal consequences.",
    },
    {
      q: "Is a single-parent consent letter enough, or does it need to be notarised?",
      a: "A signed letter is a reasonable minimum, but notarisation is commonly recommended and sometimes specifically required, particularly for certain destination countries. Check the current requirements of the departure country, any transit countries, the destination, and the airline.",
    },
    {
      q: "What is the difference between this consent letter and an airline's unaccompanied minor form?",
      a: "This letter documents parental permission for the trip generally; an unaccompanied minor form is a separate, airline-specific service and paperwork process for a child travelling with no accompanying adult at all, covering handover procedures at departure and collection at arrival. A child travelling alone may need both.",
    },
    {
      q: "How specific should the letter be about dates and destinations?",
      a: "Very specific — exact departure and return dates and the named destination(s), rather than a general statement of permission covering any future trip. A vague or open-ended letter is more likely to be questioned, and should be reissued if the actual travel plans change.",
    },
  ],
};
