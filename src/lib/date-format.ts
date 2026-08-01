/**
 * Numeric dates (01/08 vs 08/01) are read oppositely across tier-1 markets, so
 * consent documents never print them. We always write the month out in full.
 *
 * - "intl" (UK / AU / CA / NZ, and the default): 1 August 2026
 * - "us":                                        August 1, 2026
 */
export type DateStyle = "intl" | "us";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/**
 * Formats an ISO date (YYYY-MM-DD, as produced by <input type="date">) into an
 * unambiguous written date. Any other input is returned untouched so users can
 * still type free-text such as "on completion".
 */
export function formatDocDate(value: string, style: DateStyle = "intl"): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return value;
  const [, y, mo, d] = m;
  const month = MONTHS[Number(mo) - 1];
  if (!month) return value;
  const day = Number(d);
  return style === "us" ? `${month} ${day}, ${y}` : `${day} ${month} ${y}`;
}
