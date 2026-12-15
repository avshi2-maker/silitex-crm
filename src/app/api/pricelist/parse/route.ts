// route.ts (src/app/api/pricelist/parse/route.ts) · updated 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 the reader itself moved to lib/price-read (shared with the price agent) · created 13.11.2026 13:30 (Asia/Jerusalem) — v1.11.0 📥 Silitex quote mail → price lines (AI) for the price list
// GET  → the latest Silitex mails in the Hub that carry a price (€ / EUR / /kg) — one click loads the mail into the reader
// POST {text, at?} → Claude reads the quote → {lines:[{product, code, pack_label, kg, eur_kg, incoterm, countertype, inci, cas, note}], usage}
import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/server-data";
import { readQuote } from "@/lib/price-read";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";

export async function GET() {
  const sb = serviceClient(); if (!sb) return NextResponse.json({ mails: [] });
  const r = await sb.from("hub_messages").select("id,at,from,body,thread_id").ilike("from", "%silitex.it%").or("body.ilike.%€%,body.ilike.% eur%,body.ilike.%/kg%,body.ilike.%price%").order("at", { ascending: false }).limit(15);
  const ids = Array.from(new Set((r.data || []).map((m) => m.thread_id).filter(Boolean)));
  const th = ids.length ? (await sb.from("threads").select("id,subject").in("id", ids)).data || [] : [];
  const subj = new Map(th.map((t) => [t.id, t.subject]));
  const mails = (r.data || []).map((m) => ({ id: m.id, at: m.at, from: String(m.from || "").replace(/<.*>/, "").trim(), subject: subj.get(m.thread_id) || "", body: String(m.body || "").split(/\n_{8,}|\nDa: |\nFrom: /)[0].slice(0, 6000) }));
  return NextResponse.json({ mails });
}

export async function POST(req: Request) {
  const b = (await req.json()) as { text?: string; at?: string };
  const text = (b.text || "").trim(); if (text.length < 20) return NextResponse.json({ error: "empty text" }, { status: 400 });
  const at = b.at || new Date().toISOString().slice(0, 10);
  try { return NextResponse.json(await readQuote(text, at)); } catch (e: unknown) { return NextResponse.json({ error: e instanceof Error ? e.message : "AI failed" }, { status: 500 }); }
}
