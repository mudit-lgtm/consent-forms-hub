import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "NHS Consent Form 4",
  subtitle: "Best-interests form for an adult who lacks capacity to consent to treatment",
  fileStem: "nhs-consent-form-4",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "NHS number" },
    { t: "field", label: "Hospital / trust and ward" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed treatment" },
    { t: "field", label: "Name of proposed procedure or course of treatment (no abbreviations)" },
    { t: "field", label: "Responsible health professional (name and job title)" },
    { t: "field", label: "Why the treatment is necessary now" },

    { t: "h", text: "Capacity assessment" },
    { t: "check", text: "The patient is unable to understand information relevant to this decision." },
    { t: "check", text: "The patient is unable to retain that information long enough to decide." },
    { t: "check", text: "The patient is unable to use or weigh that information as part of the decision." },
    { t: "check", text: "The patient is unable to communicate their decision by any means." },
    { t: "field", label: "How the assessment was carried out, and by whom" },
    { t: "check", text: "All practicable steps were taken to help the patient decide for themselves before concluding they lack capacity." },
    { t: "field", label: "Steps taken to support the patient's decision-making" },

    { t: "h", text: "Best-interests decision" },
    { t: "check", text: "The patient's past and present wishes, feelings, beliefs and values have been considered." },
    { t: "check", text: "The option least restrictive of the patient's rights and freedom has been chosen." },
    { t: "field", label: "Patient's known wishes, beliefs and values relevant to this decision" },
    { t: "field", label: "Alternatives considered and why they were not chosen" },
    { t: "check", text: "I have checked for a valid advance decision to refuse treatment." },
    { t: "check", text: "I have checked for a registered health and welfare Lasting Power of Attorney or court-appointed deputy." },

    { t: "h", text: "People consulted" },
    { t: "field", label: "Family members, carers or friends consulted (names and relationships)" },
    { t: "field", label: "Attorney, deputy or Independent Mental Capacity Advocate (IMCA) consulted" },
    { t: "field", label: "Views expressed" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Health professional signature" },
    { t: "field", label: "Printed name and job title" },
    { t: "sig", label: "Second health professional signature (where required by local policy)" },
    { t: "field", label: "Printed name and job title" },
    { t: "field", label: "Date signed" },
  ],
};

export const content: PageContent = {
  path: "/nhs-consent-forms/nhs-consent-form-4/",
  crumb: "NHS consent form 4",
  siloId: "nhs",
  h1: "NHS Consent Form 4: Adults Who Lack Capacity to Consent",
  metaTitle: "NHS Consent Form 4 Template — Best Interests (PDF & Word)",
  metaDescription:
    "Free NHS consent form 4 template in PDF and Word: the best-interests form for adults lacking capacity, covering Mental Capacity Act assessment, consultation and sign-off.",
  primaryKeyword: "NHS consent form 4",
  imageAlt: "NHS consent form 4 template recording a best-interests decision for an adult lacking capacity",
  hreflang: true,
  templates: [template],
  lede: [
    "NHS consent form 4 is the best-interests form used when an adult lacks capacity to consent to the treatment being proposed. No one signs as the patient — instead, the clinical team records the capacity assessment and the reasoning behind the decision.",
    "Download the NHS consent form 4 template in PDF or Word below, or complete it online. If the patient can decide for themselves, use [NHS consent form 1](/nhs-consent-forms/nhs-consent-form-1/) from the [NHS consent forms](/nhs-consent-forms/) set instead.",
  ],
  sections: [
    {
      h2: "When to use NHS consent form 4 for best-interests decisions",
      body: [
        "Form 4 applies to adults aged 16 and over who cannot make this particular decision at this particular time. Capacity is never assumed to be absent because of a diagnosis, age or behaviour.",
      ],
      list: [
        "Advanced dementia where the treatment decision cannot be understood or retained",
        "Unconsciousness or delirium at the time treatment is needed",
        "Severe learning disability affecting this specific decision",
        "Acute brain injury or the effects of a stroke",
      ],
      after: [
        "For children who cannot consent, a parent signs [NHS consent form 2](/nhs-consent-forms/nhs-consent-form-2/) rather than a best-interests record.",
      ],
    },
    {
      h2: "The two-stage capacity test under the Mental Capacity Act 2005",
      body: [
        "The Act sets out a functional test that must be recorded on the form. Every practicable step to support the patient's own decision must be tried first.",
      ],
      list: [
        "Stage one — is there an impairment of, or disturbance in, the functioning of the mind or brain?",
        "Stage two — does that impairment mean the patient cannot understand, retain, weigh or communicate this decision?",
      ],
      after: [
        "Write down how the assessment was carried out. A conclusion with no working shown is the weakest part of most completed form 4 records.",
      ],
    },
    {
      h2: "Making a best-interests decision, not a substituted one",
      body: [
        "Best interests is not the clinician's view of the best outcome. It is a structured attempt to reach the decision this patient would most likely have wanted.",
        "Consider their past and present wishes, their beliefs and values, and anything they wrote down while they had capacity. Choose the option least restrictive of their rights and freedoms.",
      ],
    },
    {
      h2: "Who must be consulted before treatment proceeds",
      body: [
        "Consultation is a legal duty, not a courtesy. Record who was spoken to and what they said, even where their views did not change the outcome.",
      ],
      list: [
        "Anyone named by the patient as someone to be consulted",
        "Carers, family members and close friends interested in their welfare",
        "A registered health and welfare attorney or a court-appointed deputy",
        "An Independent Mental Capacity Advocate where the patient is unbefriended and the treatment is serious",
      ],
      after: [
        "Family members cannot consent on the patient's behalf. They inform the decision; the responsible clinician makes it and signs the form.",
      ],
    },
    {
      h2: "Advance decisions and attorneys that override the form",
      body: [
        "A valid and applicable advance decision to refuse treatment is legally binding. If one exists and covers this treatment, it must be followed and form 4 is not the route to treat.",
        "A registered health and welfare Lasting Power of Attorney gives the attorney authority to consent or refuse on the patient's behalf. In that case the attorney signs a normal consent form rather than a best-interests record.",
      ],
    },
    {
      h2: "How other tier-1 countries handle incapacity",
      body: [
        "Every tier-1 system has a substitute decision-making route, but the mechanism and terminology differ substantially.",
      ],
      subs: [
        {
          h3: "United Kingdom",
          body: [
            "England and Wales apply the Mental Capacity Act 2005 with form 4; Scotland uses the Adults with Incapacity Act 2000 and its section 47 certificate.",
          ],
        },
        {
          h3: "United States",
          body: [
            "A healthcare proxy or state surrogate hierarchy usually decides, often applying a substituted-judgment standard rather than best interests — see our [general medical consent form](/medical-consent-forms/general-medical-consent-form/).",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Canadian provinces use substitute decision-maker legislation, Australian states appoint guardians through tribunals, and New Zealand relies on enduring powers of attorney under the PPPR Act.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Who signs NHS consent form 4?",
      a: "The responsible health professional signs it, and often a second professional under local policy. The patient does not sign, because they cannot consent to this decision.",
    },
    {
      q: "Can a relative consent for an adult who lacks capacity?",
      a: "No, unless they hold a registered health and welfare Lasting Power of Attorney or a court deputyship. Otherwise they are consulted, not asked to consent.",
    },
    {
      q: "What if the patient regains capacity later?",
      a: "Capacity is decision-specific and can fluctuate. If it returns before treatment, stop and take the patient's own consent on the appropriate form instead.",
    },
    {
      q: "Does form 4 apply in an emergency?",
      a: "Urgent life-saving treatment can proceed under the doctrine of necessity. Complete the form as soon as practicable afterwards to document the reasoning.",
    },
    {
      q: "When is an IMCA required?",
      a: "An Independent Mental Capacity Advocate must be instructed for serious medical treatment where the patient has no family or friends able to be consulted.",
    },
    {
      q: "Does form 4 apply to 16 and 17-year-olds?",
      a: "Yes. The Mental Capacity Act 2005 applies from age 16, so a best-interests decision may be recorded on form 4 for a young person who lacks capacity.",
    },
  ],
};
