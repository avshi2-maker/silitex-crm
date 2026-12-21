// route.ts (src/app/api/hub/mail-files/route.ts) · created 21.12.2026 09:00 (Asia/Jerusalem) — v1.89.0 📧 another CRM (Artfloor) asks for ONE customer's Outlook attachments: POST { ticket } — the ticket is a one-time row the CRM wrote in hub_mail_pull (shared database, ≤ 5 min old, used once) = the proof, no shared password.
// Uses the same stored Outlook token as the sync (refresh only — never a Microsoft sign-in; a failure is reported, not retried).
import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/server-data";
import { accessToken } from "@/lib/outlook";
import { mailFilesFrom } from "@/lib/mail-attach";
export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as { ticket?: string };
  const ticket = String(b.ticket || "");
  if (!/^[a-f0-9]{48}$/.test(ticket)) return NextResponse.json({ error: "bad ticket" }, { status: 401 });
  const sb = serviceClient(); if (!sb) return NextResponse.json({ error: "no database" }, { status: 500 });
  const since = new Date(Date.now() - 5 * 60000).toISOString();
  const { data } = await sb.from("hub_mail_pull").update({ used_at: new Date().toISOString() }).eq("token", ticket).is("used_at", null).gte("created_at", since).select("email").maybeSingle();
  const email = (data as { email?: string } | null)?.email?.toLowerCase() || "";
  if (!email) return NextResponse.json({ error: "ticket expired or used" }, { status: 401 });
  try {
    const access = await accessToken();
    const files = await mailFilesFrom(email, access);
    return NextResponse.json({ ok: true, files });
  } catch (e) { return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : "Outlook error" }, { status: 502 }); }
}
