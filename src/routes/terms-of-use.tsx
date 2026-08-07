import { createFileRoute } from "@tanstack/react-router";
import { buildHead } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AppLink } from "@/components/AppLink";
import { AUTHOR, LAST_UPDATED_ISO, LAST_UPDATED_LABEL } from "@/lib/author";

export const Route = createFileRoute("/terms-of-use")({
  head: () =>
    buildHead({
      title: "Terms of Use — Consent Forms Templates",
      description:
        "The terms covering use of Consent Forms templates: permitted use, no legal or medical advice, accuracy, intellectual property, liability limits and governing terms.",
      path: "/terms-of-use/",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Terms of use", path: "/terms-of-use/" },
      ],
    }),
  component: Terms,
});

function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Terms of use", path: "/terms-of-use/" },
        ]}
      />
      <h1 className="font-display text-4xl sm:text-5xl">Terms of use</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Last updated: <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_LABEL}</time>
      </p>
      <div className="prose-cf mt-6">
        <p>
          By using this site or downloading a template from it, you agree to the terms below. If you
          do not agree with them, please do not use the templates.
        </p>

        <h2>No legal or medical advice</h2>
        <p>
          This site is published by {AUTHOR.name}, {AUTHOR.role}. It is not a law firm, a medical
          practice or a regulated adviser. Nothing here creates a solicitor–client, attorney–client
          or clinician–patient relationship.
        </p>
        <p>
          Templates and guidance are general information only. Consent requirements vary by country,
          state, institution, ethics committee and clinical context. Always have a qualified
          professional in your jurisdiction check your final document before you rely on it.
        </p>

        <h2>Permitted use</h2>
        <ul>
          <li>
            You may download, edit, print and use our templates for your own personal, academic,
            clinical or business purposes, including inside your organisation.
          </li>
          <li>You may adapt the wording freely to fit your situation.</li>
          <li>
            You may not resell our templates as-is, republish our written guidance on another site,
            or present our material as your own product.
          </li>
        </ul>

        <h2>Accuracy and availability</h2>
        <p>
          We research carefully and cite our sources, but rules change and errors happen. Content is
          provided "as is" without warranty of accuracy, completeness or fitness for a particular
          purpose. We may change, move or withdraw any page at any time, and the site may be
          temporarily unavailable.
        </p>

        <h2>Your responsibility</h2>
        <p>
          You are responsible for the content of any document you produce, for obtaining consent
          lawfully, and for how you store the signed records afterwards. Documents are generated in
          your browser, so we never see, check or keep what you enter.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The wording of our templates, guides and page copy is original work owned by the
          publisher. Third-party names such as the NHS, GOV.UK or HHS are referenced only to cite
          their published guidance; we are not affiliated with, endorsed by or acting on behalf of
          any government body or health service.
        </p>

        <h2>External links</h2>
        <p>
          We link to official sources so you can verify our claims. We do not control those sites
          and are not responsible for their content or their policies.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, we are not liable for any loss, claim, penalty or
          damage arising from use of, or reliance on, a template or any guidance published here.
          Nothing in these terms limits liability that cannot lawfully be limited.
        </p>

        <h2>Changes to these terms</h2>
        <p>
          We may update these terms. The revision date at the top of this page always reflects the
          current version.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>. See
          also our <AppLink to="/privacy-policy/">privacy policy</AppLink> and{" "}
          <AppLink to="/editorial-policy/">editorial policy</AppLink>.
        </p>
      </div>
    </div>
  );
}
