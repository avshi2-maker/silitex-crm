// route.ts (src/app/api/cron/desk-weekly/route.ts) · updated 15.12.2026 06:30 (Asia/Jerusalem) — v1.74.0 ⏹ SWITCHED OFF 15/12/2026 (Avshi: no Friday communication — the shared portal replaced it): the schedule was removed from vercel.json, so nothing is sent. The route stays only for a manual ?dry=1 look at the text · created 09.12.2026 05:30 (Asia/Jerusalem) — v1.48.0 📰 Friday 16:00 UTC = 18:00 Israel winter / 19:00 summer (vercel.json, CRON_SECRET): weekly Desk digest to Federica + Eleonora (rule in lib/desk-weekly). ?dry=1 returns the text without sending.
import { NextResponse } from "next/server";
import { weeklyDeskDigest } from "@/lib/desk-weekly";
export const runtime = "nodejs"; export const maxDuration = 60;
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== "Bearer " + secret) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const dry = new URL(req.url).searchParams.get("dry") === "1";
  return NextResponse.json(await weeklyDeskDigest(dry));
}
