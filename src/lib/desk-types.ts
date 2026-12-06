// desk-types.ts (src/lib/desk-types.ts) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 SILITEX DESK types (client-safe): one question as Federica / Avshi see it, date stamps, prospect review rows.
import type { FqFile, FqLog, FqPrio, FqStatus } from "./fq-types";
export type DeskQ = { id: string; q: string; cat: string; who: string; prio: FqPrio; status: FqStatus; created_at: string; asked_at: string; answer: string; answered_at: string | null; fresh: boolean; files: FqFile[]; log: FqLog[]; by: string; fwd: { to: string; at: string } | null; product: string; project: string; kb: boolean; he?: string; note?: string; leads?: string[] };
/** dd/mm/yyyy HH:MM (Israel). A date-only value (old register rows) shows the date alone. */
export function stamp(iso?: string | null): string {
  if (!iso) return ""; const d = new Date(iso); if (isNaN(d.getTime())) return "";
  if (iso.length <= 10) return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "2-digit", month: "2-digit", year: "numeric" }).format(d);
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jerusalem", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(d).replace(",", "");
}
export const daysSince = (iso: string) => Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 864e5));
export const isPending = (q: Pick<DeskQ, "status">) => q.status === "new" || q.status === "asked";
export type Mark = "strong" | "possible" | "no" | "";
export type Prospect = { lead_id: string; name: string; website: string; industry: string; city: string; product: string; competitor: string; blurb: string; shared: boolean; stars_owner: number; stars_fed: number; mark: Mark; fed_note: string; comp_price: string; shared_at: string | null; fed_at: string | null; updated_at: string | null };
export const MARKS: { k: Exclude<Mark, "">; en: string; he: string; cls: string }[] = [
  { k: "strong", en: "Strong", he: "חזק", cls: "bg-emerald-700 text-white border-emerald-700" },
  { k: "possible", en: "Possible", he: "אפשרי", cls: "bg-amber-400 text-ink-900 border-amber-400" },
  { k: "no", en: "Not for us", he: "לא בשבילנו", cls: "bg-slate-600 text-white border-slate-600" },
];
