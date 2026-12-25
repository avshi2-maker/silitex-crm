// route.ts (src/app/api/desk/summary/route.ts) · created 09.12.2026 05:30 (Asia/Jerusalem) — v1.48.0 📬 one-line Desk status for the partner home tile: items waiting (partner: own + shared only) + last answer (date + who). No usage log (home loads are not Desk views).
import { NextResponse } from "next/server";
import { deskAll } from "@/lib/desk";
import { seesIt } from "@/lib/desk-types";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const partner = (req.headers.get("x-partner") || "").toLowerCase();
  const all = await deskAll();
  const waiting = all.filter((f) => (f.status === "new" || f.status === "asked") && seesIt({ who: f.who, share: f.x?.share }, partner)).length;
  const last = all.filter((f) => f.status === "answered" && f.answered_at).sort((a, b) => String(b.answered_at).localeCompare(String(a.answered_at)))[0];
  return NextResponse.json({ waiting, last: last ? { at: last.answered_at, by: last.x?.by || "" } : null });
}
