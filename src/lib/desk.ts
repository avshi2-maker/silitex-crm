// desk.ts (src/lib/desk.ts) · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 server only · SILITEX DESK on the existing open-questions register (lib/fq.ts, no new table): list for Federica / Avshi, answer, "we don't have this", forward to Eleonora by e-mail, new question. Every step is written to the row's date-stamped log.
import { listFq, saveFq } from "./fq";
import { fileAnswer } from "./desk-file";
import { deskMail, ELEONORA, DESK_URL } from "./desk-mail";
import type { Fq, FqFile, FqPrio } from "./fq-types";
import { whoOf, type DeskQ } from "./desk-types";
const now = () => new Date().toISOString();
const log = (f: Fq, by: string, text: string): Fq => ({ ...f, x: { ...(f.x || {}), log: [...(f.x?.log || []), { at: now(), by, text }] } });
export async function deskAll(): Promise<Fq[]> { const r = await listFq(); return "items" in r ? r.items.filter((f) => f.party === "silitex") : []; }
/** what a Silitex partner may see: the question and its trail — never Avshi's private note, customer ids or the Hebrew original */
export function toDesk(f: Fq, owner: boolean): DeskQ {
  const q: DeskQ = { id: f.id, q: f.q, cat: f.cat, who: f.who, prio: f.prio, status: f.status, created_at: f.created_at, asked_at: f.asked[0] || f.created_at, answer: f.answer, answered_at: f.answered_at, fresh: !!f.x?.fresh, files: f.x?.files || [], log: f.x?.log || [], by: f.x?.by || "", fwd: f.x?.fwd || null, product: f.x?.ref?.product || "", project: (f.x?.ref?.project || (f.note.match(/SPR-\d{3,}/i) || [""])[0]).toUpperCase(), kb: !!f.x?.kb };
  return owner ? { ...q, he: f.x?.he || "", note: f.note, leads: f.leads } : q;
}
async function one(id: string): Promise<Fq | null> { return (await deskAll()).find((f) => f.id === id) || null; }
export async function answerQ(id: string, by: string, answer: string, files: FqFile[], none: boolean): Promise<{ ok: true; q: Fq; kb: boolean } | { error: string }> {
  const f = await one(id); if (!f) return { error: "question not found" };
  const text = (none ? "Not available at Silitex." + (answer.trim() ? " " + answer.trim() : "") : answer.trim()).slice(0, 6000);
  if (!text && !files.length) return { error: "answer required" };
  const again = f.status === "answered";
  let n: Fq = { ...f, status: "answered", answer: text || "See the attached file.", answered_at: now(), x: { ...(f.x || {}), by, files: [...(f.x?.files || []), ...files].slice(0, 12), kb: "ans-" + f.id } };
  n = log(n, by, again ? "answer updated" : none ? "marked: not available at Silitex" : "answered" + (files.length ? " + " + files.length + " file(s)" : ""));
  const w = await saveFq([n]); if ("error" in w) return { error: w.error };
  const filed = await fileAnswer(n); return { ok: true, q: n, kb: filed.kb };
}
export async function forwardQ(id: string, by: string): Promise<{ ok: true; q: Fq; mailed: boolean } | { error: string }> {
  const f = await one(id); if (!f) return { error: "question not found" };
  const text = ["Dear " + ELEONORA.name + ",", "", by + " forwarded this question from the Sapirim – Silitex Desk:", "", f.q, "", "Please simply reply to this e-mail — your answer goes to Avshi Sapir (Sapirim, Israel), who files it on the Desk.", "", "Reference: " + f.id, "Thank you!"].join("\n");
  const m = await deskMail(ELEONORA.email, "[Silitex Desk " + f.id + "] " + f.q.slice(0, 90), text, ["avshi@sapirim.com"]);
  let n: Fq = { ...f, status: "asked", who: ELEONORA.name, x: { ...(f.x || {}), fwd: { to: ELEONORA.name, at: now() } } };
  n = log(n, by, m.sent ? "forwarded to " + ELEONORA.name + " by e-mail" : "forward to " + ELEONORA.name + " — e-mail NOT sent (" + (m.error || "?").slice(0, 80) + ")");
  const w = await saveFq([n]); if ("error" in w) return { error: w.error };
  return { ok: true, q: n, mailed: m.sent };
}
export async function createQ(b: { q: string; he?: string; product?: string; project?: string; lead?: string; prio?: FqPrio; cat?: string; who?: string }): Promise<{ ok: true; q: Fq } | { error: string }> {
  const q = String(b.q || "").trim().slice(0, 2000); if (q.length < 8) return { error: "question too short" };
  let f: Fq = { id: "fq-d" + Date.now().toString(36), q, cat: b.cat || "Products & grades", who: whoOf(b.who), prio: b.prio || "important", party: "silitex", status: "asked", asked: [now()], answer: "", answered_at: null, leads: b.lead ? [b.lead] : [], note: b.project ? "#" + b.project.replace(/^#/, "") : "", created_at: now(), due: null, x: { fresh: true, he: (b.he || "").slice(0, 2000), ref: { product: (b.product || "").slice(0, 80), project: (b.project || "").replace(/^#/, "").toUpperCase().slice(0, 20) } } };
  f = log(f, "Avshi", "asked");
  const w = await saveFq([f]); return "error" in w ? { error: w.error } : { ok: true, q: f };
}
export { DESK_URL };
