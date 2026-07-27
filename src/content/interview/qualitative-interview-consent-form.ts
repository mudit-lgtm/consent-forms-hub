import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Qualitative Interview Consent Form",
  subtitle: "Consent form for semi-structured and in-depth qualitative interviews",
  fileStem: "qualitative-interview-consent-form",
  blocks: [
    { t: "h", text: "Study details" },
    { t: "field", label: "Study title" },
    { t: "field", label: "Researcher and institution" },
    { t: "field", label: "Contact details" },

    { t: "h", text: "Nature of the interview" },
    {
      t: "p",
      text: "This is a semi-structured interview. The topics below give a general guide, but the conversation may follow your answers into related areas not listed in advance. You can decline to follow any line of questioning.",
    },
    { t: "field", label: "Broad topic areas to be covered" },
    { t: "field", label: "Expected duration" },

    { t: "h", text: "Participant statements" },
    { t: "check", text: "I understand the interview is semi-structured and questions may develop as we talk." },
    { t: "check", text: "I understand I can ask for the recorder to be paused or stopped at any point." },
    { t: "check", text: "I agree to the interview being audio recorded and transcribed." },
    { t: "check", text: "I agree to be shown my transcript or a summary for comment before it is used (member checking)." },
    { t: "check", text: "I agree to long, direct passages of my words being quoted, not just short extracts." },
    { t: "check", text: "I understand identifying details may need to be lightly altered to protect my anonymity, without changing the meaning of what I said." },
    { t: "check", text: "I agree to my anonymised words being used in publications, teaching materials, or presentations." },

    { t: "h", text: "Follow-up" },
    { t: "field", label: "Would you like to see a copy of the transcript? (Y/N)" },
    { t: "field", label: "Preferred method of contact for follow-up" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Participant signature" },
    { t: "field", label: "Participant name (printed)" },
    { t: "field", label: "Date" },
    { t: "sig", label: "Researcher signature" },
    { t: "field", label: "Date" },
  ],
};

export const content: PageContent = {
  path: "/qualitative-interview-consent-form/",
  crumb: "Qualitative interview consent",
  siloId: "interview",
  h1: "Qualitative Interview Consent Form: Free Template and Guide",
  metaTitle: "Qualitative Interview Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free consent form template for semi-structured and in-depth qualitative interviews, covering emergent questions, member checking, long quotations and iterative consent.",
  lede: [
    "Qualitative interviews are rarely scripted, and the consent process has to reflect that. A semi-structured or in-depth interview can wander into territory neither you nor the participant anticipated when the form was signed, so the form needs to prepare people for that, not pretend the conversation will follow a fixed list of questions.",
    "This template is built for that reality: it explains the emergent nature of the interview up front, includes an explicit member-checking option, and asks separately about long-quotation use, since qualitative work often relies on extended passages rather than short soundbites.",
  ],
  templates: [template],
  sections: [
    {
      h2: "Consent for a conversation that cannot be fully scripted",
      body: [
        "A structured questionnaire can be shown to a participant in full before they agree to it. A semi-structured or in-depth interview cannot, by design — the questions develop from what the participant says. The consent form has to be honest about this rather than listing exact questions it cannot guarantee will be asked in that order or asked at all.",
        "The way round this is to describe the topic areas rather than the questions, state clearly that the conversation may go into related territory, and give the participant a standing right to decline to follow any particular thread. That combination gives genuine informed consent without pretending the interview is more predictable than it is.",
      ],
    },
    {
      h2: "Iterative consent through the interview",
      body: [
        "Because qualitative interviews can surface sensitive material unexpectedly, it helps to treat consent as something checked in, not just signed once at the start. Build in a habit of asking, before moving into a new or more personal area, whether the participant is comfortable continuing — and make clear on the form itself that the recorder can be paused or stopped on request at any time, no explanation required.",
      ],
    },
    {
      h2: "Member checking: showing the transcript back",
      body: [
        "Many qualitative methodologies use member checking — sending the participant their transcript, or a summary of how it will be used, before analysis or publication — as a way of confirming the account is accurate and the participant is still comfortable with it. This should be an explicit, separate agreement on the form, since it commits you to extra work and the participant to a further interaction, not something assumed by default.",
      ],
      list: [
        "State whether you will send the full transcript or a written summary",
        "Give a realistic timeframe for the participant to respond",
        "Be clear about what happens if they do not respond within that window",
        "Distinguish factual correction from the participant asking you to change your interpretation",
      ],
    },
    {
      h2: "Rich, identifiable detail versus anonymity",
      body: [
        "Qualitative interviews often produce detailed, textured accounts that are hard to anonymise without losing what makes them valuable. A participant's specific job history, family situation or life event may be central to their account and also be what identifies them to people who know them. Be upfront on the form that some identifying details may need to be lightly altered to protect anonymity, and equally upfront that you will not change the substance of what they said.",
      ],
    },
    {
      h2: "Quoting long passages, not just extracts",
      body: [
        "Journalism and short-form interviews typically use brief quotes. Qualitative research frequently reproduces long, verbatim passages to preserve a participant's voice and reasoning. Consent for a two-sentence quote is a different decision from consent for half a page of continuous transcript, so treat it as a separate tick box rather than folding it into a general 'quotes may be used' statement.",
      ],
    },
    {
      h2: "Using quotes in teaching and presentations, not only publications",
      body: [
        "Qualitative material is commonly reused beyond the original journal article — in teaching seminars, conference talks, or methods training. If you expect to do this, say so on the form rather than assuming that consent to 'publication' covers it.",
      ],
    },
  ],
  faqs: [
    {
      q: "How can I get informed consent if I do not know the exact questions in advance?",
      a: "Describe the broad topic areas rather than exact questions, and be explicit on the form that the conversation may develop into related areas. Combine this with a standing right for the participant to decline any question or line of discussion, and check in periodically during longer interviews.",
    },
    {
      q: "What is member checking and is it required?",
      a: "Member checking means showing a participant their transcript or a summary before you use it, so they can confirm it reflects what they meant. It is not universally required but is common practice in qualitative research and should be offered explicitly, with a clear yes or no answer recorded on the consent form.",
    },
    {
      q: "Can I alter details to protect anonymity without asking again?",
      a: "Minor changes to non-substantive identifying details, agreed to in advance on the consent form, are usually fine. Anything that changes the meaning or substance of what someone said needs their agreement, ideally through member checking rather than a unilateral edit.",
    },
    {
      q: "Do I need separate consent for short quotes and long quotes?",
      a: "It is good practice to ask separately, since agreeing to a brief anonymised quote is a smaller commitment than agreeing to a lengthy verbatim passage that reveals more about how someone speaks and thinks. This form includes both as distinct tick boxes.",
    },
    {
      q: "What if the participant discloses something sensitive that was not planned for?",
      a: "Pause and check whether they want that part included at all, off the record, or covered by extra anonymisation, rather than treating it as automatically covered by the general consent already given. Note the decision in your own records alongside the transcript.",
    },
    {
      q: "Can I reuse the interview material in a later publication?",
      a: "Only if the original consent form's description of uses reasonably covers it. Qualitative material is often reused for secondary analysis, and if that is a realistic possibility, mention it explicitly on the original form rather than seeking retrospective agreement later.",
    },
  ],
};
