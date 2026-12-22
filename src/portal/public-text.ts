// public-text.ts (src/portal/public-text.ts) · updated 22.12.2026 08:14 (Asia/Jerusalem) — v1.92.3 + Cyclohexasiloxane · updated 22.12.2026 08:07 — v1.92.2 + spelling fixes of the catalogue's INCI names · created 22.12.2026 07:58 (Asia/Jerusalem) — v1.92.1 catalogue sentences that are held back on the PUBLIC site until Silitex confirms them. The CRM keeps the original catalogue text.
// To show a sentence again: delete its line here.
import type { CatRow } from "@/lib/catalog";
/** Silitex code → the catalogue words to hold back · PO200: the catalogue says D4 < 0.1 %, the SDS (rev. 17) says 0.025–0.25 % — asked Federica 22/12/2026 (Desk fq-dmy2212d) */
const HOLD: Record<string, string> = { PO200: ", with D4 content < 0.1%" };
/** misspelt INCI in the catalogue → the right name (as on Silitex's own TDS) */
const INCI_FIX: Record<string, string> = { Cyclopentasilosane: "Cyclopentasiloxane", "Cyclopentasiloxane and Cycloesasiloxane": "Cyclopentasiloxane and Cyclohexasiloxane" };
export function publicRow<T extends CatRow>(r: T): T {
  const cut = HOLD[r.code]; const description = cut ? r.description.replace(cut, "") : r.description; const inci = INCI_FIX[r.inci.trim()] || r.inci;
  return description === r.description && inci === r.inci ? r : { ...r, description, inci };
}
/** product page → the day a correction here changed it (the sitemap date, so Google / Bing read the page again) */
export const TEXT_DAY: Record<string, string> = { "esablend-h2127": "2026-12-22", "cyclopentasiloxane-po200": "2026-12-22" };
