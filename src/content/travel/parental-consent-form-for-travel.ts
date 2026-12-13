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
  primaryKeyword: "parental consent form for travel",
  imageAlt: "Parental consent form for travel signed for a school trip abroad",
  hreflang: true,
  h1: "Parental Consent Form for Travel: School Trips, Field Trips, Camps and Tours",
  metaTitle: "Parental Consent Form for School & Field Trips",
  metaDescription:
    "Free parental consent form for school trips, field trips, camps and sports tours, with emergency medical authorisation and supervision expectations.",
  lede: [
    "When a child travels as part of an organised group — a school trip abroad, a residential camp, a sports tour, a scout expedition — a parental consent form for travel needs to cover far more than a simple letter allowing a child to cross a border. Parents are trusting an organisation with day-to-day care of their child for days or weeks at a time, often in a different country, so the form must cover supervision, medical emergencies, known health needs, and who can decide if a parent cannot be reached.",
    "This page sets out a parental consent form built specifically for organised group travel run by schools and clubs, rather than for a child travelling independently with one parent or a non-parent companion. It focuses on the organiser's responsibilities, emergency medical authorisation, and the supervision arrangements parents are agreeing to.",
  ],
  templates: [template],
  sections: [
    {
      h2: "When a parental consent form for travel replaces a simple letter",
      body: [
        "A basic [child travel consent form](/travel-consent-forms/child-travel-consent-form/) exists to satisfy border officials and identifies who the child is travelling with. Organised group travel involves a very different relationship between parents and organisers.",
        "Schools or clubs take on day-to-day responsibility for children across multiple days, activities and locations, and often neither parent is present, which requires a broader [travel consent forms](/travel-consent-forms/) approach than a standard letter.",
        "The form must authorise things a simple letter never touches, including emergency medical decisions and adherence to conduct codes, since the organisation effectively becomes the secondary parent for the duration of the trip.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada and Australia: group trip expectations",
      body: [
        "Border rules for a school or club group are broadly the same as for individual minors, but each country layers on its own additional expectations for group leaders.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "CBP treats a school group the same way as any minor without both parents present, so trip leaders should carry a us passport parent consent form-style letter for each student alongside the group's own paperwork.",
            "US schools organising international trips typically also collect a notarized travel consent form for any student travelling on a connecting domestic leg without a parent.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "UK schools running trips abroad are expected to hold detailed parental consent covering medical treatment and supervision, in line with safeguarding guidance, alongside a travel consent form uk letter for border purposes.",
            "UK Border Force may still question a large group of minors travelling with staff who are not their parents, so having each child's consent letter ready avoids delay.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Canadian school trips crossing into the US or overseas are expected to follow the federal government's recommended consent letter format for every student, signed by both parents where possible.",
            "Group leaders should carry a folder of individually signed letters rather than one blanket document, since Canadian border officers check each child separately.",
          ],
        },
        {
          h3: "Australia and New Zealand",
          body: [
            "Australian Home Affairs advice on minors travelling without parents applies to school and sports tours as much as individual trips, so each student's consent should be collected before departure.",
            "New Zealand schools follow similar practice, and organisers running trans-Tasman tours should align their paperwork with both countries' guidance.",
          ],
        },
      ],
    },
    {
      h2: "Emergency medical authorisation: the core requirement",
      body: [
        "The most important section authorises staff to consent to emergency treatment. Without this, trip leaders may face delays at hospitals abroad, since staff may be unwilling to proceed without documented parental authorisation.",
        "This is as critical as a [medical consent form](/medical-consent-forms/) in a clinical setting. It ensures the child receives necessary care when parents cannot be reached, protecting the child by avoiding treatment delays at the hospital.",
        "Authorise emergency treatment clearly on the form and state that reasonable attempts will be made to reach parents first, respecting the parent's role while ensuring medical safety during the trip is never compromised.",
      ],
    },
    {
      h2: "Medical information for the organiser",
      body: [
        "Collect allergies, current medication and dosing instructions. Trip leaders are not medical professionals but must act sensibly, and accurate information is vital if they must talk to a doctor or pharmacist.",
        "Ask about health insurance details up front, since many countries expect proof of cover for non-emergency cases. Chasing this after an incident wastes time that a stressed trip leader does not have.",
        "Provide a dedicated line for treatments to be avoided, common for religious or medical reasons. This follows [informed-consent](/medical-consent-forms/medical-consent-form-for-minor/) principles of transparency, so leaders can find the instruction quickly under pressure.",
      ],
    },
    {
      h2: "Supervision and conduct expectations",
      body: [
        "Parents agree to a specific level of supervision when they sign. State the adult-to-child ratio clearly alongside any [child travel consent form](/travel-consent-forms/child-travel-consent-form/) already collected, and describe any unsupervised free time allowed for older students.",
        "Explain what the code of conduct expects of the children so informed decisions prevent surprises once the trip has started, protecting the organisation by documenting agreed safety arrangements in writing.",
      ],
    },
    {
      h2: "Photography and safeguarding policies",
      body: [
        "Many schools film group trips for newsletters or promotional use. Capture this permission separately from the core travel consent for the trip, since some parents may consent to the trip but decline photography.",
        "Keep this as its own checkbox on the form so parents can decide on each point individually, while the organisation's safeguarding policy still governs how images are used and stored long-term.",
      ],
    },
    {
      h2: "When to use a different travel letter",
      body: [
        "This form is not for single-parent or independent travel. If the concern is primarily border crossing or an airline policy, use the [child travel consent form](/travel-consent-forms/child-travel-consent-form/) instead.",
        "This organised-travel form is for multi-day group responsibilities and covers the full set of risks an organisation takes on, so choosing the correct travel consent form keeps border officials satisfied with the paperwork.",
      ],
    },
    {
      h2: "Transport and supervision ratios",
      body: [
        "The waiver should state the mode of transport, whether school bus, public transport or parent-driven car, since liability and insurance coverage can differ significantly between them.",
        "It should also record the planned supervision ratio for the trip, since inadequate supervision is one of the few grounds on which a liability release is unlikely to protect a school from a negligence claim.",
      ],
      list: [
        "Confirmed mode of transport and any transfers involved",
        "Number of supervising staff or volunteers relative to student numbers",
        "A clear itinerary of planned activities and locations",
        "A contingency plan for delays or itinerary changes",
      ],
    },
    {
      h2: "Sports and activity-based excursions",
      body: [
        "Field trips involving physical activity, such as outdoor education or sports tournaments, should pair this waiver with the specific injury and concussion language found in the [sports waiver form](/waiver-forms/sports-waiver-form/) template.",
        "Where the trip involves a genuinely higher-risk activity such as climbing or watersports, consider layering in the assumption-of-risk wording from the [liability waiver form](/waiver-forms/liability-waiver-form/) rather than relying on general permission language alone.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does this form replace the need for a passport or visa consent?",
      a: "No. This form covers the organiser's responsibilities during the trip. It doesn't replace separate documentation for passports or visas, which you must handle separately with the relevant authorities.",
    },
    {
      q: "Can a trip leader really authorise medical treatment?",
      a: "Yes, when a parent has signed a form giving that authorisation. Leaders still try to contact parents first, but it prevents delays when a parent genuinely cannot be reached for a medical emergency.",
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
      a: "Generally yes. Photography consent is usually a separate checkbox on the parental consent form so it can be declined independently of the trip permission.",
    },
    {
      q: "What happens if only one parent signs this form?",
      a: "Most organisations only require one signature for group trips. If a court order affects travel, tell the organiser directly. This is simpler than some international travel letters which may require both signatures.",
    },
  ],
};
