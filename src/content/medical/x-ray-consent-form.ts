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
  metaTitle: "X-Ray Consent Form Template (UK) | ConsentForms.xyz",
  metaDescription:
    "A downloadable X-ray consent form covering ionising radiation dose information, pregnancy screening, paediatric imaging safeguards, and the differences between dental and medical radiograph consent.",
  lede: [
    "X-rays sit in an unusual spot in medical consent: they are extremely common, usually quick, and rarely carry meaningful risk for an individual examination — yet they involve ionising radiation, which means the consent conversation has to cover a genuine (if small) risk that most other everyday imaging, like ultrasound, simply does not carry. Getting the balance right means giving patients honest, proportionate information without turning a five-minute chest X-ray into an alarming ordeal.",
    "This page sets out an X-ray-specific consent form covering radiation dose information, pregnancy screening, paediatric imaging safeguards, and how the approach differs between a routine dental radiograph and a medical imaging department examination.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why ionising radiation changes the consent conversation",
      body: [
        "Unlike many routine medical procedures, an X-ray exposes the patient to a small dose of ionising radiation, which carries a very small statistical increase in lifetime cancer risk. For the vast majority of individual examinations this risk is tiny compared to the diagnostic benefit, which is why referrers are expected to justify each request against that benefit before it is carried out. The consent form should reflect this by stating plainly that the referring clinician has already weighed benefit against risk, rather than asking the patient to make that judgement unassisted in the corridor before the scan.",
        "What the form should not do is either minimise the radiation entirely (implying it is identical to, say, an ultrasound) or overstate it in a way that causes unnecessary anxiety about a routine, low-dose examination such as a limb or chest X-ray.",
      ],
    },
    {
      h2: "The pregnancy check, and when it genuinely matters",
      body: [
        "Pregnancy screening before an X-ray matters because a developing fetus is more sensitive to radiation than an adult, particularly for examinations of the abdomen or pelvis where the fetus would be in or near the direct beam. For examinations well away from the abdomen and pelvis — a hand, a chest, a skull — the risk to a fetus is negligible even if the patient turns out to be pregnant, and many departments do not require a pregnancy question for these examinations under local protocol.",
        "Where the question does apply, it should be a genuine check rather than a box ticked reflexively: ask directly, note the date of the last menstrual period if there is any uncertainty, and be prepared to postpone or adapt the examination (for example, using additional shielding, or switching to a non-ionising alternative such as ultrasound where clinically appropriate) if pregnancy cannot be ruled out and the area imaged is relevant.",
      ],
    },
    {
      h2: "Paediatric imaging: smaller doses, different reassurance",
      body: [
        "Children are more radiosensitive than adults for a given dose, largely because they have more remaining years of life in which a small increased risk could theoretically manifest, and because some of their tissues are still developing. Good paediatric radiography practice adjusts exposure factors for a child's size, which the consent form can usefully mention, since it reassures parents that a technique is not simply a scaled-down version of an adult protocol but genuinely dose-adjusted.",
        "Parents are often invited to stay with a child during the examination for reassurance, and will usually be offered (or expected to wear) a protective apron if remaining in the room. Include a line for this on the paediatric section of the form so the arrangement is agreed and recorded rather than negotiated informally in the room.",
      ],
    },
    {
      h2: "Dental radiographs versus medical imaging department X-rays",
      body: [
        "A routine dental bitewing or periapical X-ray uses a dose so small it is often compared to a few hours of everyday background radiation, and dental practices typically manage consent through a simpler process integrated into general treatment consent, rather than a dedicated standalone form for every image taken during a check-up. A medical imaging department X-ray — chest, abdomen, skeletal survey — usually involves a somewhat higher dose per exposure, a referral from a doctor rather than a dentist, and a more formal justification process, which is why a dedicated consent step is more commonly used outside dentistry.",
        "Where a dental practice does use a broader treatment consent form covering X-rays as one line item among many, it is still good practice to ask the pregnancy question separately for any dental X-ray involving the jaw close to term pregnancy, even though the direct risk is negligible — mainly for patient reassurance rather than genuine dose concern.",
      ],
    },
    {
      h2: "Tracking cumulative exposure over time",
      body: [
        "A single X-ray carries negligible individual risk, but patients who undergo frequent imaging — for chronic conditions, ongoing monitoring, or repeated attendances across different providers — can accumulate a more meaningful cumulative dose over years. Asking patients to mention recent X-rays, CT scans or radiotherapy from elsewhere, and noting it on the form, helps a radiographer or referrer factor this into the justification for a new examination, even though individual departments cannot always see imaging carried out by other providers.",
      ],
    },
    {
      h2: "Verbal consent is standard for most routine X-rays",
      body: [
        "For many quick, low-dose examinations, verbal consent confirmed at the time is standard practice rather than a signed form for every single image — a written form of the kind on this page tends to be reserved for higher-dose examinations, paediatric cases, or situations (such as uncertain pregnancy status) where a documented record is genuinely useful. Match the level of formality to the examination rather than defaulting to a full written form for every routine X-ray.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need to sign a consent form for every X-ray?",
      a: "No. Most routine, low-dose X-rays are consented to verbally at the time, with the conversation and agreement simply noted in the patient's record. A written form of the kind on this page is more commonly used for higher-dose examinations, paediatric imaging, or cases involving a pregnancy check that needs a documented answer.",
    },
    {
      q: "Is it safe to have a chest or limb X-ray if I might be pregnant?",
      a: "For examinations well away from the abdomen and pelvis, the risk to a fetus is negligible even if pregnancy is later confirmed. The pregnancy question matters most for examinations of the abdomen, pelvis or lower spine, where the fetus could be in or near the direct beam.",
    },
    {
      q: "Are dental X-rays as risky as medical X-rays?",
      a: "No. A routine dental bitewing or periapical X-ray involves a very small fraction of the dose of most medical imaging department examinations, which is one reason dental practices typically fold X-ray consent into general treatment consent rather than using a separate dedicated form for each image.",
    },
    {
      q: "Can a parent stay in the room during a child's X-ray?",
      a: "Usually yes, and it is often actively encouraged for reassurance, though the parent will normally be asked to wear a protective apron if remaining close to the beam during the exposure. This should be agreed and recorded on the consent form rather than decided informally on the day.",
    },
    {
      q: "Why does the form ask about recent scans elsewhere?",
      a: "It helps the referrer or radiographer factor in cumulative radiation exposure when deciding whether a new X-ray is justified, since departments cannot always see imaging carried out by other providers. It is a proportionality check, not a reason to refuse a clinically necessary examination.",
    },
    {
      q: "What happens if I decline an X-ray my doctor has recommended?",
      a: "You are entitled to decline, and the clinician should discuss alternative ways to investigate your condition where they exist, along with the implications of not having the imaging. This should be recorded clearly in your notes, similar to declining any other recommended investigation.",
    },
  ],
};
