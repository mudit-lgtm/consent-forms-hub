import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Child Travel Consent Form",
  subtitle: "Standard letter of permission for domestic and international travel, including family trips and grandparent travel",
  fileStem: "child-travel-consent-form",
  blocks: [
    { t: "h", text: "Child's details" },
    { t: "field", label: "Full legal name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Passport number and country of issue (if applicable)" },
    { t: "field", label: "Home address" },

    { t: "h", text: "Travel details" },
    { t: "field", label: "Departure date and return date" },
    { t: "field", label: "Destination(s) and any transit countries" },
    { t: "field", label: "Purpose of travel (holiday, school trip, family visit, etc.)" },
    { t: "field", label: "Name of accompanying adult(s), if any" },
    { t: "field", label: "Relationship of accompanying adult(s) to the child" },

    { t: "h", text: "Parent / legal guardian details" },
    { t: "field", label: "Full name of parent/guardian 1" },
    { t: "field", label: "Relationship to child" },
    { t: "field", label: "Contact phone number and email" },
    { t: "field", label: "Full name of parent/guardian 2 (if applicable)" },
    { t: "field", label: "Relationship to child" },
    { t: "field", label: "Contact phone number and email" },

    { t: "h", text: "Consent statement" },
    { t: "check", text: "I/we, being the parent(s) or legal guardian(s) of the above-named child, give permission for the child to travel as described above." },
    { t: "check", text: "I/we confirm we have legal authority to make this decision on the child's behalf." },
    { t: "check", text: "I/we can be contacted at the numbers above at any time during the trip in case of emergency." },
    { t: "check", text: "I/we authorise the accompanying adult(s) named above to make emergency medical decisions for the child if I/we cannot be reached." },

    { t: "h", text: "Emergency contact and medical information" },
    { t: "field", label: "Alternative emergency contact name and number" },
    { t: "field", label: "Known allergies or medical conditions" },
    { t: "field", label: "Regular medication (if any)" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Parent/guardian 1 signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Parent/guardian 2 signature (if applicable)" },
    { t: "field", label: "Date signed" },
    { t: "field", label: "Notary name and stamp (if notarised)" },
  ],
};

export const content: PageContent = {
  path: "/travel-consent-forms/child-travel-consent-form/",
  crumb: "Child travel consent form",
  siloId: "travel",
  primaryKeyword: "child travel consent form",
  imageAlt: "Child travel consent form signed by a parent for an international trip",
  hreflang: true,
  h1: "Child & Minor Travel Consent Form: One Parent, Both Parents or Neither",
  metaTitle: "Child & Minor Travel Consent Form (Free Template)",
  metaDescription:
    "Free child and minor travel consent form for one parent, neither parent or another adult travelling, with notarisation tips and what border officials check.",
  lede: [
    "A child travel consent form is a written statement from a parent or legal guardian confirming that a named child is permitted to make a specific trip, and it exists mainly to reassure airlines and border officials that the travel has been agreed by everyone with legal responsibility. It is the most general-purpose free child travel consent form in this silo, suitable whenever a more specific scenario — one parent travelling, no parent travelling, a school group, or a passport application — does not apply.",
    "This page explains what a standard letter should contain, when domestic trips need one as well as international trips, how notarisation works, and what actually happens when the letter is checked at a border or check-in desk.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "When a child travel consent form is needed for domestic travel",
      body: [
        "Most attention around a [travel consent forms](/travel-consent-forms/) request focuses on international trips, but some domestic contexts still benefit from a written letter, such as a child flying alone on a domestic route.",
        "Airlines may require proof of permission for unaccompanied minors even when travelling with a relative; local identification checks might ask for documentation when parents are not present for the journey.",
        "Requirements are generally lighter than for international trips, and a formal notarized travel consent form is rarely expected domestically. Still, a signed note with contact details can smooth over unexpected questions from airline agents.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada and Australia: what each expects",
      body: [
        "A child travel consent form is read differently depending on where the family is flying from and to, so the same letter should be checked against each jurisdiction's own guidance.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "US CBP does not legally mandate a letter for citizen children, but officers may question a lone adult travelling with a minor, and a signed us passport parent consent form-style letter answers those questions quickly.",
            "Airlines flying out of US airports sometimes ask for similar proof when a child is flagged for an unaccompanied minor service, even on a domestic connection.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "UK Border Force publishes advice recommending that children travelling without both parents carry a travel consent form uk style letter, ideally including both parents' contact details.",
            "This is advisory rather than compulsory, but families without one have reported additional questioning at UK ports of entry.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Canadian border officers are trained to ask about a signed consent letter whenever a minor arrives without both parents, following the federal government's own recommended consent letter format.",
            "Carrying the Canadian government's suggested wording, notarized where possible, is the most reliable way to satisfy this expectation.",
          ],
        },
        {
          h3: "Australia and New Zealand",
          body: [
            "Australian Home Affairs advises that children travelling without one or both parents carry written consent, particularly where a parenting order limits overseas travel without agreement.",
            "New Zealand authorities offer comparable guidance, so a similar letter should also be carried on any onward New Zealand leg of the trip.",
          ],
        },
      ],
    },
    {
      h2: "International travel and border security",
      body: [
        "Crossing an international border raises the stakes, since officials in unfamiliar jurisdictions have no way to know if an adult has the right to accompany a child. Many countries and major airlines ask for evidence of consent.",
        "This is critical for lone-parent or non-parent travellers, and the sections below on travel with one parent or neither parent apply. Some destinations publish explicit requirements, such as notarised letters for entry or exit.",
        "Check requirements for the departure country and any transit countries, plus the destination and the airline, since each can set different expectations and none is bound by another's rules.",
      ],
    },
    {
      h2: "Notarisation and certified translations",
      body: [
        "Notarising a letter means a notary public confirms the signer's identity and witnesses the signature, giving the document more weight than a typed letter. A notarized travel consent form is frequently recommended for international child travel.",
        "In some cases it is explicitly required by countries or airlines. If travelling where the primary language differs, consider a certified translation, since officials unable to read the letter may reject it even if the content is correct.",
      ],
    },
    {
      h2: "What happens when the letter is checked",
      body: [
        "The letter is most likely requested at airline check-in and is also common at immigration on arrival or departure. Officials check that names, dates and destinations on the letter match the child's travel documents.",
        "They confirm the signature and contact details look current, so carry the original letter rather than just a digital scan; some officials want to see an original signature or notary stamp to verify authenticity.",
        "It is sensible to carry a copy of the parent's identification, similar to providing [medical consent forms](/medical-consent-forms/) for treatment abroad. Comparing signatures against official ID can be part of the border check process.",
      ],
    },
    {
      h2: "Keeping the letter accurate and current",
      body: [
        "A consent letter should state specific dates and a destination; open-ended permission for any future trip is often questioned. If plans change after signing, reissue the document to match the new itinerary.",
        "This applies if the dates, destination, or accompanying adult changes. For school excursions, a [parental consent form for travel](/travel-consent-forms/parental-consent-form-for-travel/) is often better, since it covers broader responsibilities like medical care during the group trip.",
      ],
    },
    {
      h2: "When neither parent is travelling",
      body: [
        "A child travelling with a relative or family friend sits at the higher end of border scrutiny, since neither parent is present to be asked if anything seems amiss. Both parents or all legal guardians should sign this version.",
        "Consent from only one parent may not be considered sufficient when neither is present. This child travel consent form variant needs more practical detail, including accommodation addresses and explicit authorisation for emergency medical decisions.",
        "Trip leaders also need clear instructions, so that nobody has to guess what a child may or may not do. Airlines running unaccompanied minor programmes have their own separate paperwork and fee structures.",
      ],
    },
    {
      h2: "Getting both parents' consent when co-parenting is difficult",
      body: [
        "Obtaining a second signature can be hard if communication is strained. Raise travel plans as early as possible, provide full details in writing, and be prepared to adjust plans if there are legitimate objections.",
        "Treat the process transparently and keep the other parent informed. If a parent refuses consent without reasonable grounds, seek legal advice rather than relying on a forged letter.",
      ],
    },
    {
      h2: "Unaccompanied minors: a related but separate process",
      body: [
        "Where a child is travelling entirely alone, most airlines require enrolment in a formal unaccompanied minor service with its own consent forms, fees, and handover procedures, handled directly through the airline.",
        "The travel consent letter described on this page is useful supporting documentation for immigration, but it does not replace the airline's own internal process. Always check the airline's specific policy before booking.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need a consent letter for a domestic flight with my child?",
      a: "Usually not if you are together, but it is useful if the child flies alone or with a relative. Check your airline's specific policy for unaccompanied minors.",
    },
    {
      q: "Does the consent letter need to be notarised for international trips?",
      a: "Not always, but it is strongly recommended. Many destination countries require notarised proof when a child travels with only one parent or a non-parent adult.",
    },
    {
      q: "What details should the letter include about the trip?",
      a: "Include specific dates, the destination, transit countries, and the purpose of travel. A vague letter is more likely to be questioned at a border crossing.",
    },
    {
      q: "Who counts as a legal guardian for this letter?",
      a: "Someone with formal parental responsibility or guardianship. This must be granted through birth, adoption, or a court order, not just an informal caring arrangement.",
    },
    {
      q: "Should both parents sign if they are separated?",
      a: "In most cases, yes. Both parents with legal responsibility should sign, especially for international travel, to satisfy border officials and any existing custody orders.",
    },
    {
      q: "How long is a child travel consent letter valid for?",
      a: "It should be valid only for the specific trip and dates named. If plans change or a new trip is taken, issue a fresh consent form matching the new details.",
    },
  ],
};
