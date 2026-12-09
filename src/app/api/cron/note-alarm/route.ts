// route.ts (src/app/api/cron/note-alarm/route.ts) · created 09.12.2026 16:05 (Asia/Jerusalem) — v1.53.0 ⏰ hourly (vercel.json, CRON_SECRET): a note from Federica / Eleonora with no reply after 24 h → one task in Sapirim Hub (sh_tasks, workspace silitex, ext_key note24:<id>, link /mydesk). The task closes itself when Avshi replies (lib/partner-feedback).
import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/server-data";
export const runtime = "nodejs"; export const maxDuration = 60;
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== "Bearer " + secret) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const sb = serviceClient(); if (!sb) return NextResponse.json({ error: "no db" }, { status: 500 });
  const cut = new Date(Date.now() - 24 * 3600e3).toISOString(); const old = new Date(Date.now() - 30 * 864e5).toISOString();
  const { data } = await sb.from("partner_feedback").select("id, at, partner, message").in("partner", ["federica", "eleonora"]).is("replied_at", null).lt("at", cut).gt("at", old);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem" }).format(new Date()); let created = 0;
  for (const n of data || []) {
    const who = n.partner === "eleonora" ? "לאלאונורה" : "לפדריקה"; const gist = String(n.message).replace(/\s+/g, " ").replace(/^(good morning|hello|hi)[,!.\s]*/i, "").slice(0, 90);
    const ins = await sb.from("sh_tasks").insert({ workspace: "silitex", title: "⏰ לענות " + who + " בפורטל (מחכה מעל 24 שעות): " + gist, due: today, source: "silitex-notes", source_url: "https://silitex.marble-art.co.il/mydesk", ext_key: "note24:" + n.id });
    if (!ins.error) created++;
  }
  return NextResponse.json({ waiting: (data || []).length, created });
}
