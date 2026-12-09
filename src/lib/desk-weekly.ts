// desk-weekly.ts (src/lib/desk-weekly.ts) · updated 09.12.2026 05:45 (Asia/Jerusalem) — v1.48.1 sent Friday 18:00 Israel (winter; 19:00 in summer) · created 09.12.2026 05:30 — v1.48.0 📰 Friday digest to the shared Silitex mailbox (DESK_MAIL_TO): the answers given on the Desk in the last 7 days (question · who · date · saved to the knowledge base) + how many items still wait. Sent only when there is at least one answer; once per week (hub_tokens id "desk-weekly").
import { serviceClient } from "./server-data";
import { deskAll } from "./desk";
import { deskMail, DESK_URL } from "./desk-mail";
import { stamp } from "./desk-types";
const short = (s: string, n = 140) => { const t = s.replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; };
export async function weeklyDeskDigest(dry = false): Promise<{ sent: boolean; why: string; answers: number; text?: string }> {
  const to = process.env.DESK_MAIL_TO; if (!to && !dry) return { sent: false, why: "DESK_MAIL_TO not set", answers: 0 };
  const sb = serviceClient(); if (!sb) return { sent: false, why: "no db", answers: 0 };
  const since = Date.now() - 7 * 864e5;
  const all = await deskAll();
  const done = all.filter((f) => f.status === "answered" && f.answered_at && new Date(f.answered_at).getTime() >= since).sort((a, b) => String(a.answered_at).localeCompare(String(b.answered_at)));
  const waiting = all.filter((f) => f.status === "new" || f.status === "asked").length;
  if (!done.length) return { sent: false, why: "no answers this week", answers: 0 };
  const last = ((await sb.from("hub_tokens").select("last_result").eq("id", "desk-weekly").maybeSingle()).data?.last_result as string) || "";
  const lastAt = last ? new Date(last.split("|")[0]).getTime() : 0;
  if (!dry && Date.now() - lastAt < 6 * 864e5) return { sent: false, why: "digest already sent this week", answers: done.length };
  const lines = done.map((f, i) => (i + 1) + ". " + short(f.q) + "\n   Answered by " + (f.x?.by || f.who) + " · " + stamp(f.answered_at).slice(0, 10) + (f.x?.kb ? " · saved to the knowledge base" : ""));
  const text = ["Dear Federica and Eleonora,", "", "Thank you for this week's answers on the Sapirim portal. Each one is now part of what the AI answers from, so the same question is never asked twice:", "", ...lines, "", waiting ? waiting + (waiting === 1 ? " item is" : " items are") + " still waiting — at your own pace: " + DESK_URL : "Nothing is waiting for you right now.", "", "Have a good weekend!", "", "Avshi Sapir · Sapirim · Israel"].join("\n");
  const subject = "Sapirim portal — this week: " + done.length + (done.length === 1 ? " answer" : " answers") + " saved";
  if (dry) return { sent: false, why: "dry run", answers: done.length, text: subject + "\n\n" + text };
  const m = await deskMail(to as string, subject, text);
  if (m.sent) await sb.from("hub_tokens").upsert({ id: "desk-weekly", last_result: new Date().toISOString() + "|" + done.length, updated_at: new Date().toISOString() });
  return { sent: m.sent, why: m.sent ? "sent to " + to : m.error || "mail failed", answers: done.length };
}
