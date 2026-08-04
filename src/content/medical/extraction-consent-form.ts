import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Tooth Extraction Consent Form",
  subtitle: "Simple and surgical extraction, aftercare and risk disclosure",
  fileStem: "extraction-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Dental practice name" },
    { t: "field", label: "Dentist name" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed extraction" },
    { t: "field", label: "Tooth number(s) to be extracted" },
    { t: "field", label: "Simple or surgical extraction" },

    { t: "h", text: "Information given to the patient" },
    { t: "check", text: "I have explained why extraction is recommended and the alternatives, including root canal treatment or no treatment." },
    { t: "check", text: "I have explained the risks, including pain, swelling, dry socket, infection, bleeding and nerve injury where relevant." },
    { t: "check", text: "I have explained the specific risk to the inferior alveolar or lingual nerve for lower wisdom tooth or molar extractions." },
    { t: "check", text: "I have explained options to replace the missing tooth, including bridge, implant or denture, and that no replacement is also an option." },
    { t: "check", text: "I have explained the anaesthetic or sedation to be used." },

    { t: "h", text: "Patient statement" },
    { t: "check", text: "I understand the explanation given to me and have had my questions answered." },
    { t: "check", text: "I understand the risk of dry socket and the aftercare steps needed to reduce it." },
    { t: "check", text: "I agree to the extraction described above." },
    { t: "check", text: "I agree to the anaesthetic or sedation described above." },
    { t: "check", text: "I understand aftercare instructions will be provided and I agree to follow them." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or parent/guardian if under 16)" },
    { t: "field", label: "Printed name" },
    { t: "field", label: "Relationship to patient (if not the patient)" },
    { t: "sig", label: "Dentist signature" },
    { t: "field", label: "Printed name" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/extraction-consent-form/",
  crumb: "Tooth extraction consent form",
  siloId: "medical",
  h1: "Tooth Extraction Consent Form: Template for Simple and Surgical Extraction",
  metaTitle: "Tooth Extraction Consent Form Template | Dental Extraction",
  metaDescription:
    "Free tooth extraction consent form template covering simple and surgical extraction, dry socket and nerve injury risk, replacement options and aftercare guidance.",
  primaryKeyword: "tooth extraction consent form",
  imageAlt: "Tooth extraction consent form template covering simple and surgical extraction risks",
  hreflang: true,
  lede: [
    "Tooth extraction is one of the most common dental procedures, yet a tooth extraction consent form is often treated as a formality rather than a genuine informed decision. Patients should understand why removal is being recommended, what the alternatives are, and the specific risks that apply to their tooth before the procedure begins.",
    "This page sets out an extraction consent form template distinguishing simple extraction from surgical extraction, alongside the nerve injury and dry socket risks that deserve individual explanation rather than a blanket disclaimer. It complements the wider [dental treatment consent form](/medical-consent-forms/dental-treatment-consent-form/) guidance and the [medical consent forms](/medical-consent-forms/) pillar.",
  ],
  templates: [template],
  sections: [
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
      h2: "Risks that belong on an extraction consent form",
      body: [
        "Every extraction consent form should name the common and less common risks separately, so a patient can weigh genuine likelihood rather than treating all risks as equally probable.",
      ],
      list: [
        "Pain, swelling and bruising in the days following extraction",
        "Dry socket, a painful condition where the healing blood clot is lost prematurely",
        "Infection requiring antibiotics or further treatment",
        "Nerve injury causing temporary or, rarely, permanent numbness of the lip, chin or tongue",
        "Damage to adjacent teeth, fillings or crowns during the procedure",
        "Sinus involvement for upper back teeth extractions",
      ],
    },
    {
      h2: "Nerve injury risk in lower wisdom tooth and molar extraction",
      body: [
        "Lower wisdom teeth and lower molars sit close to the inferior alveolar and lingual nerves, and extraction in this area carries a recognised risk of altered sensation. This risk should be disclosed specifically, matching the standard expected for [oral surgery](/medical-consent-forms/oral-surgery-consent-form/) generally.",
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
    {
      h2: "Aftercare instructions and reducing complication risk",
      body: [
        "Written aftercare instructions reduce the chance of dry socket and infection, and should be given alongside verbal advice at the time of extraction. Instructions typically cover avoiding smoking, drinking through a straw, and vigorous rinsing for the first 24 hours.",
        "Patients should be told which symptoms are normal and which warrant a return visit, particularly worsening pain a few days after extraction, which often signals dry socket rather than typical post-operative discomfort.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "State dental boards require documented informed consent for extractions, and many states specifically expect disclosure of nerve injury risk for lower molar and wisdom tooth procedures.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "GDC standards require dentists to discuss alternatives, including root canal treatment, before extraction, and to name nerve injury risk where clinically relevant.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial dental regulatory colleges expect written consent for extractions, with patient records and consent documentation governed by PIPEDA.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "The Dental Board of Australia's guidelines require that patients understand the risks of extraction, including nerve injury, before treatment proceeds.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the difference between a simple and surgical extraction on a consent form?",
      a: "A simple extraction removes a visible tooth without cutting gum tissue, while a surgical extraction involves an incision or bone removal, carrying a higher risk of swelling and nerve involvement.",
    },
    {
      q: "Does a tooth extraction consent form need to mention dry socket?",
      a: "Yes. Dry socket is a common and specifically named complication that patients should understand before agreeing to extraction, along with steps to reduce the risk.",
    },
    {
      q: "Should nerve injury risk be included for every extraction?",
      a: "It should be included where clinically relevant, particularly for lower wisdom teeth and molars close to the inferior alveolar or lingual nerve, rather than for every extraction generally.",
    },
    {
      q: "Can a patient choose root canal treatment instead of extraction after signing a consent form?",
      a: "Yes, provided the tooth is still treatable. Consent should never be treated as final once given; a patient can change their mind before the procedure actually takes place.",
    },
    {
      q: "Who signs the extraction consent form for a child?",
      a: "A parent or legal guardian signs for a minor, subject to any recognised mature-minor exception permitting an older adolescent to consent independently.",
    },
    {
      q: "What symptoms after extraction should prompt a return visit?",
      a: "Worsening pain a few days after extraction, heavy or persistent bleeding, spreading swelling, or fever should prompt the patient to contact the practice promptly.",
    },
  ],
};
