import type { PageContent } from "@/lib/page-content";
import type { ConsentTemplate } from "@/lib/template-types";

const template: ConsentTemplate = {
  title: "Social Media Photo Consent Form",
  subtitle: "Consent to post photos or video on social media, with withdrawal and safeguarding terms",
  fileStem: "social-media-photo-consent-form",
  blocks: [
    { t: "h", text: "Subject details" },
    { t: "field", label: "Full legal name of subject" },
    { t: "field", label: "Date of birth (if minor)" },
    { t: "field", label: "Relationship to organisation (student, employee, customer, member)" },

    { t: "h", text: "Content details" },
    { t: "field", label: "Description of photo(s) or video" },
    { t: "field", label: "Date and context taken" },
    { t: "field", label: "Organisation or account posting the content" },

    { t: "h", text: "Platforms approved" },
    { t: "check", text: "Facebook" },
    { t: "check", text: "Instagram" },
    { t: "check", text: "TikTok" },
    { t: "check", text: "X / Twitter" },
    { t: "check", text: "LinkedIn" },
    { t: "check", text: "YouTube" },
    { t: "field", label: "Other platform(s), if applicable" },

    { t: "h", text: "Consent statement" },
    { t: "check", text: "I consent to the photo/video described above being posted on the platforms selected." },
    { t: "check", text: "I understand social media content may be shared, screenshotted or reposted by others once published, beyond the organisation's control." },
    { t: "check", text: "I understand I may withdraw consent for future posting at any time in writing." },
    { t: "check", text: "I understand withdrawal cannot remove content already shared or reposted by third parties." },
    { t: "check", text: "I consent to my name or username being tagged or mentioned in the post." },
    { t: "check", text: "I prefer no name or identifying caption be used." },

    { t: "h", text: "Safeguarding (if subject is a minor)" },
    { t: "check", text: "No identifying location, school name, or home address will be included in the caption." },
    { t: "check", text: "Parent/guardian has reviewed the organisation's social media safeguarding policy." },
    { t: "field", label: "Parent/guardian full name" },
    { t: "field", label: "Relationship to subject" },
    { t: "field", label: "Contact phone number and email" },

    { t: "h", text: "Signatures" },
    { t: "sig", label: "Subject or parent/guardian signature" },
    { t: "field", label: "Date signed" },
    { t: "sig", label: "Organisation representative signature" },
  ],
};

export const content: PageContent = {
  path: "/photo-release-forms/social-media-photo-consent-form/",
  crumb: "Social media photo consent form",
  siloId: "photo",
  primaryKeyword: "social media photo consent form",
  imageAlt: "Social media photo consent form signed before a photo is posted to a school or business account",
  hreflang: true,
  h1: "Social Media Photo Consent Form: Free Template for Posting Photos Online",
  metaTitle: "Social Media Photo Consent Form Template (Free) | ConsentForms.xyz",
  metaDescription:
    "A free social media photo consent form for schools, clubs and businesses, covering platform selection, withdrawal, and safeguarding children's images.",
  lede: [
    "A social media photo consent form records specific permission to post a photo or video of someone on named platforms such as Facebook, Instagram or TikTok, separately from any broader photo consent form covering print or website use. Social posting carries its own risks, since content can be screenshotted, reshared and archived by others long after an organisation removes the original post.",
    "This page explains how to structure platform-by-platform consent, handle withdrawal requests once something has already been shared, and apply extra safeguarding steps whenever the images involve children.",
  ],
  templates: [template],
  fillOnline: true,
  sections: [
    {
      h2: "When a social media photo consent form is required",
      body: [
        "Posting a photo on social media is different from printing it in a brochure, because a social media photo consent form must account for reposting, screenshots and algorithmic recommendation that spread content beyond the original account's followers.",
        "A general image consent form covering print and website use does not automatically cover social platforms, since many organisations' own privacy policies treat social posting as a distinct, higher-risk category of use.",
        "Schools, clubs and businesses should ask separately whether a subject is comfortable appearing on the organisation's public-facing social accounts, rather than assuming a general [photo release form](/photo-release-forms/photo-release-form/) covers it.",
      ],
    },
    {
      h2: "Photo consent for social media and GDPR-style wording",
      body: [
        "A photo release form for social media should name the platforms and explain that public posts may be copied, screenshotted, or reshared. This is more specific than a general photography consent form for social media because the audience can change quickly after publication.",
        "For organisations handling identifiable people in the UK or Europe, a photo consent form for social media should state the purpose, audience, retention approach, and withdrawal route in clear language. That is GDPR-style transparency, not a promise that a template is legally compliant in every situation; ask a qualified privacy professional to review the wording for your organisation and jurisdiction.",
        "Use the platform-specific [social media photo consent form](/photo-release-forms/social-media-photo-consent-form/) when posting is the main purpose, and keep general website or print permission separate where the audience and risks differ.",
      ],
    },
    {
      h2: "United States, United Kingdom, Canada, Australia and New Zealand",
      body: [
        "Because social platforms are global but privacy law is not, a social media photo consent form should reflect the framework relevant to the organisation posting the content.",
      ],
      subs: [
        {
          h3: "United States",
          body: [
            "US right of publicity rules are state-specific, so a business posting customer photos on social accounts should check the relevant state's approach to commercial use of someone's likeness online.",
            "The FTC's guidance on endorsements also matters if a social post implies a customer's opinion, meaning a photo consent form for a testimonial post should be paired with disclosure rules where relevant.",
          ],
        },
        {
          h3: "United Kingdom",
          body: [
            "Posting an identifiable photo on a public social account is processing personal data under UK GDPR and the Data Protection Act 2018, so schools and businesses typically rely on explicit consent recorded before posting.",
            "UK schools commonly separate consent for a controlled parent portal from consent for a fully public Instagram or Facebook account, since the audience and risk differ substantially.",
          ],
        },
        {
          h3: "Canada",
          body: [
            "PIPEDA requires meaningful, specific consent, so a Canadian organisation posting to social media should not rely on a general purpose statement collected for an unrelated reason.",
            "In Quebec, the Civil Code's image rights mean consent for social posting should be captured explicitly rather than assumed from participation in an event.",
          ],
        },
        {
          h3: "Australia and New Zealand",
          body: [
            "Australia's Privacy Act 1988 and New Zealand's Privacy Act 2020 both expect organisations to be transparent about how a photo will be used, which in practice means naming social media as a specific use rather than folding it into general marketing language.",
          ],
        },
      ],
    },
    {
      h2: "Selecting platforms and audience",
      body: [
        "A social media photo consent form works best when it lists platforms individually, since a parent might be comfortable with a private school newsletter but not a public TikTok account with a large following.",
      ],
      list: [
        "Facebook and Instagram, often used for general updates and events",
        "TikTok, typically higher visibility and virality risk for organisations",
        "X/Twitter and LinkedIn, common for professional and business contexts",
        "YouTube, relevant when video accompanies still images, see the [video release form](/photo-release-forms/video-release-form/) page",
        "Any closed or members-only groups distinct from fully public pages",
      ],
    },
    {
      h2: "Withdrawal once content is already posted",
      body: [
        "A subject can generally withdraw consent for future posting, and an organisation should remove the original post promptly once notified, similar to withdrawal rights under a general [photo release form](/photo-release-forms/photo-release-form/).",
        "The consent form should be honest that withdrawal cannot undo screenshots, reposts, or archived copies made by third parties before removal, since this is beyond the organisation's practical control once content is public.",
      ],
    },
    {
      h2: "Safeguarding children's images on social media",
      body: [
        "Photos of children on public social accounts warrant extra caution: avoid captions naming a school, home location or full schedule, since these details can help identify a child's routine to strangers.",
        "Many schools and clubs use a tiered picture consent form specifically for social media, requiring separate guardian sign-off distinct from consent for a printed newsletter or internal record.",
        "Some organisations also limit which staff can post on public accounts and require a second reviewer to check captions before publishing, echoing safeguarding practices used alongside [photography consent forms](/photo-release-forms/photography-consent-form/).",
      ],
    },
    {
      h2: "Tagging, usernames and comments",
      body: [
        "A social media photo consent form should ask separately whether a subject agrees to being tagged by name or username, since tagging can expose a personal account to a wider audience than the photo itself.",
        "Organisations should also decide a policy for public comments on posts featuring children or vulnerable subjects, such as disabling comments or moderating them actively after posting.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is a social media photo consent form different from a general photo release form?",
      a: "Yes. It specifically addresses platform selection, reposting risk and safeguarding, which a general photo release form covering print or website use does not typically address in detail.",
    },
    {
      q: "Can consent be withdrawn after a photo is already posted on social media?",
      a: "Yes for future use, and the organisation should remove the original post. However, screenshots or reposts made by others before removal usually cannot be undone.",
    },
    {
      q: "Should each social media platform be listed separately on the consent form?",
      a: "Yes. A subject may be comfortable with one platform, such as a private group, but not another, such as a fully public account, so list platforms individually.",
    },
    {
      q: "What extra care is needed for children's photos on social media?",
      a: "Avoid identifying captions such as school names or locations, use tiered guardian consent, and consider moderating comments on posts featuring children.",
    },
    {
      q: "Can a school post photos to a private parent portal without extra consent?",
      a: "This depends on the school's existing consent records, but many schools still separate consent for a private portal from consent for a fully public social media account.",
    },
    {
      q: "Does tagging someone by name require separate consent?",
      a: "It is good practice to ask separately, since tagging can expose a subject's personal account to a wider audience than the original photo reaches.",
    },
    {
      q: "What should the consent form say about screenshots and reposts?",
      a: "It should note honestly that withdrawal stops future organisational posting but cannot remove screenshots or reposts already made by third parties.",
    },
    {
      q: "Do I need a photo consent form for social media?",
      a: "For identifiable people, written permission is a strong practical safeguard and is especially important for children, customers, and public marketing. Name each platform and explain the possibility of resharing before the subject signs.",
    },
    {
      q: "Is a GDPR-compliant photo consent form guaranteed by using a template?",
      a: "No. A template can help document specific consent, but compliance depends on the organisation, purpose, jurisdiction, retention, withdrawal process, and other facts. Have a qualified privacy professional review the final process where GDPR applies.",
    },
  ],
};
