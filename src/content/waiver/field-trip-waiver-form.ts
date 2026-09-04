import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Field Trip Waiver and Parental Permission Form",
  subtitle: "School excursion permission, transport and emergency medical authorisation",
  fileStem: "field-trip-waiver-form",
  blocks: [
    { t: "h", text: "Student details" },
    { t: "field", label: "Full legal name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "School and class/grade" },

    { t: "h", text: "Trip details" },
    { t: "field", label: "Destination and purpose of the excursion" },
    { t: "field", label: "Date(s) and departure/return times" },
    { t: "field", label: "Mode of transport" },
    { t: "field", label: "Supervising staff and supervision ratio" },

    { t: "h", text: "Parental permission" },
    { t: "check", text: "I give permission for my child to attend this field trip." },
    { t: "check", text: "I have read the itinerary and understand the activities planned." },
    { t: "check", text: "I understand my child must follow all staff instructions and school behaviour policy during the trip." },

    { t: "h", text: "Assumption of risk and liability release" },
    { t: "p", text: "I understand that travel and activities during this trip carry inherent risks, including transport, outdoor activity and unsupervised moments during transitions." },
    { t: "check", text: "I release the school and supervising staff from liability for ordinary negligence, to the extent permitted by law." },
    { t: "check", text: "I understand this release does not apply to gross negligence or a failure to provide reasonable supervision." },

    { t: "h", text: "Emergency medical authorisation" },
    { t: "field", label: "Known allergies or medical conditions" },
    { t: "field", label: "Current medications and dosage" },
    { t: "field", label: "Emergency contact name and phone number" },
    { t: "field", label: "Family doctor name and phone number" },
    { t: "check", text: "I authorise staff to seek emergency medical treatment for my child if I cannot be reached." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Parent/guardian signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "School representative signature" },
    { t: "field", label: "Date signed" },
  ],
};

export const content: PageContent = {
  path: "/waiver-forms/field-trip-waiver-form/",
  crumb: "Field trip waiver form",
  siloId: "waiver",
  primaryKeyword: "field trip waiver form",
  imageAlt: "Field trip waiver form signed by a parent before a school excursion",
  hreflang: true,
  h1: "Field Trip Waiver Form: School Excursion Permission and Medical Authorisation",
  metaTitle: "Field Trip Waiver Form Template (Free) | ConsentForms.xyz",
  metaDescription:
    "A free field trip waiver form covering school excursion permission, transport, supervision ratios and emergency medical authorisation for US, UK, Canadian, Australian and NZ schools.",
  lede: [
    "A field trip waiver form combines parental permission for a school excursion with a liability release and emergency medical authorisation, since a trip away from campus raises transport, supervision and medical questions a normal school day does not. Schools in the US, UK, Canada, Australia and New Zealand rely on it before every off-site excursion.",
    "Unlike a general release form, a field trip waiver form must cover parental permission, transport arrangements, supervision ratios and medical authorisation together, because any one gap can leave staff unable to act quickly if something goes wrong. This page explains what to include and how liability rules differ by country.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "Why a field trip waiver form needs more than a signature",
      body: [
        "A field trip permission form — sometimes called a school trip permission form — is really three documents combined: parental permission for the outing, a liability release similar in structure to a [general waiver form](/waiver-forms/general-waiver-form/), and a medical authorisation for emergencies.",
        "Schools that treat a permission form for a field trip as a single-line permission slip risk missing details staff need on the day, such as an allergy, a preferred hospital, or an emergency contact who can be reached quickly.",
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
      h2: "Emergency medical authorisation",
      body: [
        "A field trip waiver form should authorise staff to seek emergency treatment if a parent cannot be reached, and should capture allergies, medications and a preferred hospital where known, much like the emergency sections used in [medical consent forms](/medical-consent-forms/).",
        "Without this authorisation, staff may face delays getting a child urgent care during a trip, since many providers expect explicit consent before treating a minor without a parent present.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada, Australia and New Zealand",
      body: [
        "Field trip waiver expectations and liability limits differ by country, so international school trips should check the rules for both the home country and the destination.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "US state law generally allows a field trip waiver form to release a school district from ordinary negligence claims, but not from gross negligence or a clear failure to supervise, and several states apply extra scrutiny to waivers involving minors.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "Under the Unfair Contract Terms Act 1977, Consumer Rights Act 2015 and the Occupiers' Liability Act, a UK school cannot exclude liability for death or personal injury caused by negligence, so the field trip waiver form mainly documents parental permission and risk awareness.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Canadian provinces vary in how strictly they enforce school trip liability releases, and several provincial education authorities publish their own recommended permission-form wording that schools should follow closely.",
          ],
        },
        {
          h3: "Australia and New Zealand",
          body: [
            "Australian Consumer Law permits liability exclusions for genuinely dangerous recreational activities where a clear risk warning is given, while New Zealand's ACC scheme covers most injuries on a no-fault basis, reducing what a field trip waiver form needs to achieve legally.",
          ],
        },
      ],
    },
    {
      h2: "Sports and activity-based excursions",
      body: [
        "Field trips involving physical activity, such as outdoor education or sports tournaments, should pair this waiver with the specific injury and concussion language found in the [sports waiver form](/waiver-forms/sports-waiver-form/) template.",
        "Where the trip involves a genuinely higher-risk activity such as climbing or watersports, consider layering in the assumption-of-risk wording from the [liability waiver form](/waiver-forms/liability-waiver-form/) rather than relying on general permission language alone.",
      ],
    },
    {
      h2: "Photography and international excursions",
      body: [
        "If the school plans to photograph or film the trip for newsletters or social media, use a separate [photo release form](/photo-release-forms/) rather than folding image consent into the field trip waiver form, since parents may want to consent to one but not the other.",
        "International excursions may also require [travel consent forms](/travel-consent-forms/) for students travelling without both parents, particularly for trips crossing a border.",
      ],
    },
  ],
  faqs: [
    {
      q: "What should a field trip waiver form include beyond a signature?",
      a: "It should include parental permission, transport details, supervision ratios, a liability release, and emergency medical authorisation with allergies and emergency contacts.",
    },
    {
      q: "Can a field trip waiver form protect a school from all liability?",
      a: "No. It generally covers ordinary negligence but not gross negligence or a clear failure to provide reasonable supervision, in every tier-1 market covered here.",
    },
    {
      q: "Is a UK school's field trip waiver form enforceable for injury claims?",
      a: "It cannot exclude liability for death or personal injury caused by negligence under UK law, but it remains useful for documenting parental permission and risk awareness.",
    },
    {
      q: "Does a field trip waiver form need to state the supervision ratio?",
      a: "It is strongly recommended. Inadequate supervision is one of the main grounds on which a liability release is unlikely to protect a school from a claim.",
    },
    {
      q: "Should photography consent be part of the field trip waiver form?",
      a: "It is better handled separately with a dedicated photo release form, since parents may consent to the trip without wanting images used publicly.",
    },
    {
      q: "Do international field trips need additional consent documents?",
      a: "Often yes. Students crossing a border, especially without both parents, may also need a travel consent form alongside the field trip waiver.",
    },
    {
      q: "How does New Zealand's ACC scheme affect school field trip waivers?",
      a: "ACC covers most personal injuries on a no-fault basis, so a New Zealand field trip waiver form mainly documents informed parental permission rather than blocking a claim.",
    },
  ],
};
