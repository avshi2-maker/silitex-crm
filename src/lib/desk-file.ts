// desk-file.ts (src/lib/desk-file.ts) · updated 15.12.2026 10:50 (Asia/Jerusalem) — v1.79.0 🇮🇹 every filed answer also calls the Hub (phone push) · closeDeskTasks() · docsTask(): one reminder + push per partner per day of sheet uploads · updated 13.12.2026 18:10 (Asia/Jerusalem) — v1.71.1 a Desk question that names its project in the text ("#SPR-0002 …") belongs to that project — the answer with the sample pickup details was missing from the project card and from the sample order · updated 13.12.2026 12:10 (Asia/Jerusalem) — v1.64.0 🧵 the knowledge-base document of an issue holds the WHOLE thread (first question, follow-ups, every answer) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 server only · "answers file themselves": one Silitex answer → knowledge base (with "name, date") · customer activity · #SPR project history · a task for Avshi (shows in the Hub's My day) · WhatsApp note. Nothing here ever throws — the answer itself is already saved.
import { serviceClient, saveKbServer } from "./server-data";
import { sendWhatsApp, oneLine } from "./whatsapp";
import { stamp } from "./desk-types";
import { fullQA, type Fq } from "./fq-types";
import type { KbDoc } from "./types";
import { nudgeHubAnswer } from "./hub-forward";
const today = () => new Date().toISOString().slice(0, 10);
export const projectOf = (f: Fq) => (f.x?.ref?.project || (f.note.match(/SPR-\d{3,}/i) || [""])[0] || (f.q.match(/#\s?(SPR-\d{3,})/i) || ["", ""])[1]).replace(/^#/, "").toUpperCase();
/** save text to the knowledge base as ONE document (id stable → a corrected answer replaces the old one) */
export async function kbSave(id: string, title: string, text: string, productRef: string): Promise<boolean> {
  const doc = { id, title: title.slice(0, 140), doc_type: "ANSWER" as unknown as KbDoc["doc_type"], product_ref: productRef, created_at: new Date().toISOString(), chunks: 1 };
  return saveKbServer(doc, [{ id: id + "-0", doc_id: id, title: doc.title, doc_type: "ANSWER", product_ref: productRef, text: text.slice(0, 6000) }]).catch(() => false);
}
export async function ownerTask(key: string, title: string, leadId = "silitex", leadName = "Silitex") {
  const sb = serviceClient(); if (!sb) return;
  await sb.from("tasks").upsert({ id: "task-desk-" + key, lead_id: leadId, lead_name: leadName, title: title.slice(0, 200), due: today(), cadence: "once", done: false, kind: "desk" });
}
/** the "X answered" reminders of one question are done (Avshi replied in the thread, closed it, or saved its prices) — the Hub stops its second push */
export async function closeDeskTasks(fqId: string): Promise<number> {
  const sb = serviceClient(); if (!sb) return 0;
  const r = await sb.from("tasks").update({ done: true }).like("id", "task-desk-" + fqId + "-%").eq("done", false).select("id"); return (r.data || []).length;
}
/** 📎 sheets uploaded on the documents checklist by a partner: ONE reminder per person per day (the count grows), Hub push on the first upload of the day */
export async function docsTask(partner: string): Promise<void> {
  const sb = serviceClient(); if (!sb) return; const day = today();
  const id = "task-desk-docs-" + partner.toLowerCase().replace(/[^a-z0-9]/g, "") + "-" + day.replace(/-/g, "");
  const n = (await sb.from("desk_doc_uploads").select("id", { count: "exact", head: true }).eq("by", partner).gte("at", day + "T00:00:00Z").is("removed_at", null)).count || 1;
  const had = (await sb.from("tasks").select("id,done").eq("id", id).maybeSingle()).data as { id: string; done: boolean } | null;
  const title = "🇮🇹 " + partner + " העלתה " + n + " דפי TDS / SDS — לבדוק ולפרסם באתר";
  if (had) { await sb.from("tasks").update({ title }).eq("id", id); return; }
  await sb.from("tasks").upsert({ id, lead_id: "silitex", lead_name: "Silitex", title, due: day, cadence: "once", done: false, kind: "desk" });
  await nudgeHubAnswer(id, title);
}
export async function fileAnswer(f: Fq): Promise<{ kb: boolean }> {
  const by = f.x?.by || "Silitex"; const when = stamp(f.answered_at || new Date().toISOString());
  const files = (f.x?.files || []).map((x) => x.name + " " + x.url).join("\n");
  const all = fullQA(f);
  const text = "Question (Sapirim → Silitex): " + all.q + "\nAnswer: " + all.a + (files ? "\nFiles:\n" + files : "") + "\n— " + by + ", " + when + " · Silitex Desk";
  const kb = await kbSave("ans-" + f.id, "Silitex answer · " + f.q, text, f.x?.ref?.product || "");
  try {
    const sb = serviceClient(); if (!sb) return { kb };
    const now = new Date().toISOString(); const line = "🇮🇹 " + by + ": " + f.q.slice(0, 120) + " → " + f.answer.slice(0, 300);
    for (const lead of f.leads || []) await sb.from("activities").insert({ id: "act-desk-" + f.id + "-" + Date.now().toString(36) + "-" + lead.slice(-4), lead_id: lead, at: now, kind: "silitex", text: line });
    const pid = projectOf(f);
    if (pid) { const p = (await sb.from("projects").select("id,version,history").eq("id", pid).maybeSingle()).data as { id: string; version: number; history: { v: number; at: string; text: string }[] } | null; if (p) await sb.from("projects").update({ history: [...(p.history || []), { v: p.version, at: now, text: line }], updated_at: now }).eq("id", pid); }
    const price = /€|\beur\b|\bprice\b|prezzo/i.test(f.answer);
    const key = f.id + "-" + Date.now().toString(36); const title = "🇮🇹 " + by + " ענתה: " + (f.x?.follow?.q || f.q).replace(/\s+/g, " ").slice(0, 110) + (price ? " · 💶 יש מחיר — לעדכן מחירון" : "") + (pid ? " · #" + pid : "");
    await ownerTask(key, title, (f.leads || [])[0] || "silitex");
    await nudgeHubAnswer("task-desk-" + key, title + " → " + f.answer.replace(/\s+/g, " ").slice(0, 120));
    await sendWhatsApp(oneLine("🇮🇹 Silitex Desk — " + by + " ענתה: " + f.q.slice(0, 140) + " → " + f.answer.slice(0, 400)));
  } catch { /* filing is best effort */ }
  return { kb };
}
