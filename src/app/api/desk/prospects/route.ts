// route.ts (src/app/api/desk/prospects/route.ts) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 PROSPECT REVIEW. GET → partner: only the prospects Avshi shared · owner: all rows. POST → partner: her mark / stars / note / competitor price · owner: the row itself (share, stars, explanation).
import { NextResponse } from "next/server";
import { listProspects, ownerSave, partnerSave } from "@/lib/desk-prospects";
import { logPartner } from "@/lib/partner-usage";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
export async function GET(req: Request) { const partner = req.headers.get("x-partner"); return NextResponse.json({ items: await listProspects(!!partner), partner: partner || null }); }
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner"); const b = await req.json().catch(() => ({}));
  const item = partner ? await partnerSave(partner.charAt(0).toUpperCase() + partner.slice(1), b) : await ownerSave(b);
  if (!item) return NextResponse.json({ error: "not saved" }, { status: 400 });
  if (partner) logPartner({ partner, path: "/desk/prospects", kind: "view", question: "[prospect view] " + item.name });
  return NextResponse.json({ ok: true, item });
}
