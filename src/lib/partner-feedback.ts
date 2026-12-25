// partner-feedback.ts (src/lib/partner-feedback.ts) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 shareNote, sharedNotes (column shared) · updated 09.12.2026 16:05 (Asia/Jerusalem) — v1.53.0 a reply or Done also closes the ⏰ Hub task (sh_tasks note24:<id>) · 09.12.2026 15:45 — v1.52.0 💬 reply inside the portal: replyFeedback (reply + replied_at, columns reply / reply_by), notesFor(partner) for her Desk, partnerNotes() for /mydesk; mail link → /mydesk · 19.10.2026 12:05 — + deleteFeedback (owner) · 13.10.2026 07:20 — server only. "Ask Sapirim" notes from Silitex partners: Supabase partner_feedback + email via Resend to FORMS_TO (avshi@sapirim.com). Owner can mark replied.
import { serviceClient } from "./server-data";
import { nextShare } from "./desk-types";
import type { DeskShare } from "./fq-types";
export type Feedback = { partner: string; page: string; topic?: string; message: string; lang?: string };
const TO = process.env.FORMS_TO || "avshi@sapirim.com";
const FROM = process.env.FORMS_FROM || "Silitex Israel <onboarding@resend.dev>";
export async function storeFeedback(f: Feedback): Promise<number | null> {
  const sb = serviceClient(); if (!sb) return null;
  const { data, error } = await sb.from("partner_feedback").insert({ partner: f.partner, page: f.page, topic: f.topic || null, message: f.message, lang: f.lang || null }).select("id").single();
  if (error) { console.warn("partner_feedback", error.message); return null; }
  return data?.id ?? null;
}
export async function emailFeedback(f: Feedback): Promise<{ sent: boolean; error?: string }> {
  const key = process.env.RESEND_API_KEY; if (!key) return { sent: false, error: "RESEND_API_KEY missing" };
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://silitex.marble-art.co.il";
  const subject = "[Silitex partner] " + f.partner + " asks on " + f.page + (f.topic ? " — " + f.topic : "");
  const esc = (s: string) => s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c] as string));
  const html = "<div style='font-family:Arial;font-size:14px'><h2>Ask Sapirim — " + esc(f.partner) + "</h2><p><b>Page:</b> <a href='" + site + f.page + "'>" + esc(f.page) + "</a><br/><b>Topic:</b> " + esc(f.topic || "—") + "</p><p style='white-space:pre-wrap;border-left:3px solid #E2007A;padding-left:12px'>" + esc(f.message) + "</p><p style='color:#666'>Reply on <a href='" + site + "/mydesk'>/mydesk</a> (Federica Desk · 1 Questions) — she sees your reply on her Desk.</p></div>";
  const text = "Ask Sapirim — " + f.partner + "\nPage: " + site + f.page + "\nTopic: " + (f.topic || "—") + "\n\n" + f.message;
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" }, body: JSON.stringify({ from: FROM, to: [TO], subject, html, text }) });
  return r.ok ? { sent: true } : { sent: false, error: await r.text() };
}
export async function listFeedback() {
  const sb = serviceClient(); if (!sb) return [];
  const { data } = await sb.from("partner_feedback").select("id, at, partner, page, topic, message, lang, replied_at").order("at", { ascending: false }).limit(200);
  return data || [];
}
export async function markReplied(id: number, on: boolean) {
  const sb = serviceClient(); if (!sb) return false;
  const { error } = await sb.from("partner_feedback").update({ replied_at: on ? new Date().toISOString() : null }).eq("id", id);
  if (!error && on) await closeHubTask(id);
  return !error;
}
export async function deleteFeedback(id: number) {
  const sb = serviceClient(); if (!sb) return false;
  const { error } = await sb.from("partner_feedback").delete().eq("id", id);
  return !error;
}
export type Note = { id: number; at: string; partner: string; page: string; topic: string | null; message: string; reply: string | null; reply_by: string | null; replied_at: string | null; shared?: DeskShare | null };
const COLS = "id, at, partner, page, topic, message, reply, reply_by, replied_at, shared";
/** owner: notes sent by Silitex partners (not Avshi's own notes or tests), newest first */
export async function partnerNotes(): Promise<Note[]> {
  const sb = serviceClient(); if (!sb) return [];
  const { data } = await sb.from("partner_feedback").select(COLS).in("partner", ["federica", "eleonora"]).order("at", { ascending: false }).limit(60);
  return (data || []) as Note[];
}
/** partner: her own notes and Avshi's replies + notes her colleague shared with her */
export async function notesFor(partner: string): Promise<Note[]> {
  const sb = serviceClient(); if (!sb) return [];
  const { data } = await sb.from("partner_feedback").select(COLS).in("partner", ["federica", "eleonora"]).order("at", { ascending: false }).limit(200);
  const me = partner.toLowerCase();
  return ((data || []) as Note[]).filter((n) => n.partner === me || n.shared?.to.toLowerCase() === me).slice(0, 30);
}
/** 🤝 her own note + Avshi's reply, shown to her colleague too (or taken back) */
export async function shareNote(id: number, partner: string, on: boolean, note = ""): Promise<Note | string> {
  const sb = serviceClient(); if (!sb) return "not saved";
  const { data } = await sb.from("partner_feedback").select(COLS).eq("id", id).maybeSingle(); if (!data) return "note not found";
  const s = nextShare({ who: (data as Note).partner }, partner, on, note); if (typeof s === "string") return s;
  const w = await sb.from("partner_feedback").update({ shared: s }).eq("id", id).select(COLS).single(); return w.error ? "not saved" : (w.data as Note);
}
/** notes shared inside Silitex — for the morning mail */
export async function sharedNotes(): Promise<{ to: string; at: string }[]> {
  const sb = serviceClient(); if (!sb) return [];
  const { data } = await sb.from("partner_feedback").select("shared").not("shared", "is", null).limit(200);
  return ((data || []) as { shared: DeskShare }[]).map((r) => ({ to: r.shared.to, at: r.shared.at }));
}
export async function replyFeedback(id: number, reply: string, by = "Avshi"): Promise<Note | null> {
  const sb = serviceClient(); if (!sb) return null;
  const { data, error } = await sb.from("partner_feedback").update({ reply: reply.slice(0, 4000), reply_by: by, replied_at: new Date().toISOString() }).eq("id", id).select(COLS).single();
  if (!error) await closeHubTask(id);
  return error ? null : (data as Note);
}
async function closeHubTask(id: number) { const sb = serviceClient(); if (!sb) return; await sb.from("sh_tasks").update({ done: true, done_at: new Date().toISOString() }).eq("ext_key", "note24:" + id).eq("done", false); }
