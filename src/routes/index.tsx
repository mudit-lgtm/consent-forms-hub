import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  FileType2,
  ShieldCheck,
  Stethoscope,
  Plane,
  Mic,
  Cross,
  Sparkles,
  Camera,
  FileSignature,
  ShieldPlus,
} from "lucide-react";
import { buildHead, type Faq } from "@/lib/seo";
import { silos, popularForms, allForms } from "@/data/forms";
import { AppLink } from "@/components/AppLink";
import { FaqSection } from "@/components/FaqSection";
import { siloChip } from "@/lib/silo-style";

const faqs: Faq[] = [
  {
    q: "Are these consent form templates legally valid?",
    a: "Our templates follow the structure that courts, ethics committees and clinical governance teams normally expect: a clear description of what is being agreed to, an explicit voluntary agreement, and dated signatures from the people involved. A signed template can absolutely form a valid record of consent, but validity always depends on your jurisdiction and the circumstances. For anything high-risk — surgery, litigation, safeguarding — have a qualified professional review your wording before you use it.",
  },
  {
    q: "Do I need to create an account to download a template?",
    a: "No. There is no signup, no email wall and no payment. Every template on Consent Forms downloads instantly in your browser when you press the button. We do not run a user account system at all.",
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
      title: "Free Consent Form Templates — Research, Medical, Travel",
      description:
        "Free consent form templates for interviews, research, medical, child travel, NHS, photo release, waiver and HIPAA. No signup, instant PDF and Word.",
      path: "/",
      faqs,
      howTo: true,

    }),
  component: Home,
});

const siloIcons = {
  interview: Mic,
  medical: Stethoscope,
  travel: Plane,
  nhs: Cross,
  photo: Camera,
  waiver: FileSignature,
  hipaa: ShieldPlus,
} as const;

const trustPoints = [
  "100% free to download",
  "No account needed",
  "PDF and Word formats",
  "Ethics-committee structure",
  `${allForms.length} editable templates`,
  "Written and edited by humans",
];

const steps = [
  {
    n: "1",
    title: "Choose your form type",
    body: "Pick the template that matches your situation — research interview, surgery, child travel or an NHS consent form. Each page explains exactly when that form is the right one.",
  },
  {
    n: "2",
    title: "Read what it must include",
    body: "Every page sets out the clauses that make consent valid, the wording to avoid, and the mistakes that most often make a signed form worthless in practice.",
  },
  {
    n: "3",
    title: "Download PDF or Word — free",
    body: "One click generates a formatted, print-ready document in your browser. Nothing you type is sent to us, and there is no watermark on the output.",
  },
];

const inclusions = [
  {
    title: "A plain description of what is being agreed to",
    body: "The purpose, what will happen and how long it takes — in language the signer can actually read.",
  },
  {
    title: "Voluntary participation and the right to stop",
    body: "An explicit statement that agreeing is optional and can be withdrawn without any penalty.",
  },
  {
    title: "Risks, alternatives and realistic outcomes",
    body: "Anything a reasonable person would want to know before agreeing, including the option of doing nothing.",
  },
  {
    title: "How information will be used and stored",
    body: "Recording, quoting, retention periods, who sees the record and when it is destroyed.",
  },
  {
    title: "Capacity and who is signing",
    body: "The signer themselves, a parent, or a best-interests decision-maker — named and identified.",
  },
  {
    title: "Dated signatures from both sides",
    body: "The date is what proves consent existed before the interview, procedure or trip took place.",
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero text-ink-foreground">
        <div className="absolute inset-0 hairline-grid opacity-40" aria-hidden />
        <div className="pointer-events-none absolute -top-32 -right-24 size-[34rem] rounded-full bg-accent/20 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-ink-muted uppercase">
            <Sparkles className="size-3.5" /> {allForms.length} templates · {silos.length} categories · PDF &amp; Word
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Free Consent Form Templates
            <span className="block text-ink-muted">for Research, Medical, Travel &amp; More</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Ready-to-use consent form templates for research and interviews, medical treatment,
            child travel, NHS care, photo and video releases, liability waivers and HIPAA medical
            records releases. Fill them in online or download a PDF or Word copy — free, with no
            signup.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <AppLink
              to="/all-consent-forms/"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-lift transition-transform hover:-translate-y-0.5"
            >
              Browse all consent forms <ArrowRight className="size-4" />
            </AppLink>
            <AppLink
              to="/interview-consent-form/"
              className="inline-flex items-center gap-2 rounded-lg border border-ink-border bg-white/5 px-6 py-3.5 text-sm font-semibold text-ink-foreground transition-colors hover:bg-white/10"
            >
              <Download className="size-4" /> Interview consent forms
            </AppLink>
          </div>
        </div>

        {/* Trust strip */}
        <div className="relative border-t border-ink-border bg-black/15">
          <ul className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-4 text-xs font-medium text-ink-muted sm:text-sm">
            {trustPoints.map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 shrink-0 text-accent" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Category grid */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          {silos.length} categories
        </p>
        <h2 className="mt-3 font-display text-4xl">Browse consent forms by category</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Each category has a pillar guide explaining the law and the practice, plus individual
          templates for the specific situations people actually face.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {silos.map((s) => {
            const Icon = siloIcons[s.id];
            return (
              <AppLink
                key={s.id}
                to={s.pillarPath}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-xl ${siloChip[s.id]}`}
                >
                  <Icon className="size-6" />
                </span>
                <span className="mt-5 font-display text-2xl leading-tight">{s.name}</span>
                <span className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {s.tagline}
                </span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  {s.forms.length} templates
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </AppLink>
            );
          })}
        </div>
      </section>

      {/* Popular templates */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <h2 className="font-display text-4xl">Most downloaded templates</h2>
          <p className="mt-3 text-muted-foreground">
            The consent forms people reach for most, across every category.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popularForms.map((f) => (
              <AppLink
                key={f.path}
                to={f.path}
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg ${siloChip[f.siloId]}`}
                  >
                    {(() => {
                      const Icon = siloIcons[f.siloId];
                      return <Icon className="size-4.5" />;
                    })()}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{f.name}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                      {f.blurb}
                    </span>
                  </span>
                </span>
                <span className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Download free
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="flex gap-1.5">
                    <span className="rounded border border-border px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground">
                      PDF
                    </span>
                    <span className="rounded border border-border px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground">
                      WORD
                    </span>
                  </span>
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* Download banner */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-col gap-6 rounded-3xl bg-primary px-8 py-10 text-primary-foreground shadow-lift sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-3xl leading-tight">
              Download the standard interview consent form
            </h2>
            <p className="mt-2 max-w-xl text-sm opacity-85">
              The general-purpose template most people start from — editable, unwatermarked and
              ready to sign. No email, no account, no upsell.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <AppLink
              to="/interview-consent-form-template/"
              className="cta inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground"
            >
              <FileText className="size-4" /> Get the free template
            </AppLink>
            <AppLink
              to="/interview-consent-form/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold"
            >
              <FileType2 className="size-4" /> Read the guide
            </AppLink>
          </div>
        </div>
      </section>

      {/* What a consent form must include */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              The basics
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight">What is a consent form?</h2>
            <div className="prose-cf mt-5">
              <p>
                A consent form is a written record that a person was told what they were agreeing
                to, understood it, and agreed to it freely. It is not a waiver and it does not
                transfer away anybody's rights — its job is to prove that a properly informed
                decision was made, on a specific date, by a named person.
              </p>
              <p>
                That is why a signature on its own is worth very little. What makes a consent record
                hold up — in an ethics review, a complaint, or a dispute years later — is whether
                the document itself set out the purpose, the risks, the alternatives and the right
                to walk away, in language the signer could read in the time available.
              </p>
              <p>
                Every template on this site is built around those elements, then adapted to the
                situation: an IRB submission needs storage and withdrawal deadlines a vox pop does
                not, and a surgical consent needs risk disclosure a travel letter never will.
              </p>
            </div>
            <AppLink
              to="/interview-consent-form/"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Read the interview consent form guide <ArrowRight className="size-4" />
            </AppLink>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Checklist
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight">
              What every consent form must include
            </h2>
            <ul className="mt-6 space-y-4">
              {inclusions.map((i) => (
                <li key={i.title} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span>
                    <span className="block text-sm font-semibold">{i.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {i.body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Three steps */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          How it works
        </p>
        <h2 className="mt-3 font-display text-4xl">Create your consent form in three steps</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          No sign-up, no subscription, no watermark — just download and sign.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-border bg-card p-7 text-left shadow-card"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary font-display text-lg text-primary-foreground">
                {s.n}
              </span>
              <h3 className="mt-5 text-xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <FaqSection faqs={faqs} title="Frequently asked questions" />
        </div>
      </section>

      {/* Complete library */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Complete library
            </p>
            <h2 className="mt-3 font-display text-4xl">Every consent form on the site</h2>
          </div>
          <AppLink
            to="/all-consent-forms/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Open the full index <ArrowRight className="size-4" />
          </AppLink>
        </div>
        <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {silos.map((silo) => (
            <div key={silo.id}>
              <h3 className="border-b border-border pb-2 font-display text-xl">
                <AppLink to={silo.pillarPath} className="hover:text-primary hover:underline">
                  {silo.name}
                </AppLink>
              </h3>
              <ul className="mt-3 space-y-1.5">
                {silo.forms.map((f) => (
                  <li key={f.path}>
                    <AppLink
                      to={f.path}
                      className="flex items-center gap-2 py-1 text-sm hover:text-primary hover:underline"
                    >
                      <ShieldCheck className="size-4 shrink-0 text-primary" />
                      <span className="leading-snug">{f.name}</span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SEO content */}
      <section className="mx-auto max-w-3xl px-4 pb-20">
        <div className="prose-cf">
          <h2>Why People Choose Consent Forms</h2>
          <p>
            Finding a usable consent form is unreasonably hard. The good examples are buried inside
            university PDFs, hospital intranets or government guidance documents that were never
            meant to be reused. The convenient ones sit behind a template site that asks for your
            email, then your card details, then locks the editable file behind a subscription you
            have to remember to cancel. Consent Forms exists because a piece of paper that says
            "I agree, and here is what I am agreeing to" should not cost money.
          </p>
          <p>
            Every template here is written from scratch, structured the way ethics committees,
            clinics and border officials actually expect, and downloadable in one click as a
            print-ready PDF or an editable Word document. There is no account to create, no trial to
            start and no watermark on the output. The whole document is generated inside your
            browser, which also means nothing you type is transmitted to us.
          </p>

          <h2>Every Consent Form You Might Need</h2>

          <h3>
            <AppLink to="/interview-consent-form/">Interview &amp; Research Consent</AppLink>
          </h3>
          <p>
            An <strong>interview consent form</strong> records that a participant understood the
            purpose of your study and agreed to take part voluntarily. Whether you need a general{" "}
            <AppLink to="/interview-consent-form-for-research/">research consent form</AppLink> for
            an ethics submission, an{" "}
            <AppLink to="/irb-interview-consent-form/">IRB-ready form</AppLink>, a{" "}
            <strong>qualitative interview consent form</strong> for semi-structured fieldwork, or a{" "}
            <AppLink to="/focus-group-interview-consent-form/">focus group version</AppLink> that
            addresses shared confidentiality, the interview category covers{" "}
            {silos[0].forms.length} variants — including dissertation forms with supervisor
            details, journalism and podcast releases and standalone recording permissions.
          </p>

          <h3>
            <AppLink to="/medical-consent-forms/">Medical &amp; Patient Consent</AppLink>
          </h3>
          <p>
            A <strong>medical consent form</strong> documents that a patient was told what a
            procedure involves, what the realistic risks are, and what the alternatives were before
            they agreed. Our <strong>patient consent form</strong> templates span the{" "}
            <AppLink to="/medical-consent-forms/general-medical-consent-form/">
              general medical consent form
            </AppLink>
            , a detailed{" "}
            <AppLink to="/medical-consent-forms/surgery-consent-form/">surgery consent form</AppLink>{" "}
            covering anaesthesia and possible additional procedures, plus dedicated versions for
            dental treatment, vaccination, blood transfusion, endoscopy and diagnostic X-rays with
            pregnancy screening questions built in.
          </p>

          <h3>
            <AppLink to="/travel-consent-forms/">Travel &amp; Minor Consent</AppLink>
          </h3>
          <p>
            A <strong>child travel consent form</strong> is the letter border officers ask for when
            a child crosses a frontier without both legal parents present. The{" "}
            <AppLink to="/travel-consent-forms/child-travel-consent-form/">
              child and minor travel consent form
            </AppLink>{" "}
            covers one parent, neither parent or another adult travelling. We also publish a{" "}
            <AppLink to="/travel-consent-forms/parental-consent-form-for-travel/">
              parental consent form for travel
            </AppLink>{" "}
            for school and field trips with emergency medical authorisation, and a passport consent
            letter for the non-applying parent.
          </p>

          <h3>
            <AppLink to="/nhs-consent-forms/">NHS Consent Forms (UK)</AppLink>
          </h3>
          <p>
            UK healthcare uses a numbered family of consent documents. Our{" "}
            <AppLink to="/nhs-consent-forms/nhs-consent-form-1/">NHS consent form 1</AppLink>{" "}
            template covers an adult consenting for themselves, form 2 covers parental consent for
            a child, form 3 covers minor procedures where the patient stays conscious, and form 4
            covers best-interests decisions for adults lacking capacity under the Mental Capacity
            Act. Each <strong>NHS consent form template</strong> is an original, reusable{" "}
            <strong>consent to treatment form</strong> modelled on standard UK structure — not a
            copy of any individual trust's paperwork.
          </p>

          <h3>
            <AppLink to="/photo-release-forms/">Photo &amp; Video Release</AppLink>,{" "}
            <AppLink to="/waiver-forms/">Waiver</AppLink> and{" "}
            <AppLink to="/hipaa-consent-forms/">HIPAA</AppLink> Forms
          </h3>
          <p>
            Beyond consent to treatment or interview, we publish a{" "}
            <AppLink to="/photo-release-forms/photo-release-form/">photo release form</AppLink>,{" "}
            <AppLink to="/photo-release-forms/model-release-form/">model release</AppLink> and{" "}
            <AppLink to="/photo-release-forms/video-release-form/">video release form</AppLink>, a{" "}
            <AppLink to="/waiver-forms/liability-waiver-form/">liability waiver form</AppLink> and{" "}
            <AppLink to="/waiver-forms/sports-waiver-form/">sports waiver</AppLink> for activity
            providers, and a{" "}
            <AppLink to="/hipaa-consent-forms/hipaa-authorization-form/">
              HIPAA authorization form
            </AppLink>{" "}
            with a{" "}
            <AppLink to="/hipaa-consent-forms/medical-records-release-form/">
              medical records release form
            </AppLink>{" "}
            for US practices.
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
      </section>
    </>
  );
}
