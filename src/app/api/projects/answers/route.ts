// route.ts (src/app/api/projects/answers/route.ts) · created 13.12.2026 12:50 (Asia/Jerusalem) — v1.65.0 🇮🇹 GET ?project=SPR-0002 → every Silitex Desk answer of the project (+ what still waits, + one plain text of all) · POST {project} → ✨ a new SAMPLE order pre-filled from all the answers. Owner only (PIN gate; partners 403).
import { NextResponse } from "next/server";
import { projectAnswers, sampleFromAnswers } from "@/lib/project-answers";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
const pidOf = (v: unknown) => String(v || "").replace(/^#/, "").toUpperCase().slice(0, 20);
export async function GET(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const pid = pidOf(new URL(req.url).searchParams.get("project")); if (!/^SPR-\d{3,}$/.test(pid)) return NextResponse.json({ error: "project" }, { status: 400 });
  return NextResponse.json(await projectAnswers(pid));
}
export async function POST(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const b = await req.json().catch(() => ({})); const pid = pidOf(b.project); if (!/^SPR-\d{3,}$/.test(pid)) return NextResponse.json({ error: "project" }, { status: 400 });
  const r = await sampleFromAnswers(pid);
  return NextResponse.json(r, { status: r.order ? 200 : 400 });
}
