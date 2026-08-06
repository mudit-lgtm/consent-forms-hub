# Consent Forms Hub

This is the migration + expansion phase for ConsentForms.xyz. It has two parts:

(A) fix site-wide technical/SEO foundation while rebuilding on TanStack Start (SSR), 

and (B) build three new Legal Consent Form silos alongside the existing Interview 

Consent Form pages. Complete Part A fixes first, then Part B.

===========================================

PART A: SITE-WIDE FIXES (apply across entire site)

===========================================

1. FRAMEWORK & RENDERING REQUIREMENT:

   - Build this site using TanStack Start with full SSR (server-side rendering) or 

     static prerendering enabled for every route. Client-side-only rendering is NOT 

     acceptable — this site is already indexed on Google and must not lose 

     crawlability during migration.

   - Confirm and show me the raw HTML server response for at least 3 different pages 

     to verify Googlebot will receive fully-rendered content without executing 

     JavaScript.

2. DOMAIN & URL STRUCTURE (CRITICAL — DO NOT CHANGE):

   - The correct live domain is consentforms.xyz (not consentforms.vercel.app, not 

     any Lovable/staging subdomain in final code)

   - Preserve this EXACT existing URL structure, including trailing slashes, since 

     these pages are already indexed:

     /

     /interview-consent-form-template/

     /focus-group-interview-consent-form/

     /qualitative-interview-consent-form/

     /informed-interview-consent-form/

     /journalism-interview-consent-form/

     /dissertation-interview-consent-form/

     /participant-interview-consent-form/

     /simple-interview-consent-form/

     /student-interview-consent-form/

     /interview-consent-form-sample/

     /irb-interview-consent-form/

     /interview-consent-form-for-research/

     /recording-interview-consent-form/

     /about-us/

     /privacy-policy/

   - Update every instance of the domain across: site title, meta tags, Open Graph 

     tags, canonical URLs, footer copyright text, schema markup (Organization, 

     WebSite schema), and any hardcoded URLs in the codebase

   - Use relative internal links only, never hardcode absolute URLs, so domain 

     references never break again

   - Search the entire codebase for any leftover lovable.app, vercel.app, or 

     staging URLs in canonical tags, sitemap generation, Open Graph tags, or 

     JSON-LD, and replace them all with https://consentforms.xyz

3. FIX THIN/LOW-VALUE CONTENT ON EXISTING INTERVIEW CONSENT PAGES:

   - Every existing interview-consent-form page currently has thin content 

     (mostly just a template with minimal explanation). Rebuild each page with 

     this structure (800-1200 words):

     - H1 with the specific form name

     - Intro paragraph explaining what this consent form is for

     - "What is a [type] consent form" section

     - "When to use it" section

     - "What it must include" bullet list

     - "Common mistakes to avoid" section

     - Downloadable free template (PDF/Word download button)

     - FAQ section (4-5 questions, FAQ schema-eligible)

     - "Related Consent Forms" section linking to 3 other relevant pages on the site

   - Do not copy content from other sites (e.g. university PDFs, legaltemplates.net) 

     — write original explanations, only reference their structure/purpose

4. FIX INTERNAL LINKING ACROSS ALL SILOS:

   - Audit every existing page and every new page — ensure each one has a working 

     "Related Consent Forms" section linking to 3 other pages within its own silo 

     AND at least 1 link to a page in a different silo

   - On the HOMEPAGE: verify category cards link correctly to each pillar page 

     (see Part B for new pillar URLs)

   - Add a "Popular Templates" section on the homepage showing 8-10 of the most 

     useful consent form templates across all silos, each linking directly to 

     that page

   - Add a "Browse All Consent Forms" link in the main navigation going to a new 

     /all-consent-forms/ page listing every template across every silo, grouped 

     by category

5. HOMEPAGE SEO CONTENT (replace/update existing homepage copy):

   H1: "Free Consent Form Templates for Research, Medical, Travel & More"

   Subheadline: "Download ready-to-use consent form templates — 100% free, 

   no signup required, customizable for your exact situation."

   Add a content section below the category grid (600-700 words):

   ## Why People Choose ConsentForms.xyz

   Explain the site brings together the most commonly needed consent form 

   templates (interview, medical, travel, research) in one free, easy place 

   without account creation or payment.

   ## Every Consent Form You Might Need

   4 short paragraphs (80-100 words each), one per silo, naturally including 

   these target keywords:

   - Interview & Research Consent: "interview consent form", "research consent 

     form", "qualitative interview consent form"

   - Medical & Patient Consent: "medical consent form", "patient consent form", 

     "surgery consent form"

   - Travel & Minor Consent: "child travel consent form", "minor travel consent 

     form", "parental consent form for travel"

   - NHS Consent Forms (UK): "NHS consent form 1", "NHS consent form template", 

     "consent to treatment form"

   ## Built for Researchers, Parents, Clinics, and Individuals

   Short paragraph (60-80 words) addressing target audience, reinforcing "free", 

   "no signup", "instant download" as trust signals.

   ## Frequently Asked Questions (FAQ schema-eligible)

   5 FAQs such as:

   - "Are these consent form templates legally valid?"

   - "Do I need to create an account to download a template?"

   - "Can I edit the template after downloading?"

   - "Are these templates suitable for the UK, US, and other countries?"

   - "Is my data stored when I fill out a form?"

6. CREATE SITEMAP.XML AND ROBOTS.TXT:

   - Generate sitemap.xml at the root including: homepage, all pillar pages, all 

     individual template pages across all silos, about page, privacy policy

   - Include lastmod dates and priority values (homepage = 1.0, pillar pages = 0.8, 

     individual template pages = 0.7)

   - Create robots.txt at the root allowing all crawlers, referencing 

     https://consentforms.xyz/sitemap.xml

   - Ensure sitemap.xml auto-updates when new pages are added in future phases

7. QA CHECK ALL EXISTING TEMPLATE DOWNLOADS:

   - Go through every existing interview consent form page

   - Verify every "download template" button successfully produces a correctly 

     formatted PDF/Word file with no blank fields, no broken layout, no missing 

     title/header

   - Fix any page where the download button doesn't trigger a file or the output 

     has formatting issues

   - Report back a list of any pages that had bugs and what was fixed

===========================================

PART B: BUILD THREE NEW CONSENT FORM SILOS

===========================================

CONTEXT:

These are new silos expanding beyond Interview Consent Forms. Use the same design 

system, layout components, and template style already used for the interview 

consent pages.

UPDATE NAVIGATION:

- Add "Medical Consent Forms", "Travel & Minor Consent Forms", and "NHS Consent 

  Forms" to the top nav

- Add three new category cards to the homepage grid

- Add a footer column for each new silo

- Add all new pages to the /all-consent-forms/ page created in Part A

SITE STRUCTURE (repeat for each of the 3 silos):

1. Pillar page — comprehensive intro to that consent form category (600-800 

   words), grid of all template cards in that silo, FAQ section

2. Individual template pages — explanation content at top, downloadable template 

   button, FAQs, "Related Consent Forms" section linking to 3 other pages in this 

   silo, plus a disclaimer

BUILD ALL OF THESE PAGES (do not skip any):

SILO 1 — Medical & Patient Consent (/medical-consent-forms/ pillar)

1. /medical-consent-forms/general-medical-consent-form/

2. /medical-consent-forms/surgery-consent-form/

3. /medical-consent-forms/dental-treatment-consent-form/

4. /medical-consent-forms/vaccine-consent-form/

5. /medical-consent-forms/blood-transfusion-consent-form/

6. /medical-consent-forms/x-ray-consent-form/

SILO 2 — Travel & Minor Consent (/travel-consent-forms/ pillar)

1. /travel-consent-forms/child-travel-consent-form/

2. /travel-consent-forms/minor-travel-consent-form-one-parent/

3. /travel-consent-forms/minor-travel-consent-form-without-parent/

4. /travel-consent-forms/parental-consent-form-for-travel/

5. /travel-consent-forms/passport-consent-form-for-minor/

SILO 3 — NHS Consent Forms (UK) (/nhs-consent-forms/ pillar)

1. /nhs-consent-forms/nhs-consent-form-1/ (adult/competent patient)

2. /nhs-consent-forms/nhs-consent-form-2/ (parental consent for children)

3. /nhs-consent-forms/nhs-consent-form-3/ (minor procedures, patient conscious)

4. /nhs-consent-forms/nhs-consent-form-4/ (adults lacking capacity)

EVERY TEMPLATE PAGE MUST INCLUDE:

- Breadcrumb: Home > [Silo Name] > [Template Name]

- H1 with the template's specific name (e.g., "Free NHS Consent Form 1 Template")

- Working download button (PDF/Word) with correctly formatted output

- "What is this consent form" section (150-200 words)

- "When to use it" / "Who signs it" section

- "What it must include" bullet list

- "Related Consent Forms" section linking to 3 other pages from this silo

- FAQ section (3-4 questions, FAQ schema-eligible)

- A clear legal disclaimer on every page: "This document is a general template 

  and does not constitute legal or medical advice. Consult a qualified 

  professional for advice specific to your situation and jurisdiction."

- Same card styling, download components, and button styles as existing pages

CONTENT SOURCING RULE:

- Do not copy exact wording from official NHS trust PDFs or other sites — write 

  original explanations, only reference their structure and legal purpose

TECHNICAL REQUIREMENTS:

- Client-side PDF generation where possible (e.g. using jsPDF); output must be 

  clean and correctly formatted

- Fast load, minimal animation

- SEO-friendly H1/H2 structure, unique meta title/description per page, 

  canonical tag pointing to https://consentforms.xyz[path]

- JSON-LD structured data (WebPage + FAQPage schema) on every page

- Reuse existing design system components from the interview consent silo

DO NOT:

- Do not change any existing interview-consent-form URL paths

- Do not add user accounts, login, or payment features

- Do not change the homepage hero section — only add new category cards to the 

  existing grid, plus the homepage content described in Part A

Once complete, confirm: (1) all Part A fixes are done and verified including SSR 

confirmation, (2) all 15 new template pages across 3 silos are live and 

functional, (3) sitemap.xml and robots.txt are correctly generated with 

consentforms.xyz as the domain, (4) provide a summary list of any bugs found 

and fixed during the QA pass.

Ask me any questions you need to fully understand this before you start building.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/92730623-5a99-4625-a341-876aa0ec1559).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
