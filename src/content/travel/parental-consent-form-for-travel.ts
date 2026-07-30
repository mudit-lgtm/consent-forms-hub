import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Parental Consent Form for Group Travel",
  subtitle: "Authorisation for school trips, camps and sports tours covering organiser responsibilities, emergency medical treatment and supervision",
  fileStem: "parental-consent-form-for-travel",
  blocks: [
    { t: "h", text: "Child and trip details" },
    { t: "field", label: "Child's full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "School / club / organisation running the trip" },
    { t: "field", label: "Trip name, destination and dates" },
    { t: "field", label: "Lead organiser / trip leader name and contact number" },

    { t: "h", text: "Parent/guardian authorisation" },
    { t: "field", label: "Parent/guardian full name" },
    { t: "field", label: "Relationship to child" },
    { t: "check", text: "I confirm I have parental responsibility for this child and give permission for them to take part in the trip described above." },
    { t: "check", text: "I understand the itinerary, activities and transport arrangements as set out in the trip information pack." },

    { t: "h", text: "Emergency contacts" },
    { t: "field", label: "Primary emergency contact name and phone number" },
    { t: "field", label: "Secondary emergency contact name and phone number" },
    { t: "field", label: "Family doctor / GP practice and phone number" },

    { t: "h", text: "Medical information" },
    { t: "field", label: "Known allergies" },
    { t: "field", label: "Current medication and dosing instructions" },
    { t: "field", label: "Relevant medical conditions the group leader should know about" },
    { t: "field", label: "Travel/health insurance provider and policy number" },

    { t: "h", text: "Emergency medical authorisation" },
    { t: "check", text: "I authorise the trip leader or accompanying staff to consent to emergency medical, dental or surgical treatment on my behalf if I cannot be reached in time." },
    { t: "check", text: "I understand every reasonable attempt will be made to contact me or the emergency contacts above before treatment decisions are made, except where immediate action is required." },
    { t: "field", label: "Any treatments or medications to be avoided (e.g. religious, medical reasons)" },

    { t: "h", text: "Supervision and conduct" },
    { t: "check", text: "I understand the adult-to-child supervision ratio and arrangements described in the trip information." },
    { t: "check", text: "I agree that my child will follow the trip leader's instructions and the group's code of conduct, including during free time where applicable." },
    { t: "check", text: "I consent to my child being photographed or filmed for the organisation's records, subject to the organisation's usual safeguarding policy." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Parent/guardian signature" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Trip leader / organiser signature (on receipt)" },
  ],
};

export const content: PageContent = {
  path: "/travel-consent-forms/parental-consent-form-for-travel/",
  crumb: "Parental consent for group travel",
  siloId: "travel",
  h1: "Parental Consent Form for Travel: School Trips, Camps and Group Tours",
  metaTitle: "Parental Consent Form for Travel (School Trips & Camps) | ConsentForms.xyz",
  metaDescription:
    "A parental consent form for school trips, camps and sports tours covering organiser responsibilities, emergency medical authorisation, medical information and supervision arrangements.",
  lede: [
    "When a child travels as part of an organised group — a school trip abroad, a residential camp, a sports tour, a scout expedition — the consent involved is broader than a simple letter allowing a child to cross a border. Parents are trusting an organisation with day-to-day care of their child for days or weeks at a time, often in a different country, which means the form needs to cover far more than travel permission alone: who is supervising, what happens in a medical emergency, what the child's known health needs are, and who can make decisions if a parent cannot be reached.",
    "This page sets out a parental consent form built specifically for organised group travel run by schools, clubs and other organisations, rather than for a child travelling independently with one parent or with a non-parent companion. It focuses on the organiser's responsibilities, emergency medical authorisation, and the supervision arrangements parents are agreeing to.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Organised group travel versus simple travel letters",
      body: [
        "A basic [child travel consent form](/travel-consent-forms/child-travel-consent-form/) exists to satisfy border officials. It identifies who the child is travelling with. Organised group travel involves a very different relationship between parents and organisers.",
        "Schools or clubs take on day-to-day responsibility for children. This covers multiple days, activities, and locations. Often, neither parent is present. This requires broader [travel consent forms](/travel-consent-forms/) than a standard letter.",
        "The form must authorise things a simple letter never touches. This includes emergency medical decisions and adherence to conduct codes. The organisation becomes the secondary parent during the excursion\'s border control and daily activities.",
      ],
    },
    {
      h2: "Emergency medical authorisation: the core requirement",
      body: [
        "The most important section authorises staff to consent to emergency treatment. Without this, trip leaders may face delays at hospitals abroad. Staff may be unwilling to proceed without documented parental authorisation from the [consent template](/travel-consent-forms/).",
        "This is as critical as a [medical consent form](/medical-consent-forms/) in a clinical setting. It ensures the child receives necessary care when parents cannot be reached. It protects the child by avoiding treatment delays at the hospital.",
        "Authorise emergency treatment clearly on the form. State that reasonable attempts will be made to reach parents first. This respects the parent\'s role while ensuring medical safety during the trip is never compromised.",
      ],
    },
    {
      h2: "Medical information for the organiser",
      body: [
        "Collect allergies, current medication, and dosing instructions. Trip leaders are not medical professionals but must act sensibly. Accurate information is vital if they must talk to a doctor or pharmacist.",
        "Ask about health insurance details up front. Many countries expect proof of cover for non-emergency cases. Chasing this after an incident wastes time that a stressed trip leader does not have.",
        "Provide a dedicated line for treatments to be avoided. This is common for religious or medical reasons. Trip leaders need to find this instruction quickly under pressure. This follows [informed interview consent](/informed-interview-consent-form/) principles of transparency.",
      ],
    },
    {
      h2: "Supervision and conduct expectations",
      body: [
        "Parents agree to a specific level of supervision when they sign. State the adult-to-child ratio clearly on the [minor travel consent form](/travel-consent-forms/minor-travel-consent-form/). Describe any unsupervised free time allowed for older students.",
        "Explain what the code of conduct expects of the children. Informed decisions prevent surprises once the trip has started. This section protects the organisation by documenting the agreed-upon safety arrangements in writing.",
      ],
    },
    {
      h2: "Photography and safeguarding policies",
      body: [
        "Many schools film group trips for newsletters or promotional use. Capture this permission separately from the core [travel consent](/travel-consent-forms/) for the trip. Some parents may consent to the trip but decline photography.",
        "Keep this as its own checkbox on the form. This allows parents to decide on each point individually. The organisation\'s safeguarding policy must still govern how images are used and stored long-term.",
      ],
    },
    {
      h2: "When to use a different travel letter",
      body: [
        "This form is not for single-parent or independent travel. If the concern is primarily border crossing or an airline policy, use a dedicated letter. See our [minor travel consent form](/travel-consent-forms/minor-travel-consent-form/) pages for those scenarios.",
        "This organised-travel form is for multi-day group responsibilities. It covers the full set of risks an organisation takes on. Use the correct [travel consent forms](/travel-consent-forms/) to ensure border officials are satisfied with the paperwork.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does this form replace the need for a passport or visa consent?",
      a: "No. This form covers the organiser\'s responsibilities during the trip. It doesn\'t replace separate documentation for passports or visas, which you must handle separately with the [relevant authorities](/travel-consent-forms/).",
    },
    {
      q: "Can a trip leader really authorise medical treatment?",
      a: "Yes, when a parent has signed a form giving that authorisation. Leaders still try to contact parents first, but it prevents delays when a parent genuinely cannot be reached for a [medical emergency](/medical-consent-forms/).",
    },
    {
      q: "What if my child has a condition not listed on the form?",
      a: "Contact the organiser directly and ask to add a supplementary note. Do not assume general fields are read as thoroughly as specific, flagged instructions for severe allergies or epilepsy.",
    },
    {
      q: "Do I need to sign a new form for every trip?",
      a: "Usually yes. Fresh forms ensure emergency contacts and medical information are current. Risks also differ between a local day trip and an international sports tour.",
    },
    {
      q: "Can I decline photography but still let my child go?",
      a: "Generally yes. Photography consent is usually a separate checkbox on the [parental consent form](/travel-consent-forms/parental-consent-form-for-travel/) so it can be declined independently of the trip permission.",
    },
    {
      q: "What happens if only one parent signs this form?",
      a: "Most organisations only require one signature for group trips. If a court order affects travel, tell the organiser directly. This is simpler than some [international travel letters](/travel-consent-forms/) which may require both signatures.",
    },
  ],
};
