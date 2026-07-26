import { createFileRoute } from "@tanstack/react-router";
import { buildHead } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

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

        <h2>Your rights</h2>
        <p>
          Because we do not hold personal data about visitors, there is normally nothing for us to
          access, correct or erase on request. If you believe we hold information about you, contact
          us and we will investigate and respond.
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
