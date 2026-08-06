import { BadgeCheck, Download, Lock, Wallet } from "lucide-react";

/**
 * Credibility strip shown near the top of every page. Every claim here must be
 * literally true of this site — no invented endorsements or review counts.
 */
const ITEMS = [
  { icon: Wallet, label: "100% free", sub: "No paywall, no trial" },
  { icon: BadgeCheck, label: "No signup", sub: "No email required" },
  { icon: Download, label: "PDF & Word", sub: "Instant download" },
  { icon: Lock, label: "Private", sub: "Nothing leaves your browser" },
];

export function TrustStrip() {
  return (
    <div className="border-b border-border bg-secondary/50">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-4 px-4 py-5 sm:grid-cols-4">
        {ITEMS.map((i) => (
          <li key={i.label} className="flex items-start gap-2.5">
            <i.icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{i.label}</span>
              <span className="block text-xs text-muted-foreground">{i.sub}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
