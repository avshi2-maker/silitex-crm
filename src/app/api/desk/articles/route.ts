// route.ts (src/app/api/desk/articles/route.ts) · created 07.12.2026 10:15 (Asia/Jerusalem) — v1.33.0 📰 VERIFIED ARTICLES. GET → articles (partner: sent + approved only). POST → owner: {create:{title, industry, sections}} | {id, send} · partner: {id, review, approve?}.
import { NextResponse } from "next/server";
import { listArticles, ownerArticle, partnerArticle } from "@/lib/desk-articles";
import { logPartner } from "@/lib/partner-usage";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
export async function GET(req: Request) { const partner = req.headers.get("x-partner"); return NextResponse.json({ items: await listArticles(partner), partner }); }
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner"); const b = await req.json().catch(() => ({}));
  if (!partner) { const a = await ownerArticle(b); return a ? NextResponse.json({ ok: true, item: a }) : NextResponse.json({ error: "not saved — a title and at least one section are needed" }, { status: 400 }); }
  const r = await partnerArticle(partner.charAt(0).toUpperCase() + partner.slice(1), b);
  if (typeof r === "string") return NextResponse.json({ error: r }, { status: 400 });
  logPartner({ partner, path: "/desk/articles", kind: "view", question: "[article " + (b.approve ? "approved" : "saved") + "] " + r.title.slice(0, 80) });
  return NextResponse.json({ ok: true, item: r });
}
