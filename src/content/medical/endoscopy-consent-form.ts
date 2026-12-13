import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Endoscopy Consent Form",
  subtitle: "Consent for diagnostic or therapeutic endoscopic procedures",
  fileStem: "endoscopy-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Address and contact number" },
    { t: "field", label: "Referring clinician" },
    { t: "field", label: "Date of procedure" },

    { t: "h", text: "Procedure details" },
    { t: "field", label: "Type of endoscopy (e.g. gastroscopy, colonoscopy, bronchoscopy)" },
    { t: "field", label: "Reason for the procedure" },
    { t: "field", label: "Sedation or anaesthesia planned" },
    { t: "check", text: "Biopsy or tissue sampling may be taken during the procedure if needed." },
    { t: "check", text: "A polyp or lesion may be removed during the procedure if found." },

    { t: "h", text: "Information given to the patient" },
    { t: "check", text: "I have explained the purpose and steps of the endoscopy." },
    { t: "check", text: "I have explained the risks, including bleeding, perforation, infection and reaction to sedation." },
    { t: "check", text: "I have explained the alternatives, including declining the procedure or choosing imaging instead." },
    { t: "check", text: "I have explained the likely recovery and any driving or work restrictions after sedation." },

    { t: "h", text: "Patient statement" },
    { t: "check", text: "I understand the explanation given to me and have had my questions answered." },
    { t: "check", text: "I consent to the endoscopy described above, including any biopsy or polyp removal if clinically indicated." },
    { t: "check", text: "I understand I can withdraw consent at any point before or during the procedure." },
    { t: "check", text: "I confirm I have arranged transport home if sedation is being used." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or parent/guardian if under 16)" },
    { t: "field", label: "Printed name" },
    { t: "sig", label: "Clinician signature" },
    { t: "field", label: "Printed name and role" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/endoscopy-consent-form/",
  crumb: "Endoscopy consent form",
  siloId: "medical",
  h1: "Endoscopy Consent Form: Template and Guidance for Gastroscopy and Colonoscopy",
  metaTitle: "Endoscopy Consent Form Template | Free Download",
  metaDescription:
    "Free endoscopy consent form template covering gastroscopy, colonoscopy and bronchoscopy, with risk disclosure, sedation wording and tier-1 country guidance.",
  primaryKeyword: "endoscopy consent form",
  imageAlt: "Endoscopy consent form template with sedation and biopsy consent fields",
  hreflang: true,
  lede: [
    "An endoscopy consent form documents a patient's informed agreement before a gastroscopy, colonoscopy, bronchoscopy or similar procedure that uses a camera to examine the inside of the body. Because sedation and instrumentation both carry recognised risks, this form needs more detail than routine care paperwork.",
    "This page sets out what an endoscopy consent form should cover, how to describe sedation and biopsy risk clearly, and how consent practice differs across the United States, United Kingdom, Canada, Australia and New Zealand.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why endoscopy needs its own consent form",
      body: [
        "Endoscopic procedures sit between routine outpatient care and full surgery. They are common and generally safe, but they involve sedation, instrumentation of internal tissue, and a real chance that a biopsy or polyp removal will happen mid-procedure.",
        "A [general medical consent form](/medical-consent-forms/general-medical-consent-form/) is not detailed enough for this. Use this endoscopy consent form instead so sedation, biopsy and perforation risk are all explicitly acknowledged before the patient is sedated.",
      ],
    },
    {
      h2: "What to disclose before an endoscopy",
      body: [
        "Patients should understand both the intended procedure and the realistic chance that the plan changes once the clinician can see inside the body. This form should record that possibility up front rather than after the fact.",
      ],
      list: [
        "The type of endoscopy being performed and why it has been recommended",
        "Whether biopsy or polyp removal may occur during the same session",
        "The sedation or anaesthesia plan and associated risks",
        "Key risks such as bleeding, perforation, infection and reaction to sedation",
        "Alternatives, including imaging studies or declining the procedure",
        "Post-procedure restrictions, especially around driving after sedation",
      ],
    },
    {
      h2: "Sedation consent within the endoscopy form",
      body: [
        "Most endoscopies use some level of sedation, from light anxiolytics to deeper sedation for colonoscopy. The endoscopy consent form should separately confirm the patient understands sedation risk, distinct from the procedure itself.",
        "If deeper sedation or general anaesthesia is planned, cross-reference the discussion with the anaesthesia team, similar to how a [surgery consent form](/medical-consent-forms/surgery-consent-form/) records anaesthetic consent alongside surgical consent.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada and Australia",
      body: [
        "Consent standards for endoscopy follow each country's general medical consent framework, but sedation-specific disclosure expectations are broadly consistent across tier-1 markets.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "State informed-consent law generally requires disclosure of material risks a reasonable patient would want to know, and most endoscopy units use a dedicated consent form covering both the procedure and sedation.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "NHS endoscopy units follow national consent guidance requiring documented discussion of perforation, bleeding and sedation risk, consistent with GMC consent standards.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial health authorities require documented informed consent before endoscopy, with sedation risk disclosed separately from procedural risk under provincial health consent legislation.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "Australian gastroenterology units follow guidance from professional colleges requiring written consent that names sedation risk, perforation risk and the possibility of biopsy or polypectomy.",
          ],
        },
      ],
    },
    {
      h2: "Recording biopsy and polyp removal consent",
      body: [
        "Because tissue sampling or polyp removal often happens without a pause to ask again, the endoscopy consent form should state clearly that these actions are covered by the original consent if clinically indicated.",
        "Leaving this unstated risks a later dispute about whether the patient agreed to more than a diagnostic look. Explicit wording protects both patient understanding and the clinical record.",
      ],
    },
    {
      h2: "When a minor needs an endoscopy",
      body: [
        "Paediatric endoscopy requires parental or guardian consent in almost all cases, following the same [medical consent form for a minor](/medical-consent-forms/medical-consent-form-for-minor/) principles used for other paediatric procedures, alongside age-appropriate assent from the child where possible.",
      ],
    },
    {
      h2: "After the procedure",
      body: [
        "The consent conversation should also cover expected recovery time, when results will be available, and who to contact if symptoms such as severe pain or bleeding develop after discharge.",
        "Keep a completed copy in the patient's record alongside the broader set of [medical consent forms](/medical-consent-forms/) used across the episode of care.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does an endoscopy consent form need to mention biopsy separately?",
      a: "Yes. Because biopsy or polyp removal often happens during the same session without a separate pause, the form should state clearly that this is covered by the original consent if clinically indicated.",
    },
    {
      q: "What risks must be disclosed before a colonoscopy or gastroscopy?",
      a: "Material risks typically include bleeding, perforation, infection and reaction to sedation, along with the alternative of imaging or declining the procedure.",
    },
    {
      q: "Can a patient withdraw consent during the procedure?",
      a: "Yes, if the patient is not sedated to the point of being unable to communicate. The form should record that the patient can ask for the procedure to stop.",
    },
    {
      q: "Who signs the consent form for a child's endoscopy?",
      a: "A parent or legal guardian signs in almost all cases, with age-appropriate assent from the child sought alongside it where possible.",
    },
    {
      q: "Is a separate sedation consent needed?",
      a: "Many units combine sedation consent into the same endoscopy consent form, but the sedation risks should be listed and acknowledged separately from the procedural risks.",
    },
    {
      q: "How is an endoscopy consent form different from a general medical consent form?",
      a: "It covers procedure-specific risks such as perforation, bleeding and sedation reaction, which a general patient consent form does not address in enough detail.",
    },
  ],
};
