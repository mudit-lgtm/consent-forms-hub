import { createFileRoute } from "@tanstack/react-router";
import { buildHead } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AppLink } from "@/components/AppLink";

export const Route = createFileRoute("/about-us")({
  head: () =>
    buildHead({
      title: "About ConsentForms.xyz — Free Consent Form Templates",
      description:
        "Who we are and why ConsentForms.xyz publishes free, original consent form templates for research, medical, travel and NHS use with no signup or payment.",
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
      <h1 className="font-display text-4xl sm:text-5xl">About ConsentForms.xyz</h1>
      <div className="prose-cf mt-6">
        <p>
          ConsentForms.xyz is a free library of consent form templates. We started it after
          repeatedly watching researchers, parents and small clinics waste hours hunting for a
          document that should take thirty seconds to find — and then hitting an email wall, a
          trial signup or a subscription at the moment of download.
        </p>

        <h2>What we publish</h2>
        <p>
          We cover the four areas people search for most: interview and research consent, medical
          and patient consent, travel and minor consent, and the UK NHS consent form family. Each
          template comes with a plain-English guide explaining what the form is for, who signs it,
          what it must contain, and the mistakes that most often make a consent record useless.
        </p>

        <h2>How our templates are written</h2>
        <p>
          Every template and every explanation on this site is written originally by us. We study
          the structure and legal purpose of established forms — ethics committee submissions, NHS
          consent documentation, border-control expectations for travelling minors — and then write
          our own wording from that understanding. We do not copy text from university PDFs,
          hospital trust paperwork or other template sites.
        </p>

        <h2>How the downloads work</h2>
        <p>
          Documents are generated entirely in your browser using client-side code. When you press
          "Download PDF" or "Download Word", the file is assembled on your device and saved
          directly. Nothing you type is transmitted to us, and we do not store a copy of anything
          you produce.
        </p>

        <h2>What we are not</h2>
        <p>
          We are not a law firm and not a medical practice, and nothing on this site is legal or
          medical advice. Our templates are general-purpose starting points. For high-stakes
          situations — surgical consent, safeguarding, contested custody, litigation — have a
          qualified professional in your jurisdiction review your final wording.
        </p>

        <p>
          Ready to get started?{" "}
          <AppLink to="/all-consent-forms/">Browse every consent form template</AppLink>.
        </p>
      </div>
    </div>
  );
}
