// route.ts (src/app/api/desk/notes/route.ts) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 partner "share" / "unshare" {id, note} · created 09.12.2026 15:45 (Asia/Jerusalem) — v1.52.0 💬 notes between Federica / Eleonora and Avshi inside the portal. GET: partner → her own notes + Avshi's replies · owner → all partner notes. POST (owner only): "reply" {id, text} → saved, shown on her Desk, short mail to the shared Silitex mailbox · "toq" {id, q, who, project, product, reply} → the note becomes a Desk question she can answer + the reply.
import { NextResponse } from "next/server";
import { partnerNotes, notesFor, replyFeedback, shareNote, type Note } from "@/lib/partner-feedback";
import { createQ, toDesk } from "@/lib/desk";
import { deskMail, DESK_URL } from "@/lib/desk-mail";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
async function tell(n: Note) {
  const to = process.env.DESK_MAIL_TO; if (!to) return false;
  const text = ["Dear " + cap(n.partner) + ",", "", "Avshi replied to your note on the Sapirim portal:", "", "Your note: " + n.message.replace(/\s+/g, " ").slice(0, 300), "", "Reply: " + (n.reply || ""), "", "You can see it on your Desk: " + DESK_URL, "", "Avshi Sapir · Sapirim · Israel"].join("\n");
  return (await deskMail(to, "Sapirim portal — Avshi replied to your note", text)).sent;
}
export async function GET(req: Request) {
  const partner = req.headers.get("x-partner");
  return NextResponse.json({ notes: partner ? await notesFor(partner) : await partnerNotes(), partner: partner || null });
}
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner"); const b = await req.json().catch(() => ({}));
  if (partner && b.action !== "share" && b.action !== "unshare") return NextResponse.json({ error: "owner only" }, { status: 403 });
  const id = Number(b.id); if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  if (partner) { const n = await shareNote(id, partner, b.action === "share", String(b.note || "")); return typeof n === "string" ? NextResponse.json({ error: n }, { status: 400 }) : NextResponse.json({ ok: true, note: n }); }
  if (b.action === "reply") {
    const text = String(b.text || "").trim(); if (text.length < 2) return NextResponse.json({ error: "reply required" }, { status: 400 });
    const n = await replyFeedback(id, text); if (!n) return NextResponse.json({ error: "not saved" }, { status: 500 });
    return NextResponse.json({ ok: true, note: n, mailed: await tell(n) });
  }
  if (b.action === "toq") {
    const r = await createQ({ q: String(b.q || ""), who: b.who, project: b.project, product: b.product, cat: b.cat, prio: "important" });
    if ("error" in r) return NextResponse.json(r, { status: 400 });
    const n = await replyFeedback(id, String(b.reply || "").trim() || "I added it to your Desk as a question — you can answer it there. Thank you!");
    return NextResponse.json({ ok: true, note: n, item: toDesk(r.q, true), mailed: n ? await tell(n) : false });
  }
  return NextResponse.json({ error: "unknown action" }, { status: 400 });
}
