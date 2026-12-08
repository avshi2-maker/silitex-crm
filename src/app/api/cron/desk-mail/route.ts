// route.ts (src/app/api/cron/desk-mail/route.ts) · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 daily (vercel.json, Sun–Fri 06:30 UTC, CRON_SECRET): ONE short mail to Federica when questions wait on the Silitex Desk (rule in lib/desk-mail). Sends nothing until DESK_MAIL_TO is set in Vercel.
import { NextResponse } from "next/server";
import { deskAll } from "@/lib/desk";
import { dailyDeskMail } from "@/lib/desk-mail";
import { listArticles } from "@/lib/desk-articles";
export const runtime = "nodejs"; export const maxDuration = 60;
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== "Bearer " + secret) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const pending = (await deskAll()).filter((f) => f.status === "new" || f.status === "asked").map((f) => ({ created_at: f.created_at, fresh: !!f.x?.fresh, who: f.who }));
  const arts = (await listArticles("cron").catch(() => [])).filter((a) => a.status === "sent").map((a) => ({ sent_at: a.sent_at, who: a.who }));
  return NextResponse.json({ pending: pending.length, articles: arts.length, ...(await dailyDeskMail(pending, arts)) });
}
