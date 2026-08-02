import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "NHS Consent Form 2",
  subtitle: "Parental agreement to investigation or treatment for a child or young person",
  fileStem: "nhs-consent-form-2",
  blocks: [
    { t: "h", text: "Child or young person's details" },
    { t: "field", label: "Child's full name" },
    { t: "field", label: "Date of birth" },
    { t: "field", label: "NHS number" },
    { t: "field", label: "Hospital / trust and department" },
    { t: "field", label: "Date" },

    { t: "h", text: "Person with parental responsibility" },
    { t: "field", label: "Full name" },
    { t: "field", label: "Relationship to the child" },
    { t: "check", text: "I confirm I hold parental responsibility for this child." },
    { t: "field", label: "Contact telephone number" },

    { t: "h", text: "Proposed procedure" },
    { t: "field", label: "Name of proposed procedure or course of treatment (no abbreviations)" },
    { t: "field", label: "Site or side of the body, where relevant" },
    { t: "field", label: "Type of anaesthesia or sedation proposed" },
    { t: "field", label: "Responsible health professional (name and job title)" },

    { t: "h", text: "Statement of health professional" },
    { t: "check", text: "I have explained the procedure and its intended benefits to the child and to the person with parental responsibility." },
    { t: "check", text: "I have explained the serious or frequently occurring risks." },
    { t: "check", text: "I have explained the alternatives, including no treatment." },
    { t: "field", label: "Risks discussed" },
    { t: "field", label: "Extra procedures agreed to if they become necessary" },
    { t: "field", label: "Patient information leaflet given (title and version)" },

    { t: "h", text: "Statement of the child or young person (where able)" },
    { t: "check", text: "The procedure has been explained to me in a way I understand and I agree to it." },
    { t: "sig", label: "Child or young person's signature (if they wish to sign)" },

    { t: "h", text: "Statement of person with parental responsibility" },
    { t: "check", text: "I agree to the procedure or course of treatment described on this form." },
    { t: "check", text: "I understand that no guarantee has been given about who will carry out the procedure." },
    { t: "check", text: "I understand I can withdraw consent at any time before the procedure begins." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Signature of person with parental responsibility" },
    { t: "field", label: "Printed name" },
    { t: "sig", label: "Health professional signature" },
    { t: "field", label: "Health professional printed name and job title" },
    { t: "field", label: "Date signed" },
  ],
};

export const content: PageContent = {
  path: "/nhs-consent-forms/nhs-consent-form-2/",
  crumb: "NHS consent form 2",
  siloId: "nhs",
  h1: "NHS Consent Form 2: Parental Agreement for a Child",
  metaTitle: "NHS Consent Form 2 Template — Child Consent (PDF & Word)",
  metaDescription:
    "Free NHS consent form 2 template in PDF and Word: parental agreement to investigation or treatment for a child, covering parental responsibility and Gillick competence.",
  primaryKeyword: "NHS consent form 2",
  imageAlt: "NHS consent form 2 template for parental agreement to a child's investigation or treatment",
  hreflang: true,
  templates: [template],
  lede: [
    "NHS consent form 2 is the parental agreement to investigation or treatment for a child or young person who cannot consent for themselves. A person with parental responsibility signs it, and the child signs too wherever they are able and willing.",
    "Download the NHS consent form 2 template in PDF or Word below, or complete it online. For an adult consenting on their own behalf, use [NHS consent form 1](/nhs-consent-forms/nhs-consent-form-1/) from the same [NHS consent forms](/nhs-consent-forms/) set.",
  ],
  sections: [
    {
      h2: "Who can sign NHS consent form 2",
      body: [
        "Only a person with parental responsibility can sign a child consent form. Being a relative, a step-parent or the adult who brought the child to hospital is not enough on its own.",
      ],
      list: [
        "The child's mother, automatically",
        "The father, if married to the mother at birth or named on the birth certificate after December 2003",
        "A legal guardian, special guardian or adoptive parent",
        "A local authority holding a care order, or a person named in a child arrangements order",
      ],
      after: [
        "Record who signed and their relationship to the child. This mirrors the evidence expected on a [child travel consent form](/travel-consent-forms/child-travel-consent-form/) when authority to act is questioned.",
      ],
    },
    {
      h2: "Gillick competence and when form 2 is not needed",
      body: [
        "A child under 16 who understands the proposed treatment fully, and can weigh up the decision, may be Gillick competent. If so, they consent themselves and form 1 is used instead.",
        "Competence is judged for the specific decision at hand, not awarded permanently. A young person may be competent to agree to a vaccination yet not to complex surgery.",
      ],
    },
    {
      h2: "Involving the child in the decision",
      body: [
        "Form 2 includes space for the child's own agreement. Even where they cannot legally consent, children should be told what will happen in language they understand.",
        "Recording the child's assent shows that their views were taken seriously. Where a child objects strongly, the disagreement should be documented and discussed before proceeding.",
      ],
    },
    {
      h2: "Disagreement between parents",
      body: [
        "Consent from one person with parental responsibility is normally sufficient. For a small group of decisions, courts expect agreement between everyone holding responsibility.",
      ],
      list: [
        "Non-therapeutic circumcision",
        "Immunisation where one parent objects",
        "Contested decisions about withdrawing life-sustaining treatment",
      ],
      after: [
        "Where parents cannot agree on such a decision, treatment should be deferred, unless it is an emergency, until legal advice or a court ruling is obtained.",
      ],
    },
    {
      h2: "Child consent across tier-1 countries",
      body: [
        "The parental agreement principle is consistent internationally, but the paperwork and age thresholds vary by jurisdiction.",
      ],
      subs: [
        {
          h3: "United Kingdom",
          body: [
            "NHS trusts use form 2 with the Children Act 1989 defining parental responsibility, and Gillick competence allowing capable under-16s to consent themselves.",
          ],
        },
        {
          h3: "United States",
          body: [
            "Parents or legal guardians sign facility consent documents, with state mature-minor statutes covering areas such as reproductive and mental health care.",
          ],
        },
        {
          h3: "Canada, Australia and New Zealand",
          body: [
            "Canadian provinces apply a capacity-based mature-minor standard, Australia follows Marion's Case, and New Zealand allows those aged 16 and over to consent to most treatment themselves.",
          ],
        },
      ],
    },
    {
      h2: "Emergencies and unaccompanied children",
      body: [
        "If a child needs urgent treatment and no one with parental responsibility is contactable, clinicians may act in the child's best interests without a signed form. Document the attempts made to reach a parent.",
        "For planned care where a grandparent or carer attends, ask the parent to provide written authorisation in advance. A [medical consent form for a minor](/medical-consent-forms/general-medical-consent-form/) can cover routine care while a parent is away.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is NHS consent form 2 used for?",
      a: "It records agreement from a person with parental responsibility to an investigation or treatment for a child or young person who is not consenting for themselves.",
    },
    {
      q: "Can a grandparent sign NHS consent form 2?",
      a: "Only if they hold parental responsibility through a guardianship or court order. Otherwise a parent must sign, or provide written authorisation in advance.",
    },
    {
      q: "Does the child have to sign the form as well?",
      a: "No, but the form includes space for them to sign. Involving the child is good practice and shows their views were considered even where consent is parental.",
    },
    {
      q: "Can a parent overrule a Gillick-competent child's refusal?",
      a: "This area is legally contested. In practice, courts are increasingly reluctant to override a competent young person, and legal advice should be sought before proceeding.",
    },
    {
      q: "Do both parents need to sign?",
      a: "Usually one signature is enough. Certain decisions, such as non-therapeutic circumcision or contested immunisation, require agreement from everyone with parental responsibility.",
    },
    {
      q: "What happens if a parent cannot be reached in an emergency?",
      a: "Clinicians can treat the child in their best interests without a signed form. The efforts made to contact a parent should be recorded in the clinical notes.",
    },
  ],
};
