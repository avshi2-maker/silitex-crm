// route.ts (src/app/api/cron/desk-mail/route.ts) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 a shared item counts for both; shared notes get a line · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 daily (vercel.json, Sun–Fri 06:30 UTC, CRON_SECRET): ONE short mail to Federica when questions wait on the Silitex Desk (rule in lib/desk-mail). Sends nothing until DESK_MAIL_TO is set in Vercel.
import { NextResponse } from "next/server";
import { deskAll } from "@/lib/desk";
import { dailyDeskMail } from "@/lib/desk-mail";
import { listArticles } from "@/lib/desk-articles";
import { sharedNotes } from "@/lib/partner-feedback";
import { soloOf } from "@/lib/desk-types";
import type { DeskShare } from "@/lib/fq-types";
export const runtime = "nodejs"; export const maxDuration = 60;
/** a shared item counts for both, and as new from the moment it was shared */
const mailWho = (who: string, at: string, s?: DeskShare | null) => (s && soloOf(who) ? { who: "Federica + Eleonora", created_at: s.at > at ? s.at : at } : { who, created_at: at });
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== "Bearer " + secret) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const pending = (await deskAll()).filter((f) => f.status === "new" || f.status === "asked").map((f) => ({ fresh: !!f.x?.fresh, ...mailWho(f.who, f.created_at, f.x?.share) }));
  const arts = (await listArticles("cron").catch(() => [])).filter((a) => a.status === "sent").map((a) => { const m = mailWho(a.who, a.sent_at || "", a.share); return { sent_at: m.created_at || null, who: m.who }; });
  return NextResponse.json({ pending: pending.length, articles: arts.length, ...(await dailyDeskMail(pending, arts, await sharedNotes().catch(() => []))) });
}
