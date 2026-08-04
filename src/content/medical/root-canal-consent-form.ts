import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Root Canal Consent Form",
  subtitle: "Endodontic treatment, alternatives and post-procedure risks",
  fileStem: "root-canal-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Dental practice / endodontist name" },
    { t: "field", label: "Treating clinician name" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed treatment" },
    { t: "field", label: "Tooth number(s) requiring root canal treatment" },
    { t: "field", label: "Number of visits anticipated" },

    { t: "h", text: "Information given to the patient" },
    { t: "check", text: "I have explained why root canal treatment is recommended for this tooth." },
    { t: "check", text: "I have explained the alternatives, including extraction and no treatment." },
    { t: "check", text: "I have explained the risks, including file breakage, perforation, incomplete cleaning of canals and possible need for retreatment or apical surgery." },
    { t: "check", text: "I have explained that the tooth may require a crown afterwards and that treatment can still fail even when performed correctly." },
    { t: "check", text: "I have explained the anaesthetic to be used and the estimated number of appointments." },

    { t: "h", text: "Patient statement" },
    { t: "check", text: "I understand the explanation given to me and have had my questions answered." },
    { t: "check", text: "I understand that root canal treatment may not save the tooth and extraction may still be needed later." },
    { t: "check", text: "I agree to the root canal treatment described above." },
    { t: "check", text: "I agree to the anaesthetic described above." },
    { t: "check", text: "I understand a permanent restoration or crown may be required after treatment is complete." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or parent/guardian if under 16)" },
    { t: "field", label: "Printed name" },
    { t: "field", label: "Relationship to patient (if not the patient)" },
    { t: "sig", label: "Clinician signature" },
    { t: "field", label: "Printed name" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/root-canal-consent-form/",
  crumb: "Root canal consent form",
  siloId: "medical",
  h1: "Root Canal Consent Form: Template for Endodontic Treatment",
  metaTitle: "Root Canal Consent Form Template | Endodontic Treatment",
  metaDescription:
    "Free root canal consent form template covering endodontic treatment risks, alternatives to extraction, retreatment and the crown or restoration needed afterwards.",
  primaryKeyword: "root canal consent form",
  imageAlt: "Root canal consent form template covering endodontic treatment risks and alternatives",
  hreflang: true,
  lede: [
    "A root canal consent form needs to do more than list a procedure name, because most patients arrive at endodontic treatment already anxious about pain and uncertain whether the tooth can really be saved. Clear informed consent for root canal treatment should walk through why the tooth is infected or inflamed, what the alternative of extraction would mean, and what can go wrong during the procedure itself.",
    "This page sets out a root canal consent form template built specifically for endodontic treatment, distinct from the risks that apply to [tooth extraction](/medical-consent-forms/extraction-consent-form/) or wider [dental treatment](/medical-consent-forms/dental-treatment-consent-form/) generally.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why a root canal consent form differs from general dental consent",
      body: [
        "Root canal treatment, formally endodontic therapy, removes infected or damaged pulp tissue from inside a tooth's root canals before sealing the space to prevent reinfection. It is a longer, more technical procedure than a filling and carries its own specific complications.",
        "A root canal consent form should separate the everyday risks that apply to most dental work from the technical risks unique to endodontics, such as instrument breakage inside a canal or perforation of the root wall.",
      ],
      list: [
        "The procedure often requires more than one appointment before it is complete",
        "Technical complications, like a broken file or missed canal, are recognised risks even in skilled hands",
        "Treatment can fail months or years later, requiring retreatment or apical surgery",
      ],
    },
    {
      h2: "Risks that must be named on a root canal consent form",
      body: [
        "Patients should understand both common short-term effects and less frequent but serious complications before treatment starts. This mirrors the disclosure standard expected across [medical consent forms](/medical-consent-forms/) generally.",
      ],
      list: [
        "Post-treatment pain, tenderness or swelling for several days",
        "Instrument separation, where a small file fragment remains in the canal",
        "Perforation of the root or floor of the tooth during cleaning",
        "Missed or calcified canals that cannot be fully treated",
        "Tooth fracture, particularly in molars weakened by earlier decay",
        "Failure of treatment requiring retreatment, apical surgery or extraction",
      ],
    },
    {
      h2: "Alternatives that should be discussed before consent",
      body: [
        "Extraction is almost always the realistic alternative to root canal treatment, and a patient should be told plainly what losing the tooth would mean, including the eventual need for a bridge, implant or partial denture.",
        "Doing nothing is rarely a safe alternative once a tooth is infected, since untreated infection can spread to surrounding bone or, less commonly, into deeper tissues. This should be stated directly rather than implied.",
      ],
    },
    {
      h2: "Restoration after root canal treatment",
      body: [
        "A tooth that has undergone root canal treatment is more brittle than a healthy tooth and usually needs a permanent restoration, often a crown, to prevent fracture under normal biting force.",
        "The consent conversation should cover this follow-up step and its separate cost, since patients sometimes assume the root canal itself is the final stage of treatment when it is not.",
      ],
    },
    {
      h2: "Sedation, anaesthesia and anxious patients",
      body: [
        "Local anaesthetic is standard for root canal treatment and is usually covered within the same consent discussion. Patients with significant dental anxiety may be offered conscious sedation, which requires separate consent covering its own risks.",
        "Where a case is referred to a specialist endodontist for retreatment or a complex canal system, the referring practice should confirm that a fresh consent conversation happens rather than relying on consent given for the original procedure.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "State dental boards require documented informed consent for endodontic treatment, and many malpractice claims in this area turn on whether alternatives and technical risks were properly disclosed beforehand.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "NHS and private endodontic treatment both follow GDC standards on informed consent, requiring that patients understand the chance of failure and the option of extraction as an alternative.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial dental regulatory colleges expect written consent for endodontic procedures, with records retained under PIPEDA rules governing patient health information.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "The Dental Board of Australia requires that patients be told about the risk of treatment failure and the alternative of extraction before proceeding with root canal therapy.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Does a root canal consent form need to mention the risk of a broken file?",
      a: "Yes. Instrument separation is a recognised technical risk of root canal treatment and should be named specifically rather than folded into a general risk statement.",
    },
    {
      q: "Can a patient consent to root canal treatment across multiple visits with one signature?",
      a: "Generally yes, provided the form or discussion makes clear that more than one appointment is expected and that the plan may change if new problems are found.",
    },
    {
      q: "What happens if root canal treatment fails after the patient consented to it?",
      a: "Failure does not mean consent was invalid. It means the patient should be told promptly and offered retreatment, apical surgery or extraction as next steps, each requiring fresh consent.",
    },
    {
      q: "Is a crown always required after root canal treatment?",
      a: "Not always, but it is common, particularly for molars. A root canal consent form should flag that a crown or other restoration may be needed and billed separately.",
    },
    {
      q: "Who should sign for a teenager needing root canal treatment?",
      a: "A parent or legal guardian signs for a minor, subject to any recognised mature-minor exception that allows an older teenager to consent independently in some jurisdictions.",
    },
    {
      q: "How is root canal consent different from extraction consent for the same tooth?",
      a: "Root canal consent should cover technical procedural risks and the chance of needing retreatment, while an extraction consent form focuses on surgical risks such as nerve damage and dry socket.",
    },
  ],
};
