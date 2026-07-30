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
      h2: "Why organised group travel needs a different form to a travel letter",
      body: [
        "A basic child travel consent letter exists mainly to satisfy border officials and airlines that a child has permission to travel, and to identify who the child is travelling with. Organised group travel involves a very different relationship: the school, club or tour operator is taking on day-to-day responsibility for a group of children, often across multiple days, activities and locations, and frequently without either parent present at all.",
        "That difference matters because the consent form for group travel needs to authorise things a travel letter never touches — emergency medical treatment decisions, adherence to a code of conduct, and acknowledgement of supervision arrangements — while a travel letter's main job (proving the child has permission to leave the country) becomes secondary to these operational concerns, since the organisation itself is usually the one accompanying the child through border control.",
      ],
    },
    {
      h2: "Emergency medical authorisation: the most important section",
      body: [
        "The single most important part of this form is the section authorising trip staff to consent to emergency treatment if a parent cannot be reached quickly enough. Without this, a trip leader dealing with an injured or unwell child abroad may find hospital staff unwilling to proceed with anything beyond immediate life-saving care without documented parental authorisation, which can cause real delay at exactly the wrong moment.",
        "Good practice is to authorise emergency treatment clearly, while also stating that reasonable attempts will be made to reach the parent or listed emergency contacts first wherever time allows. This protects the child by avoiding treatment delays, while still respecting that parents want to be consulted whenever realistically possible rather than routinely bypassed.",
      ],
    },
    {
      h2: "Medical information the organiser actually needs",
      body: [
        "A group trip consent form should collect allergies, current medication with dosing instructions, and any relevant medical conditions in enough detail that a trip leader — who is not a medical professional — can act sensibly and pass accurate information to a doctor or pharmacist if needed. It is also worth asking about travel or health insurance details up front, since many countries expect proof of cover before hospitals will treat non-emergency cases, and chasing this information after an incident wastes time an already stressed trip leader does not have.",
        "Where a family has religious or medical reasons for wanting certain treatments or medications avoided, this should have its own line rather than being buried in a general notes field, since it is the kind of instruction a trip leader needs to be able to find quickly under pressure.",
      ],
    },
    {
      h2: "Supervision arrangements and setting expectations",
      body: [
        "Parents are agreeing to a specific level of supervision when they sign this form, and it helps everyone if that level is stated rather than assumed. Organisations should describe their adult-to-child ratio, whether children have any unsupervised free time (common on sports tours and older school trips), and what the code of conduct expects of children during that time, so parents are making an informed decision rather than discovering the arrangements after the trip has started.",
        "This section also protects the organisation: if a parent later raises concerns about supervision, having clearly documented and agreed arrangements from the outset gives both sides a shared reference point rather than a dispute about what was implied verbally at a parents' evening.",
      ],
    },
    {
      h2: "Photography, safeguarding and organisational policy",
      body: [
        "Many schools and clubs photograph or film group trips for records, newsletters or promotional use, and this consent form is a natural place to capture that permission separately from the core travel and medical consent, since some parents will happily consent to the trip but decline photography, or vice versa. Keep this as its own checkbox rather than folding it into a general consent statement, so parents can decide on each point individually.",
        "The organisation's usual safeguarding policy should still govern how any photography or filming is used and stored; this form simply records the parent's permission at the point of the trip rather than replacing that broader policy.",
      ],
    },
    {
      h2: "How this differs from a one-parent or no-parent travel letter",
      body: [
        "It's worth being clear about what this form is not for. If a child is travelling with only one parent, or with neither parent (for example, with grandparents or alone), and the concern is primarily proving permission to cross a border or satisfy an airline's unaccompanied minor policy, a dedicated travel consent letter covering that specific scenario is the more appropriate document — see our general child travel consent letter and minor travel consent form pages for those situations. This organised-travel form is built for the fuller set of responsibilities an organisation takes on when it runs a multi-day trip, not for a single border-crossing scenario.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does this form replace the need for a passport or visa consent?",
      a: "No. This form covers the school, club or organiser's responsibilities during the trip — supervision, medical authorisation and conduct — but does not replace any separate documentation required for passports, visas, or border crossings, which the organiser will usually advise on separately.",
    },
    {
      q: "Can a trip leader really authorise medical treatment for someone else's child?",
      a: "Yes, when a parent has signed a form like this one giving that authorisation in advance. It does not remove the parent's role entirely — trip leaders should still try to contact the parent or emergency contacts first wherever time allows — but it prevents delays to necessary treatment when a parent genuinely cannot be reached.",
    },
    {
      q: "What if my child has an allergy or condition not listed on the standard form?",
      a: "Contact the organiser directly and ask for it to be added or attached as a supplementary note. Do not assume a general medical conditions field will be read as thoroughly as a specific, flagged addition, particularly for anything requiring urgent recognition such as a severe allergy or epilepsy.",
    },
    {
      q: "Do I need to sign a new form for every trip, or does one form cover a whole school year?",
      a: "This depends on the organisation's own policy, but most schools and clubs use a fresh form for each significant trip, since emergency contacts, medical information and consent needs can change, and destination-specific risks differ between a local day trip and an international tour.",
    },
    {
      q: "Can I decline the photography consent but still let my child go on the trip?",
      a: "Generally yes. Photography or filming consent is usually a separate checkbox precisely so it can be declined independently of the core travel and medical consent, though it's worth confirming with the organiser how they'll manage group photos in practice if your child opts out.",
    },
    {
      q: "What happens if only one parent signs this form?",
      a: "Most schools and clubs only require the signature of the parent or guardian who is the primary point of contact for the child, similar to a general permission slip, and do not typically require both parents to sign for a supervised group trip in the way some border-crossing travel letters do. If there is a court order or custody arrangement affecting travel decisions, tell the organiser directly so they can handle it appropriately.",
    },
  ],
};
