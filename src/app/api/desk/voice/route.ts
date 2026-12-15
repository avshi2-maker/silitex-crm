// route.ts (src/app/api/desk/voice/route.ts) · created 15.12.2026 07:10 (Asia/Jerusalem) — v1.75.0 🎤 POST {url} → the text of a short voice answer recorded on the Desk (what was heard + English). Partner (Federica / Eleonora / Silitex lab) or owner. Nothing is saved here — the partner reads the text and presses Send answer.
import { NextResponse } from "next/server";
import { voiceToText } from "@/lib/desk-voice";
import { logPartner } from "@/lib/partner-usage";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner"); const b = await req.json().catch(() => ({}));
  const v = await voiceToText(String(b.url || ""));
  if (partner) logPartner({ partner, path: "/desk", kind: "ask", question: "[voice answer] " + v.heard.slice(0, 300), input_tokens: v.usage?.input_tokens, output_tokens: v.usage?.output_tokens, cost_usd: v.usage?.cost_usd, model: v.usage?.model, lang: v.lang });
  if (v.error) return NextResponse.json({ error: v.error }, { status: 400 });
  return NextResponse.json({ heard: v.heard, en: v.en, lang: v.lang, langName: v.langName, text: v.text });
}
