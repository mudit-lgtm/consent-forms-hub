import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Dental Treatment Consent Form",
  subtitle: "Extractions, fillings, root canals and cosmetic dentistry",
  fileStem: "dental-treatment-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Dental practice name" },
    { t: "field", label: "Dentist / hygienist name" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed treatment" },
    { t: "field", label: "Tooth number(s) or area(s) involved" },
    { t: "field", label: "Description of treatment (e.g. extraction, filling, root canal, crown, cosmetic procedure)" },

    { t: "h", text: "Information given to the patient" },
    { t: "check", text: "I have explained the treatment being proposed and why it is recommended." },
    { t: "check", text: "I have explained the risks, including pain, swelling, infection, bleeding, nerve damage or numbness where relevant." },
    { t: "check", text: "I have explained the alternatives, including other treatment options and the option of no treatment." },
    { t: "check", text: "I have explained the likely cost and, where relevant, that this treatment is private / NHS (delete as applicable)." },
    { t: "check", text: "I have explained the type of anaesthetic or sedation to be used, if any." },

    { t: "h", text: "Patient statement" },
    { t: "check", text: "I understand the explanation given to me and have had my questions answered." },
    { t: "check", text: "I understand the risks specific to this treatment, including any risk of nerve damage where relevant to extractions or root canal work." },
    { t: "check", text: "I agree to the treatment described above." },
    { t: "check", text: "I agree to the anaesthetic or sedation described above." },
    { t: "check", text: "I understand aftercare instructions will be given and I agree to follow them." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or parent/guardian if under 16)" },
    { t: "field", label: "Printed name" },
    { t: "field", label: "Relationship to patient (if not the patient)" },
    { t: "sig", label: "Dentist signature" },
    { t: "field", label: "Printed name" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/dental-treatment-consent-form/",
  crumb: "Dental treatment consent form",
  siloId: "medical",
  h1: "Dental Treatment Consent Form: Template for Extractions, Fillings and More",
  metaTitle: "Dental Treatment Consent Form Template | ConsentForms.xyz",
  metaDescription:
    "Free dental treatment consent form template covering extractions, fillings, root canal and cosmetic dentistry, with guidance on risk disclosure and cost consent.",
  lede: [
    "Dental treatment ranges from a routine filling to an extraction with a real risk of nerve damage, to cosmetic work that is entirely elective and carries no clinical necessity at all. Each of those sits at a different point on the consent scale, and a form that works for a check-up filling will under-inform a patient facing a surgical extraction.",
    "This page sets out a dental-specific template and explains the areas that dental consent handles differently from general medical consent — cost, elective cosmetic work, and the specific risks tied to particular procedures.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What makes dental consent distinctive",
      body: [
        "Three things separate dental consent from [general medical consent](/medical-consent-forms/general-medical-consent-form/). A good form should reflect all three rather than borrowing generic medical wording.",
      ],
      list: [
        "Cost is almost always part of the consent decision, since most dental treatment is charged directly to the patient",
        "A meaningful share of dental work is elective rather than clinically necessary, particularly cosmetic procedures",
        "Certain procedures, especially extractions and root canal treatment, carry specific and well-recognised risks such as nerve damage",
      ],
    },
    {
      h2: "Extractions: the risks that must be named",
      body: [
        "Tooth extraction is often treated as a minor procedure. However, specific extractions carry risks that patients are entitled to hear named individually. This is a core part of the [medical consent forms](/medical-consent-forms/) process.",
        "Lower wisdom tooth extraction carries a recognised risk of altered sensation. This can affect the lip, chin or tongue. It occurs due to proximity to the inferior alveolar or lingual nerve. Such risks should be discussed as thoroughly as [surgery consent form](/medical-consent-forms/surgery-consent-form/) risks.",
      ],
      list: [
        "Pain, swelling and bruising, expected after most extractions",
        "Dry socket, a common complication requiring further treatment",
        "Infection requiring antibiotics or further intervention",
        "Nerve damage causing temporary or permanent numbness",
        "Damage to adjacent teeth or restorations",
      ],
    },
    {
      h2: "Root canal treatment and alternatives",
      body: [
        "Root canal treatment should include an explanation of the alternatives. Usually, the alternative is extraction. Patients often assume root canal is the only option to save a tooth. This [informed consent](/medical-consent-forms/) ensures they choose wisely.",
        "The possibility that treatment may need multiple visits should be discussed. It may still ultimately fail, requiring extraction anyway. These outcomes should be shared early to avoid surprises for the patient later.",
      ],
    },
    {
      h2: "Cosmetic and elective dental treatment",
      body: [
        "Where treatment is cosmetic, the conversation should be more thorough. This includes teeth whitening, veneers, or elective orthodontic work. There is no underlying clinical problem to weigh the risks against, making transparency vital.",
        "A patient should understand that the procedure is elective. They should know what results can realistically be expected. A natural degree of variation in outcome is normal, even with highly skilled clinical treatment.",
        "Like a [podcast interview consent form](/podcast-interview-consent-form/), clear expectations about the final result are necessary. This prevents dissatisfaction when the cosmetic outcome differs from the patient\'s original vision.",
      ],
      list: [
        "State plainly whether the treatment is cosmetic or clinically necessary",
        "Include realistic expectation-setting for whitening and veneers",
        "Record the cost and finance arrangement separately from clinical consent",
      ],
    },
    {
      h2: "Sedation and anaesthesia in dental settings",
      body: [
        "Most dental treatment uses local anaesthetic administered by the dentist. This is discussed as part of the main conversation. Where conscious sedation or general anaesthesia is used, a separate discussion is required.",
        "This is common for anxious patients or complex extractions. It should be consented to separately, with its own risks explained. This mirrors the high standard of [surgical consent](/medical-consent-forms/surgery-consent-form/) used in hospital settings.",
      ],
    },
    {
      h2: "Children and dental consent",
      body: [
        "For children under 16, a person with parental responsibility signs. This applies unless the young person is judged Gillick competent. Most routine paediatric dental care, like check-ups or fillings, is straightforward and low-risk.",
        "Any extraction or sedation for a child should be discussed thoroughly. Parents must be given the same level of detail about risk as they would for an adult. This ensures [informed medical consent](/medical-consent-forms/) for the minor.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a dental consent form need to mention the cost of treatment?",
      a: "It should, or the cost should be confirmed in writing. Agreeing to a price is often bound up with agreeing to the treatment itself in a dental setting.",
    },
    {
      q: "Is a signed consent form needed for a routine filling?",
      a: "Not always. Many practices rely on verbal consent for low-risk restorative work. A written [medical consent form](/medical-consent-forms/) is important for more invasive or expensive procedures.",
    },
    {
      q: "What risks must be discussed before a wisdom tooth extraction specifically?",
      a: "Beyond general risks, lower wisdom tooth removal carries a risk of altered sensation in the lip, chin or tongue. This should be named explicitly rather than covered by a generic statement.",
    },
    {
      q: "Can a patient consent to a course of orthodontic treatment as a single decision?",
      a: "Generally yes, but they should be told about the expected duration. They should also understand that the plan may change and know the interim risks like discomfort.",
    },
    {
      q: "How is consent for cosmetic dental work different from consent for necessary treatment?",
      a: "The conversation should focus more heavily on realistic expectations and alternatives. Since there is no clinical need, the bar for [informed consent](/medical-consent-forms/) is arguably higher.",
    },
    {
      q: "Who signs for a nervous adult patient who wants a parent present?",
      a: "The patient signs for themselves as an adult with capacity. A supporting person\'s presence does not change who gives the actual legal consent for the treatment.",
    },
  ],
};
