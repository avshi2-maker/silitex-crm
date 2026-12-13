// route.ts (src/app/api/desk/tracker/route.ts) · created 13.12.2026 17:10 (Asia/Jerusalem) — v1.69.0 📋 DOCUMENTS CHECKLIST. Partner (Federica / Eleonora) or owner. GET → every website product × TDS / SDS (received or missing) · POST {product, kind: "TDS" | "SDS", file: {name, url}} → the uploaded sheet is filed for that product and read into the knowledge base. Nothing here publishes to the website — that stays Avshi's click.
import { NextResponse, after } from "next/server";
import { tracker, addUpload } from "@/lib/desk-tracker";
import { indexNew } from "@/lib/desk-docs";
import { logPartner } from "@/lib/partner-usage";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export async function GET(req: Request) {
  const partner = req.headers.get("x-partner"); if (partner) logPartner({ partner, path: "/desk/docs", kind: "view" });
  return NextResponse.json({ ...(await tracker()), partner: partner || null });
}
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner"); const b = await req.json().catch(() => ({}));
  const r = await addUpload(partner ? cap(partner) : "Avshi", String(b.product || ""), String(b.kind || ""), b.file || {});
  if (r.ok) after(async () => { await indexNew("docs-all"); });
  return NextResponse.json(r, { status: r.ok ? 200 : 400 });
}
