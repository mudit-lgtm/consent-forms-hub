import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Model Release Form",
  subtitle: "Commercial licensing release for stock photography and paid photo shoots",
  fileStem: "model-release-form",
  blocks: [
    { t: "h", text: "Model details" },
    { t: "field", label: "Full legal name" },
    { t: "field", label: "Date of birth (if minor)" },
    { t: "field", label: "Address" },
    { t: "field", label: "Phone number and email" },
    { t: "field", label: "Agency name, if represented" },

    { t: "h", text: "Shoot details" },
    { t: "field", label: "Date and location of shoot" },
    { t: "field", label: "Photographer or studio name" },
    { t: "field", label: "Description of images produced" },

    { t: "h", text: "Licensing and usage rights" },
    { t: "check", text: "Editorial use" },
    { t: "check", text: "Commercial advertising use" },
    { t: "check", text: "Stock photography licensing to third-party buyers" },
    { t: "check", text: "Exclusive use by a single buyer" },
    { t: "check", text: "Non-exclusive use, licensable to multiple buyers" },
    { t: "field", label: "Geographic scope of licensing" },
    { t: "field", label: "Duration of licensing rights" },

    { t: "h", text: "Compensation" },
    { t: "field", label: "Fee agreed (flat fee, day rate, or royalty)" },
    { t: "field", label: "Payment terms and due date" },
    { t: "check", text: "Model has received or will receive copies of final images" },

    { t: "h", text: "Consent and release statement" },
    { t: "check", text: "I grant the photographer and their licensees the right to use, reproduce and license the images as described above." },
    { t: "check", text: "I understand images may be edited, retouched or combined with other elements." },
    { t: "check", text: "I release the photographer, studio and licensees from claims arising from lawful use of the images." },
    { t: "check", text: "I confirm I am over 18, or a parent/guardian is signing on my behalf." },

    { t: "h", text: "Parent or guardian (if model is a minor)" },
    { t: "field", label: "Parent/guardian full name" },
    { t: "field", label: "Relationship to model" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Model or parent/guardian signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Photographer/studio representative signature" },
    { t: "field", label: "Witness signature (recommended for commercial licensing)" },
  ],
};

export const content: PageContent = {
  path: "/photo-release-forms/model-release-form/",
  crumb: "Model release form",
  siloId: "photo",
  primaryKeyword: "model release form",
  imageAlt: "Model release form signed for a commercial photo shoot and stock licensing agreement",
  hreflang: true,
  h1: "Model Release Form: Free Template for Commercial and Stock Photography",
  metaTitle: "Model Release Form Template (Free) | ConsentForms.xyz",
  metaDescription:
    "A free model release form for commercial photo shoots and stock photography, covering compensation, licensing scope and exclusivity, with a fill-online option.",
  lede: [
    "A model release form is a signed agreement used when a photograph will be licensed commercially, most often for stock photography, advertising or a paid brand shoot, and it sets out compensation and licensing terms in more detail than a general photo release form. Because stock images can be resold repeatedly to buyers the model never meets, the release needs to specify exactly what future licensing looks like.",
    "This page covers how a model release form differs from a basic image consent form, what compensation and exclusivity terms to include, and how commercial licensing releases should be handled for both adult and minor models.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "Why commercial photography needs a stronger release",
      body: [
        "Stock photography and paid brand shoots differ from a casual event photo because the resulting image may be licensed to multiple buyers over years, each using it for a different advertisement or campaign.",
        "A model release form protects the model by specifying compensation up front and protects the photographer or agency by confirming the model agreed to broad commercial licensing rather than a single one-off use.",
        "Without this, a picture consent form intended for a single event could be challenged if the same image later appears in an unrelated national advertising campaign.",
      ],
    },
    {
      h2: "Copyright release for photographs and authorization wording",
      body: [
        "People searching for a copyright release form for photographs may be looking for a model release, a copyright assignment, or permission to use a particular image. Those are different rights: this model release focuses on the person's likeness and commercial use, while copyright usually belongs to the photographer unless it is assigned separately.",
        "A photo authorization release form should identify the images, the authorised uses, the licence period, and the parties receiving rights. For a simple publication permission rather than stock or advertising licensing, the general [photo release form](/photo-release-forms/photo-release-form/) is usually a better fit.",
      ],
    },
    {
      h2: "Exclusive versus non-exclusive licensing",
      body: [
        "A model release form should state whether the images are licensed exclusively to one buyer, meaning no one else can use them, or non-exclusively, meaning the photographer can resell the same photo release form to multiple stock buyers.",
      ],
      list: [
        "Exclusive use for a single advertiser or campaign, often at a higher fee",
        "Non-exclusive stock licensing to multiple buyers over time",
        "Editorial-only use, excluding commercial advertising",
        "Time-limited licensing tied to a specific campaign window",
        "Geographic restrictions, such as national versus worldwide distribution",
      ],
    },
    {
      h2: "Compensation for commercial modelling",
      body: [
        "Compensation on a model release form can take several forms: a flat day rate, a licensing fee per use, or occasionally a royalty tied to how widely the image is distributed.",
        "Whichever structure is used, payment terms should be written into the release rather than agreed verbally, since disputes over commercial photo release form compensation are far easier to resolve with a signed document.",
        "Some models negotiate free copies of final images or usage credit instead of, or alongside, a cash fee, and this should also be recorded on the form.",
      ],
    },
    {
      h2: "Editing, retouching and combined imagery",
      body: [
        "Commercial images are frequently retouched, cropped or combined with other design elements, so a model release form should confirm the model understands this before signing.",
        "This differs from a simple event photography release, where the image is usually published closer to how it was originally captured, without significant creative alteration.",
      ],
    },
    {
      h2: "Minors in commercial photography",
      body: [
        "Child modelling for commercial campaigns needs a parent or guardian's signature, and many US states additionally regulate child performer earnings and working hours, so check local rules before a paid shoot.",
        "UK, Canadian, Australian and New Zealand agencies representing child models typically require similar guardian consent alongside safeguards limiting how long a child can be photographed in a single session.",
      ],
    },
    {
      h2: "Model release forms versus general photo release forms",
      body: [
        "If your photography is a one-off event shoot without ongoing commercial resale, a general [photo release form](/photo-release-forms/photo-release-form/) is usually sufficient rather than the fuller licensing structure of a model release.",
        "Reserve a model release form for situations involving stock photography, advertising campaigns, or any scenario where the image might be sold or licensed to parties the model has not met.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the difference between a model release form and a photo release form?",
      a: "A model release form covers commercial licensing, compensation and exclusivity for stock or advertising photography. A photo release form is a broader, simpler document for general usage rights.",
    },
    {
      q: "Does a model need to be paid to sign a model release form?",
      a: "Not necessarily, but compensation, if any, should be stated clearly on the form, including whether payment is a flat fee, a day rate, or free copies of the final images.",
    },
    {
      q: "What does exclusive versus non-exclusive licensing mean?",
      a: "Exclusive licensing means only one buyer can use the image. Non-exclusive licensing allows the photographer to resell the same photo to multiple stock or commercial buyers.",
    },
    {
      q: "Can commercial images be retouched after a model signs the release?",
      a: "Usually yes, if the model release form states that editing, retouching or combining images with other design elements is permitted as part of commercial production.",
    },
    {
      q: "Do child models need a different release form?",
      a: "Yes. A parent or guardian must sign, and some jurisdictions add rules on child performer earnings and working hours for commercial shoots.",
    },
    {
      q: "How long does a model release form typically last?",
      a: "It depends on the agreement. Some are time-limited to a single campaign, while stock photography licences are often open-ended unless a specific expiry date is written in.",
    },
    {
      q: "Is a witness signature needed on a model release form?",
      a: "Not always legally required, but recommended for higher-value commercial licensing deals to add an extra layer of verification to the signed agreement.",
    },
    {
      q: "Is a copyright release form for photographs the same as a model release?",
      a: "No. A model release gives permission to use a person's likeness. Copyright ownership and assignment concern the photographer's rights in the image itself, so a separate copyright agreement may be needed.",
    },
    {
      q: "What should a photo authorization release form cover?",
      a: "It should identify the model and images, state whether use is editorial or commercial, describe the licence scope and duration, record compensation, and address editing, resale, and any restrictions the parties agree.",
    },
  ],
};
