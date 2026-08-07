import { createFileRoute } from "@tanstack/react-router";
import { buildHead } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AppLink } from "@/components/AppLink";
import { AUTHOR, LAST_UPDATED_ISO, LAST_UPDATED_LABEL } from "@/lib/author";

export const Route = createFileRoute("/editorial-policy")({
  head: () =>
    buildHead({
      title: "Editorial Policy — How We Research Consent Form Templates",
      description:
        "How Consent Forms researches, writes, fact-checks and reviews every consent form template against official primary sources such as the NHS, GOV.UK and HHS.",
      path: "/editorial-policy/",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Editorial policy", path: "/editorial-policy/" },
      ],
    }),
  component: EditorialPolicy,
});

function EditorialPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Editorial policy", path: "/editorial-policy/" },
        ]}
      />
      <h1 className="font-display text-4xl sm:text-5xl">Editorial policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Last updated: <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_LABEL}</time>
      </p>
      <div className="prose-cf mt-6">
        <p>
          This page explains who writes the material on this site, what we check it against, and
          how often we revisit it. We publish it because consent forms touch medical, research and
          legal situations where readers deserve to know exactly what they are reading.
        </p>

        <h2>Who writes our content</h2>
        <p>
          Everything here is written and published by {AUTHOR.name}, {AUTHOR.role} —{" "}
          {AUTHOR.credential.toLowerCase()}. He is{" "}
          <strong>not a lawyer, a doctor or a nurse</strong>, and nothing on this site is written or
          reviewed by a licensed attorney or clinician.
        </p>

        <h2>How a template is researched</h2>
        <ul>
          <li>
            We start from the official primary source for that document type — for example NHS
            England consent guidance, GOV.UK travel rules, or the HHS pages on HIPAA
            authorisations — and read the current published version, not a summary of it.
          </li>
          <li>
            We map what the form is legally expected to contain: who signs, what must be disclosed,
            what a valid withdrawal looks like, and how long the record should be kept.
          </li>
          <li>
            We then draft our own wording from that understanding. We do not copy text from
            university PDFs, hospital trust paperwork or other template sites.
          </li>
          <li>
            Every claim of fact on the page is traced back to a source we can cite, and those
            sources are listed in the "Authoritative sources" block on the page itself.
          </li>
        </ul>

        <h2>How we fact-check</h2>
        <p>
          Before a page is published, each factual statement is re-read against the cited source.
          Where the rules genuinely differ between the markets we serve — the US, UK, Canada,
          Australia and New Zealand — we say so on the page rather than flattening them into one
          generic answer.
        </p>
        <p>
          If we cannot verify a claim against a primary source, we remove it. We never invent
          statistics, endorsements, review counts or professional credentials.
        </p>

        <h2>How often pages are reviewed</h2>
        <ul>
          <li>Every template and guide is reviewed at least once every 12 months.</li>
          <li>
            Medical, NHS and HIPAA pages are re-checked whenever the underlying official guidance
            is revised, and at least every 6 months.
          </li>
          <li>
            The "Last updated" date shown at the top of each page reflects a real review — we do not
            refresh dates to look current.
          </li>
        </ul>

        <h2>Corrections</h2>
        <p>
          If you spot something wrong or out of date, email{" "}
          <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>. We correct verified errors and
          update the review date on the affected page. See our{" "}
          <AppLink to="/contact/">contact page</AppLink> for what else we can help with.
        </p>

        <h2>Independence</h2>
        <p>
          Templates are free, there is no paywall, no signup and no affiliate placement inside the
          guidance. Nobody pays to be recommended or cited here. If the site ever carries
          advertising, it will be clearly distinguishable from editorial content.
        </p>

        <h2>Limits of what we publish</h2>
        <p>
          Our templates are general-purpose starting points, not legal or medical advice. For
          high-stakes situations — surgical consent, safeguarding, contested custody, litigation —
          have a qualified professional in your jurisdiction review your final wording. See our{" "}
          <AppLink to="/terms-of-use/">terms of use</AppLink>.
        </p>
      </div>
    </div>
  );
}
