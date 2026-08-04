import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Orthodontic Consent Form",
  subtitle: "Braces, aligners and long-course treatment planning",
  fileStem: "orthodontic-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Patient full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Orthodontic practice name" },
    { t: "field", label: "Orthodontist name" },
    { t: "field", label: "Date" },

    { t: "h", text: "Proposed treatment" },
    { t: "field", label: "Type of appliance (e.g. fixed braces, clear aligners, retainer)" },
    { t: "field", label: "Estimated treatment duration" },

    { t: "h", text: "Information given to the patient" },
    { t: "check", text: "I have explained the treatment plan, expected duration and likely number of review appointments." },
    { t: "check", text: "I have explained the risks, including root resorption, decalcification, relapse and discomfort from appliances." },
    { t: "check", text: "I have explained the importance of oral hygiene and attendance at reviews to avoid poor outcomes." },
    { t: "check", text: "I have explained that treatment length and outcome can change if compliance with instructions or aligner wear is poor." },
    { t: "check", text: "I have explained the need for retainers after active treatment ends to prevent relapse." },

    { t: "h", text: "Patient statement" },
    { t: "check", text: "I understand the explanation given to me and have had my questions answered." },
    { t: "check", text: "I understand that orthodontic treatment outcomes depend partly on my cooperation with wear time and hygiene." },
    { t: "check", text: "I agree to the treatment plan described above." },
    { t: "check", text: "I understand retainers will be required after treatment and I agree to wear them as instructed." },
    { t: "check", text: "I understand that missed reviews may extend treatment time or affect the final result." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature (or parent/guardian if under 18)" },
    { t: "field", label: "Printed name" },
    { t: "field", label: "Relationship to patient (if not the patient)" },
    { t: "sig", label: "Orthodontist signature" },
    { t: "field", label: "Printed name" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/orthodontic-consent-form/",
  crumb: "Orthodontic consent form",
  siloId: "medical",
  h1: "Orthodontic Consent Form: Template for Braces and Aligner Treatment",
  metaTitle: "Orthodontic Consent Form Template | Braces & Aligners",
  metaDescription:
    "Free orthodontic consent form template for braces and clear aligners, covering treatment duration, root resorption risk, retainer use and patient compliance.",
  primaryKeyword: "orthodontic consent form",
  imageAlt: "Orthodontic consent form template covering braces, aligners and retainer use",
  hreflang: true,
  lede: [
    "Orthodontic treatment is almost always elective, planned in advance and stretched over many months, which makes an orthodontic consent form quite different from consent for a single dental procedure. Patients need to understand the full course of treatment up front, not just the day braces or aligners are fitted.",
    "This page provides an orthodontic consent form template covering fixed braces and clear aligners, the risks specific to moving teeth over time, and the retention phase that follows active treatment. It sits alongside other [medical consent forms](/medical-consent-forms/) but reflects the long-course, compliance-dependent nature of orthodontics.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why orthodontic consent covers an entire treatment course",
      body: [
        "Unlike a single visit for a [dental treatment](/medical-consent-forms/dental-treatment-consent-form/) procedure, orthodontic consent covers a plan that may run for one to three years. The form should set expectations for the whole journey, not just the fitting appointment.",
      ],
      list: [
        "Estimated treatment duration and the number of review appointments expected",
        "The type of appliance being used and why it was chosen over alternatives",
        "The retention phase required after active treatment ends",
      ],
    },
    {
      h2: "Risks that belong on an orthodontic consent form",
      body: [
        "Moving teeth carries risks that are different from restorative dentistry, and some only become apparent after months of treatment. A thorough orthodontic consent form should name these individually rather than relying on a generic risk statement.",
      ],
      list: [
        "Root resorption, a shortening of the tooth root that can occur with prolonged tooth movement",
        "Decalcification or white spot lesions from plaque build-up around brackets",
        "Relapse, where teeth drift back toward their original position without retainer wear",
        "Discomfort, mouth ulcers or minor soft-tissue irritation from appliances",
        "Changes to bite or jaw joint symptoms in some patients",
      ],
    },
    {
      h2: "Patient compliance and its effect on outcomes",
      body: [
        "Orthodontic outcomes depend heavily on patient behaviour, particularly with removable aligners that must be worn for the recommended hours each day. A consent form should record that the clinician explained this dependency clearly.",
        "Where a teenager is the patient, both the parent and the adolescent should understand that missed reviews, broken brackets or poor aligner wear can lengthen treatment or compromise the final result.",
      ],
    },
    {
      h2: "Retention after active treatment",
      body: [
        "Active orthodontic treatment is only the first phase. Teeth will drift back toward their original position without a retainer, so the consent conversation should cover the retention plan and its ongoing commitment before treatment even begins.",
        "Patients sometimes assume treatment is finished once braces come off, so this expectation is worth stating clearly and revisiting again at the point braces are removed.",
      ],
    },
    {
      h2: "Adult orthodontics and cross-referral cases",
      body: [
        "Adult orthodontic treatment is increasingly common and often combines with restorative or [oral surgery](/medical-consent-forms/oral-surgery-consent-form/) work, such as extractions to create space or jaw surgery for a severe bite discrepancy.",
        "Where orthodontic treatment is planned alongside extraction to relieve crowding, consent for each procedure should be obtained and documented separately, even if the same treatment plan links them together.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "State dental boards typically require orthodontists to disclose treatment duration, alternatives and material risks such as root resorption before a patient signs a treatment contract.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "GDC guidance requires orthodontists to explain likely duration, retention requirements and the consequences of poor compliance as part of valid informed consent.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Provincial dental regulatory colleges expect written consent for orthodontic treatment plans, with fee schedules and payment terms disclosed separately from clinical risk information.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "The Dental Board of Australia's code requires orthodontists to give patients realistic timeframes and explain the risk of relapse without retainer use.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Does an orthodontic consent form need to state the exact treatment length?",
      a: "It should give a realistic estimate and note that treatment may run longer if compliance is poor, appointments are missed, or the treatment plan changes.",
    },
    {
      q: "Is root resorption common with braces or aligners?",
      a: "Some minor root shortening is relatively common and usually not clinically significant, but a consent form should still name it as a recognised possible risk of orthodontic treatment.",
    },
    {
      q: "Who signs the orthodontic consent form for a teenager?",
      a: "A parent or legal guardian signs for a minor, though many orthodontists also ask the teenager to sign to record their own understanding and agreement to wear aligners or retainers as instructed.",
    },
    {
      q: "Does clear aligner treatment need a different consent form from fixed braces?",
      a: "The core risks overlap, but aligner-specific consent should stress compliance with daily wear time, since outcomes depend heavily on the patient following instructions.",
    },
    {
      q: "Is consent needed again when a retainer is issued after braces come off?",
      a: "A brief renewed discussion is good practice, since retainer wear is what prevents relapse and patients should understand that stopping wear can undo months of treatment.",
    },
    {
      q: "What happens if a patient wants to stop orthodontic treatment early?",
      a: "Patients can withdraw consent at any time. The orthodontist should explain the likely effect on tooth position and any fees that apply under the original treatment agreement.",
    },
    {
      q: "Can orthodontic and extraction consent be combined into one form?",
      a: "It is better practice to keep them separate, since extraction carries its own distinct risks that deserve individual disclosure rather than being folded into an orthodontic consent form.",
    },
  ],
};
