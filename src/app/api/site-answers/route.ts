// route.ts (src/app/api/site-answers/route.ts) · updated 12.12.2026 09:10 (Asia/Jerusalem) — v1.61.0 + action "hub" (send to the Sapirim Hub pending list) · 12.12.2026 08:20 — v1.60.0 + actions "scene" (AI video scene) and "clip" {url} (finished clip on / off) · created 12.12.2026 07:00 (Asia/Jerusalem) — v1.58.0 🌐 PUBLISH TO WEBSITE (owner only — behind the PIN gate; partners get 403 from the middleware).
// GET → {rows} every answered Desk question + its public version · POST {action: "prepare" | "save" | "publish" | "unpublish", id, text?}
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { listPublish, prepare, saveText, liveAnswers, writeScene, setClip, sendToHub } from "@/lib/site-answers";
import { PORTAL_LANGS } from "@/portal/config";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
export async function GET(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  return NextResponse.json({ rows: await listPublish() });
}
export async function POST(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const b = await req.json().catch(() => ({})); const id = String(b.id || "").slice(0, 80); const action = String(b.action || "");
  if (!id) return NextResponse.json({ error: "id" }, { status: 400 });
  if (action === "prepare") return NextResponse.json(await prepare(id));
  if (action === "scene") return NextResponse.json(await writeScene(id));
  if (action === "hub") { const r = await sendToHub(id); return NextResponse.json(r, { status: r.site ? 200 : 400 }); }
  if (action === "clip") {
    const r = await setClip(id, String(b.url || ""));
    if (r.site) { await liveAnswers(true); for (const l of PORTAL_LANGS) { try { revalidatePath("/" + l + "/faq"); } catch {} } }
    return NextResponse.json(r, { status: r.site ? 200 : 400 });
  }
  if (action === "save" || action === "publish" || action === "unpublish") {
    const r = await saveText(id, b.text || {}, action === "save" ? null : action === "publish");
    if (r.site) { await liveAnswers(true); for (const l of PORTAL_LANGS) { try { revalidatePath("/" + l + "/faq"); } catch {} } }
    return NextResponse.json(r, { status: r.site ? 200 : 400 });
  }
  return NextResponse.json({ error: "action" }, { status: 400 });
}
