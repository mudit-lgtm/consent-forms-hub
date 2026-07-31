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
        "Whole blood is rarely transfused these days. Patients more commonly receive separated components. These include red cells, platelets, plasma or cryoprecipitate. Each has a different clinical purpose and risk profile.",
        "A [medical consent form](/medical-consent-forms/) that only says 'blood transfusion' without naming the specific product obscures exactly what is being agreed to. This matters enormously for patients with religious or personal objections to specific fractions.",
        "List the product or products proposed explicitly. Where a patient has specific preferences, record those by product. This is better than a single blanket yes or no. Proper documentation ensures [informed interview consent](/informed-interview-consent-form/) principles are followed.",
      ],
    },
    {
      h2: "Risks and alternatives that should always be discussed",
      body: [
        "The common risks of transfusion include mild allergic reactions or fever. Rarer but serious events such as lung injury or infection transmission should also be discussed. Patients must weigh these against the risk of not being transfused.",
        "The form should record that both sides of that balance were discussed. In many cases, the risk of declining is the more significant clinical concern. This is especially true during a [surgery consent form](/medical-consent-forms/surgery-consent-form/) discussion for urgent procedures.",
        "Alternatives worth raising include iron replacement therapy for anaemia or other blood-conserving surgical techniques. Cell salvage is another option. Not every alternative will be appropriate for every patient, but the discussion and outcome must be documented.",
      ],
    },
    {
      h2: "Cell salvage as a distinct decision",
      body: [
        "Intra-operative cell salvage involves collecting a patient\'s own blood lost during surgery. It is then filtered and returned to them. This is clinically and ethically distinct from receiving donor blood. Many patients decline donor transfusion but accept cell salvage.",
        "Because of this, cell salvage deserves its own separate consent line. It should not be bundled into a general transfusion consent or refusal. Conflating the two can lead to a patient\'s own blood being needlessly discarded during surgery.",
      ],
    },
    {
      h2: "Advance refusal: getting the specificity right",
      body: [
        "An advance refusal of blood products is only useful in an emergency if it is specific. It must be clear enough to act on quickly under pressure. Vague wording such as 'I do not want a transfusion' leaves clinicians guessing about specifics.",
        "A properly specific refusal names the exact products declined. It records anything the patient is willing to accept. Many patients accept cell salvage or certain plasma fractions while declining whole blood or platelets. It should state if the refusal holds in life-threatening emergencies.",
        "This section should be dated, signed, and witnessed if required. It may be relied upon when the patient cannot be asked to confirm. Review it periodically. Update it immediately if circumstances change, much like a [general medical consent form](/medical-consent-forms/general-medical-consent-form/) for routine care.",
      ],
    },
    {
      h2: "Emergencies and consent obtained under time pressure",
      body: [
        "Where a transfusion is needed urgently, a full conversation may not be possible. Clinical teams generally proceed based on the patient\'s best interests. This is informed by any advance refusal already on record in their medical records.",
        "This is exactly why an advance refusal needs to be easily findable. It should be lodged before an emergency arises. Discussing these preferences for the first time during an emergency is far from ideal. Proper documentation prevents confusion when every second counts.",
      ],
    },
    {
      h2: "Capacity and who can refuse on a patient's behalf",
      body: [
        "An advance refusal is only valid if made by a patient with capacity. This refers to their ability to make that decision at the time it was recorded. If a patient later loses capacity, a properly made prior refusal still applies.",
        "Refusal by a parent on behalf of a child is treated differently. Clinical teams and courts may review these decisions if they conflict with the child\'s best interests. This form is not for that situation. Seek specialist guidance for paediatric cases involving [X-ray consent](/medical-consent-forms/x-ray-consent-form/) or other treatments.",
      ],
    },
    {
      h2: "Country differences: US transfusion consent versus UK NHS practice",
      body: [
        "Transfusion is one of the most tightly regulated treatments in medicine, and the oversight bodies differ by country. Adapt the blood transfusion consent form to the framework that applies where the transfusion is given.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "Blood establishments and hospital transfusion services are regulated by the FDA, with AABB standards governing hospital practice and The Joint Commission expecting documented informed consent that names risks, benefits and alternatives.",
            "Many states have specific statutes requiring patients to be offered information about autologous and directed donation before an elective transfusion, and reactions are reported through the hospital's haemovigilance programme to the FDA.",
          ],
        },
        {
          h3: "United Kingdom (NHS)",
          body: [
            "NHS transfusions follow the Blood Safety and Quality Regulations, NHS Blood and Transplant supply rules, and NICE guidance on transfusion thresholds, with consent recorded in the patient's notes and adverse events reported to SHOT and the MHRA.",
            "UK trusts also apply a positive-patient-identification bedside check and, for planned surgery, patient blood management pathways that treat iron therapy and cell salvage as first-line alternatives before donor blood.",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Canadian Blood Services and Héma-Québec supply components under Health Canada regulation, Australia uses the National Blood Authority Patient Blood Management Guidelines with Lifeblood supply, and New Zealand follows NZ Blood Service standards.",
          ],
        },
      ],
      after: [
        "Advance refusal wording should also reflect local law: an advance directive in the US, an advance decision to refuse treatment under the Mental Capacity Act in England and Wales, and provincial or state equivalents elsewhere. See the [surgery consent form](/medical-consent-forms/surgery-consent-form/) page for how this interacts with operative consent.",
      ],
    },
  ],
  faqs: [

    {
      q: "Can I refuse a blood transfusion but still accept cell salvage?",
      a: "Yes. Cell salvage returns your own blood rather than donor blood. Record this as a separate decision on the form rather than assuming a refusal of donor blood also covers cell salvage.",
    },
    {
      q: "Is an advance refusal of blood legally binding in an emergency?",
      a: "A clear, specific advance refusal made by a patient with capacity is generally respected by clinical teams, provided it is available and unambiguous. Specificity and dating are critical.",
    },
    {
      q: "What blood products do Jehovah's Witness patients typically decline?",
      a: "Most decline whole blood and major components, but individual practice varies on fractions. The form should always record the individual\'s specific choices rather than assuming a standard position.",
    },
    {
      q: "Does this form apply to children needing a transfusion?",
      a: "Not directly. Refusal of blood products on behalf of a child raises separate legal and clinical considerations. Specialist paediatric and legal guidance should be sought for informed consent in these cases.",
    },
    {
      q: "How often should an advance refusal be reviewed?",
      a: "Periodically, and immediately whenever a patient\'s views or health situation changes. An old, unreviewed refusal risks being acted on in circumstances the patient never actually considered when they signed.",
    },
    {
      q: "What happens if there isn't time to complete this form before an emergency transfusion?",
      a: "Clinical teams will generally act in the patient\'s best interests, taking into account any advance refusal documented. Filing the refusal well before an emergency is the best way to ensure wishes are honoured.",
    },
  ],
};
