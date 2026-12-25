// desk.ts (src/lib/desk.ts) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 shareQ: Federica / Eleonora pass a question on to each other · updated 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 📎 a question and a follow-up carry files (seen on both sides, links in the e-mail to Eleonora and in the reminder) · a question may be 8,000 characters and a longer one is refused — before, everything after 2,000 was cut without a word · updated 15.12.2026 10:50 (Asia/Jerusalem) — v1.79.0 a reply in the thread or closing it ticks the 'answered' reminders of that question (no second Hub push) · updated 15.12.2026 07:30 (Asia/Jerusalem) — v1.77.0 a reply / follow-up can be addressed: Federica, Eleonora or both (followUp who) · updated 13.12.2026 18:10 (Asia/Jerusalem) — v1.71.1 a Desk question that names its project in the text ("#SPR-0002 …") belongs to that project — the answer with the sample pickup details was missing from the project card and from the sample order · updated 13.12.2026 12:10 (Asia/Jerusalem) — v1.64.0 🧵 followUp (another question in the SAME thread after an answer) · closeDone (issue closed, time-stamped) · resendQ (reminder mail now) · markSeen (read stamp when the partner opens her Desk) · editQ edits the waiting follow-up · reopen returns an answered issue to 'answered' · updated 11.12.2026 12:55 (Asia/Jerusalem) — v1.55.1 projectsByLead: a question linked only to a customer shows that customer's #SPR project · updated 09.12.2026 05:55 (Asia/Jerusalem) — v1.50.0 🔗 links on a question (https only, max 6) — stored in x.links, shown to Federica as buttons · 09.12.2026 05:40 — v1.49.0 editQ (question text / for whom / topic) + setClosed (remove from the list = status 'closed', kept in the register and restorable; never a hard delete) · 08.12.2026 10:20 — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 server only · SILITEX DESK on the existing open-questions register (lib/fq.ts, no new table): list for Federica / Avshi, answer, "we don't have this", forward to Eleonora by e-mail, new question. Every step is written to the row's date-stamped log.
import { listFq, saveFq } from "./fq";
import { fileAnswer, closeDeskTasks } from "./desk-file";
import { deskMail, ELEONORA, DESK_URL } from "./desk-mail";
import { Q_MAX, type Fq, type FqFile, type FqPrio } from "./fq-types";
import { whoOf, soloOf, colleagueOf, seesIt, nextShare, type DeskQ } from "./desk-types";
import { serviceClient } from "./server-data";
const now = () => new Date().toISOString();
const cleanLinks = (v: unknown) => (Array.isArray(v) ? v : []).map((l) => ({ label: String(l?.label || "").slice(0, 60), url: String(l?.url || "").trim() })).filter((l) => /^https:\/\/[^\s"<>]+$/i.test(l.url) && l.url.length < 400).slice(0, 6);
/** files attached to a question: only our own Desk uploads, max 8 */
const cleanFiles = (v: unknown): FqFile[] => (Array.isArray(v) ? v : []).filter((x) => x && typeof x.url === "string" && /^https:\/\/res\.cloudinary\.com\/[^/]+\/(raw|image|video)\/upload\/[^\s"<>]*silitex\/desk\//.test(x.url)).map((x) => ({ name: String(x.name || "file").slice(0, 120), url: String(x.url) })).slice(0, 8);
const tooLong = (n: number) => "The question is too long: " + n + " characters (maximum " + Q_MAX + ")";
const fileLines = (f: Fq) => { const l = f.x?.follow ? f.x.follow.files || [] : f.x?.qfiles || []; return l.length ? ["", "Attached files:", ...l.map((x) => x.name + ": " + x.url)] : []; };
const log = (f: Fq, by: string, text: string): Fq => ({ ...f, x: { ...(f.x || {}), log: [...(f.x?.log || []), { at: now(), by, text }] } });
export async function deskAll(): Promise<Fq[]> { const r = await listFq(); return "items" in r ? r.items.filter((f) => f.party === "silitex") : []; }
/** what a Silitex partner may see: the question and its trail — never Avshi's private note, customer ids or the Hebrew original */
/** lead id → its project id (open projects first, then newest) — so a question linked only to the customer still shows #SPR-… */
export async function projectsByLead(): Promise<Map<string, string>> {
  const sb = serviceClient(); const m = new Map<string, string>(); if (!sb) return m;
  const { data } = await sb.from("projects").select("id, lead_id, stage, opened_at").order("opened_at", { ascending: false }).limit(1000);
  const closed = (s: string) => /lost|closed|done|invoiced|no_go|ended/i.test(s || "");
  for (const p of (data || []).sort((a, b) => Number(closed(a.stage)) - Number(closed(b.stage)))) if (p.lead_id && !m.has(p.lead_id)) m.set(p.lead_id, p.id);
  return m;
}
export function toDesk(f: Fq, owner: boolean, byLead?: Map<string, string>): DeskQ {
  const q: DeskQ = { id: f.id, q: f.q, cat: f.cat, who: f.who, prio: f.prio, status: f.status, created_at: f.created_at, asked_at: f.asked[0] || f.created_at, answer: f.answer, answered_at: f.answered_at, fresh: !!f.x?.fresh, files: f.x?.files || [], log: f.x?.log || [], by: f.x?.by || "", fwd: f.x?.fwd || null, product: f.x?.ref?.product || "", project: (f.x?.ref?.project || (f.note.match(/SPR-\d{3,}/i) || [""])[0] || (f.q.match(/#\s?(SPR-\d{3,})/i) || ["", ""])[1] || (f.leads || []).map((l) => byLead?.get(l) || "").find(Boolean) || "").toUpperCase(), share: soloOf(f.who) ? f.x?.share || null : null, kb: !!f.x?.kb, links: f.x?.links || [], qfiles: f.x?.qfiles || [], thread: (f.x?.thread || []).map((r) => (owner ? r : { ...r, he: undefined })), follow: f.x?.follow ? (owner ? f.x.follow : { q: f.x.follow.q, at: f.x.follow.at, files: f.x.follow.files }) : null, seen: f.x?.seen || {}, closed_at: f.x?.closed_at || null };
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
  const text = ["Dear " + ELEONORA.name + ",", "", by + " forwarded this question from the Sapirim – Silitex Desk:", "", f.x?.follow?.q || f.q, ...fileLines(f), "", "Please simply reply to this e-mail — your answer goes to Avshi Sapir (Sapirim, Israel), who files it on the Desk.", "", "Reference: " + f.id, "Thank you!"].join("\n");
  const m = await deskMail(ELEONORA.email, "[Silitex Desk " + f.id + "] " + f.q.slice(0, 90), text, ["avshi@sapirim.com"]);
  let n: Fq = { ...f, status: "asked", who: ELEONORA.name, x: { ...(f.x || {}), fwd: { to: ELEONORA.name, at: now() } } };
  n = log(n, by, m.sent ? "forwarded to " + ELEONORA.name + " by e-mail" : "forward to " + ELEONORA.name + " — e-mail NOT sent (" + (m.error || "?").slice(0, 80) + ")");
  const w = await saveFq([n]); if ("error" in w) return { error: w.error };
  return { ok: true, q: n, mailed: m.sent };
}
export async function createQ(b: { q: string; he?: string; product?: string; project?: string; lead?: string; prio?: FqPrio; cat?: string; who?: string; links?: unknown; files?: unknown }): Promise<{ ok: true; q: Fq } | { error: string }> {
  const q = String(b.q || "").trim(); if (q.length < 8) return { error: "question too short" }; if (q.length > Q_MAX) return { error: tooLong(q.length) };
  const files = cleanFiles(b.files);
  let f: Fq = { id: "fq-d" + Date.now().toString(36), q, cat: b.cat || "Products & grades", who: whoOf(b.who), prio: b.prio || "important", party: "silitex", status: "asked", asked: [now()], answer: "", answered_at: null, leads: b.lead ? [b.lead] : [], note: b.project ? "#" + b.project.replace(/^#/, "") : "", created_at: now(), due: null, x: { fresh: true, links: cleanLinks(b.links), ...(files.length ? { qfiles: files } : {}), he: (b.he || "").slice(0, Q_MAX), ref: { product: (b.product || "").slice(0, 80), project: (b.project || "").replace(/^#/, "").toUpperCase().slice(0, 20) } } };
  f = log(f, "Avshi", "asked" + (files.length ? " + " + files.length + " file(s)" : ""));
  const w = await saveFq([f]); return "error" in w ? { error: w.error } : { ok: true, q: f };
}
export { DESK_URL };
/** owner only: correct the question text, who it is for and its topic — logged */
export async function editQ(id: string, b: { q?: string; who?: string; cat?: string }): Promise<{ ok: true; q: Fq } | { error: string }> {
  const f = await one(id); if (!f) return { error: "question not found" };
  const cur = f.x?.follow ? f.x.follow.q : f.q;
  const q = b.q === undefined ? cur : String(b.q).trim(); if (q.length < 8) return { error: "question too short" }; if (q.length > Q_MAX) return { error: tooLong(q.length) };
  let n: Fq = { ...f, q: f.x?.follow ? f.q : q, who: b.who ? whoOf(b.who) : f.who, cat: b.cat ? String(b.cat).slice(0, 60) : f.cat, x: f.x?.follow ? { ...f.x, follow: { ...f.x.follow, q } } : f.x };
  n = log(n, "Avshi", "edited");
  const w = await saveFq([n]); return "error" in w ? { error: w.error } : { ok: true, q: n };
}
/** owner only: remove questions from the waiting list (status "closed" — kept, restorable) or bring them back ("asked") */
export async function setClosed(ids: string[], closed: boolean): Promise<{ ok: true; items: Fq[] } | { error: string }> {
  const all = await deskAll(); const want = new Set(ids);
  const items = all.filter((f) => want.has(f.id) && (closed ? f.status === "new" || f.status === "asked" : f.status === "closed")).map((f) => { const back = f.answer.trim() ? "answered" : "asked"; return log({ ...f, status: closed ? "closed" : back, x: closed ? f.x : { ...(f.x || {}), closed_at: undefined } } as Fq, "Avshi", closed ? "removed from the waiting list (not needed)" : back === "answered" ? "issue reopened" : "restored to the waiting list"); });
  if (!items.length) return { ok: true, items: [] };
  const w = await saveFq(items); return "error" in w ? { error: w.error } : { ok: true, items };
}
/** owner only: ANOTHER question in the same thread — the answer so far did not close the issue. The finished round is kept in x.thread; the follow-up waits like a new question. */
export async function followUp(id: string, q: string, he = "", who = "", attached: unknown = []): Promise<{ ok: true; q: Fq } | { error: string }> {
  const f = await one(id); if (!f) return { error: "question not found" };
  const text = String(q || "").trim(); if (text.length < 8) return { error: "question too short" }; if (text.length > Q_MAX) return { error: tooLong(text.length) };
  const files = cleanFiles(attached);
  if (!f.answer.trim() || (f.status !== "answered" && f.status !== "closed")) return { error: "a follow-up needs an answered question" };
  const round = { ...(f.x?.follow?.files?.length ? { qfiles: f.x.follow.files } : {}), q: f.x?.follow?.q || f.q, he: f.x?.follow ? f.x.follow.he || "" : f.x?.he || "", a: f.answer, by: f.x?.by || "Silitex", asked_at: f.x?.follow?.at || f.asked[0] || f.created_at, answered_at: f.answered_at };
  let n: Fq = { ...f, who: who ? whoOf(who) : f.who, status: "asked", answer: "", answered_at: null, x: { ...(f.x || {}), thread: [...(f.x?.thread || []), round].slice(-12), follow: { q: text, he: String(he || "").slice(0, 2000), at: now(), ...(files.length ? { files } : {}) }, fresh: true, seen: {}, closed_at: undefined, ...(who && whoOf(who) !== f.who ? { share: undefined } : {}) } };
  n = log(n, "Avshi", "follow-up question asked (round " + ((n.x?.thread || []).length + 1) + ")" + (files.length ? " + " + files.length + " file(s)" : ""));
  const w = await saveFq([n]); if ("error" in w) return { error: w.error };
  await closeDeskTasks(id).catch(() => 0); return { ok: true, q: n };
}
/** owner only: the answer closes the issue — status "closed" with a time stamp (kept, can be reopened) */
export async function closeDone(id: string): Promise<{ ok: true; q: Fq } | { error: string }> {
  const f = await one(id); if (!f) return { error: "question not found" };
  if (f.status !== "answered") return { error: "only an answered question can be closed as done" };
  let n: Fq = { ...f, status: "closed", x: { ...(f.x || {}), closed_at: now() } };
  n = log(n, "Avshi", "issue closed");
  const w = await saveFq([n]); if ("error" in w) return { error: w.error };
  await closeDeskTasks(id).catch(() => 0); return { ok: true, q: n };
}
/** owner only: a waiting question again in front of Silitex — marked NEW, read stamps cleared, a short reminder mail to the shared mailbox now */
export async function resendQ(id: string): Promise<{ ok: true; q: Fq; mailed: boolean } | { error: string }> {
  const f = await one(id); if (!f) return { error: "question not found" };
  if (f.status !== "new" && f.status !== "asked") return { error: "only a waiting question can be sent again" };
  const to = process.env.DESK_MAIL_TO || ""; const cur = f.x?.follow?.q || f.q;
  const m = to ? await deskMail(to, "Sapirim portal — reminder: a question is waiting for " + f.who, ["Dear " + f.who + ",", "", "A kind reminder — this question is still waiting on the Sapirim portal:", "", cur, ...fileLines(f), "", "You can answer here (a short answer is fine):", DESK_URL, "", "Thank you!", "", "Avshi Sapir · Sapirim · Israel"].join("\n")) : { sent: false, error: "DESK_MAIL_TO not set" };
  let n: Fq = { ...f, status: "asked", asked: [...f.asked, now()].slice(-30), x: { ...(f.x || {}), fresh: true, seen: {} } };
  n = log(n, "Avshi", m.sent ? "sent again — reminder e-mail sent" : "sent again — marked NEW on the Desk (e-mail NOT sent: " + (m.error || "?").slice(0, 60) + ")");
  const w = await saveFq([n]); return "error" in w ? { error: w.error } : { ok: true, q: n, mailed: m.sent };
}
/** 🤝 a partner passes a question that was sent only to her on to her colleague (or takes it back) */
export async function shareQ(id: string, partner: string, on: boolean, note = ""): Promise<{ ok: true; q: Fq } | { error: string }> {
  const f = await one(id); if (!f) return { error: "question not found" };
  const s = nextShare({ who: f.who, share: f.x?.share }, partner, on, note); if (typeof s === "string") return { error: s };
  const x = { ...(f.x || {}), share: s || undefined }; if (!s && f.x?.share && x.seen) { x.seen = { ...x.seen }; delete x.seen[f.x.share.to.toLowerCase()]; }
  const n = log({ ...f, x }, soloOf(f.who), s ? "shared with " + s.to : "stopped sharing with " + colleagueOf(f.who));
  const w = await saveFq([n]); return "error" in w ? { error: w.error } : { ok: true, q: n };
}
/** the partner opened her Desk: every waiting question that is for her gets a read stamp (once) */
export async function markSeen(partner: string, all: Fq[]): Promise<Fq[]> {
  const key = partner.toLowerCase(); const hit = all.filter((f) => (f.status === "new" || f.status === "asked") && seesIt({ who: f.who, share: f.x?.share }, partner) && !f.x?.seen?.[key]);
  if (!hit.length) return all;
  const upd = hit.map((f) => ({ ...f, x: { ...(f.x || {}), seen: { ...(f.x?.seen || {}), [key]: now() } } }) as Fq);
  const w = await saveFq(upd); if ("error" in w) return all;
  const m = new Map(upd.map((f) => [f.id, f])); return all.map((f) => m.get(f.id) || f);
}
