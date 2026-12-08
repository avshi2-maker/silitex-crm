// route.ts (src/app/api/cron/desk-mail/route.ts) · updated 08.12.2026 06:15 (Asia/Jerusalem) — v1.34.3 now 7 days a week · created 06.12.2026 17:30 — v1.30.0 📬 daily (vercel.json, every day 06:30 UTC, CRON_SECRET): ONE short mail to Federica when questions wait on the Silitex Desk (rule in lib/desk-mail). Sends nothing until DESK_MAIL_TO is set in Vercel.
import { NextResponse } from "next/server";
import { deskAll } from "@/lib/desk";
import { dailyDeskMail } from "@/lib/desk-mail";
export const runtime = "nodejs"; export const maxDuration = 60;
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== "Bearer " + secret) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const pending = (await deskAll()).filter((f) => f.status === "new" || f.status === "asked").map((f) => ({ created_at: f.created_at, fresh: !!f.x?.fresh }));
  return NextResponse.json({ pending: pending.length, ...(await dailyDeskMail(pending)) });
}
