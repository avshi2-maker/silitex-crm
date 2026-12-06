// route.ts (src/app/api/desk/focus/route.ts) · updated 06.12.2026 19:00 (Asia/Jerusalem) — v1.32.1 owner POST {share?, names?} · created 06.12.2026 18:40 — v1.32.0 🎯 FOCUS MAP. GET → the industries with their customers and ticks (partner: only after Avshi shared the map). POST → partner: {items:[{industry, mark, remark, picks}], missing} · owner: {share: true|false}.
import { NextResponse } from "next/server";
import { focusData, partnerFocus, setShared } from "@/lib/desk-focus";
import { logPartner } from "@/lib/partner-usage";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
export async function GET(req: Request) { return NextResponse.json(await focusData(req.headers.get("x-partner"))); }
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner"); const b = await req.json().catch(() => ({}));
  if (!partner) { if (typeof b.share !== "boolean" && typeof b.names !== "boolean") return NextResponse.json({ error: "share or names required" }, { status: 400 }); const ok = await setShared({ share: b.share, names: b.names }); return ok ? NextResponse.json({ ok: true, data: await focusData(null) }) : NextResponse.json({ error: "not saved" }, { status: 500 }); }
  const saved = await partnerFocus(partner.charAt(0).toUpperCase() + partner.slice(1), b);
  if (saved < 0) return NextResponse.json({ error: "not saved" }, { status: 500 });
  logPartner({ partner, path: "/desk/focus", kind: "view", question: "[focus map] " + saved + " rows saved" });
  return NextResponse.json({ ok: true, saved, data: await focusData(partner) });
}
