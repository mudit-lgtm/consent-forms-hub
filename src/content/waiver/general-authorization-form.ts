import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "General Authorization Form",
  subtitle: "Permission for a named person or organisation to act on your behalf",
  fileStem: "general-authorization-form",
  blocks: [
    { t: "h", text: "Authorizing party" },
    { t: "field", label: "Full name" },
    { t: "field", label: "Address" },
    { t: "field", label: "Phone number and email" },

    { t: "h", text: "Authorized party" },
    { t: "field", label: "Name of person or organisation being authorised" },
    { t: "field", label: "Relationship to the authorizing party" },
    { t: "field", label: "Contact details" },

    { t: "h", text: "Scope of authorization" },
    { t: "field", label: "Specific action(s) the authorized party may take" },
    { t: "check", text: "This authorization is limited to the specific action(s) described above." },
    { t: "check", text: "This authorization does not grant power of attorney or ongoing legal authority." },

    { t: "h", text: "Duration" },
    { t: "field", label: "Start date" },
    { t: "field", label: "End date or expiry condition" },
    { t: "check", text: "I understand this authorization can be revoked in writing at any time before it expires." },

    { t: "h", text: "Acknowledgement" },
    { t: "check", text: "I have read and understood the scope of this authorization." },
    { t: "check", text: "I am signing this form voluntarily and have the authority to grant this permission." },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Authorizing party signature" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Witness signature (if required)" },
    { t: "field", label: "Printed name" },
  ],
};

export const content: PageContent = {
  path: "/waiver-forms/general-authorization-form/",
  crumb: "General authorization form",
  siloId: "waiver",
  primaryKeyword: "general authorization form",
  imageAlt: "General authorization form granting limited permission to a named person",
  hreflang: true,
  h1: "General Authorization Form: A Free, Adaptable Permission Template",
  metaTitle: "General Authorization Form Template (Free) | ConsentForms.xyz",
  metaDescription:
    "A free general authorization form granting a named person or organisation limited permission to act on your behalf, adaptable for US, UK, Canadian and Australian use.",
  lede: [
    "A general authorization form grants a named person or organisation limited permission to take a specific action on someone else's behalf, such as collecting a document, picking up a child from an event, or accessing a particular record. It is not a liability release and it does not transfer broad legal authority.",
    "This page explains how a general authorization form differs from a [general waiver form](/waiver-forms/general-waiver-form/), what belongs in the scope and duration sections, and how organisers and individuals should word one for use in the United States, United Kingdom, Canada, Australia and New Zealand.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "What a general authorization form actually does",
      body: [
        "A general authorization form is a permission instrument, not a liability release. It tells a third party, in writing, that a named person or organisation is allowed to carry out a specific, limited action on the authorizing party's behalf.",
        "This differs from the [general waiver form](/waiver-forms/general-waiver-form/), which releases an organiser from liability for participation risk. An authorization form does not address risk at all; it simply grants permission for a defined act.",
      ],
    },
    {
      h2: "Common uses for a general authorization form",
      body: [
        "Individuals and organisations reach for a general authorization form whenever they need to document that someone else has been given permission to act for them in a limited, specific way.",
      ],
      list: [
        "Authorising a relative or colleague to collect documents or belongings",
        "Allowing a named adult to pick up a child from a club, class or event",
        "Granting a third party temporary access to a specific record or account",
        "Permitting a representative to sign or submit paperwork on someone's behalf",
        "Authorising a business to release limited information to a named requester",
      ],
    },
    {
      h2: "Keeping the scope narrow and specific",
      body: [
        "The most important section of a general authorization form describes exactly what the authorized party may do. Vague scope wording is the most common weakness, since it invites the authorized party to act beyond what was actually intended.",
        "State the specific action, not a general category. 'Authorized to collect my child from swim practice on 14 June' is enforceable and clear; 'authorized to act on my behalf' is not.",
      ],
    },
    {
      h2: "Duration and revocation",
      body: [
        "A general authorization form should always state a start date and either an end date or a clear expiry condition, such as completion of the named action. Open-ended authorizations create confusion about whether permission still stands.",
        "Include a line confirming the authorizing party can revoke the permission in writing at any time before it expires, so the authorized party and any third party relying on the form understand its limits.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada and Australia",
      body: [
        "A general authorization form is a private permission document rather than a formal legal instrument, but expectations around witnessing and scope still vary by country.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "Most US organisations accept a signed general authorization form without notarisation for low-stakes actions, though banks and government agencies may require a notarised or state-specific form for higher-stakes matters.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "UK organisations generally accept a written authorization form for limited actions such as collection or document access, without requiring formal witnessing unless the receiving party's own policy demands it.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "Canadian schools, clubs and businesses commonly use a general authorization form for pickup and access permissions, with provincial privacy law shaping what information can be released under one.",
          ],
        },
        {
          h3: "Australia",
          body: [
            "Australian organisations use a general authorization form for similar low-stakes permissions, with the Privacy Act shaping how much personal information can be disclosed to an authorized third party.",
          ],
        },
      ],
    },
    {
      h2: "What a general authorization form should not be used for",
      body: [
        "This form is not a substitute for power of attorney, a will, or a formal legal delegation of decision-making authority. It should state explicitly that it does not grant ongoing legal authority beyond the specific action described.",
        "For medical decisions involving a child, use a [medical consent form for a minor](/medical-consent-forms/medical-consent-form-for-minor/) instead, since that document addresses treatment authority rather than general permission.",
      ],
    },
    {
      h2: "Pairing an authorization form with other documents",
      body: [
        "Organisers running events that involve both risk and permission, such as a school trip, often need a general authorization form alongside a [field trip waiver form](/waiver-forms/field-trip-waiver-form/) so that pickup permissions and liability release are documented separately.",
        "Keeping the two documents distinct avoids confusion if a parent wants to revoke one type of permission without affecting the other, and keeps each [waiver forms](/waiver-forms/) template focused on its own purpose.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the difference between a general authorization form and a general waiver form?",
      a: "An authorization form grants limited permission for a specific action, while a waiver form releases liability for participation risk. They serve different purposes and should not be combined.",
    },
    {
      q: "Does a general authorization form need a witness?",
      a: "Not usually, unless the organisation receiving it requires one. Higher-stakes uses, such as bank matters, may require notarisation instead.",
    },
    {
      q: "Can a general authorization form be revoked?",
      a: "Yes. It should state clearly that the authorizing party can revoke the permission in writing at any time before it expires.",
    },
    {
      q: "Is a general authorization form the same as power of attorney?",
      a: "No. It grants limited permission for a specific, defined action and should state explicitly that it does not create ongoing legal authority.",
    },
    {
      q: "Can a general authorization form be used to let someone collect a child from school?",
      a: "Yes, this is one of its most common uses, provided it names the authorized person and states the specific dates or events it applies to.",
    },
    {
      q: "How long does a general authorization form last?",
      a: "Only as long as the dates or condition stated on the form. Open-ended authorizations without an expiry are best avoided.",
    },
  ],
};
