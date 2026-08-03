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
  h1: "Qualitative Research Consent Form: Free Template and Guide",
  metaTitle: "Qualitative Research Consent Form — Free Template | ConsentForms.xyz",
  metaDescription:
    "Free consent form template for semi-structured and in-depth qualitative interviews, covering emergent questions, member checking, long quotations and iterative consent.",
  primaryKeyword: "qualitative research consent form",
  imageAlt: "Qualitative research consent form for a semi-structured interview with member checking",
  hreflang: true,
  lede: [
    "A qualitative research consent form has to reflect an interview that is rarely scripted. A semi-structured or in-depth interview can wander into territory neither you nor the participant anticipated when the form was signed, so it must prepare people for that.",
    "This template is built for academic and professional research. It explains the emergent nature of the interview, includes member-checking, and asks about long-quotation use. You can also review our [informed consent form for research](/interview-consent-form-for-research/) for additional context.",
  ],
  templates: [template],
  sections: [
    {
      h2: "A qualitative research consent form for an unscripted conversation",
      body: [
        "A structured questionnaire can be shown to a participant in full. A semi-structured interview cannot, by design. The questions develop from what the participant says.",
        "The [interview consent form](/interview-consent-form/) must be honest about this. Instead of listing exact questions, describe the broad topic areas. State clearly that the conversation may go into related territory.",
        "Give the participant a standing right to decline any thread. This provides a genuinely [informed consent form](/informed-interview-consent-form/) without pretending the interview is more predictable than it really is.",
      ],
    },
    {
      h2: "Iterative consent through the interview",
      body: [
        "Qualitative interviews often surface sensitive material unexpectedly. It helps to treat consent as something checked in, not just signed once. This is common in [focus group interview consent form](/focus-group-interview-consent-form/) scenarios where dynamics change.",
        "Build a habit of asking before moving into a new or more personal area. Make clear on the form that the recorder can be paused or stopped at any time, with no explanation required.",
      ],
    },
    {
      h2: "Member checking: showing the transcript back",
      body: [
        "Many qualitative methodologies use member checking. This involves sending the participant their transcript before analysis. It confirms the account is accurate and the participant is still comfortable.",
        "This should be an explicit agreement on the form. It commits the researcher to extra work and the participant to a further interaction. Ensure this is noted on your [recording interview consent form](/recording-interview-consent-form/) as well.",
      ],
      list: [
        "State whether you will send the full transcript or a written summary",
        "Give a realistic timeframe for the participant to respond",
        "Be clear about what happens if they do not respond within that window",
        "Distinguish factual correction from requesting interpretation changes",
      ],
    },
    {
      h2: "Rich, identifiable detail versus anonymity",
      body: [
        "Qualitative accounts are often hard to anonymise. A participant\'s specific job history or life events may be central to their account. This could identify them to those who know them.",
        "Be upfront on the form. Explain that identifying details may need to be lightly altered. Ensure they understand that you will not change the substance of what they said.",
        "If you are collecting data for travel research, you might cross-reference [travel consent forms](/travel-consent-forms/) for how personal data is handled in other sectors.",
      ],
    },
    {
      h2: "Quoting long passages, not just extracts",
      body: [
        "Journalism typically uses brief quotes. Qualitative research frequently reproduces long, verbatim passages. This preserves a participant\'s voice and reasoning.",
        "Consent for a two-sentence quote is a different decision from consent for half a page of transcript. Treat it as a separate tick box rather than folding it into a general statement.",
      ],
    },
    {
      h2: "Using quotes in teaching and presentations",
      body: [
        "Qualitative material is commonly reused beyond the original article. This includes teaching seminars, conference talks, or methods training.",
        "If you expect to do this, say so on the form. Do not assume that consent to \'publication\' covers all educational uses.",
      ],
    },
  ],
  faqs: [
    {
      q: "How can I get informed consent if I do not know the exact questions in advance?",
      a: "Describe the broad topic areas and be explicit that the conversation may develop. Combine this with a standing right for the participant to decline any question.",
    },
    {
      q: "What is member checking and is it required?",
      a: "Member checking means showing a participant their transcript before use. It is common practice in research and should be offered explicitly on the consent form.",
    },
    {
      q: "Can I alter details to protect anonymity without asking again?",
      a: "Minor changes to non-substantive details agreed to in advance are fine. Anything that changes the substance needs their agreement through member checking.",
    },
    {
      q: "Do I need separate consent for short quotes and long quotes?",
      a: "Yes. Agreeing to a brief anonymised quote is a smaller commitment than agreeing to a lengthy verbatim passage that reveals more about a person\'s speech.",
    },
    {
      q: "What if the participant discloses something sensitive that was not planned for?",
      a: "Pause and check whether they want that part included. It could be off the record or covered by extra anonymisation, rather than treating it as automatically covered.",
    },
    {
      q: "Can I reuse the interview material in a later publication?",
      a: "Only if the original consent form\'s description of uses covers it. If secondary analysis is a possibility, mention it explicitly on the original form.",
    },
  ],
};
