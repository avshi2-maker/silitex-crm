// route.ts (src/app/api/desk/prospects/draft/route.ts) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 owner only · POST {facts} → 2 English sentences about one prospect for Federica, from the CRM facts only. Returns {text, usage} for the token meter.
import { NextResponse } from "next/server";
import { draftBlurb } from "@/lib/desk-ai";
export const runtime = "nodejs"; export const maxDuration = 60;
export async function POST(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const b = await req.json().catch(() => ({})); const facts = String(b.facts || "").slice(0, 3000);
  if (facts.length < 10) return NextResponse.json({ error: "facts required" }, { status: 400 });
  try { return NextResponse.json(await draftBlurb(facts)); } catch (e: unknown) { return NextResponse.json({ error: e instanceof Error ? e.message : "ai error" }, { status: 500 }); }
}
