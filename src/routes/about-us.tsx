import { createFileRoute } from "@tanstack/react-router";
import { buildHead } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AppLink } from "@/components/AppLink";
import { AUTHOR, LAST_UPDATED_ISO, LAST_UPDATED_LABEL } from "@/lib/author";

export const Route = createFileRoute("/about-us")({
  head: () =>
    buildHead({
      title: "About Consent Forms — Publisher Mudit Agarwal",
      description:
        "Consent Forms is published by Mudit Agarwal, a digital marketing expert with 8 years' experience. Free, originally written consent form templates checked against official sources.",
      path: "/about-us/",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "About us", path: "/about-us/" },
      ],
    }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "About us", path: "/about-us/" },
        ]}
      />
      <h1 className="font-display text-4xl sm:text-5xl">About Consent Forms</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Last updated: <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_LABEL}</time>
      </p>
      <div className="prose-cf mt-6">
        <p>
          Consent Forms is a free library of consent form templates, published by one person rather
          than a faceless company. It started after watching researchers, parents and small clinics
          waste hours hunting for a document that should take thirty seconds to find — then hitting
          an email wall or a subscription at the moment of download.
        </p>

        <h2>Who publishes this site</h2>
        <p>
          <strong>{AUTHOR.name}</strong> — {AUTHOR.role}. {AUTHOR.credential}, working across
          content, search and web publishing. You can verify who I am on{" "}
          <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer nofollow">
            LinkedIn
          </a>
          , and reach me directly at <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>.
        </p>
        <p>
          To be completely clear about what I am not: I am{" "}
          <strong>not a lawyer and not a clinician</strong>. No page on this site is written or
          reviewed by a licensed attorney, doctor or nurse, and nothing here is legal or medical
          advice.
        </p>

        <h2>How the content is produced</h2>
        <p>
          Every template and explanation is written originally, then cross-checked against the
          official primary sources cited on each page — NHS England consent guidance, GOV.UK travel
          rules, HHS guidance on HIPAA authorisations, and equivalent bodies in Canada, Australia
          and New Zealand.
        </p>
        <p>
          We study the structure and legal purpose of established forms and write our own wording
          from that understanding. We do not copy text from university PDFs, hospital trust
          paperwork or other template sites. The full process is documented in our{" "}
          <AppLink to="/editorial-policy/">editorial policy</AppLink>.
        </p>

        <h2>What we publish</h2>
        <p>
          Seven areas people search for most: interview and research consent, medical and patient
          consent, travel and minor consent, the UK NHS consent form family, photo and video
          releases, liability waivers, and HIPAA authorisations. Each template comes with a
          plain-English guide covering who signs, what the form must contain, and the mistakes that
          most often make a consent record useless.
        </p>

        <h2>How the downloads work</h2>
        <p>
          Documents are generated entirely in your browser. When you press "Download PDF" or
          "Download Word", the file is assembled on your device and saved directly. Nothing you type
          is transmitted to us, and we keep no copy of anything you produce — see the{" "}
          <AppLink to="/privacy-policy/">privacy policy</AppLink>.
        </p>

        <h2>How this site is funded</h2>
        <p>
          Everything is free with no signup, no email capture and no paywall. There are no affiliate
          placements inside the guidance. If advertising is ever added, it will be clearly separated
          from editorial content.
        </p>

        <h2>Talk to us</h2>
        <p>
          Corrections, template requests and feedback are genuinely welcome — use the{" "}
          <AppLink to="/contact/">contact page</AppLink>. Otherwise,{" "}
          <AppLink to="/all-consent-forms/">browse every consent form template</AppLink>.
        </p>
      </div>
    </div>
  );
}
