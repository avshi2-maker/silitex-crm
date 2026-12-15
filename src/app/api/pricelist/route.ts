// route.ts (src/app/api/pricelist/route.ts) · updated 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 the upsert moved to lib/pricelist-save (shared with the price agent) · created 13.11.2026 13:25 (Asia/Jerusalem) — v1.11.0 💶 Silitex price list (behind the PIN gate, owner only — partners get 403 from the middleware)
// GET → all price_list rows · PUT {row} → upsert one product; a changed / new pack price is appended to history (never lost) · PUT {rows} → many at once (AI quote import)
import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/server-data";
import type { PriceRow } from "@/lib/pricelist";
import { upsertPrice } from "@/lib/pricelist-save";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";

export async function GET() {
  const sb = serviceClient(); if (!sb) return NextResponse.json({ rows: [], note: "no supabase" });
  const r = await sb.from("price_list").select("*").limit(2000);
  if (r.error) return NextResponse.json({ rows: [], error: r.error.message, missing: /does not exist|schema cache/i.test(r.error.message) });
  return NextResponse.json({ rows: r.data || [] });
}

export async function PUT(req: Request) {
  const sb = serviceClient(); if (!sb) return NextResponse.json({ error: "no supabase" }, { status: 500 });
  const b = (await req.json()) as { row?: Partial<PriceRow>; rows?: Partial<PriceRow>[] };
  try {
    const list = b.rows || (b.row ? [b.row] : []); const saved: PriceRow[] = [];
    for (const r of list) saved.push(await upsertPrice(sb, r));
    return NextResponse.json({ saved });
  } catch (e: unknown) { return NextResponse.json({ error: e instanceof Error ? e.message : "save failed" }, { status: 500 }); }
}
