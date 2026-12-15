// route.ts (src/app/api/desk/tracker/route.ts) · updated 15.12.2026 10:50 (Asia/Jerusalem) — v1.79.0 📎 a partner's upload files one 'sheets uploaded' reminder per day and nudges the Hub · updated 15.12.2026 07:10 (Asia/Jerusalem) — v1.75.0 📥 POST {bulk: true, file} → the file is filed under the product its name shows · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.70.0 POST {remove: id} takes an uploaded sheet back, POST {restore: id} puts it back · created 13.12.2026 17:10 (Asia/Jerusalem) — v1.69.0 📋 DOCUMENTS CHECKLIST. Partner (Federica / Eleonora) or owner. GET → every website product × TDS / SDS (received or missing) · POST {product, kind: "TDS" | "SDS", file: {name, url}} → the uploaded sheet is filed for that product and read into the knowledge base. Nothing here publishes to the website — that stays Avshi's click.
import { NextResponse, after } from "next/server";
import { tracker, addUpload, addBulk, removeUpload, restoreUpload } from "@/lib/desk-tracker";
import { indexNew } from "@/lib/desk-docs";
import { logPartner } from "@/lib/partner-usage";
import { docsTask } from "@/lib/desk-file";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export async function GET(req: Request) {
  const partner = req.headers.get("x-partner"); if (partner) logPartner({ partner, path: "/desk/docs", kind: "view" });
  return NextResponse.json({ ...(await tracker()), partner: partner || null });
}
export async function POST(req: Request) {
  const partner = req.headers.get("x-partner"); const b = await req.json().catch(() => ({}));
  if (b.remove || b.restore) { const x = b.remove ? await removeUpload(String(b.remove), !!partner) : await restoreUpload(String(b.restore)); return NextResponse.json(x, { status: x.ok ? 200 : 400 }); }
  const r = b.bulk ? await addBulk(partner ? cap(partner) : "Avshi", b.file || {}) : await addUpload(partner ? cap(partner) : "Avshi", String(b.product || ""), String(b.kind || ""), b.file || {});
  if (r.ok) after(async () => { await indexNew("docs-all"); if (partner) await docsTask(cap(partner)).catch(() => {}); });
  return NextResponse.json(r, { status: r.ok ? 200 : 400 });
}
