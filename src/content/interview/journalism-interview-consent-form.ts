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
  metaTitle: "Journalism Interview Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free journalism interview consent form covering on-the-record, background and off-the-record terms, attribution, quote approval, source protection and corrections.",
  lede: [
    "A journalism interview consent form is not primarily about permission to record — it is about which words can be published, how they can be attributed, and what happens if the interviewee later disputes a quote. Newsrooms rarely use a form at all for routine reporting, but for sensitive stories, freelance arrangements or first-time interviewees, a short written record of the agreed terms avoids the most common disputes in press coverage.",
    "This page covers the terms specific to publication rights: the different bases a conversation can be conducted on, attribution wording, the absence of copy approval, embargoes, source protection and corrections. It does not cover recording consent generally or broadcast production matters — see the general interview consent form and the media consent form for those.",
  ],
  templates: [template],
  sections: [
    {
      h2: "On the record, background, off the record and deep background",
      body: [
        "These four terms are used loosely in everyday speech but mean specific things in journalism, and confusion between them is the single biggest source of complaints after publication. Agree the basis before the conversation starts, not afterwards.",
      ],
      list: [
        "On the record: everything said can be published and attributed to the speaker by name.",
        "On background: the information can be used and described, but the source cannot be named or directly quoted — often rendered as \"a person familiar with the matter\".",
        "Off the record: the material is shared purely to help the journalist understand the story and must not appear in the piece in any form, attributed or not.",
        "Deep background: similar to background but stricter — the journalist may use the information to guide further reporting but cannot attribute it to any source, even an anonymous one.",
      ],
      after: [
        "Because these terms carry different meanings across outlets and countries, write the agreed definition on the form itself rather than assuming both parties share the same understanding.",
      ],
    },
    {
      h2: "Attribution and how names appear in print",
      body: [
        "Attribution is not all-or-nothing. An interviewee might agree to be named but ask for their job title omitted, or agree to a partial identifier such as \"a former employee of the company\" rather than their name. Record the exact wording that will be used, because a journalist working from memory weeks later may render it differently from what was agreed.",
        "If the interview covers a sensitive personal matter, consider agreeing the attribution wording in writing even for an otherwise on-the-record conversation, so there is no ambiguity about how identifying the description is.",
      ],
    },
    {
      h2: "The right to quote and the absence of copy approval",
      body: [
        "Reputable outlets do not offer interviewees the right to review or approve a story before publication, and a consent form should say this plainly rather than let the interviewee assume otherwise. What can be offered, and is worth stating on the form, is a commitment that direct quotes will not be altered in meaning, even if they are trimmed for length or lightly tidied for readability.",
        "Some journalists offer to read back quoted material to the source for accuracy checking only, without extending that to the surrounding article. If that is the practice being followed, say so explicitly and distinguish it clearly from copy approval.",
      ],
    },
    {
      h2: "Source protection",
      body: [
        "Where any part of the interview is conducted on background or off the record, the interviewee is trusting the journalist and the outlet to protect their identity, sometimes under legal pressure. A written note of the outlet's source protection commitments — whether notes are anonymised, how contact details are stored, and whether the outlet would resist a court order to disclose a source — gives the interviewee a realistic picture rather than a vague assurance.",
      ],
    },
    {
      h2: "Embargoes and publication timing",
      body: [
        "An embargo is an agreement that information will not be published before a stated time, often used for announcements, reports or advance briefings. It only works if both sides agree it explicitly and in writing, including the exact date and time zone. A consent form is a convenient place to record that agreement alongside the interview itself, particularly for interviews tied to a product launch, report release or court judgment.",
      ],
    },
    {
      h2: "Corrections after publication",
      body: [
        "Once a piece is published, the interviewee's recourse for a factual error is the outlet's corrections process, not a request to alter a quote they later regret giving. Stating the corrections process on the consent form — who to contact and what counts as a factual correction versus a disagreement with editorial framing — sets realistic expectations from the outset and reduces post-publication friction.",
      ],
    },
    {
      h2: "When freelancers and student journalists should use a written form",
      body: [
        "Staff reporters at established outlets often rely on verbal agreement and house style rather than paperwork, backed by an editorial team and legal department. Freelancers, student journalists and independent podcasters carrying out journalistic interviews do not have that backing, and a written form protects them as much as the interviewee by creating a clear record of what was agreed if a dispute arises later.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do newspapers normally use a written consent form for interviews?",
      a: "Not routinely. Most on-the-record interviews proceed on a verbal agreement about attribution, backed by the outlet's own editorial standards. A written form is more common for sensitive stories, first-time interviewees, freelance journalists without an in-house legal team, or interviews involving under-18s.",
    },
    {
      q: "Can an interviewee change from on the record to off the record partway through?",
      a: "Only if the journalist agrees at the time. The convention is that the basis of the conversation must be agreed before the relevant remarks are made, not retroactively after something has already been said. A journalist is not obliged to accept a request to reclassify comments after the fact.",
    },
    {
      q: "Is a quote as recorded always accurate to what was published?",
      a: "Reputable outlets trim quotes for length and remove filler words without changing meaning, which is standard practice rather than a breach of consent. If a quote is edited in a way that changes its meaning or context, that is a legitimate matter for the corrections process.",
    },
    {
      q: "What does \"deep background\" actually restrict that background does not?",
      a: "Background allows the information to appear in the piece without naming the source. Deep background restricts it further: the journalist may use it only to inform their own understanding or to guide further reporting elsewhere, and must not attribute it to any source, named or anonymous, in the published text.",
    },
    {
      q: "Can I request an embargo after the interview has already happened?",
      a: "You can ask, but the journalist and outlet are not obliged to agree once the interview is complete, particularly if no embargo was discussed beforehand. Embargoes work because both sides commit to them in advance; requesting one after the fact is a courtesy request, not an enforceable term.",
    },
    {
      q: "Does source protection mean the journalist will never reveal my identity?",
      a: "It means the outlet will normally take steps to keep an agreed anonymous source confidential, including resisting disclosure requests where legally possible. It is not an absolute guarantee — a court order in some jurisdictions can compel disclosure, and the form should not promise more protection than the outlet can actually deliver.",
    },
  ],
};
