import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "X-Ray Consent Form",
  subtitle: "Radiographic imaging consent covering ionising radiation dose, pregnancy checks and paediatric imaging",
  fileStem: "x-ray-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Referring clinician / practice" },

    { t: "h", text: "Examination details" },
    { t: "field", label: "Type of X-ray / area to be imaged" },
    { t: "field", label: "Clinical reason for the examination" },
    { t: "field", label: "Setting (medical imaging department, dental practice, urgent care)" },

    { t: "h", text: "Pregnancy check" },
    { t: "check", text: "I confirm I am not pregnant, to the best of my knowledge." },
    { t: "field", label: "Date of last menstrual period (if applicable and unsure of pregnancy status)" },
    { t: "check", text: "I have discussed the possibility of pregnancy with the radiographer and understand the examination will only proceed once this has been clarified." },
    { t: "p", text: "This question does not apply to dental X-rays of children or to examinations that do not involve the abdomen or pelvis, where local protocol may not require it." },

    { t: "h", text: "Information about radiation dose" },
    { t: "p", text: "I have been told that this examination involves a small dose of ionising radiation, and that the referring clinician has judged the benefit of the examination to outweigh this risk." },
    { t: "check", text: "I understand that repeated X-ray examinations over time are tracked where possible, and I am willing to mention any recent X-rays, CT scans or radiotherapy I have had elsewhere." },
    { t: "field", label: "Recent imaging elsewhere (type, approximate date, location)" },

    { t: "h", text: "Consent" },
    { t: "check", text: "I agree to undergo the X-ray examination described above." },
    { t: "check", text: "I understand I can ask the radiographer to stop or pause the examination at any time." },

    { t: "h", text: "Paediatric imaging (if patient is under 16)" },
    { t: "field", label: "Parent/guardian name" },
    { t: "check", text: "I confirm I have parental responsibility for this child and consent to the X-ray examination named above." },
    { t: "check", text: "I understand that paediatric X-ray technique and dose are adjusted for my child's size and age." },
    { t: "check", text: "I agree to remain with my child during the examination if invited to do so, and to wear a protective apron if provided." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient or parent/guardian signature" },
    { t: "sig", label: "Radiographer / dental practitioner signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/x-ray-consent-form/",
  crumb: "X-ray consent",
  siloId: "medical",
  h1: "X-Ray Consent Form: Radiation Dose, Pregnancy Checks and Paediatric Imaging",
  metaTitle: "X-Ray Consent Form Template — Free PDF & Word",
  metaDescription:
    "Free X-ray consent form template covering ionising radiation dose information, pregnancy screening, paediatric imaging safeguards and the difference between dental and medical radiograph consent.",
  primaryKeyword: "x-ray consent form",
  imageAlt: "X-ray consent form template with radiation dose, pregnancy screening and paediatric imaging fields",
  hreflang: true,
  lede: [
    "An X-ray consent form covers a risk most everyday imaging does not: ionising radiation. Individual exposures are small, but the radiology consent form still has to give honest, proportionate information rather than turning a five-minute chest X-ray into an ordeal.",
    "This radiograph consent form template covers radiation dose information, pregnancy screening, paediatric imaging safeguards, and how the medical imaging consent form differs from a routine dental radiograph consent. It sits alongside our wider set of [medical consent forms](/medical-consent-forms/) as a patient consent form for diagnostic imaging.",
  ],

  templates: [template],
  sections: [
    {
      h2: "Why an x-ray consent form treats ionising radiation differently",
      body: [
        "X-rays involve small doses of ionising radiation. This carries a tiny statistical increase in lifetime cancer risk. Referrers justify each request against the diagnostic benefit. This follows [informed medical consent](/medical-consent-forms/) best practices.",
        "The form should state that the clinician has weighed benefit against risk. Do not ask the patient to make this judgement alone. Provide honest, proportionate information. Avoid minimizing or overstating the radiation risks for routine chest X-rays.",
        "Clear communication is as important here as it is in a [focus group interview consent form](/focus-group-interview-consent-form/) setting. It ensures participants or patients feel respected and informed about the procedures they undergo.",
      ],
    },
    {
      h2: "The pregnancy check and when it matters",
      body: [
        "Pregnancy screening is vital before an X-ray. A developing fetus is sensitive to radiation, especially during abdomen or pelvis exams. For hand or chest X-rays, the risk is negligible even if the patient is pregnant.",
        "Where the question applies, it should be a genuine check. Note the date of the last menstrual period if uncertain. Be prepared to postpone the scan or use a non-ionising alternative like ultrasound. This is part of a [general medical consent form](/medical-consent-forms/general-medical-consent-form/) screening process.",
      ],
    },
    {
      h2: "Paediatric imaging safeguards",
      body: [
        "Children are more radiosensitive than adults. Their tissues are still developing, and they have more years for potential risks to manifest. Radiography practice adjusts exposure for a child\'s size. This provides reassurance for parents.",
        "The consent template can mention these adjustments. Parents are often invited to stay with the child. They may be asked to wear a protective apron. Include a line for this on the form to document the arrangement.",
      ],
    },
    {
      h2: "Dental radiographs versus medical imaging",
      body: [
        "A [dental treatment consent form](/medical-consent-forms/dental-treatment-consent-form/) often covers routine X-rays. These doses are very small, similar to a few hours of background radiation. Medical department X-rays usually involve higher doses and formal justification.",
        "Medical scans require a doctor\'s referral. The process is more formal than a routine dental check-up. Even in dentistry, it is good practice to ask about pregnancy for jaw X-rays close to term. This is mainly for patient reassurance.",
      ],
    },
    {
      h2: "Tracking cumulative exposure over time",
      body: [
        "A single X-ray carries negligible risk. However, frequent imaging over years can accumulate a more meaningful dose. Patients should mention recent CT scans or radiotherapy from other providers. This is a vital part of informed consent.",
        "Noting these on the form helps the radiographer justify the new scan. Departments cannot always see imaging from other providers. Sharing this history helps maintain a safe lifetime radiation profile for the patient.",
      ],
    },
    {
      h2: "Verbal consent for routine X-rays",
      body: [
        "Verbal consent is standard for low-dose examinations. A medical consent form is often reserved for higher-dose scans or paediatric cases. It is also useful when pregnancy status is uncertain.",
        "Match the formality to the risk involved. Written forms provide a documented record of the safety conversation. This is helpful if questions about radiation exposure arise later in the patient\'s care journey.",
      ],
    },
    {
      h2: "Country differences in radiography consent",
      body: [
        "Radiation protection law differs by country, so an X-ray consent form should reference the framework that applies locally.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "The FDA regulates imaging equipment, and ACR Appropriateness Criteria guide referral justification. Written consent is uncommon for plain radiographs but expected for contrast studies and interventional imaging.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "The Ionising Radiation (Medical Exposure) Regulations require a named referrer, practitioner and operator, with every NHS exposure formally justified and pregnancy status checked before abdominal and pelvic imaging.",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Canadian provinces apply Health Canada safety codes, Australia follows the ARPANSA Code of Practice, and New Zealand works to the Radiation Safety Act, all built on the same justification and dose-limitation principles.",
          ],
        },
      ],
    },
  ],
  faqs: [

    {
      q: "Do I need to sign a consent form for every X-ray?",
      a: "No. Most low-dose X-rays are consented to verbally. A written medical consent form is used for higher-dose exams, children, or cases involving pregnancy checks.",
    },
    {
      q: "Is it safe to have a chest X-ray if I might be pregnant?",
      a: "Yes, for areas far from the abdomen and pelvis. The risk to a fetus is negligible. The pregnancy question is most critical for scans of the lower spine or pelvis.",
    },
    {
      q: "Are dental X-rays as risky as medical X-rays?",
      a: "No. Dental X-rays involve a much smaller dose. Dental practices often fold this into a general medical consent form rather than using standalone documents.",
    },
    {
      q: "Can a parent stay in the room during a child's X-ray?",
      a: "Usually yes. Parents are encouraged to stay for reassurance. They will be asked to wear lead aprons for protection. This should be recorded on the consent template.",
    },
    {
      q: "Why does the form ask about recent scans elsewhere?",
      a: "It helps track cumulative radiation exposure. This ensures the new X-ray is justified against the total dose you have received across different healthcare providers.",
    },
    {
      q: "What happens if I decline an X-ray recommended by my doctor?",
      a: "You are entitled to decline. The clinician will discuss alternatives and the implications of not having the scan. This is a key part of your informed consent rights.",
    },
  ],
};
