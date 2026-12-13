import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Oral Surgery Consent Form",
  subtitle: "Wisdom teeth, dental implants and jaw surgery",
  fileStem: "oral-surgery-consent-form",
  dateStyle: "us",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Oral surgeon / practice name" },
    { t: "field", label: "Surgeon name" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed procedure" },
    { t: "field", label: "Description of surgery (e.g. wisdom tooth removal, dental implant, jaw surgery, biopsy)" },
    { t: "field", label: "Anaesthesia type (local, sedation, general)" },

    { t: "h", text: "Information given to the patient" },
    { t: "check", text: "I have explained the procedure, why it is recommended, and the alternatives, including no treatment." },
    { t: "check", text: "I have explained the risks, including nerve injury, infection, bleeding, dry socket, sinus involvement and implant failure where relevant." },
    { t: "check", text: "I have explained the anaesthesia or sedation plan and its own separate risks." },
    { t: "check", text: "I have explained expected recovery time, swelling and any activity restrictions afterward." },
    { t: "check", text: "I have explained that additional or corrective surgery may be needed if healing does not go as planned." },

    { t: "h", text: "Patient statement" },
    { t: "check", text: "I understand the explanation given to me and have had my questions answered." },
    { t: "check", text: "I understand the specific risk of nerve injury and temporary or permanent numbness where relevant to this procedure." },
    { t: "check", text: "I agree to the surgical procedure described above." },
    { t: "check", text: "I agree to the anaesthesia or sedation described above." },
    { t: "check", text: "I understand a responsible adult must accompany me home if sedation or general anaesthesia is used." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or parent/guardian if under 18)" },
    { t: "field", label: "Printed name" },
    { t: "field", label: "Relationship to patient (if not the patient)" },
    { t: "sig", label: "Surgeon signature" },
    { t: "field", label: "Printed name" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/oral-surgery-consent-form/",
  crumb: "Oral surgery consent form",
  siloId: "medical",
  h1: "Oral Surgery & Tooth Extraction Consent Form: Wisdom Teeth, Implants, Jaw Surgery",
  metaTitle: "Oral Surgery & Tooth Extraction Consent Form",
  metaDescription:
    "Free oral surgery and tooth extraction consent form covering wisdom teeth, implants and jaw surgery, with nerve injury risk, sedation and recovery guidance.",
  primaryKeyword: "oral surgery consent form",
  imageAlt: "Oral surgery consent form template covering wisdom teeth, implants and jaw surgery",
  hreflang: true,
  lede: [
    "Oral surgery covers a wide range of procedures, from removing an impacted wisdom tooth to placing a dental implant or correcting a jaw deformity, and an oral surgery consent form needs to flex to match the seriousness of each case. Sedation or general anaesthesia is common, which raises the standard of disclosure well above routine dental work.",
    "This page provides an oral surgery consent form template for use before impacted tooth removal, implant placement and corrective jaw surgery, with the nerve injury and anaesthesia risks that set oral surgery apart from a simple [dental treatment](/medical-consent-forms/dental-treatment-consent-form/) visit.",
  ],
  templates: [template],
  sections: [
    {
      h2: "What counts as oral surgery and why consent standards are higher",
      body: [
        "Oral surgery generally includes impacted tooth removal, dental implant placement, biopsies of oral lesions, and corrective jaw surgery, each carrying more significant risk than a filling or routine cleaning. This higher risk profile means the consent process should resemble that used for a hospital [surgery consent form](/medical-consent-forms/surgery-consent-form/) rather than a routine dental checklist.",
      ],
      list: [
        "Impacted or partially erupted wisdom teeth, often requiring bone removal or tooth sectioning",
        "Dental implant placement, involving surgical insertion into the jawbone",
        "Corrective jaw surgery for bite or facial asymmetry problems",
        "Biopsy of a suspicious lesion in the mouth or jaw",
      ],
    },
    {
      h2: "Nerve injury and other risks specific to oral surgery",
      body: [
        "Nerve injury is the risk most likely to change a patient's decision, and it should be explained in specific, plain terms rather than buried in a general disclaimer.",
      ],
      list: [
        "Injury to the inferior alveolar or lingual nerve, causing temporary or, rarely, permanent numbness of the lip, chin or tongue",
        "Sinus perforation during upper wisdom tooth or implant procedures",
        "Infection, dry socket or delayed healing at the surgical site",
        "Implant failure requiring removal and later replacement",
        "Jaw fracture, a rare but recognised risk of difficult extractions",
      ],
    },
    {
      h2: "Sedation and anaesthesia require separate, informed consent",
      body: [
        "Many oral surgery procedures use intravenous sedation or general anaesthesia rather than local anaesthetic alone, and this decision should be consented to separately from the surgical procedure itself.",
        "Patients should be told about fasting requirements, the need for an escort home afterward, and the small but real risks associated with sedation, including breathing difficulty or an allergic reaction.",
      ],
    },
    {
      h2: "Implant-specific consent considerations",
      body: [
        "Dental implant consent should cover bone quality assessment, the possibility that a bone graft is needed first, and the realistic chance of implant failure, which varies by site and patient health factors such as smoking.",
        "Because implants are often paid for privately and involve multiple stages over several months, the consent form should also record that the patient understands the staged nature and total cost of treatment.",
      ],
    },
    {
      h2: "Recovery, follow-up and when to seek urgent care",
      body: [
        "Oral surgery aftercare instructions should be given in writing, covering expected swelling, bruising, and diet restrictions, alongside clear guidance on symptoms that warrant urgent review, such as heavy bleeding or spreading facial swelling.",
        "Where jaw surgery has been performed under general anaesthesia, hospital discharge and follow-up should mirror the same standard used for any other major surgical procedure.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "Oral and maxillofacial surgeons follow state dental board and, where hospital-based, hospital credentialing standards requiring documented informed consent for sedation and surgical risk.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "NHS oral surgery follows GDC and, for hospital-based maxillofacial procedures, NHS trust consent policies requiring separate documentation for anaesthesia risk.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial dental and medical regulatory colleges require written consent for sedation and surgical oral procedures, with records governed by PIPEDA.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "The Dental Board of Australia and, for hospital-based cases, state health department policies require separate documented consent for sedation or general anaesthesia in oral surgery.",
          ],
        },
      ],
    },
    {
      h2: "Simple versus surgical extraction consent",
      body: [
        "A simple extraction removes a visible tooth using forceps and elevators, while a surgical extraction involves cutting gum tissue or removing bone to access a tooth that is impacted or broken below the gumline. The risk profile differs enough that a tooth extraction consent form should specify which type applies.",
      ],
      list: [
        "Simple extraction: typically local anaesthetic only, shorter recovery, lower complication rate",
        "Surgical extraction: may involve incision, bone removal or tooth sectioning, longer recovery, higher risk of swelling and nerve involvement",
      ],
    },
    {
      h2: "Nerve injury risk in lower wisdom tooth and molar extraction",
      body: [
        "Lower wisdom teeth and lower molars sit close to the inferior alveolar and lingual nerves, and extraction in this area carries a recognised risk of altered sensation. This risk should be disclosed specifically, matching the standard expected for oral surgery generally.",
        "Where imaging shows a tooth root is close to the nerve canal, this should be discussed directly with the patient before they decide whether to proceed.",
      ],
    },
    {
      h2: "Tooth replacement options and alternatives to extraction",
      body: [
        "Before agreeing to extraction, a patient should be told whether [root canal treatment](/medical-consent-forms/root-canal-consent-form/) could save the tooth instead, and what replacing an extracted tooth would involve if they choose removal.",
        "A gap left by extraction can shift neighbouring teeth over time, so replacement options such as a bridge, implant or partial denture should be mentioned even if the patient decides not to pursue one immediately.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does an oral surgery consent form need to name nerve injury specifically?",
      a: "Yes. Where the procedure carries a real risk to the inferior alveolar or lingual nerve, this should be named explicitly rather than described only as a general surgical risk.",
    },
    {
      q: "Can sedation consent be included on the same form as surgical consent?",
      a: "It can be documented on one form, but the sedation risks and surgical risks should be addressed as clearly separate sections rather than combined into one general statement.",
    },
    {
      q: "What should a patient be told before dental implant surgery specifically?",
      a: "They should understand the surgical placement process, the chance of implant failure, whether a bone graft is needed first, and the total staged cost of treatment.",
    },
    {
      q: "Who can accompany a patient home after sedation for oral surgery?",
      a: "A responsible adult should collect the patient, since sedation impairs judgment and coordination for several hours after the procedure ends.",
    },
    {
      q: "Is oral surgery consent different for jaw surgery compared to wisdom tooth removal?",
      a: "Yes. Jaw surgery typically involves hospital admission, general anaesthesia and a longer recovery, so consent should match the standard used for major surgical procedures.",
    },
    {
      q: "What happens if a biopsy taken during oral surgery shows an unexpected finding?",
      a: "The surgeon should discuss results with the patient and obtain fresh consent for any further treatment, since the original consent covered only the biopsy itself.",
    },
  ],
};
