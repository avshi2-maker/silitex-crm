// public-text.ts (src/portal/public-text.ts) · created 22.12.2026 07:58 (Asia/Jerusalem) — v1.92.1 catalogue sentences that are held back on the PUBLIC site until Silitex confirms them. The CRM keeps the original catalogue text.
// To show a sentence again: delete its line here.
import type { CatRow } from "@/lib/catalog";
/** Silitex code → the catalogue words to hold back · PO200: the catalogue says D4 < 0.1 %, the SDS (rev. 17) says 0.025–0.25 % — asked Federica 22/12/2026 (Desk fq-dmy2212d) */
const HOLD: Record<string, string> = { PO200: ", with D4 content < 0.1%" };
export const publicRow = <T extends CatRow>(r: T): T => (HOLD[r.code] && r.description.includes(HOLD[r.code]) ? { ...r, description: r.description.replace(HOLD[r.code], "") } : r);
