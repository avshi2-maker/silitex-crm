// desk-mail.ts (src/lib/desk-mail.ts) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 a line for notes shared since the last mail · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 Silitex Desk mails (Resend, sender FORMS_FROM): one short "questions are waiting" mail to Federica (DESK_MAIL_TO — nothing is sent while it is not set) · a question forwarded by e-mail to Eleonora (she works by e-mail only; her reply goes to Avshi).
import { serviceClient } from "./server-data";
export const DESK_URL = "https://silitex.marble-art.co.il/desk";
export const ELEONORA = { name: "Eleonora", email: "eleonora.pravato@silitex.it" };
const OWNER = "avshi@sapirim.com";
export async function deskMail(to: string, subject: string, text: string, cc: string[] = [], replyTo = OWNER): Promise<{ sent: boolean; error?: string }> {
  const key = process.env.RESEND_API_KEY; if (!key) return { sent: false, error: "RESEND_API_KEY missing" };
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" }, body: JSON.stringify({ from: process.env.FORMS_FROM || "Sapirim <onboarding@resend.dev>", to: [to], cc: cc.length ? cc : undefined, reply_to: replyTo, subject, text }) });
  return r.ok ? { sent: true } : { sent: false, error: (await r.text()).slice(0, 300) };
}
/** daily mail rule: only when something waits AND (a new question or article arrived since the last mail OR the last mail is 3+ days old). One mail to the shared mailbox, split by person: "For Federica … / For Eleonora … / For both …". */
export async function dailyDeskMail(pending: { created_at: string; fresh: boolean; who?: string }[], arts: { sent_at: string | null; who?: string }[] = [], notes: { to: string; at: string }[] = []): Promise<{ sent: boolean; why: string }> {
  const to = process.env.DESK_MAIL_TO; if (!to) return { sent: false, why: "DESK_MAIL_TO not set" };
  const sb = serviceClient(); if (!sb) return { sent: false, why: "no db" };
  const last = ((await sb.from("hub_tokens").select("last_result").eq("id", "desk-mail").maybeSingle()).data?.last_result as string) || "";
  const lastAt = last ? new Date(last.split("|")[0]).getTime() : 0; const isNew = (d: string | null) => !!d && new Date(d).getTime() > lastAt;
  const shared = notes.filter((n) => isNew(n.at)); if (!pending.length && !arts.length && !shared.length) return { sent: false, why: "nothing waiting" };
  const fresh = shared.length + pending.filter((p) => isNew(p.created_at)).length + arts.filter((a) => isNew(a.sent_at)).length;
  if (!fresh && Date.now() - lastAt < 3 * 864e5) return { sent: false, why: "nothing new, last mail under 3 days ago" };
  const grp = (w?: string) => { const x = (w || "").toLowerCase(); const f = x.includes("federica"); const e = x.includes("eleonora"); return f === e ? "both" : e ? "Eleonora" : "Federica"; };
  const line = (k: string, label: string) => { const q = pending.filter((p) => grp(p.who) === k); const a = arts.filter((x) => grp(x.who) === k); if (!q.length && !a.length) return ""; const qn = q.filter((p) => isNew(p.created_at)).length; const an = a.filter((x) => isNew(x.sent_at)).length; const parts = [q.length ? q.length + (q.length === 1 ? " question" : " questions") + (qn ? " (" + qn + " new)" : "") : "", a.length ? a.length + (a.length === 1 ? " article to review" : " articles to review") + (an ? " (" + an + " new)" : "") : ""].filter(Boolean); return label + ": " + parts.join(", "); };
  const lines = [line("Federica", "For Federica"), line("Eleonora", "For Eleonora"), line("both", "For both"), ...["Federica", "Eleonora"].map((k) => { const c = shared.filter((s) => s.to === k).length; return c ? "Shared with " + k + " by her colleague: " + c + (c === 1 ? " message" : " messages") : ""; })].filter(Boolean); const n = pending.length + arts.length + shared.length;
  const text = ["Dear Federica and Eleonora,", "", "Waiting for you on the Sapirim portal:", ...lines, "", "After login, your own items are on top; the other items are folded below.", "Please answer at your own pace — a short answer is fine:", DESK_URL, "", "Nothing else is needed by e-mail. Thank you!", "", "Avshi Sapir · Sapirim · Israel"].join("\n");
  const m = await deskMail(to, "Sapirim portal — " + n + (n === 1 ? " item waiting" : " items waiting") + (fresh ? " (" + fresh + " new)" : ""), text);
  if (m.sent) await sb.from("hub_tokens").upsert({ id: "desk-mail", last_result: new Date().toISOString() + "|" + n, updated_at: new Date().toISOString() });
  return { sent: m.sent, why: m.sent ? "sent to " + to : m.error || "mail failed" };
}
