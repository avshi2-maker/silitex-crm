// route.ts (src/app/api/offers/route.ts) · created 11.12.2026 12:10 (Asia/Jerusalem) — v1.54.0 📄 official price offers (owner only — behind the PIN gate, partners get 403 from the middleware). GET ?project=SPR-… → {offers, terms} · POST "save" {offer} → upsert (offers table) · POST "term" {text} → a new payment term for the list (offer_terms).
import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/server-data";
import type { Offer } from "@/lib/offer";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const sb = serviceClient(); if (!sb) return NextResponse.json({ offers: [], terms: [] });
  const project = new URL(req.url).searchParams.get("project") || "";
  const q = sb.from("offers").select("id, project_id, data, updated_at").order("created_at", { ascending: false }).limit(50);
  const [o, t] = await Promise.all([project ? q.eq("project_id", project) : q, sb.from("offer_terms").select("id, text").eq("kind", "payment").order("id")]);
  return NextResponse.json({ offers: (o.data || []).map((r) => r.data as Offer), terms: (t.data || []).map((r) => r.text as string) });
}
export async function POST(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const sb = serviceClient(); if (!sb) return NextResponse.json({ error: "no db" }, { status: 500 });
  const b = await req.json().catch(() => ({}));
  if (b.action === "term") {
    const text = String(b.text || "").trim().slice(0, 400); if (text.length < 5) return NextResponse.json({ error: "term too short" }, { status: 400 });
    const r = await sb.from("offer_terms").insert({ kind: "payment", text }); return r.error ? NextResponse.json({ error: r.error.message }, { status: 500 }) : NextResponse.json({ ok: true });
  }
  if (b.action === "save") {
    const o = b.offer as Offer; if (!o?.id || !/^Q-[A-Z0-9-]+$/i.test(o.id)) return NextResponse.json({ error: "offer id" }, { status: 400 });
    const r = await sb.from("offers").upsert({ id: o.id, project_id: o.project_id || null, lead_id: o.lead_id || null, data: o, updated_at: new Date().toISOString() });
    return r.error ? NextResponse.json({ error: r.error.message }, { status: 500 }) : NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "unknown action" }, { status: 400 });
}
