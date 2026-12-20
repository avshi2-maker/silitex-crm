// route.ts (src/app/api/tasks-open/route.ts) · created 20.12.2026 07:35 (Asia/Jerusalem) — v1.87.0 ☀️ every OPEN task on the server (agent / project / order / desk / Claude-made) for My day — the browser adds the ones it does not have yet (behind the PIN gate)
import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/server-data";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
export async function GET() {
  const sb = serviceClient(); if (!sb) return NextResponse.json({ tasks: [], note: "no supabase" });
  const r = await sb.from("tasks").select("*").eq("done", false).order("due", { ascending: true }).limit(1000);
  if (r.error) return NextResponse.json({ tasks: [], error: r.error.message }, { status: 500 });
  return NextResponse.json({ tasks: r.data || [] });
}
