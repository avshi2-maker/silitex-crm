// route.ts (src/app/api/desk/latest/route.ts) · created 15.12.2026 06:30 (Asia/Jerusalem) — v1.74.0 🆕 owner only (partners 403). GET → the newest answers and sheet uploads of Federica and Eleonora on the shared portal (lib/desk-latest).
import { NextResponse } from "next/server";
import { latestFromSilitex } from "@/lib/desk-latest";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  return NextResponse.json({ items: await latestFromSilitex(8) });
}
