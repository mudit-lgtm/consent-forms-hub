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
      h2: "Domestic travel: often overlooked, sometimes still relevant",
      body: [
        "Most attention around child travel consent focuses on international trips, but some domestic contexts still benefit from a written letter — for example, a child flying alone on a domestic route under an airline's unaccompanied minor programme, or travelling within a large country with a relative rather than a parent, where local identification checks or school policies may ask for proof of permission.",
        "Domestic requirements are generally lighter than international ones, and a formal notarised letter is less commonly expected, but having a simple signed note with contact details and dates costs little and can smooth over an unexpected question from an airline agent, school, or accommodation provider.",
      ],
    },
    {
      h2: "What changes for international travel",
      body: [
        "Crossing an international border raises the stakes considerably, because officials in an unfamiliar jurisdiction have no independent way to know whether the adult accompanying a child has any right to do so. Many countries and most major airlines will ask a lone-parent or non-parent traveller for evidence of consent from the absent parent(s), and some destination countries publish explicit requirements — for instance, requiring both parents' consent in a specific notarised format for entry or exit.",
        "Before travelling internationally, check the specific requirements of the departure country, any transit country the itinerary passes through, the destination country, and the airline itself, since each can have different expectations and none is bound by another's rules.",
      ],
    },
    {
      h2: "Notarisation and certified translations",
      body: [
        "Notarising a consent letter means a notary public confirms the identity of the person signing and witnesses the signature, which gives the document more weight than a letter simply typed and signed at home. It is not universally mandatory, but it is frequently recommended for international travel and sometimes explicitly required by specific countries or airlines.",
        "If travelling to a country where the primary language differs from the language the letter is written in, consider having a certified translation available alongside the original, since an official unable to read the letter may not be able to accept it even if the content would otherwise satisfy their requirements.",
      ],
    },
    {
      h2: "What happens when the letter is actually checked",
      body: [
        "In practice, the letter is most likely to be requested at airline check-in (particularly for unaccompanied minors or a child travelling with only one parent), at immigration on arrival or departure, or occasionally by transport staff on trains, ferries or buses crossing a border. Officials are generally checking that the names, dates and destination on the letter match the child's travel documents and the actual itinerary, and that the signature and contact details look genuine and current.",
        "Carry the original letter (and a notarised copy if applicable) rather than only a photograph or scan, since some officials will want to see an original signature or notary stamp. It is also sensible to carry a copy of the consenting parent's identification alongside the letter, since some checks compare the signature or details against a form of ID.",
      ],
    },
    {
      h2: "Keeping the letter accurate and current",
      body: [
        "A consent letter should state specific travel dates and a specific destination rather than open-ended permission for any future trip, both because this is what most officials expect and because a vague letter is more likely to be questioned. If travel plans change after the letter is signed — different dates, an added destination, a different accompanying adult — reissue the letter rather than relying on the original with a mismatch.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need a consent letter for a domestic flight with my child?",
      a: "Usually not for a child travelling with a parent, but it can be useful if a child is flying alone under an airline's unaccompanied minor programme, or travelling with a relative rather than a parent. Requirements are generally lighter than for international travel, but check the specific airline's policy.",
    },
    {
      q: "Does the consent letter need to be notarised for every international trip?",
      a: "Not always, but it is commonly recommended and sometimes specifically required by a destination country or airline, particularly where a child is travelling with only one parent or a non-parent adult. Check the requirements of the departure country, any transit countries, the destination, and the airline before travelling.",
    },
    {
      q: "What details should the letter include about the trip?",
      a: "Specific departure and return dates, the destination and any transit countries, the purpose of travel, and the name and relationship of any accompanying adult. A letter that is vague or open-ended about dates and destinations is more likely to raise questions at a border or check-in desk.",
    },
    {
      q: "Who counts as a legal guardian for the purposes of this letter?",
      a: "Generally someone who has been formally granted parental responsibility or guardianship for the child, whether through birth, adoption, or a court order — not simply a relative or family friend who regularly cares for the child informally. If in doubt, check the legal status of the arrangement before signing as a guardian.",
    },
    {
      q: "Should both parents sign if they are separated but share custody?",
      a: "In most cases, yes — both parents with legal responsibility should sign or otherwise confirm consent, especially for international travel, since one parent's signature alone may not satisfy border officials or comply with any custody order requiring both parents' agreement.",
    },
    {
      q: "How long is a child travel consent letter valid for?",
      a: "It should be treated as valid only for the specific trip and dates named on it, not as a standing permission for future travel. If plans change or a new trip is being taken, a fresh letter matching the new dates and details should be issued.",
    },
  ],
};
