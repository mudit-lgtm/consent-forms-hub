import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Medical Consent Form for a Minor",
  subtitle: "Parent or guardian authorization for a child's medical treatment",
  fileStem: "medical-consent-form-for-minor",
  blocks: [
    { t: "h", text: "Child's details" },
    { t: "field", label: "Child's full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Home address" },

    { t: "h", text: "Parent or legal guardian details" },
    { t: "field", label: "Full name" },
    { t: "field", label: "Relationship to child" },
    { t: "field", label: "Phone number and email" },
    { t: "field", label: "Address (if different from child)" },

    { t: "h", text: "Scope of authorization" },
    { t: "check", text: "I authorise routine medical examination and treatment for my child." },
    { t: "check", text: "I authorise emergency medical treatment if I cannot be reached immediately." },
    { t: "field", label: "Any treatments or medications I do NOT consent to" },

    { t: "h", text: "Medical information" },
    { t: "field", label: "Known allergies" },
    { t: "field", label: "Current medications" },
    { t: "field", label: "Relevant medical conditions" },
    { t: "field", label: "Primary doctor and practice" },
    { t: "field", label: "Health insurance details" },

    { t: "h", text: "Caregiver or delegated authorization" },
    { t: "p", text: "This section allows a temporary caregiver, school or camp to seek treatment on my behalf when I am not immediately available." },
    { t: "field", label: "Name of delegated caregiver, school or camp" },
    { t: "field", label: "Period this authorization is valid for" },
    { t: "check", text: "I authorise the person or organisation named above to consent to treatment for my child during this period." },

    { t: "h", text: "Emergency contacts" },
    { t: "field", label: "Emergency contact 1 (name and phone)" },
    { t: "field", label: "Emergency contact 2 (name and phone)" },

    { t: "h", text: "Signature" },
    { t: "sig", label: "Parent or legal guardian signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/medical-consent-form-for-minor/",
  crumb: "Medical consent form for a minor",
  siloId: "medical",
  h1: "Medical Consent Form for a Minor: Free Parent Authorization Template",
  metaTitle: "Medical Consent Form for a Minor | Free Template",
  metaDescription:
    "Free medical consent form for a minor: parental authorization, caregiver delegation for school or camp, and emergency treatment.",
  primaryKeyword: "medical consent form for a minor",
  imageAlt: "Medical consent form for a minor with parent authorization and caregiver delegation fields",
  hreflang: true,
  lede: [
    "A medical consent form for a minor lets a parent or legal guardian authorise medical treatment for their child, including situations where the parent is not immediately reachable. Schools, camps, sports clubs and temporary caregivers rely on this document to arrange urgent care without delay.",
    "This page explains what a medical consent form for a minor should include, how to word delegated authorization for a caregiver, school or camp, and how the rules differ across the United States, United Kingdom, Canada, Australia and New Zealand.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why parents need a medical consent form for a minor",
      body: [
        "Most clinicians will not treat a child beyond emergency stabilisation without some form of parental authorisation. A signed medical consent form for a minor closes that gap when a parent cannot be present or contacted quickly.",
        "This differs from the [medical consent form for minor patients](/medical-consent-forms/general-medical-consent-form/) section covering registration at a regular GP practice; this template is built specifically for delegated and emergency scenarios away from the family doctor.",
      ],
    },
    {
      h2: "Core elements every form should include",
      body: [
        "A thorough medical consent form for a minor gives a treating clinician everything needed to act quickly and safely, without waiting to reach the parent by phone.",
      ],
      list: [
        "The child's identifying details, date of birth and address",
        "The parent or guardian's contact information and relationship to the child",
        "Clear scope of what treatment is authorised, including any exclusions",
        "Known allergies, medications and relevant medical conditions",
        "Health insurance information, where applicable",
        "Emergency contacts beyond the primary parent or guardian",
      ],
    },
    {
      h2: "Delegating authority to a caregiver, school or camp",
      body: [
        "Many families need a medical consent form for a minor to hand to a grandparent, babysitter, school or summer camp for a defined period, such as a trip or an extended stay away from home.",
        "The form should name the delegated caregiver specifically, state the exact dates the authorization applies to, and confirm what type of treatment the caregiver can consent to on the parent's behalf.",
      ],
      after: [
        "This is closely related to a [child travel consent form](/travel-consent-forms/child-travel-consent-form/) used for travel, but the medical version focuses on treatment authority rather than travel permission.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada and Australia",
      body: [
        "Authority to consent for a child's treatment, and how far a delegated caregiver can act, varies meaningfully by country and by state or province.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "Most states allow parents to delegate temporary medical decision-making authority in writing, often through a power-of-attorney-style consent that schools and camps keep on file for the enrolment period.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "Anyone with parental responsibility can consent on a child's behalf, and can delegate day-to-day decisions to a school or carer, though schools generally still contact a parent for anything beyond minor treatment.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial health consent laws recognise parental or guardian authority, and most provinces permit written delegation to a temporary caregiver for a defined period.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "Parents or legal guardians hold consent authority under state and territory law, and can delegate it in writing to schools, camps or carers for excursions and extended activities.",
          ],
        },
      ],
    },
    {
      h2: "Parental consent letters for other situations",
      body: [
        "Parental consent is not limited to medical treatment. Schools, activity providers and border authorities all ask for written parental permission in their own contexts, each with a different document.",
        "A child travelling without both parents usually needs the travel-specific documents covered in our [travel consent forms](/travel-consent-forms/) silo, while school excursions are handled by a [parental consent form for school trips](/travel-consent-forms/parental-consent-form-for-travel/) that includes emergency medical authorisation.",
        "Keep this medical form focused on treatment authority; mixing travel or school wording into it can confuse clinicians and weaken the document's clarity in an emergency.",
      ],
    },
    {
      h2: "What this form does not cover",
      body: [
        "A medical consent form for a minor is not a substitute for consent to surgery, anaesthesia or any high-risk procedure. Those situations require the parent, or a specifically authorised decision-maker, to give informed consent directly.",
        "It also does not override state, provincial or national exceptions that let mature minors consent independently for certain sensitive services, which clinicians will assess separately.",
      ],
    },
    {
      h2: "Keeping the form current",
      body: [
        "Update the medical consent form for a minor whenever allergies, medications or emergency contacts change, and reissue it each school year or camp season for delegated caregivers.",
        "Keep signed copies with the child's other records, alongside broader [medical consent forms](/medical-consent-forms/) used across their care.",
      ],
    },
  ],
  faqs: [
    {
      q: "Who can sign a medical consent form for a minor?",
      a: "A parent or legal guardian signs. In some cases a person with delegated authority, such as a named caregiver, may sign for a defined period if the form authorises it.",
    },
    {
      q: "Can a school treat a child without contacting the parent first?",
      a: "For minor first aid, usually yes with a signed form on file. For anything more serious, schools typically still try to contact the parent before proceeding.",
    },
    {
      q: "How long is a medical consent form for a minor valid?",
      a: "It is only as valid as the dates or period stated on the form. Many families reissue it each school year, camp season or trip.",
    },
    {
      q: "Does this form cover surgery or anaesthesia for a child?",
      a: "No. Surgery and anaesthesia require separate, specific informed consent from the parent or an authorised decision-maker at the time of the procedure.",
    },
    {
      q: "What should the form include for a child with allergies?",
      a: "List known allergies, current medications and relevant medical conditions clearly, so a treating clinician can act quickly and safely.",
    },
    {
      q: "Is a medical consent form for a minor the same in every country?",
      a: "No. The underlying authority to consent and the ability to delegate it to a caregiver both vary by country and, in the US and Canada, by state or province.",
    },
  ],
};
