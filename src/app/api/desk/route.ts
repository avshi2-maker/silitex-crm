// route.ts (src/app/api/desk/route.ts) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 partner actions "share" {id, note} · "unshare" {id} · updated 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 📎 create / followup take files · updated 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 💶 a new answer is handed to the price agent (read at once when it holds a price) · updated 15.12.2026 07:30 (Asia/Jerusalem) — v1.77.0 followup takes who (Federica / Eleonora / both) · updated 15.12.2026 07:10 (Asia/Jerusalem) — v1.75.0 ✨ POST {action: 'draft', id, he} → an English reply drafted from Avshi's one-line note (owner only) · updated 13.12.2026 18:55 (Asia/Jerusalem) — v1.72.0 👁 owner GET also returns the last portal visit of Federica and Eleonora (summary line on My Desk) · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.66.0 📎 an answer with files: their text is read into the knowledge base right after the reply (after()) · updated 13.12.2026 12:10 (Asia/Jerusalem) — v1.64.0 🧵 owner actions "followup" {id, q, he} · "done" {id} (issue closed, time-stamped) · "resend" {id}; a partner's GET stamps her waiting questions as read · updated 11.12.2026 12:55 (Asia/Jerusalem) — v1.55.1 #SPR shown on questions linked only to a customer · updated 09.12.2026 05:40 (Asia/Jerusalem) — v1.49.0 owner actions "edit" {id, q, who, cat} · "close" {ids} (remove from the waiting list, restorable) · "reopen" {ids} · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 SILITEX DESK. Partner (x-partner header from the middleware) or owner (PIN gate).
// GET → the questions (partner: no private notes). POST {action}: "answer" {id, answer, files, none, by?} · "forward" {id} (e-mail to Eleonora) · "create" (owner only) {q, he, product, project, lead, prio, cat}.
import { serviceClient } from "@/lib/server-data";
import { NextResponse, after } from "next/server";
import { indexNew } from "@/lib/desk-docs";
import { deskAll, toDesk, answerQ, forwardQ, createQ, editQ, setClosed, projectsByLead, followUp, closeDone, resendQ, markSeen, shareQ } from "@/lib/desk";
import { logPartner } from "@/lib/partner-usage";
import type { FqFile } from "@/lib/fq-types";
import { fullQA } from "@/lib/fq-types";
import { draftReply } from "@/lib/desk-ai";
import { readNew } from "@/lib/price-agent";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export async function GET(req: Request) {
  const partner = req.headers.get("x-partner");
  const [raw, byLead] = await Promise.all([deskAll(), projectsByLead()]);
  const all = partner ? await markSeen(partner, raw) : raw;
  const items = all.map((f) => toDesk(f, !partner, byLead));
  if (partner) logPartner({ partner, path: "/desk", kind: "view" });
  if (partner) return NextResponse.json({ items, partner });
  const sb = serviceClient(); const last: Record<string, string> = {};
  if (sb) await Promise.all(["federica", "eleonora"].map(async (p) => { const r = await sb.from("partner_usage").select("at").eq("partner", p).order("at", { ascending: false }).limit(1); const at = (r.data as { at: string }[] | null)?.[0]?.at; if (at) last[p] = at; }));
  return NextResponse.json({ items, partner: null, last });
}
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner"); const b = await req.json().catch(() => ({}));
  const by = partner ? cap(partner) : String(b.by || "Avshi").slice(0, 40);
  if (b.action === "answer") {
    const files = (Array.isArray(b.files) ? b.files : []).filter((x: FqFile) => x && typeof x.url === "string" && /^https:\/\/res\.cloudinary\.com\//.test(x.url)).map((x: FqFile) => ({ name: String(x.name || "file").slice(0, 120), url: x.url })).slice(0, 6);
    const r = await answerQ(String(b.id || ""), by, String(b.answer || ""), files, !!b.none);
    if ("error" in r) return NextResponse.json(r, { status: 400 });
    { const qid = r.q.id; const withFiles = files.length > 0; after(async () => { if (withFiles) await indexNew(qid); await readNew(qid); }); }
    if (partner) logPartner({ partner, path: "/desk", kind: "view", question: "[desk answer] " + r.q.q.slice(0, 200) });
    return NextResponse.json({ ok: true, item: toDesk(r.q, !partner), kb: r.kb });
  }
  if (b.action === "share" || b.action === "unshare") {
    if (!partner) return NextResponse.json({ error: "partners only" }, { status: 403 });
    const r = await shareQ(String(b.id || ""), partner, b.action === "share", String(b.note || "")); if ("error" in r) return NextResponse.json(r, { status: 400 });
    logPartner({ partner, path: "/desk", kind: "view", question: "[desk " + b.action + "] " + r.q.q.slice(0, 200) });
    return NextResponse.json({ ok: true, item: toDesk(r.q, false, await projectsByLead()) });
  }
  if (b.action === "forward") {
    const r = await forwardQ(String(b.id || ""), by);
    return "error" in r ? NextResponse.json(r, { status: 400 }) : NextResponse.json({ ok: true, item: toDesk(r.q, !partner), mailed: r.mailed });
  }
  if (b.action === "create") {
    if (partner) return NextResponse.json({ error: "owner only" }, { status: 403 });
    const r = await createQ(b);
    return "error" in r ? NextResponse.json(r, { status: 400 }) : NextResponse.json({ ok: true, item: toDesk(r.q, true) });
  }
  if (b.action === "edit" || b.action === "close" || b.action === "reopen") {
    if (partner) return NextResponse.json({ error: "owner only" }, { status: 403 });
    if (b.action === "edit") { const r = await editQ(String(b.id || ""), { q: b.q, who: b.who, cat: b.cat }); return "error" in r ? NextResponse.json(r, { status: 400 }) : NextResponse.json({ ok: true, item: toDesk(r.q, true) }); }
    const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).slice(0, 200);
    const r = await setClosed(ids, b.action === "close");
    return "error" in r ? NextResponse.json(r, { status: 400 }) : NextResponse.json({ ok: true, items: r.items.map((f) => toDesk(f, true)) });
  }
  if (b.action === "draft") {
    if (partner) return NextResponse.json({ error: "owner only" }, { status: 403 });
    const f = (await deskAll()).find((x) => x.id === String(b.id || "")); if (!f) return NextResponse.json({ error: "question not found" }, { status: 404 });
    const he = String(b.he || "").trim(); if (he.length < 3) return NextResponse.json({ error: "כתוב שורה אחת: מה לענות" }, { status: 400 });
    try { const qa = fullQA(f); const r = await draftReply(qa.q, qa.a, he); return NextResponse.json({ ok: true, text: r.text, usage: r.usage }); } catch { return NextResponse.json({ error: "ה-AI לא ענה — נסה שוב" }, { status: 502 }); }
  }
  if (b.action === "followup" || b.action === "done" || b.action === "resend") {
    if (partner) return NextResponse.json({ error: "owner only" }, { status: 403 });
    const id = String(b.id || "");
    const r = b.action === "followup" ? await followUp(id, String(b.q || ""), String(b.he || ""), String(b.who || ""), b.files) : b.action === "done" ? await closeDone(id) : await resendQ(id);
    if ("error" in r) return NextResponse.json(r, { status: 400 });
    return NextResponse.json({ ok: true, item: toDesk(r.q, true, await projectsByLead()), mailed: "mailed" in r ? r.mailed : undefined });
  }
  return NextResponse.json({ error: "unknown action" }, { status: 400 });
}
