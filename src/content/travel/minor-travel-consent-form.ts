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
        "A child travelling with only one parent is indistinguishable from potential parental abduction. This is exactly why many countries and airlines ask for written consent from the absent parent. It is a standard [travel consent forms](/travel-consent-forms/) requirement.",
        "The letter for this scenario must identify the travelling parent by name. It should confirm the non-travelling parent\'s relationship and legal authority to consent. Give specific dates and destinations rather than a general statement of permission.",
        "Some countries require the letter to be apostilled or authenticated through their embassy. Check the specific destination\'s current requirements before you fly. This is as important as getting a [passport consent form for minor](/travel-consent-forms/passport-consent-form-for-minor/) right during the application stage.",
      ],
    },
    {
      h2: "When neither parent is travelling",
      body: [
        "A child travelling with a relative or family friend sits at the higher end of border scrutiny. Neither parent is present to be asked if anything seems amiss. Both parents or all legal guardians should sign this version.",
        "Consent from only one parent may not be considered sufficient when neither is present. This [child travel consent form](/travel-consent-forms/child-travel-consent-form/) version needs more practical detail. Include accommodation addresses and explicit authorisation for emergency medical treatment decisions.",
        "Trip leaders also need clear instructions, similar to how researchers handle [participant interview consent](/participant-interview-consent-form/) for minors. Airlines running unaccompanied minor programmes have their own separate paperwork and fee structures that you must follow.",
      ],
    },
    {
      h2: "Unaccompanied minors: a related but separate process",
      body: [
        "Where a child is travelling entirely alone, most airlines require enrolment in a formal unaccompanied minor service. This has its own consent forms, fees, and handover procedures. It is handled directly through the airline.",
        "The [travel consent](/travel-consent-forms/) letter described on this page is useful supporting documentation. It helps at immigration, but it does not replace the airline\'s own internal process. Always check the airline\'s specific policy before booking travel for a child.",
      ],
    },
    {
      h2: "Getting both parents' consent when co-parenting is difficult",
      body: [
        "Obtaining a second signature can be hard if communication is strained. Raise travel plans as early as possible. Provide full details in writing, including dates and accommodation. Be prepared to adjust plans if there are legitimate objections.",
        "Treat the process with the same transparency as [informed interview consent](/informed-interview-consent-form/) for research subjects. If a parent refuses consent without reasonable grounds, seek legal advice. Do not rely on forged letters, as they carry serious legal risks.",
      ],
    },
    {
      h2: "Matching the letter to what will actually be checked",
      body: [
        "Whichever version applies, keep the same practical habits. State specific dates and destinations. Carry the original document, not just a photo. Keep a notarised copy where relevant for international [minor travel consent](/travel-consent-forms/) checks.",
        "Consider carrying photocopies of the consenting parent\'s identification. Some checks compare signatures against a form of ID. This extra step can prevent delays at check-in or border control counters.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a single parent always need written consent from the other parent?",
      a: "Not universally by law, but many airlines and border authorities routinely ask for it. It is best treated as expected practice for most international trips involving only one parent.",
    },
    {
      q: "Do both parents need to sign the letter for a child travelling with a grandparent?",
      a: "Generally yes. Since neither parent is present, most guidance recommends both parents sign so consent doesn\'t rest on the word of only one person for the [minor travel consent](/travel-consent-forms/).",
    },
    {
      q: "What if the non-travelling parent refuses to sign?",
      a: "A refusal should be taken seriously. If there is no legitimate reason, you may need a court application. Proceeding without consent or using a falsified letter carries serious legal consequences.",
    },
    {
      q: "Is a single-parent consent letter enough, or does it need to be notarised?",
      a: "A signed letter is a minimum, but notarisation is commonly recommended. Check the [travel consent forms](/travel-consent-forms/) requirements of your destination and airline before you depart.",
    },
    {
      q: "What is the difference between this and an airline's unaccompanied minor form?",
      a: "This letter documents general permission. The airline form is a separate service process covering handover at departure and collection at arrival. A child travelling alone may need both.",
    },
    {
      q: "How specific should the letter be about dates and destinations?",
      a: "Very specific. Include exact departure and return dates and the named destination. A vague letter is more likely to be questioned at the [border check](/travel-consent-forms/).",
    },
  ],
};
