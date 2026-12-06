// desk-mail.ts (src/lib/desk-mail.ts) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 Silitex Desk mails (Resend, sender FORMS_FROM): one short "questions are waiting" mail to Federica (DESK_MAIL_TO — nothing is sent while it is not set) · a question forwarded by e-mail to Eleonora (she works by e-mail only; her reply goes to Avshi).
import { serviceClient } from "./server-data";
export const DESK_URL = "https://silitex.marble-art.co.il/desk";
export const ELEONORA = { name: "Eleonora", email: "eleonora.pravato@silitex.it" };
const OWNER = "avshi@sapirim.com";
export async function deskMail(to: string, subject: string, text: string, cc: string[] = [], replyTo = OWNER): Promise<{ sent: boolean; error?: string }> {
  const key = process.env.RESEND_API_KEY; if (!key) return { sent: false, error: "RESEND_API_KEY missing" };
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" }, body: JSON.stringify({ from: process.env.FORMS_FROM || "Sapirim <onboarding@resend.dev>", to: [to], cc: cc.length ? cc : undefined, reply_to: replyTo, subject, text }) });
  return r.ok ? { sent: true } : { sent: false, error: (await r.text()).slice(0, 300) };
}
/** daily mail rule: only when questions wait AND (a new one arrived since the last mail OR the last mail is 3+ days old) */
export async function dailyDeskMail(pending: { created_at: string; fresh: boolean }[]): Promise<{ sent: boolean; why: string }> {
  const to = process.env.DESK_MAIL_TO; if (!to) return { sent: false, why: "DESK_MAIL_TO not set" };
  if (!pending.length) return { sent: false, why: "nothing waiting" };
  const sb = serviceClient(); if (!sb) return { sent: false, why: "no db" };
  const last = ((await sb.from("hub_tokens").select("last_result").eq("id", "desk-mail").maybeSingle()).data?.last_result as string) || "";
  const lastAt = last ? new Date(last.split("|")[0]).getTime() : 0; const fresh = pending.filter((p) => new Date(p.created_at).getTime() > lastAt).length;
  if (!fresh && Date.now() - lastAt < 3 * 864e5) return { sent: false, why: "no new question, last mail under 3 days ago" };
  const n = pending.length;
  const text = ["Dear Federica,", "", n + (n === 1 ? " question from Avshi is" : " questions from Avshi are") + " waiting on the Silitex Desk" + (fresh ? " (" + fresh + " new)." : "."), "", "Please answer at your own pace — a short answer is fine:", DESK_URL, "", "Nothing else is needed by e-mail. Thank you!", "", "Avshi Sapir · Sapirim · Israel"].join("\n");
  const m = await deskMail(to, "Silitex Desk — " + n + (n === 1 ? " question waiting" : " questions waiting"), text);
  if (m.sent) await sb.from("hub_tokens").upsert({ id: "desk-mail", last_result: new Date().toISOString() + "|" + n, updated_at: new Date().toISOString() });
  return { sent: m.sent, why: m.sent ? "sent to " + to : m.error || "mail failed" };
}
