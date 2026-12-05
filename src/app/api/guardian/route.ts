// route.ts (src/app/api/guardian/route.ts) · created 05.12.2026 07:35 (Asia/Jerusalem) — v1.25.0 🛡 Guardian Kit v1.1
// GET (owner PIN, middleware) → status + blocks (30 days) + devices + last two nightly counts + 24h knocks · POST {unblock: ip} · POST {run: true} = check now.
import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/server-data";
import { guardSummary } from "@/lib/guardian/report";
import { listBlocks, refreshBlocks, unblock } from "@/lib/guardian/blocklist";
import { listDevices } from "@/lib/guardian/devices";
import { compareDays, snapshotCounts } from "@/lib/guardian/dataWatch";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET() {
  const sb = serviceClient(); if (!sb) return NextResponse.json({ error: "no supabase" }, { status: 500 });
  const since = new Date(Date.now() - 86400000).toISOString();
  const [summary, blocks, devices, data, ev] = await Promise.all([guardSummary(sb), listBlocks(sb, 30), listDevices(sb), compareDays(sb),
    sb.from("guard_events").select("kind").gte("at", since).limit(20000)]);
  const knocks: Record<string, number> = {}; for (const r of ev.data || []) knocks[r.kind] = (knocks[r.kind] || 0) + 1;
  return NextResponse.json({ ok: true, summary, blocks, devices, data, knocks, now: new Date().toISOString() });
}

export async function POST(req: Request) {
  const sb = serviceClient(); if (!sb) return NextResponse.json({ error: "no supabase" }, { status: 500 });
  const b = await req.json().catch(() => ({}));
  if (typeof b.unblock === "string" && b.unblock) { await unblock(sb, b.unblock); return NextResponse.json({ ok: true }); }
  if (b.run) { const blocked = await refreshBlocks(sb); await snapshotCounts(sb); return NextResponse.json({ ok: true, blocked: blocked.length }); }
  return NextResponse.json({ error: "nothing to do" }, { status: 400 });
}
