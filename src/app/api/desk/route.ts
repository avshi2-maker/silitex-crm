// route.ts (src/app/api/desk/route.ts) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 SILITEX DESK. Partner (x-partner header from the middleware) or owner (PIN gate).
// GET → the questions (partner: no private notes). POST {action}: "answer" {id, answer, files, none, by?} · "forward" {id} (e-mail to Eleonora) · "create" (owner only) {q, he, product, project, lead, prio, cat}.
import { NextResponse } from "next/server";
import { deskAll, toDesk, answerQ, forwardQ, createQ } from "@/lib/desk";
import { logPartner } from "@/lib/partner-usage";
import type { FqFile } from "@/lib/fq-types";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export async function GET(req: Request) {
  const partner = req.headers.get("x-partner");
  const items = (await deskAll()).map((f) => toDesk(f, !partner));
  if (partner) logPartner({ partner, path: "/desk", kind: "view" });
  return NextResponse.json({ items, partner: partner || null });
}
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner"); const b = await req.json().catch(() => ({}));
  const by = partner ? cap(partner) : String(b.by || "Avshi").slice(0, 40);
  if (b.action === "answer") {
    const files = (Array.isArray(b.files) ? b.files : []).filter((x: FqFile) => x && typeof x.url === "string" && /^https:\/\/res\.cloudinary\.com\//.test(x.url)).map((x: FqFile) => ({ name: String(x.name || "file").slice(0, 120), url: x.url })).slice(0, 6);
    const r = await answerQ(String(b.id || ""), by, String(b.answer || ""), files, !!b.none);
    if ("error" in r) return NextResponse.json(r, { status: 400 });
    if (partner) logPartner({ partner, path: "/desk", kind: "view", question: "[desk answer] " + r.q.q.slice(0, 200) });
    return NextResponse.json({ ok: true, item: toDesk(r.q, !partner), kb: r.kb });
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
  return NextResponse.json({ error: "unknown action" }, { status: 400 });
}
