import { createFileRoute } from "@tanstack/react-router";
import { buildHead } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AppLink } from "@/components/AppLink";
import { AUTHOR, LAST_UPDATED_ISO, LAST_UPDATED_LABEL } from "@/lib/author";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    buildHead({
      title: "Privacy Policy | ConsentForms.xyz",
      description:
        "How ConsentForms.xyz handles data: templates are generated in your browser, nothing you type is sent to our servers, and there are no user accounts.",
      path: "/privacy-policy/",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Privacy policy", path: "/privacy-policy/" },
      ],
    }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Privacy policy", path: "/privacy-policy/" },
        ]}
      />
      <h1 className="font-display text-4xl sm:text-5xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Last updated: <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_LABEL}</time>
      </p>
      <div className="prose-cf mt-6">
        <p>
          This policy explains what data ConsentForms.xyz does and does not collect. The short
          version: we do not run user accounts, we do not ask for your email, and the contents of
          any template you download never reach our servers.
        </p>

        <h2>Template downloads</h2>
        <p>
          All PDF and Word documents on this site are generated client-side — the code that builds
          the file runs inside your own browser. Anything you type into a downloaded document stays
          on your device. We never receive, log or store the contents of a consent form you create
          or complete.
        </p>

        <h2>Accounts and personal data</h2>
        <p>
          There is no signup, login, profile or payment on this site, so we hold no names, email
          addresses or payment details. We do not sell or share personal data, because we do not
          collect it.
        </p>

        <h2>Analytics and server logs</h2>
        <p>
          Our hosting provider may record standard technical request logs — such as the page
          requested, timestamp, approximate region and browser type — for security and reliability
          purposes. This information is not used to identify individuals and is not combined with
          any other data.
        </p>

        <h2>Cookies</h2>
        <p>
          We do not set advertising or tracking cookies. Any storage used is strictly functional,
          for example remembering interface state within a single visit.
        </p>

        <h2>Third-party resources</h2>
        <p>
          The site loads web fonts from Google Fonts. When your browser requests those files, your
          IP address is visible to that provider under their own privacy terms. No other third-party
          scripts are embedded in our pages.
        </p>

        <h2>External links</h2>
        <p>
          Where we link to an external organisation for reference, that site's own privacy policy
          applies once you leave ConsentForms.xyz.
        </p>

        <h2>Your rights under the GDPR and UK GDPR</h2>
        <p>
          If you are in the UK, EU or EEA you have the right to access, rectify, erase, restrict or
          object to processing of your personal data, and the right to data portability. Our lawful
          basis for the minimal technical logging described above is legitimate interest in keeping
          the site secure and available.
        </p>
        <p>
          Because we do not run accounts, forms or advertising trackers, we normally hold nothing
          that identifies you. If you believe we do, email{" "}
          <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a> and we will investigate and respond
          within 30 days. You may also complain to your national supervisory authority, such as the
          ICO in the UK.
        </p>

        <h2>Your rights under the CCPA/CPRA (California)</h2>
        <p>
          California residents have the right to know what personal information is collected, to
          request deletion or correction, and to opt out of sale or sharing. We{" "}
          <strong>do not sell or share personal information</strong>, we do not use it for
          cross-context behavioural advertising, and we do not knowingly collect data from children
          under 16. Exercising these rights will never result in different treatment.
        </p>
        <p>
          To make any request, email <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>. Since we
          hold no account data, we may be unable to link a request to any stored record — that is
          the expected outcome, not a refusal.
        </p>

        <h2>Data retention and international transfers</h2>
        <p>
          Technical request logs are held by our hosting provider for a short operational period and
          then discarded. Because our host and font provider operate global networks, a request may
          be served from a data centre outside your country under those providers' own safeguards.
        </p>

        <h2>Children</h2>
        <p>
          This site is aimed at adults completing consent paperwork. We do not knowingly collect any
          information from children.
        </p>

        <h2>Contact</h2>
        <p>
          Data controller: {AUTHOR.name}, {AUTHOR.role} of Consent Forms. Contact:{" "}
          <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>. See also our{" "}
          <AppLink to="/terms-of-use/">terms of use</AppLink>.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If our data practices change — for example if we ever add analytics — we will update this
          page before the change takes effect.
        </p>
      </div>
    </div>
  );
}
