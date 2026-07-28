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
  metaTitle: "Vaccine Consent Form Template (UK) | ConsentForms.xyz",
  metaDescription:
    "A downloadable vaccine consent form with pre-vaccination screening questions, allergy checks, a batch and dose record, and parental consent wording for school and workplace immunisation clinics.",
  lede: [
    "Vaccination consent is different from most other medical consent because it is so often given away from a GP surgery: in school halls, workplace flu clinics, community pharmacies and pop-up sites during a mass immunisation campaign. The paperwork has to do more work in less time — screening someone for contraindications, recording exactly which product and batch they received, and, for children, capturing a parent's consent when the parent is not standing in the room.",
    "This page sets out a vaccine-specific consent form covering pre-vaccination screening, allergy and medication checks, dose and batch recording, and the particular arrangements needed for school-age immunisation and parental consent given at a distance.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why screening questions sit inside the consent form",
      body: [
        "Unlike a general treatment consent form, a vaccine form usually needs to double as a screening tool. The person giving the vaccine has typically never met the patient before and has only a few minutes to establish whether it is safe to proceed. Building the screening questions directly into the consent document — rather than relying on a separate verbal checklist — means there is a written record of what was asked and answered, which matters if a reaction occurs afterwards.",
        "The core screening questions cover current illness or fever, known allergies to vaccine ingredients or previous doses, pregnancy status where relevant to the specific vaccine, bleeding disorders or anticoagulant use, and recent receipt of other vaccines. Any 'yes' answer should trigger a conversation with the vaccinator before the injection is given, not an automatic refusal — many flagged answers turn out to be fine to proceed with once discussed.",
      ],
    },
    {
      h2: "Allergy checks deserve their own line, not a general tick box",
      body: [
        "A single generic 'I have no allergies' tick box is not specific enough for vaccination, because the relevant allergies are narrow: to a vaccine ingredient (such as egg protein in some flu vaccines, gelatine, or specific preservatives) or to a component of a previous dose of the same or a related vaccine. Ask directly about reactions to earlier vaccinations and leave a free-text field for details, rather than assuming a blank box means 'no allergies' — it may simply mean the question was skipped.",
        "Anaphylaxis to any previous vaccine or vaccine component is the one answer that should always pause proceedings for a full clinical discussion before any dose is given, and the form should make that consequence clear so the seriousness of the question is not missed.",
      ],
    },
    {
      h2: "School and workplace immunisation clinics",
      body: [
        "Mass immunisation sessions — flu jabs at work, HPV or meningitis vaccines delivered in schools — run on tight schedules with dozens or hundreds of people moving through in a single session. The consent form has to be quick to complete without losing the screening questions, and it needs a field for the setting itself, since a school nurse or occupational health team will often need to know which class, year group or department a patient belongs to for record-keeping and any follow-up.",
        "For school sessions specifically, consent forms are usually sent home in advance and returned before the day, rather than completed on the spot. Build in a clear return deadline on any covering letter, and treat a form that has not been returned as 'no consent given' rather than chasing verbal permission on the day, which is much harder to document properly.",
      ],
    },
    {
      h2: "Parental consent for minors, given at a distance",
      body: [
        "Most school-based immunisation consent is given by a parent or guardian who is not present when the vaccine is given, which is a meaningfully different situation from a parent standing beside their child in a GP surgery. The form needs to name the child clearly, confirm the signatory holds parental responsibility, and specify exactly which vaccine and dose the consent covers — a signature obtained for one immunisation programme should not be treated as covering a different vaccine offered later in the year.",
        "Some services allow a young person to consent for themselves if judged Gillick competent, even where a parent has declined or not responded. If your clinic operates on that basis, keep the assessment of competence as a separate documented step rather than folding it silently into the consent form, since it is a clinical judgement that needs its own record.",
      ],
    },
    {
      h2: "Recording dose, batch and site every time",
      body: [
        "The clinical section at the end of the form — vaccine name, dose number in a course, batch or lot number, expiry date, injection site and the vaccinator's name — is not paperwork for its own sake. If a batch is later recalled, or a patient reports a reaction, this is the only record that lets a service identify who received which specific product and where it was administered. Complete it at the time of vaccination, not from memory afterwards, and never leave the batch number blank on the assumption it can be filled in later.",
      ],
    },
    {
      h2: "What to do about the observation period",
      body: [
        "Most vaccination protocols recommend a short observation period after injection — commonly around 15 minutes — to catch the rare case of an immediate allergic reaction. Include this as an explicit tick box on the consent form rather than assuming it happens automatically, and note the time the patient left if your clinic tracks that: it demonstrates the safety step was actually offered and taken up, not just planned.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can a vaccine be given if a screening question is answered 'yes'?",
      a: "Often yes, once discussed. A 'yes' answer should prompt a short conversation with the vaccinator rather than an automatic refusal — many flagged answers, such as a mild past reaction or a resolved illness, turn out not to be a contraindication once explored.",
    },
    {
      q: "Does a parent need to be present for a school vaccination to be valid?",
      a: "No. Most school immunisation programmes rely on written parental consent given in advance, without the parent attending on the day. What matters is that the consent form names the specific vaccine and dose, and is signed by someone with parental responsibility.",
    },
    {
      q: "What if a child says no on the day despite parental consent?",
      a: "A child's clear refusal on the day is generally respected even where a parent has consented in writing — vaccination should not proceed against a child's expressed wishes purely on the strength of parental paperwork. Record the refusal and inform the parent afterwards.",
    },
    {
      q: "How long should batch and dose records be kept?",
      a: "This depends on your organisation's record-keeping policy, but immunisation records are typically kept for many years given they may need to be checked far into the future, for example if a vaccine batch is later recalled or a person needs proof of a childhood immunisation as an adult.",
    },
    {
      q: "Is a verbal consent enough for a routine flu jab at work?",
      a: "It is common practice at some workplace clinics, but a written form is stronger evidence that screening questions were actually asked and answered, and gives you a batch and dose record you can refer back to. Where practical, a short written form is preferable even for routine annual flu vaccination.",
    },
    {
      q: "Do the screening questions differ between vaccines?",
      a: "Yes. Some vaccines have specific extra questions — for example around pregnancy for certain live vaccines, or egg allergy for some flu vaccine formulations. Adapt the screening section to the specific vaccine or vaccines being offered at your clinic rather than using one generic set of questions for everything.",
    },
  ],
};
