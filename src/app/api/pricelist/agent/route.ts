// route.ts (src/app/api/pricelist/agent/route.ts) · created 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 💶 PRICE AGENT (owner only). GET → the priced Silitex answers that wait for the OK (reads up to 3 unread answers per call; more = still unread) · POST {id, lines} → save the chosen lines to the price list and tick the reminders · POST {skip: id} → not a price for the list.
import { NextResponse } from "next/server";
import { pendingPrices, savePrices, skipPrices } from "@/lib/price-agent";
import type { AgentLine } from "@/lib/price-agent-types";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
export async function GET(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  return NextResponse.json(await pendingPrices(3));
}
export async function POST(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  if (b.skip) return NextResponse.json(await skipPrices(String(b.skip)));
  const r = await savePrices(String(b.id || ""), (Array.isArray(b.lines) ? b.lines : []) as AgentLine[]);
  return NextResponse.json(r, { status: r.ok ? 200 : 400 });
}
