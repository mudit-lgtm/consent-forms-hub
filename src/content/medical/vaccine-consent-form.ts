import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Vaccine Consent Form",
  subtitle: "Immunisation consent with screening questions, allergy checks and a dose/batch record",
  fileStem: "vaccine-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Address / school or workplace (if clinic-based)" },
    { t: "field", label: "NHS number (if known)" },

    { t: "h", text: "Vaccine information" },
    { t: "field", label: "Vaccine(s) to be given" },
    { t: "field", label: "Reason for vaccination (routine schedule, travel, occupational, catch-up)" },
    { t: "p", text: "I have been given information about this vaccine, including its benefits, common side effects, and what to do if I feel unwell afterwards." },

    { t: "h", text: "Screening questions" },
    { t: "check", text: "I am not currently feeling unwell with a fever." },
    { t: "check", text: "I have no known severe allergy to any ingredient of this vaccine or to a previous dose." },
    { t: "check", text: "I am not pregnant, or have discussed vaccination in pregnancy with a healthcare professional." },
    { t: "check", text: "I do not have a bleeding disorder or take blood-thinning medication that has not been discussed with the vaccinator." },
    { t: "check", text: "I have told the vaccinator about any other vaccines given recently." },
    { t: "field", label: "Details of any allergies, reactions to previous vaccines, or current medication" },

    { t: "h", text: "Consent" },
    { t: "check", text: "I agree to receive the vaccine(s) named above." },
    { t: "check", text: "I understand I can ask questions before the vaccine is given and can decline at any point." },
    { t: "check", text: "I agree to wait for the recommended observation period after vaccination." },

    { t: "h", text: "Parental or guardian consent (for minors)" },
    { t: "field", label: "Parent/guardian name (if patient is under 16)" },
    { t: "field", label: "Relationship to child" },
    { t: "check", text: "I confirm I have parental responsibility for this child and consent to the vaccination named above." },

    { t: "h", text: "Dose and batch record (completed by vaccinator)" },
    { t: "field", label: "Vaccine name and dose number" },
    { t: "field", label: "Batch/lot number" },
    { t: "field", label: "Expiry date" },
    { t: "field", label: "Site of injection" },
    { t: "field", label: "Date and time given" },
    { t: "field", label: "Vaccinator name" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient or parent/guardian signature" },
    { t: "sig", label: "Vaccinator signature" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/vaccine-consent-form/",
  crumb: "Vaccine consent",
  siloId: "medical",
  h1: "Vaccine Consent Form: Immunisation Screening, Allergy Checks and Dose Records",
  metaTitle: "Vaccine Consent Form Template — Free PDF & Word",
  metaDescription:
    "Free vaccine consent form template with pre-vaccination screening questions, allergy checks, dose and batch record, and parental consent wording for school and workplace immunisation clinics.",
  primaryKeyword: "vaccine consent form",
  imageAlt: "Vaccine consent form template with screening questions, allergy checks and dose and batch record fields",
  hreflang: true,
  lede: [
    "A vaccine consent form has to do more work than most medical paperwork, because vaccination so often happens away from a clinic: school halls, workplace flu clinics, pharmacies and pop-up immunisation sites. The form screens for contraindications, records the exact product and batch given, and captures parental consent when the parent is not in the room.",
    "This immunisation consent form template covers pre-vaccination screening, allergy and medication checks, dose and batch recording, and the parental consent wording needed for school-age vaccination programmes. It works as a flu vaccine consent form, a childhood immunisation consent form, or a general patient consent form for any scheduled dose.",
  ],

  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "Why screening questions sit inside the vaccine consent form",
      body: [
        "A vaccine form usually doubles as a screening tool. The person giving the vaccine has often never met the patient. They have only minutes to establish whether it is safe to proceed.",
        "Building screening into the [medical consent forms](/medical-consent-forms/) document provides a written record. This matters if a reaction occurs later. Core questions cover current illness, known allergies, pregnancy, and bleeding disorders.",
        "Any 'yes' answer should trigger a conversation with the vaccinator. It is not an automatic refusal. Many flagged answers are fine once discussed. This follows the standard [general medical consent form](/medical-consent-forms/general-medical-consent-form/) approach of individual assessment.",
      ],
    },
    {
      h2: "Allergy checks deserve their own line",
      body: [
        "A single 'no allergies' tick box is not specific enough for vaccination. Relevant allergies are often narrow, such as egg protein or specific preservatives. Ask directly about reactions to earlier doses of the same vaccine.",
        "Leave a free-text field for details. Assuming a blank box means 'no' is risky. Anaphylaxis to any vaccine component is a serious concern. The consent template must make the seriousness of these questions clear.",
      ],
    },
    {
      h2: "School and workplace immunisation clinics",
      body: [
        "Mass immunisation sessions run on tight schedules. The form must be quick to complete while capturing vital screening questions. It needs fields for the setting, such as a school class or workplace department.",
        "This aids record-keeping and follow-up for the occupational health team. For school sessions, forms are usually sent home in advance, much like a [student consent form](/student-interview-consent-form/) sent ahead of a session. They are returned before the day rather than completed on the spot by the child.",
        "Build in a clear return deadline on covering letters. Treat a missing form as 'no consent given'. This is easier to manage than chasing permission during travel, much like [travel consent forms](/travel-consent-forms/) requirements.",
      ],
    },
    {
      h2: "Parental consent for minors at a distance",
      body: [
        "Most school immunisation consent is given by a parent who is not present. This differs from a parent standing beside their child in a clinic. The form must name the child and the specific vaccine dose.",
        "A signature for one programme should not cover a different vaccine offered later. Some services allow young people to consent for themselves if Gillick competent. This assessment should be a separate, documented clinical step.",
      ],
    },
    {
      h2: "Recording dose, batch and site every time",
      body: [
        "The clinical section at the end is not just paperwork. It tracks the vaccine name, batch number, and injection site. If a batch is recalled, this record is the only way to identify recipients.",
        "Complete it at the time of vaccination, not from memory later. Never leave the batch number blank. This ensures the informed consent process includes a complete trail of the specific medical intervention received.",
      ],
    },
    {
      h2: "What to do about the observation period",
      body: [
        "Most protocols recommend a short observation period after injection. This is commonly around 15 minutes. It helps catch rare cases of immediate allergic reactions in the clinical setting.",
        "Include this as a tick box on the consent form. Note the time the patient left the clinic. It demonstrates that the safety step was offered and taken. This is a best practice for medical consent sessions.",
      ],
    },
    {
      h2: "Country differences: US CDC guidance versus the UK NHS schedule",
      body: [
        "Vaccination is regulated very differently on either side of the Atlantic, so a vaccine consent form used in one country should not be dropped unedited into another. The screening wording, the schedule referenced, and the legally required paperwork all change.",
      ],
      subs: [
        {
          h3: "United States (CDC)",
          body: [
            "Vaccines follow the CDC immunization schedule published by the Advisory Committee on Immunization Practices, and providers must hand the patient or parent the current CDC Vaccine Information Statement (VIS) before every dose.",
            "Federal law requires the vaccinator to record the vaccine name, manufacturer, lot number, date and the VIS edition date. Many states also require parental signature for school-entry immunisations, and reportable events go to VAERS.",
          ],
        },
        {
          h3: "United Kingdom (NHS)",
          body: [
            "The UK follows the NHS vaccination schedule set out in the Green Book (Immunisation against Infectious Disease) and JCVI advice, with school-age doses delivered by NHS school-aged immunisation teams using consent forms sent home in advance.",
            "Instead of a VIS, patients receive the relevant patient information leaflet, doses are given under a Patient Group Direction or a Patient Specific Direction, and suspected reactions are reported through the MHRA Yellow Card scheme.",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Canada uses provincial schedules based on NACI advice, Australia follows the National Immunisation Program schedule with ATAGI guidance and AIR reporting, and New Zealand uses the National Immunisation Schedule with AIR recording.",
          ],
        },
      ],
      after: [
        "Whichever schedule applies, keep the dose and batch block on the [medical consent form](/medical-consent-forms/) identical — recall tracing works the same way everywhere.",
      ],
    },
  ],
  faqs: [

    {
      q: "Can a vaccine be given if a screening question is answered 'yes'?",
      a: "Often yes, once discussed. A 'yes' answer should prompt a short conversation with the vaccinator rather than an automatic refusal in the informed consent process.",
    },
    {
      q: "Does a parent need to be present for a school vaccination?",
      a: "No. Most school programmes rely on written parental consent given in advance. The form must name the specific vaccine and be signed by someone with parental responsibility.",
    },
    {
      q: "What if a child says no on the day despite parental consent?",
      a: "A child\'s clear refusal on the day is generally respected. Vaccination should not proceed against their expressed wishes purely on parental paperwork. Record the refusal and inform the parent.",
    },
    {
      q: "How long should batch and dose records be kept?",
      a: "This depends on policy, but records are typically kept for many years. They may be needed if a batch is recalled or if the person needs proof of immunisation as an adult.",
    },
    {
      q: "Is a verbal consent enough for a routine flu jab at work?",
      a: "It is common, but a written medical consent form is stronger evidence. It ensures screening questions were asked and provides a batch record for your personal health history.",
    },
    {
      q: "Do the screening questions differ between vaccines?",
      a: "Yes. Some vaccines have specific extra questions about pregnancy or specific allergies. Adapt the screening section of the consent template to the vaccine being offered.",
    },
  ],
};
