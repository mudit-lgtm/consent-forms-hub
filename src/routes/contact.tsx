import { createFileRoute } from "@tanstack/react-router";
import { buildHead } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AppLink } from "@/components/AppLink";
import { AUTHOR } from "@/lib/author";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildHead({
      title: "Contact Consent Forms — Email Mudit Agarwal",
      description:
        "Contact Consent Forms directly by email for corrections, template requests, licensing questions or feedback. Messages go straight to founder Mudit Agarwal.",
      path: "/contact/",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact/" },
      ],
    }),
  component: Contact,
});

function Contact() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ]}
      />
      <h1 className="font-display text-4xl sm:text-5xl">Contact us</h1>
      <div className="prose-cf mt-6">
        <p>
          Every message reaches {AUTHOR.name}, the {AUTHOR.role.toLowerCase()} of this site,
          directly. There is no support queue and no ticketing system.
        </p>

        <h2>Email</h2>
        <p>
          <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a> — we aim to reply within two
          business days.
        </p>

        <h2>What to write to us about</h2>
        <ul>
          <li>A factual correction or an out-of-date reference on any template or guide.</li>
          <li>A consent form type you need that we have not published yet.</li>
          <li>Questions about reusing or adapting our templates inside your organisation.</li>
          <li>Accessibility problems, broken downloads or anything that does not work.</li>
        </ul>

        <h2>What we cannot help with</h2>
        <p>
          We cannot give legal or medical advice, review your completed form, or tell you whether a
          document satisfies a specific court, ethics committee, hospital trust or border agency.
          For that, speak to a qualified professional in your jurisdiction.
        </p>

        <h2>Publisher</h2>
        <p>
          {AUTHOR.name} — {AUTHOR.role}, {AUTHOR.credential}.{" "}
          <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer nofollow">
            LinkedIn profile
          </a>
          .
        </p>
        <p>
          More about how we work:{" "}
          <AppLink to="/editorial-policy/">our editorial policy</AppLink> and{" "}
          <AppLink to="/about-us/">about us</AppLink>.
        </p>
      </div>
    </div>
  );
}
