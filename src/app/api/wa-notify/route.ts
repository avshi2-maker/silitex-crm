// route.ts (src/app/api/wa-notify/route.ts) · created 06.12.2026 09:55 (Asia/Jerusalem) — v1.26.0 🔔 WhatsApp note to Avshi on request of the Sapirim Hub
// The Hub has no WhatsApp token. POST {text} with header x-hub-wa-key = HUB_WA_KEY → sendWhatsApp(text) to Avshi's own number
// (free text inside the 24 h window, otherwise the approved template). First user: the Marble Art instant lead alert.
import { NextResponse } from "next/server";
import { sendWhatsApp } from "@/lib/whatsapp";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 30;
export async function POST(req: Request) {
  const key = process.env.HUB_WA_KEY;
  if (!key || req.headers.get("x-hub-wa-key") !== key) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const b = (await req.json().catch(() => null)) as { text?: string } | null;
  const text = String(b?.text || "").trim();
  if (!text) return NextResponse.json({ error: "text required" }, { status: 400 });
  const r = await sendWhatsApp(text.slice(0, 3500));
  return NextResponse.json({ ok: r.sent, provider: r.provider, error: r.error ? String(r.error).slice(0, 300) : undefined });
}
