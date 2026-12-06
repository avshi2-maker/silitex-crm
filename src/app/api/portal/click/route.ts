// route.ts (src/app/api/portal/click/route.ts) · created 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 POST (public, own site only): one row per contact click on www.sapirim.com (kind · place · page · language · country — no IP, no personal data). GET (owner PIN): last 7 days vs the 7 days before, per kind → /leads card.
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { serviceClient } from "@/lib/server-data";
import { GATE_COOKIE, gateToken } from "@/lib/gate";
export const runtime = "nodejs";
const KINDS = ["whatsapp", "call", "mail", "form_open", "form_sent", "match_sent"];
const OWN = /(^|\.)sapirim\.com$|(^|\.)marble-art\.co\.il$|^localhost$/;
const cut = (v: unknown, n: number) => String(v ?? "").replace(/[^\w\-/.?=&%א-ת ]/g, "").slice(0, n);
export async function POST(req: Request) {
  try {
    const from = req.headers.get("origin") || req.headers.get("referer") || ""; let host = ""; try { host = new URL(from).hostname; } catch {}
    const ua = req.headers.get("user-agent") || "";
    if (!OWN.test(host) || /bot|crawl|spider|headless|curl|python|wget/i.test(ua)) return new NextResponse(null, { status: 204 });
    const j = JSON.parse((await req.text()).slice(0, 600)) as Record<string, unknown>;
    if (!KINDS.includes(String(j.kind))) return new NextResponse(null, { status: 204 });
    const sb = serviceClient();
    if (sb) await sb.from("portal_clicks").insert({ kind: String(j.kind), place: cut(j.place, 30), path: cut(j.path, 160), lang: cut(j.lang, 5), country: cut(req.headers.get("x-vercel-ip-country"), 3) });
  } catch {}
  return new NextResponse(null, { status: 204 });
}
export async function GET() {
  const pin = process.env.ACCESS_PIN;
  if (pin && (await cookies()).get(GATE_COOKIE)?.value !== (await gateToken(pin))) return NextResponse.json({ error: "locked" }, { status: 401 });
  const sb = serviceClient(); if (!sb) return NextResponse.json({ note: "no supabase" });
  const d7 = Date.now() - 7 * 864e5; const since = new Date(d7 - 7 * 864e5).toISOString();
  const r = await sb.from("portal_clicks").select("at,kind").gte("at", since).limit(5000);
  if (r.error) return NextResponse.json({ note: r.error.message });
  const week: Record<string, number> = {}; const prev: Record<string, number> = {};
  for (const k of KINDS) { week[k] = 0; prev[k] = 0; }
  for (const row of r.data || []) { const t = new Date(row.at as string).getTime(); const b = t >= d7 ? week : prev; b[row.kind as string] = (b[row.kind as string] || 0) + 1; }
  return NextResponse.json({ week, prev });
}
