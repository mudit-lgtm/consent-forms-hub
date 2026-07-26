import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Download, ShieldCheck, Stethoscope, Plane, Mic, Cross } from "lucide-react";
import { buildHead, type Faq } from "@/lib/seo";
import { silos, popularForms } from "@/data/forms";
import { AppLink } from "@/components/AppLink";
import { FaqSection } from "@/components/FaqSection";

const faqs: Faq[] = [
  {
    q: "Are these consent form templates legally valid?",
    a: "Our templates follow the structure that courts, ethics committees and clinical governance teams normally expect: a clear description of what is being agreed to, an explicit voluntary agreement, and dated signatures from the people involved. A signed template can absolutely form a valid record of consent, but validity always depends on your jurisdiction and the circumstances. For anything high-risk — surgery, litigation, safeguarding — have a qualified professional review your wording before you use it.",
  },
  {
    q: "Do I need to create an account to download a template?",
    a: "No. There is no signup, no email wall and no payment. Every template on ConsentForms.xyz downloads instantly in your browser when you press the button. We do not run a user account system at all.",
  },
  {
    q: "Can I edit the template after downloading?",
    a: "Yes. Download the Word (.docx) version and you can change any wording, add your organisation's name and logo, delete sections you don't need, or translate it. The PDF version is intended for printing and signing as-is.",
  },
  {
    q: "Are these templates suitable for the UK, US, and other countries?",
    a: "The general structure of informed consent is broadly similar across common-law countries, so most templates work internationally with small edits. Our NHS consent forms are modelled specifically on UK practice, and our travel consent forms include the details border officials in the US, UK, Canada and the Schengen area typically ask for. Always check any country-specific requirements that apply to you.",
  },
  {
    q: "Is my data stored when I fill out a form?",
    a: "No. Documents are generated entirely inside your browser — nothing you type or download is sent to our servers, and we never see the contents of a template you produce. See our privacy policy for full details.",
  },
];

export const Route = createFileRoute("/")({
  head: () =>
    buildHead({
      title: "Free Consent Form Templates — Research, Medical, Travel & NHS",
      description:
        "Download free consent form templates for interviews, research, medical treatment, child travel and NHS care. No signup, instant PDF and Word download.",
      path: "/",
      faqs,
    }),
  component: Home,
});

const siloIcons = {
  interview: Mic,
  medical: Stethoscope,
  travel: Plane,
  nhs: Cross,
} as const;

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:py-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="size-3.5" /> 27 free templates · no account needed
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.1] sm:text-6xl">
            Free Consent Form Templates for Research, Medical, Travel &amp; More
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Download ready-to-use consent form templates — 100% free, no signup required,
            customizable for your exact situation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <AppLink
              to="/all-consent-forms/"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Browse all consent forms <ArrowRight className="size-4" />
            </AppLink>
            <AppLink
              to="/interview-consent-form-template/"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold hover:bg-secondary"
            >
              Interview consent forms
            </AppLink>
          </div>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["Instant download", "PDF and Word", "No email required", "Free forever"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-primary" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Category grid */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl">Browse by category</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {silos.map((s) => {
            const Icon = siloIcons[s.id];
            return (
              <AppLink
                key={s.id}
                to={s.pillarPath}
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-lift"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                  <Icon className="size-5" />
                </span>
                <span className="mt-4 font-display text-xl leading-tight">{s.name}</span>
                <span className="mt-2 flex-1 text-sm text-muted-foreground">{s.tagline}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  {s.forms.length} templates
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </AppLink>
            );
          })}
        </div>
      </section>

      {/* Popular templates */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-display text-3xl">Popular templates</h2>
          <p className="mt-2 text-muted-foreground">
            The consent forms people download most, across every category.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popularForms.map((f) => (
              <AppLink
                key={f.path}
                to={f.path}
                className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-card"
              >
                <Download className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <span className="block text-sm font-semibold">{f.name}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{f.blurb}</span>
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <div className="prose-cf">
          <h2>Why People Choose ConsentForms.xyz</h2>
          <p>
            Finding a usable consent form is unreasonably hard. The good examples are buried inside
            university PDFs, hospital intranets or government guidance documents that were never
            meant to be reused. The convenient ones sit behind a template site that asks for your
            email, then your card details, then locks the editable file behind a subscription you
            have to remember to cancel. ConsentForms.xyz exists because a piece of paper that says
            "I agree, and here is what I am agreeing to" should not cost money.
          </p>
          <p>
            Every template here is written from scratch, structured the way ethics committees,
            clinics and border officials actually expect, and downloadable in one click as a
            print-ready PDF or an editable Word document. There is no account to create, no trial to
            start and no watermark on the output. The whole document is generated inside your
            browser, which also means nothing you type is transmitted to us.
          </p>
          <p>
            We bring the four categories people search for most into a single place: interview and
            research consent, medical and patient consent, travel and minor consent, and the UK NHS
            consent form family. Each template comes with a plain-English explanation of what the
            form is for, when it should be signed, and the mistakes that most often make a consent
            record worthless — because a signature on the wrong form protects nobody.
          </p>

          <h2>Every Consent Form You Might Need</h2>

          <h3>Interview &amp; Research Consent</h3>
          <p>
            An <strong>interview consent form</strong> records that a participant understood the
            purpose of your study and agreed to take part voluntarily. Whether you need a general{" "}
            <strong>research consent form</strong> for an ethics submission, a{" "}
            <strong>qualitative interview consent form</strong> for semi-structured fieldwork, or a
            focus group version that addresses shared confidentiality, our interview silo covers
            twelve variants — including IRB-ready wording, dissertation forms with supervisor
            details, journalism release forms and standalone recording permissions.
          </p>

          <h3>Medical &amp; Patient Consent</h3>
          <p>
            A <strong>medical consent form</strong> documents that a patient was told what a
            procedure involves, what the realistic risks are, and what the alternatives were before
            they agreed. Our <strong>patient consent form</strong> templates span routine
            examination and treatment, a detailed <strong>surgery consent form</strong> covering
            anaesthesia and possible additional procedures, plus dedicated versions for dental
            treatment, vaccination, blood transfusion and diagnostic X-rays with pregnancy screening
            questions built in.
          </p>

          <h3>Travel &amp; Minor Consent</h3>
          <p>
            A <strong>child travel consent form</strong> is the letter border officers ask for when
            a child crosses a frontier without both legal parents present. We publish a{" "}
            <strong>minor travel consent form</strong> for the one-parent case, a version for
            children travelling with a relative or group leader, a general{" "}
            <strong>parental consent form for travel</strong> that also authorises emergency medical
            treatment, and a passport application consent letter for the non-applying parent — each
            with the identity and itinerary fields officials expect.
          </p>

          <h3>NHS Consent Forms (UK)</h3>
          <p>
            UK healthcare uses a numbered family of consent documents. Our{" "}
            <strong>NHS consent form 1</strong> template covers an adult consenting for themselves,
            form 2 covers parental consent for a child, form 3 covers minor procedures where the
            patient stays conscious, and form 4 covers best-interests decisions for adults lacking
            capacity under the Mental Capacity Act. Each <strong>NHS consent form template</strong>{" "}
            is an original, reusable <strong>consent to treatment form</strong> modelled on standard
            UK structure — not a copy of any individual trust's paperwork.
          </p>

          <h2>Built for Researchers, Parents, Clinics, and Individuals</h2>
          <p>
            Postgraduate researchers preparing an ethics submission, parents about to fly with a
            child, small clinics and dental practices without a legal team, school trip organisers,
            journalists and independent practitioners all need the same thing: a clean, credible
            consent document, today. Every template here is <strong>free</strong>, needs{" "}
            <strong>no signup</strong>, and is an <strong>instant download</strong> in both PDF and
            editable Word format.
          </p>
        </div>

        <FaqSection faqs={faqs} />
      </section>
    </>
  );
}
