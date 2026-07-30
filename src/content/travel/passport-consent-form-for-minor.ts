import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Passport Consent Form for a Minor",
  subtitle: "Consent from a non-applying parent or guardian for a child's passport application, covering parental responsibility and objections",
  fileStem: "passport-consent-form-for-minor",
  blocks: [
    { t: "h", text: "Child details" },
    { t: "field", label: "Child's full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "Country of application (e.g. UK, US)" },
    { t: "field", label: "Applying parent/guardian's full name" },

    { t: "h", text: "Non-applying parent/guardian details" },
    { t: "field", label: "Full name" },
    { t: "field", label: "Relationship to child" },
    { t: "field", label: "Home address" },
    { t: "field", label: "Contact phone number and email" },

    { t: "h", text: "Parental responsibility" },
    { t: "check", text: "I confirm I hold parental responsibility (or equivalent legal authority) for this child." },
    { t: "field", label: "Basis of parental responsibility, if not the child's birth parent (e.g. court order, guardianship)" },
    { t: "check", text: "I am not aware of any court order that would prevent me giving this consent or that would prevent the child holding a passport." },

    { t: "h", text: "Consent to the application" },
    { t: "check", text: "I consent to the passport application described above being submitted on behalf of the child named." },
    { t: "check", text: "I understand this passport may be used for the child to travel internationally, including without me present." },
    { t: "check", text: "I understand I can withdraw this consent by notifying the relevant passport authority in writing before the passport is issued." },

    { t: "h", text: "US DS-3053 style acknowledgement (where applicable)" },
    { t: "check", text: "I understand this consent may need to be notarized or otherwise witnessed as required by the relevant passport authority." },
    { t: "field", label: "Notary / witness name and details (if required)" },

    { t: "h", text: "Objections or restrictions" },
    { t: "p", text: "If you do not consent to this application, do not sign this form. Instead, contact the relevant passport authority directly to register your objection, since an unsigned or missing form alone may not stop an application in every jurisdiction." },
    { t: "field", label: "Any conditions or restrictions you wish to record (e.g. limited validity, specific travel purpose)" },

    { t: "h", text: "Signature" },
    { t: "sig", label: "Non-applying parent/guardian signature" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Witness or notary signature (if required)" },
  ],
};

export const content: PageContent = {
  path: "/travel-consent-forms/passport-consent-form-for-minor/",
  crumb: "Passport consent for a minor",
  siloId: "travel",
  h1: "Passport Consent Form for a Minor: Non-Applying Parent Consent",
  metaTitle: "Passport Consent Form for a Minor (Non-Applying Parent) | ConsentForms.xyz",
  metaDescription:
    "A consent form for the non-applying parent or guardian in a child's passport application, covering parental responsibility, UK HMPO and US DS-3053 style requirements, and how to object.",
  lede: [
    "Applying for a child's first passport, or renewing one, usually requires the consent of everyone who holds parental responsibility for that child — not just the parent filling in the application. This catches many parents by surprise: the parent doing the paperwork assumes their own signature is enough, only to find the passport authority also wants confirmation from the other parent, even where that parent has no plans to travel with the child at all.",
    "This page is about that second signature — the consent given by a non-applying parent or guardian to a child's passport application. It covers what UK HMPO applications and US DS-3053-style consent typically require, how parental responsibility is established, and what to do if a parent wants to object rather than consent.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why passport applications need consent from both parents",
      body: [
        "A passport gives a child the practical means to travel internationally, potentially without one parent's knowledge or agreement, which is exactly the scenario passport authorities are trying to guard against when they require consent from everyone with parental responsibility, not just the applying parent. This requirement exists independently of whether the parents are together, separated, or have never lived together — it is about legal parental responsibility rather than the parents' relationship status.",
        "In the UK, HM Passport Office generally requires the consent of everyone with parental responsibility before issuing or renewing a child's passport, and will contact the other parent directly if their consent has not already been provided as part of the application. In the US, when only one parent appears in person to apply for a passport for a child under 16, the absent parent typically needs to provide notarized consent using Form DS-3053, or the applying parent must provide evidence of sole legal custody or another qualifying exception.",
      ],
    },
    {
      h2: "Establishing parental responsibility before consenting",
      body: [
        "Before a non-applying parent signs this form, it is worth confirming what parental responsibility actually means in their situation, since it is not automatic for every parent in every jurisdiction. In the UK, a child's mother automatically has parental responsibility, and a father generally has it if he was married to the mother at the time of birth or is named on the birth certificate after a certain date; unmarried fathers not on the birth certificate may need a parental responsibility agreement or court order. A step-parent or guardian typically needs a specific legal basis, such as a court order, adoption, or guardianship arrangement, which is why the form includes a field to record that basis rather than assuming a family relationship alone is sufficient.",
        "Getting this wrong matters because signing as though you hold parental responsibility when you do not does not create it retroactively, and a passport authority may still query or reject an application if the legal basis is unclear or disputed.",
      ],
    },
    {
      h2: "What the consent actually authorises",
      body: [
        "By signing, the non-applying parent is agreeing that the specific application described can proceed — not giving blanket agreement to all future travel or all future passport renewals. It's worth being explicit on the form about what is being consented to (this particular application, for this particular child) so there is no ambiguity later about whether consent extended to, say, a later renewal or a different type of passport.",
        "The consenting parent should also understand that a passport, once issued, is a general travel document — it does not itself authorise any specific trip, and separate travel consent (of the kind covered on our other travel consent pages) may still be expected by airlines, border officials or the other parent for any actual journey the child later takes.",
      ],
    },
    {
      h2: "If a parent does not consent",
      body: [
        "A parent who does not want a passport issued should not simply refuse to sign and assume that stops the process; the applying parent may in some circumstances be able to proceed by other means, such as demonstrating sole legal custody, obtaining a court order, or in limited cases showing that consent could not reasonably be obtained. A parent with genuine concerns — for instance, fear of international abduction, an active custody dispute, or a court order restricting the child's travel — should contact the relevant passport authority directly and in writing to register that objection, rather than relying on an unsigned form alone to prevent the passport being issued.",
        "In the UK, this generally means contacting HM Passport Office directly; in the US, it can involve requesting entry into the Children's Passport Issuance Alert Program, which flags a child's name so both parents are notified if a passport application is filed. These are separate legal mechanisms from this consent form and should be pursued in parallel with, not instead of, any relevant court proceedings.",
      ],
    },
    {
      h2: "Notarization and witnessing requirements",
      body: [
        "Requirements for how this consent must be given vary by country and sometimes by individual passport office. US Form DS-3053 typically must be notarized, meaning the non-applying parent's signature needs to be witnessed and certified by a notary public rather than simply signed and posted. UK applications more commonly accept a signed consent form or a phone/written confirmation directly to HM Passport Office, without a formal notarization step in most cases, though requirements can change, so it's worth checking the current guidance on the relevant government website before relying on any downloaded template, including this one, as a final authority.",
      ],
    },
    {
      h2: "How this differs from travel consent letters",
      body: [
        "It is easy to conflate passport consent with travel consent, but they solve different problems at different times. Passport consent authorises the document itself to be issued, generally once, well before any specific trip is planned. A travel consent letter — such as our general child travel consent form or minor travel consent form — authorises a specific journey on specific dates, and is typically produced fresh for each trip. A signed passport consent form is not a substitute for a travel letter, and vice versa; families travelling internationally with a child should expect to need both at different stages.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do both parents always need to consent to a child's passport application?",
      a: "In most cases, yes — anyone with parental responsibility typically needs to consent, regardless of whether the parents are together, separated, or one parent rarely sees the child. Exceptions exist where a parent has sole legal custody, is deceased, or cannot reasonably be located, but these usually need to be evidenced separately.",
    },
    {
      q: "What is Form DS-3053 and when is it needed?",
      a: "DS-3053 is a US State Department form used when only one parent or guardian appears in person to apply for a passport for a child under 16. The non-applying parent completes and typically notarizes this form to provide their consent, unless the applying parent can show sole custody or another qualifying exception applies.",
    },
    {
      q: "Does HM Passport Office require a notarized consent form like the US does?",
      a: "Not typically. UK applications generally rely on a signed consent from everyone with parental responsibility, or direct confirmation to HM Passport Office, rather than a formal notarization requirement in most standard cases. Always check current HMPO guidance, since requirements can change and can vary for complex cases.",
    },
    {
      q: "What if I don't want my child's other parent to get a passport for them?",
      a: "Contact the relevant passport authority directly and in writing to register your objection rather than relying only on withholding your signature, since in some circumstances an application can still proceed without your consent. If there is a genuine risk concern, consider raising it with a family court and asking about programs like the Children's Passport Issuance Alert Program in the US.",
    },
    {
      q: "Does signing this consent form let the other parent take our child abroad whenever they like?",
      a: "No. This form only consents to the passport being issued. Actual international travel typically still requires separate agreement between parents, particularly where there is a custody arrangement, and a travel consent letter is the more relevant document for authorising a specific trip.",
    },
    {
      q: "Can a step-parent or guardian sign this consent form?",
      a: "Only if they hold parental responsibility or equivalent legal authority for the child, such as through a guardianship order or adoption. A step-parent without a specific legal basis generally cannot provide this consent, and passport authorities may reject an application relying on their signature alone.",
    },
  ],
};
