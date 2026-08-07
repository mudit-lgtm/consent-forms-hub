import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Journalism Interview Consent Form",
  subtitle: "Press and publication rights record for on-the-record and background interviews",
  fileStem: "journalism-interview-consent-form",
  blocks: [
    { t: "h", text: "Interview details" },
    { t: "field", label: "Publication or outlet name" },
    { t: "field", label: "Journalist name and byline" },
    { t: "field", label: "Contact email / telephone" },
    { t: "field", label: "Date and location of interview" },
    { t: "field", label: "Working headline or subject of the piece" },

    { t: "h", text: "Basis of the conversation" },
    {
      t: "p",
      text: "Journalistic convention distinguishes several bases for a conversation. Tick the one agreed for this interview. Where the basis changes during the conversation, both parties should note the point at which it changed.",
    },
    { t: "check", text: "On the record: I may be quoted and named without restriction." },
    { t: "check", text: "On background: content may be used but I will not be named or directly quoted." },
    { t: "check", text: "Off the record: this material is for the journalist's understanding only and will not be published in any form." },
    { t: "check", text: "Deep background: the information may inform the piece but must not be attributed to any source, named or unnamed." },
    { t: "field", label: "Agreed attribution wording, if applicable (e.g. \"a source close to the board\")" },

    { t: "h", text: "Quotation and editing" },
    { t: "check", text: "I agree that my direct quotes may be used in the published piece as spoken or lightly edited for clarity." },
    { t: "check", text: "I understand there is no right of copy approval and I will not see the piece before publication." },
    { t: "check", text: "I understand quotes may be trimmed for length but not altered in meaning." },
    { t: "check", text: "I request the outlet consider an embargo on publication until the date/time stated below." },
    { t: "field", label: "Requested embargo date and time, if any" },

    { t: "h", text: "Source protection and corrections" },
    { t: "check", text: "I understand the outlet's policy on protecting confidential sources, summarised below." },
    { t: "field", label: "Summary of source protection policy" },
    { t: "check", text: "I understand that factual errors can be raised for correction after publication under the outlet's corrections policy." },
    { t: "field", label: "Corrections policy contact / process" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Interviewee signature" },
    { t: "field", label: "Interviewee name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Journalist signature" },
    { t: "field", label: "Journalist name (printed)" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/journalism-interview-consent-form/",
  crumb: "Journalism interview consent forms",
  siloId: "interview",
  h1: "Journalism Interview Consent Form: Free Template and Guide",
  metaTitle: "Journalism Interview Consent Form | ConsentForms.xyz",
  metaDescription:
    "Free journalism interview consent form covering on-the-record, background and off-the-record terms, attribution, quote approval and corrections.",
  primaryKeyword: "journalism interview consent form",
  imageAlt: "Journalism interview consent form covering on-the-record and off-the-record terms",
  hreflang: true,
  lede: [
    "A journalism interview consent form is not primarily about permission to record — it is about which words can be published, how they can be attributed, and what happens if the interviewee later disputes a quote. Newsrooms rarely use a form at all for routine reporting, but for sensitive stories, freelance arrangements or first-time interviewees, a short written record of the agreed terms avoids the most common disputes in press coverage.",
    "This page covers the terms specific to publication rights: the different bases a conversation can be conducted on, attribution wording, the absence of copy approval, embargoes, source protection and corrections. It does not cover recording consent generally or broadcast production matters — see the general interview consent form and the media consent form for those.",
  ],
  templates: [template],
  sections: [
    {
      h2: "On the record, background and off the record in a journalism interview consent form",
      body: [
        "These four terms are used loosely in everyday speech but mean specific things in journalism. Confusion between them is the single biggest source of complaints after publication. Always agree the basis before the conversation starts.",
        "A standard [interview consent form](/interview-consent-form/) might focus on recording, but in journalism, the status of information is paramount. If you are also producing audio, you might need a [podcast interview consent form](/podcast-interview-consent-form/) to cover distribution rights effectively.",
      ],
      list: [
        "On the record: everything said can be published and attributed to the speaker by name.",
        "On background: the information can be used, but the source cannot be named — often called \"a person familiar with the matter\".",
        "Off the record: material is for the journalist's understanding only and must not appear in the piece.",
        "Deep background: the journalist may use information to guide reporting but cannot attribute it to any source.",
      ],
      after: [
        "These terms carry different meanings across outlets. Write the agreed definition on the form itself. Do not assume both parties share the same understanding of journalistic jargon.",
      ],
    },
    {
      h2: "Attribution and how names appear in print",
      body: [
        "Attribution is not all-or-nothing. An interviewee might agree to be named but ask to omit their job title. They might prefer a partial identifier like \"a former employee\" instead.",
        "Record the exact wording that will be used. A journalist working weeks later may render it differently from what was agreed. If your story involves international movement, you might also look at [travel consent forms](/travel-consent-forms/) for related documentation needs.",
        "If the interview covers a sensitive personal matter, get attribution wording in writing. Even for on-the-record talks, this removes any ambiguity about how identifying the description will be in the final piece.",
      ],
    },
    {
      h2: "The right to quote and the absence of copy approval",
      body: [
        "Reputable outlets do not offer interviewees the right to review stories before publication. A consent form should say this plainly. This prevents the interviewee from assuming they have editorial control.",
        "You can offer a commitment that direct quotes will not be altered in meaning. They might be trimmed for length or tidied for readability. This is different from the extensive releases used for a [media interview consent form](/journalism-interview-consent-form/) where b-roll is involved.",
        "Some journalists offer to read back quoted material for accuracy checking only. This does not extend to the surrounding article. Say so explicitly and distinguish it clearly from copy approval on your form.",
      ],
    },
    {
      h2: "Source protection",
      body: [
        "Interviewees trust journalists to protect their identity on background or off the record. This sometimes happens under legal pressure. Include a written note of the outlet's source protection commitments.",
        "Detail whether notes are anonymised and how contact details are stored. State if the outlet would resist a court order to disclose a source. This gives the interviewee a realistic picture of the risks.",
      ],
    },
    {
      h2: "Embargoes and publication timing",
      body: [
        "An embargo is an agreement that information will not be published before a stated time. It is common for announcements or reports. It only works if both sides agree it explicitly in writing.",
        "Include the exact date and time zone. A consent form is a convenient place to record this agreement. This is especially useful for interviews tied to product launches or court judgments. For filmed content, see the [video interview consent form](/video-interview-consent-form/) for visual embargo details.",
      ],
    },
    {
      h2: "Corrections after publication",
      body: [
        "Once a piece is published, the interviewee's recourse for a factual error is the outlet's corrections process. They cannot simply request to alter a quote they later regret giving. Stating the process on the form sets realistic expectations.",
        "Explain who to contact and what counts as a factual correction. Distinguish this from a disagreement with editorial framing. This reduces post-publication friction and legal threats from sources.",
      ],
    },
    {
      h2: "When freelancers and student journalists should use a written form",
      body: [
        "Staff reporters often rely on verbal agreement and house style. They are backed by an editorial team and legal department. Freelancers and independent podcasters do not have that corporate backing.",
        "A written form protects them as much as the interviewee. It creates a clear record of what was agreed if a dispute arises later. It is a vital tool for anyone working without a large legal team behind them.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do newspapers normally use a written consent form for interviews?",
      a: "Not routinely. Most proceed on verbal agreement. Forms are used for sensitive stories, minors, or when freelancers are involved.",
    },
    {
      q: "Can an interviewee change from on the record to off the record partway through?",
      a: "Only if the journalist agrees. Convention says the basis must be agreed before the remarks are made, not retroactively.",
    },
    {
      q: "Is a quote as recorded always accurate to what was published?",
      a: "Outlets trim quotes for length and remove filler words. This is standard practice, provided the meaning and context remain the same.",
    },
    {
      q: "What does \"deep background\" actually restrict that background does not?",
      a: "Deep background prevents even anonymous attribution. The information informs the journalist's understanding but never appears as a sourced claim.",
    },
    {
      q: "Can I request an embargo after the interview has already happened?",
      a: "You can ask, but the outlet is not obliged to agree. Embargoes work when both sides commit to them in advance of the talk.",
    },
    {
      q: "Does source protection mean the journalist will never reveal my identity?",
      a: "It means they will take steps to keep you confidential, including resisting disclosure. It is not an absolute guarantee against court orders.",
    },
  ],
};
