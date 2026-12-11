// route.ts (src/app/api/offers/route.ts) · updated 11.12.2026 12:40 (Asia/Jerusalem) — v1.55.0 "sent" {offer, follow_up} → status sent + 🔔 follow-up task in Sapirim Hub (sh_tasks, workspace silitex, ext_key offer:<id>; re-send moves the date) · created 11.12.2026 12:10 (Asia/Jerusalem) — v1.54.0 📄 official price offers (owner only — behind the PIN gate, partners get 403 from the middleware). GET ?project=SPR-… → {offers, terms} · POST "save" {offer} → upsert (offers table) · POST "term" {text} → a new payment term for the list (offer_terms).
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
  if (b.action === "sent") {
    const o = b.offer as Offer; if (!o?.id || !/^Q-[A-Z0-9-]+$/i.test(o.id)) return NextResponse.json({ error: "offer id" }, { status: 400 });
    const due = /^\d{4}-\d{2}-\d{2}$/.test(String(b.follow_up || "")) ? String(b.follow_up) : null;
    const n: Offer = { ...o, status: "sent", sent_at: o.sent_at || new Date().toISOString(), follow_up: due };
    const w = await sb.from("offers").upsert({ id: n.id, project_id: n.project_id || null, lead_id: n.lead_id || null, data: n, updated_at: new Date().toISOString() });
    if (w.error) return NextResponse.json({ error: w.error.message }, { status: 500 });
    let hub = false;
    if (due) {
      const key = "offer:" + n.id; const total = n.lines.reduce((s, l) => s + (l.silitexEurKg + l.commissionEurKg) * l.packKg * l.packs, 0);
      const title = "🔔 מעקב הצעת מחיר " + n.id + " — " + (n.customer.company || "") + " (€" + total.toFixed(2) + ")" + (n.customer.contact ? " · " + n.customer.contact : "");
      const url = "https://silitex.marble-art.co.il/offer?project=" + encodeURIComponent(n.project_id || "") + "&id=" + encodeURIComponent(n.id);
      const ex = (await sb.from("sh_tasks").select("id").eq("ext_key", key).maybeSingle()).data;
      const r = ex ? await sb.from("sh_tasks").update({ title, due, done: false, done_at: null, source_url: url }).eq("id", ex.id) : await sb.from("sh_tasks").insert({ workspace: "silitex", title, due, source: "silitex-offers", source_url: url, ext_key: key });
      hub = !r.error;
    }
    return NextResponse.json({ ok: true, offer: n, hub });
  }
  if (b.action === "save") {
    const o = b.offer as Offer; if (!o?.id || !/^Q-[A-Z0-9-]+$/i.test(o.id)) return NextResponse.json({ error: "offer id" }, { status: 400 });
    const r = await sb.from("offers").upsert({ id: o.id, project_id: o.project_id || null, lead_id: o.lead_id || null, data: o, updated_at: new Date().toISOString() });
    return r.error ? NextResponse.json({ error: r.error.message }, { status: 500 }) : NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "unknown action" }, { status: 400 });
}
