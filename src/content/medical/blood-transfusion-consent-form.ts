import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Blood Transfusion Consent Form",
  subtitle: "Consent to blood or blood-product transfusion, covering risks, alternatives and advance refusal",
  fileStem: "blood-transfusion-consent-form",
  blocks: [
    { t: "h", text: "Patient details" },
    { t: "field", label: "Full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Hospital / NHS number" },
    { t: "field", label: "Consultant / clinical team" },

    { t: "h", text: "Reason for transfusion" },
    { t: "field", label: "Clinical reason (e.g. surgery, anaemia, haemorrhage, cancer treatment)" },
    { t: "field", label: "Blood product(s) proposed (red cells, platelets, plasma, cryoprecipitate)" },

    { t: "h", text: "Information given" },
    { t: "p", text: "I have discussed the reason for transfusion, the risks of receiving blood, and the risks of not receiving it, with a member of the clinical team." },
    { t: "check", text: "I understand the common and serious risks of transfusion, including allergic reaction, transfusion-related lung injury, and (rarely) transmission of infection." },
    { t: "check", text: "I have discussed alternatives to transfusion that may be available, including cell salvage, iron therapy or other blood-conserving techniques." },
    { t: "check", text: "I understand that in an emergency, treatment may need to proceed before this discussion can be completed in full." },

    { t: "h", text: "Cell salvage" },
    { t: "check", text: "I agree to intra-operative cell salvage (my own blood collected and returned during surgery), if used during my procedure." },
    { t: "field", label: "Notes on cell salvage suitability (if not offered or declined)" },

    { t: "h", text: "Consent to transfusion" },
    { t: "check", text: "I agree to receive the blood product(s) described above." },
    { t: "check", text: "I understand I can withdraw this consent at any time before it is given." },
    { t: "field", label: "Any specific product restrictions requested (e.g. irradiated, CMV-negative)" },

    { t: "h", text: "Advance refusal of blood products" },
    { t: "p", text: "Some patients decline some or all blood products in advance, for personal, religious or medical reasons (for example, Jehovah's Witness patients declining whole blood, red cells, white cells, platelets or plasma)." },
    { t: "check", text: "I decline the blood product(s) listed below, even in a life-threatening emergency, and understand the possible consequences of this decision, including death." },
    { t: "field", label: "Blood products declined (be specific)" },
    { t: "field", label: "Blood products or fractions I am willing to accept, if any (e.g. albumin, clotting factors)" },
    { t: "check", text: "I am willing to accept cell salvage using my own blood, where clinically appropriate." },
    { t: "field", label: "Named person to contact for support with this decision (optional)" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Patient signature" },
    { t: "field", label: "Date and time" },
    { t: "sig", label: "Clinician obtaining consent" },
    { t: "field", label: "Witness (for advance refusal directive, if applicable)" },
  ],
};

export const content: PageContent = {
  path: "/medical-consent-forms/blood-transfusion-consent-form/",
  crumb: "Blood transfusion consent",
  siloId: "medical",
  h1: "Blood Transfusion Consent Form: Risks, Alternatives and Advance Refusal",
  metaTitle: "Blood Transfusion Consent Form Template | ConsentForms.xyz",
  metaDescription:
    "A blood transfusion consent form covering blood products, transfusion risks, cell salvage and alternatives, plus dedicated wording for advance refusal of blood products, including for Jehovah's Witness patients.",
  lede: [
    "Consent to a blood transfusion carries a weight that many other medical consents do not, because it sits at the intersection of clinical risk, personal belief, and — in the case of advance refusal — decisions that can genuinely be life-or-death. A form that only asks 'do you agree to a transfusion, yes or no' is not doing enough: it needs to cover which specific products are involved, what the alternatives are, and how a patient who wishes to refuse blood, wholly or in part, can record that decision clearly enough to be honoured later.",
    "This page sets out a transfusion-specific consent form covering blood products and their risks, cell salvage as an alternative, and a dedicated advance refusal section written for patients — including Jehovah's Witness patients — who wish to decline some or all blood products in advance.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why 'blood products' needs to be broken down, not treated as one thing",
      body: [
        "Whole blood is rarely transfused these days; patients more commonly receive one or more separated components — red cells, platelets, plasma or cryoprecipitate — each with a different clinical purpose and a different risk profile. A consent form that only says 'blood transfusion' without naming the specific product obscures exactly what is being agreed to, and matters enormously for patients with religious or personal objections to specific fractions but not others.",
        "List the product or products proposed explicitly, and where a patient has product-specific preferences (for example, willing to accept plasma-derived clotting factors but not whole blood), record those preferences by product rather than as a single blanket yes or no.",
      ],
    },
    {
      h2: "Risks and alternatives that should always be discussed",
      body: [
        "The common risks of transfusion — mild allergic reactions, fever, and rarer but more serious events such as transfusion-related acute lung injury or, very rarely, transmission of infection — should be discussed in terms the patient can weigh against the risk of not being transfused, which is often the more significant risk in urgent clinical situations. The form should record that both sides of that balance were discussed, not just the risks of proceeding.",
        "Alternatives worth raising where clinically relevant include iron replacement therapy for anaemia, other blood-conserving surgical techniques, and cell salvage. Not every alternative will be appropriate for every patient, but the discussion — and its outcome — should be documented rather than assumed.",
      ],
    },
    {
      h2: "Cell salvage as a distinct decision",
      body: [
        "Intra-operative cell salvage, where a patient's own blood lost during surgery is collected, filtered and returned to them, is clinically and ethically distinct from receiving donor blood, and many patients who decline donor transfusion are willing to accept cell salvage. Because of this, cell salvage deserves its own separate consent line rather than being bundled into a general transfusion consent or refusal — conflating the two can lead to a patient's own blood being needlessly discarded during surgery when they would have accepted it back.",
      ],
    },
    {
      h2: "Advance refusal: getting the specificity right",
      body: [
        "An advance refusal of blood products is only useful in an emergency if it is specific enough to act on quickly, under pressure, without the patient available to clarify. Vague wording such as 'I do not want a transfusion' leaves clinicians guessing whether that extends to plasma-derived medicines, cell salvage, or emergency situations where the alternative is death. A properly specific advance refusal names the exact products declined, records anything the patient is willing to accept (many patients accept cell salvage or certain plasma fractions while declining whole blood, red cells, platelets or plasma), and states clearly whether the refusal is intended to hold even in a life-threatening emergency.",
        "This section should be dated, signed, and — where your policy requires it — witnessed, since it may need to be relied upon at a point when the patient cannot be asked to confirm it again. Review and re-date it periodically, and immediately if the patient's circumstances or wishes change, since an outdated refusal can cause real harm if acted on without question.",
      ],
    },
    {
      h2: "Emergencies and consent obtained under time pressure",
      body: [
        "Where a transfusion is needed urgently and a full consent conversation is not possible beforehand, clinical teams generally proceed on the basis of the patient's best interests, informed by any advance refusal already on record. This is exactly why an advance refusal needs to be lodged and easily findable in a patient's records before an emergency arises, rather than something discussed for the first time as an emergency unfolds.",
      ],
    },
    {
      h2: "Capacity and who can refuse on a patient's behalf",
      body: [
        "An advance refusal is only valid if made by a patient with capacity to make that decision at the time it was recorded. Where a patient later loses capacity — for example, becomes unconscious in surgery — a properly made prior refusal generally still applies. Refusal by a parent on behalf of a child is treated differently and more cautiously by clinical teams and, in some cases, may be subject to legal review if it conflicts with the child's best interests; this form is not designed for that situation and specialist guidance should be sought.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I refuse a blood transfusion but still accept cell salvage?",
      a: "Yes. Cell salvage returns your own blood rather than donor blood, and many patients who decline donor transfusion are willing to accept it. Record this as a separate decision on the form rather than assuming a refusal of donor blood also covers cell salvage.",
    },
    {
      q: "Is an advance refusal of blood legally binding in an emergency?",
      a: "A clear, specific advance refusal made by a patient with capacity is generally respected by clinical teams, including in emergencies, provided it is available and unambiguous. This is why specificity, dating, and keeping the document accessible in the patient's records all matter so much.",
    },
    {
      q: "What blood products do Jehovah's Witness patients typically decline?",
      a: "Most decline whole blood, red cells, white cells, platelets and plasma, but individual practice varies on fractions such as albumin, clotting factors and cell salvage, some of which are accepted by many Jehovah's Witness patients. The form should always record the individual's specific choices rather than assuming a single standard position.",
    },
    {
      q: "Does this form apply to children needing a transfusion?",
      a: "Not directly. Refusal of blood products on behalf of a child raises separate legal and clinical considerations, and decisions may be subject to review where a refusal conflicts with a child's best interests. Specialist paediatric and legal guidance should be sought rather than relying on a standard adult consent or refusal form.",
    },
    {
      q: "How often should an advance refusal be reviewed?",
      a: "Periodically, and immediately whenever a patient's views, health situation or upcoming treatment changes. An old, unreviewed refusal risks being acted on in circumstances the patient never actually considered when they signed it.",
    },
    {
      q: "What happens if there isn't time to complete this form before an emergency transfusion?",
      a: "Clinical teams will generally act in the patient's best interests, taking into account any advance refusal already documented in their records. This is exactly why the refusal section is designed to be completed and filed well before an emergency, not during one.",
    },
  ],
};
