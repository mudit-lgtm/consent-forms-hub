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
        "Three things separate dental consent from general medical consent, and a good form should reflect all three rather than borrowing generic medical wording.",
      ],
      list: [
        "Cost is almost always part of the consent decision, since most dental treatment is charged directly to the patient, whether privately or through NHS banding — a patient agreeing to treatment is very often also agreeing to a price",
        "A meaningful share of dental work is elective rather than clinically necessary, particularly cosmetic procedures, which changes the risk-benefit conversation entirely",
        "Certain routine-seeming procedures, especially extractions of lower molars and root canal treatment, carry specific and well-recognised risks such as nerve damage or altered sensation that must be named individually, not folded into a general risk statement",
      ],
    },
    {
      h2: "Extractions: the risks that must be named",
      body: [
        "Tooth extraction is often treated as a minor procedure, but specific extractions carry risks that patients are entitled to hear named individually rather than generically. Lower wisdom tooth extraction, in particular, carries a recognised risk of temporary or permanent altered sensation in the lip, chin or tongue due to proximity to the inferior alveolar or lingual nerve.",
      ],
      list: [
        "Pain, swelling and bruising, expected to some degree after most extractions",
        "Dry socket, a common complication requiring further treatment",
        "Infection requiring antibiotics or further intervention",
        "Nerve damage causing temporary or, less commonly, permanent numbness or altered sensation — this should be discussed explicitly for lower molar and wisdom tooth extractions",
        "Damage to adjacent teeth or restorations",
      ],
    },
    {
      h2: "Root canal treatment",
      body: [
        "Root canal treatment should be consented to with a clear explanation of the alternative — usually extraction — since patients often assume root canal is the only option to save a tooth rather than one choice among several. The possibility that treatment may need more than one visit, and that it may still ultimately fail, requiring extraction anyway, should be discussed rather than left as a surprise.",
      ],
    },
    {
      h2: "Cosmetic and elective dental treatment",
      body: [
        "Where treatment is cosmetic and not clinically necessary — teeth whitening, veneers, some orthodontic work in adults — the consent conversation should be more, not less, thorough than for necessary treatment, because there is no underlying clinical problem to weigh the risks against. A patient should understand clearly that the procedure is elective, what result can realistically be expected, and that a natural degree of variation in outcome is normal even with skilled treatment.",
      ],
      list: [
        "State plainly on the form whether the treatment is cosmetic or clinically necessary",
        "Include realistic expectation-setting, especially for whitening and veneers, where patients commonly expect a more dramatic or permanent result than is realistic",
        "Record the cost and any finance arrangement separately from the clinical consent, so the two are not confused",
      ],
    },
    {
      h2: "Sedation and anaesthesia in dental settings",
      body: [
        "Most dental treatment uses local anaesthetic administered by the treating dentist, and this can be discussed as part of the main consent conversation. Where conscious sedation or general anaesthesia is used — more common for anxious patients, complex extractions, or paediatric dentistry — this should be consented to separately, with its own risks explained, in the same way as surgical anaesthesia.",
      ],
    },
    {
      h2: "Children and dental consent",
      body: [
        "For children under 16, a person with parental responsibility signs, unless the young person is judged Gillick competent for that specific treatment decision. In practice, most routine paediatric dental care — check-ups, fillings, fluoride treatment — is straightforward, but any extraction, sedation or general anaesthesia for a child should be discussed as thoroughly as it would be for an adult, with the parent given the same level of detail about risk.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a dental consent form need to mention the cost of treatment?",
      a: "It should, or the cost should be confirmed in writing alongside it. Most dental treatment is charged to the patient directly, whether privately or via NHS banding, and agreeing to a price is very often bound up with agreeing to the treatment itself, so keeping the two separate risks confusion later.",
    },
    {
      q: "Is a signed consent form needed for a routine filling?",
      a: "Not always in written form — many practices rely on verbal consent for routine, low-risk restorative work, confirmed in the clinical notes. A written form becomes more important as the procedure becomes more invasive, more expensive, or involves sedation or a realistic risk of significant complications.",
    },
    {
      q: "What risks must be discussed before a wisdom tooth extraction specifically?",
      a: "Beyond the general risks of any extraction, wisdom tooth removal — particularly lower wisdom teeth — carries a recognised risk of temporary or, less commonly, permanent altered sensation in the lip, chin or tongue, due to the proximity of nearby nerves. This should be named explicitly rather than covered by a generic risk statement.",
    },
    {
      q: "Can a patient consent to a course of orthodontic treatment as a single decision?",
      a: "Generally yes, since orthodontic treatment is planned as a course from the outset, but the patient should still be told about the expected duration, the possibility that the plan may need to change part-way through, and any interim risks such as discomfort or difficulty eating, rather than only being given information at the first appointment.",
    },
    {
      q: "How is consent for cosmetic dental work different from consent for necessary treatment?",
      a: "Because there is no underlying clinical need driving the decision, the conversation should focus more heavily on realistic expectations, alternatives (including doing nothing), and the fact that results vary between patients even with the same procedure — arguably a higher bar than for treatment addressing a clear clinical problem.",
    },
    {
      q: "Who signs for a nervous adult patient who wants a parent or partner present during treatment?",
      a: "The patient signs for themselves, as an adult with capacity — a supporting person present in the room does not change who consents. Their presence and their relationship to the patient can be noted on the form for the record, but only the patient's own agreement is the actual consent being given.",
    },
  ],
};
