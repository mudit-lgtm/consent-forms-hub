import { ClipboardList, Eye, Download } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Review the guidance",
    body: "Read what this consent form must cover before you fill it in.",
  },
  {
    icon: Eye,
    title: "Preview the template",
    body: "See every field, checkbox and signature block laid out in full.",
  },
  {
    icon: Download,
    title: "Download or print",
    body: "Take it as a PDF or an editable Word file — free, no signup.",
  },
];

/** Three-step horizontal strip shown directly below the hero. */
export function HowItWorks() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-3">
        {STEPS.map((s, i) => (
          <div key={s.title} className="flex items-start gap-3">
            <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <s.icon className="size-4.5" />
              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground">
                {i + 1}
              </span>
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
