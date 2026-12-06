// route.ts (src/app/api/desk/knowledge/route.ts) · created 06.12.2026 17:45 (Asia/Jerusalem) — v1.30.1 📬 GET → the website-knowledge pages (read-only, partner + owner) · POST {id, title, message} "this is wrong / outdated" → stored as partner feedback + e-mail to Avshi + a task in his day (Hub).
import { NextResponse } from "next/server";
import { kbPages } from "@/lib/desk-kb";
import { storeFeedback, emailFeedback } from "@/lib/partner-feedback";
import { ownerTask } from "@/lib/desk-file";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() { return NextResponse.json({ items: await kbPages() }); }
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner") || "owner-test";
  const { id, title, message } = await req.json().catch(() => ({}));
  if (!id || !message || String(message).trim().length < 3) return NextResponse.json({ error: "message required" }, { status: 400 });
  const who = partner.charAt(0).toUpperCase() + partner.slice(1);
  const f = { partner, page: "/desk/knowledge", topic: ("Correction · " + String(title || id)).slice(0, 120), message: String(message).slice(0, 4000), lang: "en" };
  const fid = await storeFeedback(f); const mail = await emailFeedback(f);
  await ownerTask("kb-" + Date.now().toString(36), "🇮🇹 " + who + " תיקנה ידע מוצר: " + String(title || id).slice(0, 80) + " — " + f.message.slice(0, 90)).catch(() => {});
  return NextResponse.json({ ok: true, id: fid, mailed: mail.sent });
}
