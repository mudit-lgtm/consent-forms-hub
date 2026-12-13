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
  primaryKeyword: "us passport consent form",
  imageAlt: "US passport consent form signed by a non-applying parent for a child's passport application",
  hreflang: true,
  h1: "US Passport Consent Form for a Minor: Non-Applying Parent Consent",
  metaTitle: "US Passport Consent Form for a Minor | ConsentForms.xyz",
  metaDescription:
    "A us passport consent form for the non-applying parent in a child's passport application, covering DS-3053, UK HMPO, Canadian and Australian rules.",
  lede: [
    "Applying for a child's first passport, or renewing one, usually requires the consent of everyone who holds parental responsibility, not just the parent filling in the application, and a us passport consent form is the document that captures that second signature. This catches many parents by surprise: the parent doing the paperwork assumes their own signature is enough, only to find the passport authority also wants confirmation from the other parent, even where that parent has no plans to travel with the child at all.",
    "This page is about that second signature — a child passport identity and consent form completed by a non-applying parent or guardian. It covers what UK HMPO applications and US DS-3053-style consent typically require, how parental responsibility is established, and what to do if a parent wants to object rather than consent.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Why a us passport consent form needs both parents' agreement",
      body: [
        "A passport gives a child the practical means to travel internationally, potentially without one parent's knowledge. Authorities guard against this by requiring [travel consent forms](/travel-consent-forms/) from both parents before issuing a document.",
        "This requirement exists independently of the parents' relationship status; it is about legal parental responsibility. In the UK, HM Passport Office requires consent before issuing or renewing a child's passport and may contact the other parent directly if consent isn't provided.",
        "In the US, an absent parent typically provides a notarized us passport parent consent form using Form DS-3053, unless the applying parent shows evidence of sole legal custody. This follows the same rigorous standards as [medical consent forms](/medical-consent-forms/) for minors.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada and Australia: passport consent compared",
      body: [
        "Passport rules are set nationally, so the exact form and process differ even though the underlying goal — confirming both parents agree — is shared across all four countries.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "US Department of State rules generally require both parents to appear or provide notarized consent; the absent parent completes Form DS-3053, a notarized us passport consent form, when they cannot attend in person.",
            "Sole legal custody, a death certificate, or a court order can substitute for the second parent's consent, but the applying parent must supply documentary evidence at the time of application.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "HM Passport Office asks the applying parent to declare that everyone with parental responsibility agrees, and may write to the other parent for confirmation rather than requiring a standalone notarized form.",
            "Where parents disagree, HMPO can refer the case to the family courts rather than issuing the passport on a disputed application.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Canadian passport applications for a child under 16 generally require both parents' or guardians' signatures, or a statutory declaration explaining why one signature is unavailable.",
            "Passport Canada may request supporting court documents where custody is contested, similar to the evidence expected in a US DS-3053 case.",
          ],
        },
        {
          h3: "Australia and New Zealand",
          body: [
            "The Australian Passport Office requires consent from everyone with parental responsibility for a child's passport, with a specific process for cases where the other parent cannot be located or refuses consent.",
            "New Zealand's passport authority applies a comparable dual-consent rule, so families splitting time between Australia and New Zealand should expect similar paperwork in both countries.",
          ],
        },
      ],
    },
    {
      h2: "Establishing parental responsibility",
      body: [
        "Before signing, confirm what parental responsibility means in your jurisdiction, since it is not automatic for every parent. In the UK, a mother automatically has it; a father generally has it if married to the mother at birth.",
        "Fathers named on the birth certificate after a certain date also have it. Step-parents or guardians need a specific legal basis, such as a court order or adoption, and the consent template includes fields to record this basis clearly.",
        "Getting this wrong matters, since signing without holding legal responsibility does not create it retroactively. A passport authority may reject an application if the legal basis is disputed, much like a [medical consent form for a minor](/medical-consent-forms/medical-consent-form-for-minor/) where authority must be verified.",
      ],
    },
    {
      h2: "What the consent actually authorises",
      body: [
        "By signing, the parent agrees that a specific application can proceed. It is not a blanket agreement to all future travel, so be explicit on the form about what is being consented to for this particular child.",
        "The parent should understand that a passport is a general travel document and does not authorise any specific trip by itself. Separate [child travel consent form](/travel-consent-forms/child-travel-consent-form/) documentation may still be expected by border officials for any actual journey.",
      ],
    },
    {
      h2: "If a parent does not consent",
      body: [
        "A parent who refuses consent should not just withhold their signature. The applying parent may still proceed if they have sole custody, so a parent with genuine concerns should contact the passport authority directly in writing.",
        "This applies to fears of international abduction or active custody disputes. In the US, parents can request entry into the Children's Passport Issuance Alert Program, which flags a child's name if an application is filed — a legal mechanism separate from the [travel consent letter](/travel-consent-forms/child-travel-consent-form/) process.",
      ],
    },
    {
      h2: "Notarization and witnessing requirements",
      body: [
        "Requirements vary by country and individual passport office. US Form DS-3053 must be notarized, meaning the signature is witnessed and certified by a notary public. UK applications commonly accept written confirmation to HM Passport Office instead.",
        "Always check current government guidance before relying on a travel consent forms template, since requirements for complex cases can vary significantly and written proof is almost always better than verbal agreement.",
      ],
    },
    {
      h2: "Passport consent versus travel consent",
      body: [
        "It is easy to conflate these, but they solve different problems. Passport consent authorises the document itself; a [child travel consent form](/travel-consent-forms/child-travel-consent-form/) authorises a specific journey on specific dates and is produced fresh for each trip.",
        "A signed passport form is not a substitute for a travel letter. Families travelling internationally with a child should expect to need both at different stages, ensuring compliance with passport issuance and border control requirements alike.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do both parents always need to consent to a passport application?",
      a: "In most cases, yes. Anyone with parental responsibility typically needs to consent. Exceptions exist for sole legal custody or when a parent cannot be located, but these require separate evidence.",
    },
    {
      q: "What is Form DS-3053 and when is it needed?",
      a: "DS-3053 is a US form for when only one parent appears in person for a minor's passport. The absent parent must notarize this form to provide their consent for the application.",
    },
    {
      q: "Does HM Passport Office require a notarized consent form?",
      a: "Not typically. UK applications usually rely on signed consent or direct confirmation to HMPO. Check current guidance as informed consent requirements can change.",
    },
    {
      q: "What if I don't want my child's other parent to get a passport?",
      a: "Contact the passport authority in writing to register your objection. Withholding a signature may not be enough if the other parent has sole custody. Legal mechanisms like CPAP can also help.",
    },
    {
      q: "Does signing this let the other parent take our child abroad whenever they like?",
      a: "No. This only consents to the document being issued. International travel typically requires separate agreement or a child travel consent form for each specific trip.",
    },
    {
      q: "Can a step-parent or guardian sign this consent form?",
      a: "Only if they hold legal parental responsibility, such as through a guardianship order. A step-parent without this legal basis cannot provide the required passport consent.",
    },
  ],
};
