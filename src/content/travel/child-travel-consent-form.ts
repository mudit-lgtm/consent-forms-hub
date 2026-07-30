import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Child Travel Consent Form",
  subtitle: "Standard letter of permission for domestic and international travel",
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
  h1: "Child Travel Consent Form: Domestic and International Permission Letter",
  metaTitle: "Child Travel Consent Form Template (Free) | ConsentForms.xyz",
  metaDescription:
    "A free, downloadable child travel consent form covering domestic and international trips, notarisation, and what border officials and airlines typically check.",
  lede: [
    "A child travel consent form is a written statement from a parent or legal guardian confirming that a child is permitted to make a specific trip, and it exists mainly to reassure airlines and border officials that the travel has been agreed by everyone with legal responsibility for the child. It is the most general-purpose of the travel letters in this silo, suitable as a starting point whenever a more specific scenario — one parent travelling, no parent travelling, a school group, or a passport application — does not apply.",
    "This page explains what a standard letter should contain, when domestic trips need one as well as international trips, how notarisation works, and what actually happens when the letter is checked at a border or check-in desk.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Domestic travel requirements",
      body: [
        "Most attention around [travel consent forms](/travel-consent-forms/) focuses on international trips. However, some domestic contexts still benefit from a written letter. This might include a child flying alone on a domestic route.",
        "Airlines may require proof of permission for unaccompanied minors. Even when travelling with a relative, local policies or identification checks might ask for documentation. This is common when parents are not present for the journey.",
        "Requirements are generally lighter than for international trips. A formal notarised letter is rarely expected for domestic travel. However, a signed note with contact details can smooth over unexpected questions from airline agents or accommodation providers.",
      ],
    },
    {
      h2: "International travel and border security",
      body: [
        "Crossing an international border raises the stakes. Officials in unfamiliar jurisdictions have no way to know if an adult has the right to accompany a child. Many countries and major airlines ask for evidence of consent.",
        "This is critical for lone-parent or non-parent travellers. You should use a [minor travel consent form](/travel-consent-forms/minor-travel-consent-form/) in these specific cases. Some destinations publish explicit requirements, such as notarised letters for entry or exit.",
        "Check requirements for the departure country and any transit countries. Don\'t forget the destination and the airline. Each can have different expectations. None of these bodies is bound by another\'s specific rules.",
      ],
    },
    {
      h2: "Notarisation and certified translations",
      body: [
        "Notarising a letter means a notary public confirms the signer\'s identity. They witness the signature, giving the document more weight than a typed letter. This is frequently recommended for international [child travel consent](/travel-consent-forms/) letters.",
        "In some cases, it is explicitly required by countries or airlines. If travelling where the primary language differs, consider a certified translation. Officials unable to read the letter may reject it, even if the content is correct.",
      ],
    },
    {
      h2: "What happens when the letter is checked",
      body: [
        "The letter is most likely requested at airline check-in. It is also common at immigration on arrival or departure. Officials check that names, dates, and destinations on the letter match the child\'s travel documents.",
        "They ensure the signature and contact details look current. Carry the original letter rather than just a digital scan. Some officials want to see an original signature or notary stamp to verify authenticity.",
        "It is sensible to carry a copy of the parent\'s identification. This is similar to providing [medical consent forms](/medical-consent-forms/) for treatment abroad. Comparisons of signatures against official ID can be part of the border check process.",
      ],
    },
    {
      h2: "Keeping the letter accurate and current",
      body: [
        "A consent letter should state specific dates and a destination. Open-ended permission for any future trip is often questioned. If plans change after signing, reissue the document to match the new itinerary.",
        "This applies if the dates, destination, or accompanying adult changes. For school excursions, a [parental consent form for travel](/travel-consent-forms/parental-consent-form-for-travel/) is often better. It covers broader responsibilities like medical care and activity supervision during the group trip.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need a consent letter for a domestic flight with my child?",
      a: "Usually not if you are together, but it is useful if the child flies alone or with a relative. Check your airline\'s specific policy for [unaccompanied minors](/travel-consent-forms/).",
    },
    {
      q: "Does the consent letter need to be notarised for international trips?",
      a: "Not always, but it is strongly recommended. Many destination countries require notarised proof when a child travels with only one parent or a non-parent adult.",
    },
    {
      q: "What details should the letter include about the trip?",
      a: "Include specific dates, the destination, transit countries, and the purpose of travel. A vague letter is more likely to be questioned at a [border crossing](/travel-consent-forms/).",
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
      a: "It should be valid only for the specific trip and dates named. If plans change or a new trip is taken, issue a fresh [consent form](/travel-consent-forms/) matching the new details.",
    },
  ],
};
