// desk-types.ts (src/lib/desk-types.ts) · updated 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 📎 qfiles · updated 13.12.2026 12:10 (Asia/Jerusalem) — v1.64.0 🧵 DeskQ carries the thread, the waiting follow-up, read stamps and the closed stamp · updated 11.12.2026 11:40 (Asia/Jerusalem) — v1.53.2 fileHref: Desk PDFs open through /api/desk/file · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 SILITEX DESK types (client-safe): one question as Federica / Avshi see it, date stamps, prospect review rows.
import type { FqFile, FqLog, FqPrio, FqRound, FqStatus } from "./fq-types";
export type DeskQ = { qfiles: FqFile[]; thread: FqRound[]; follow: { q: string; he?: string; at: string; files?: FqFile[] } | null; seen: Record<string, string>; closed_at: string | null; links?: { label: string; url: string }[]; id: string; q: string; cat: string; who: string; prio: FqPrio; status: FqStatus; created_at: string; asked_at: string; answer: string; answered_at: string | null; fresh: boolean; files: FqFile[]; log: FqLog[]; by: string; fwd: { to: string; at: string } | null; product: string; project: string; kb: boolean; he?: string; note?: string; leads?: string[] };
/** dd/mm/yyyy HH:MM (Israel). A date-only value (old register rows) shows the date alone. */
/** partner screens never show Hebrew: drop a "(= …)" part or any run of Hebrew letters from a data label */
export const noHeb = (s: string): string => (/[\u0590-\u05FF]/.test(s) ? s.replace(/\s*\([^()]*[\u0590-\u05FF][^()]*\)/g, "").replace(/[\u0590-\u05FF][\u0590-\u05FF\s"'.,/–-]*/g, " ").replace(/\s+/g, " ").replace(/^[\s·,;:(=–-]+|[\s·,;:(=–-]+$/g, "").trim() : s);
/** who an item is for: "Federica" · "Eleonora" · "Federica + Eleonora" (both). Old items with another name count for everyone. */
export const FOR_WHO = ["Federica", "Eleonora", "Federica + Eleonora"] as const;
export const whoOf = (v: unknown): string => { const s = String(v || "").toLowerCase(); return s === "both" || (s.includes("federica") && s.includes("eleonora")) ? FOR_WHO[2] : s.includes("eleonora") ? FOR_WHO[1] : FOR_WHO[0]; };
export const forMe = (who: string, partner: string): boolean => { const w = (who || "").toLowerCase(); const p = (partner || "").toLowerCase(); if (!p) return true; const f = w.includes("federica"); const e = w.includes("eleonora"); if (f === e) return true; return e ? p === "eleonora" : p === "federica"; };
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
/** a Desk file link that always opens: PDFs / documents stored as Cloudinary "image" (blocked, 401) go through /api/desk/file */
export const fileHref = (url: string): string => (/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/.*\/silitex\/desk\/.*\.(pdf|docx?|xlsx?|zip|txt|csv)$/i.test(url) || /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/v\d+\/silitex\/desk\/.*\.(pdf|docx?|xlsx?|zip|txt|csv)$/i.test(url) ? "/api/desk/file?u=" + encodeURIComponent(url) : url);
