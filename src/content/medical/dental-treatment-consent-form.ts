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
  metaTitle: "Dental Treatment Consent Form Template | Extractions",
  metaDescription:
    "Free dental treatment consent form covering extractions, root canal, oral surgery and cosmetic dentistry, with guidance on risk disclosure, cost consent and orthodontics.",
  primaryKeyword: "dental treatment consent form",
  imageAlt: "Dental treatment consent form template covering extraction, root canal and cosmetic dentistry",
  hreflang: true,
  lede: [
    "Dental treatment ranges from a routine filling to an extraction with a real risk of nerve damage, to cosmetic work that is entirely elective and carries no clinical necessity at all. Each sits at a different point on the consent scale, and a dental consent form that works for a check-up filling will under-inform a patient facing a surgical extraction.",
    "This page sets out a dental-specific template and explains the areas that a dental treatment consent form handles differently from general medical consent — cost, elective cosmetic work, orthodontic treatment, and the specific risks tied to extraction and root canal procedures.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What makes a dental treatment consent form distinctive",
      body: [
        "Three things separate a dental consent form from [general medical consent](/medical-consent-forms/general-medical-consent-form/). A good form should reflect all three rather than borrowing generic medical wording.",
      ],
      list: [
        "Cost is almost always part of the consent decision, since most dental treatment is charged directly to the patient",
        "A meaningful share of dental work is elective rather than clinically necessary, particularly cosmetic and orthodontic procedures",
        "Certain procedures, especially extractions, root canal treatment and oral surgery, carry specific and well-recognised risks such as nerve damage",
      ],
    },
    {
      h2: "Extraction consent form: the risks that must be named",
      body: [
        "Tooth extraction is often treated as a minor procedure, but an extraction consent form should name specific risks individually. This is a core part of the [medical consent forms](/medical-consent-forms/) process for dentistry.",
        "Lower wisdom tooth extraction carries a recognised risk of altered sensation affecting the lip, chin or tongue, due to proximity to the inferior alveolar or lingual nerve. Such risks deserve the same disclosure standard as a [surgery consent form](/medical-consent-forms/surgery-consent-form/) for oral surgery.",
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
      h2: "Root canal consent form and alternatives",
      body: [
        "A root canal consent form should include an explanation of the alternatives, usually extraction. Patients often assume root canal is the only option to save a tooth, and clear informed consent helps them choose wisely.",
        "The possibility that treatment may need multiple visits, and may still ultimately fail and require extraction anyway, should be shared early to avoid surprises for the patient later.",
      ],
    },
    {
      h2: "Oral surgery, cosmetic and orthodontic consent form needs",
      body: [
        "Where treatment is cosmetic or involves oral surgery, the conversation should be more thorough. This includes teeth whitening, veneers, dental implants, or elective orthodontic consent form situations with no underlying clinical problem to weigh risks against.",
        "A patient should understand that the procedure is elective, what results can realistically be expected, and that a natural degree of variation in outcome is normal even with highly skilled clinical treatment.",
        "Clear expectations about the final result matter just as much here as they do in a [podcast interview consent form](/podcast-interview-consent-form/), preventing dissatisfaction when the outcome differs from the patient's original vision.",
      ],
      list: [
        "State plainly whether the treatment is cosmetic or clinically necessary",
        "Include realistic expectation-setting for whitening, veneers and orthodontic consent form cases",
        "Record the cost and finance arrangement separately from clinical consent",
      ],
    },
    {
      h2: "Sedation and anaesthesia in dental settings",
      body: [
        "Most dental treatment uses local anaesthetic administered by the dentist as part of the main conversation. Where conscious sedation or general anaesthesia is used for oral surgery, a separate discussion is required.",
        "This is common for anxious patients or complex extractions. It should be consented to separately, with its own risks explained, mirroring the higher standard of surgical consent used in hospital settings.",
      ],
    },
    {
      h2: "Children and dental consent",
      body: [
        "For a minor, a parent or legal guardian signs the dental treatment consent form, subject to any recognised mature-minor exception. Most routine paediatric dental care, like check-ups or fillings, is straightforward and low-risk.",
        "Any extraction or sedation for a child should be discussed thoroughly, with parents given the same level of detail about risk they would receive for an adult patient.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "State dental boards generally require parental or guardian consent for minors, and many states mandate written disclosure of cost estimates before treatment begins.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "NHS dental consent follows the same Gillick and best-interests principles as medical treatment, with NHS charge bands disclosed separately from clinical risk information.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial dental colleges set consent and disclosure standards, and PIPEDA governs how patient records, including consent forms, are stored and shared.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "The Dental Board of Australia's guidelines require informed financial consent alongside clinical consent, consistent with Privacy Act obligations on patient records.",
          ],
        },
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
      a: "Not always. Many practices rely on verbal consent for low-risk restorative work. A written dental treatment consent form is important for more invasive or expensive procedures.",
    },
    {
      q: "What risks must be discussed before a wisdom tooth extraction specifically?",
      a: "Beyond general risks, lower wisdom tooth removal carries a risk of altered sensation in the lip, chin or tongue. This should be named explicitly on the extraction consent form rather than covered by a generic statement.",
    },
    {
      q: "Can a patient consent to a course of orthodontic treatment as a single decision?",
      a: "Generally yes, but they should be told about the expected duration on the orthodontic consent form, understand the plan may change, and know the interim risks such as discomfort.",
    },
    {
      q: "How is consent for cosmetic dental work different from consent for necessary treatment?",
      a: "The conversation should focus more heavily on realistic expectations and alternatives. Since there is no clinical need, the bar for informed consent is arguably higher.",
    },
    {
      q: "Who signs for a nervous adult patient who wants a parent present?",
      a: "The patient signs for themselves as an adult with capacity. A supporting person's presence does not change who gives the actual legal consent for the treatment.",
    },
  ],
};
