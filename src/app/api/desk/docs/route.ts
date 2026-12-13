// route.ts (src/app/api/desk/docs/route.ts) · updated 13.12.2026 17:20 (Asia/Jerusalem) — v1.71.0 🏷 GET also returns the website product names · POST {url, product} sets the product name of a sheet by hand ("" = automatic again) · publishing / renaming refreshes the product pages too · updated 13.12.2026 15:30 (Asia/Jerusalem) — v1.68.0 GET ?chunks=1 → the passages of the read documents + saved answers (Ask Silitex page) · updated 13.12.2026 14:40 (Asia/Jerusalem) — v1.67.0 🌐 POST {url, site: true | false} → publish the sheet on the website / take it off · created 13.12.2026 13:40 (Asia/Jerusalem) — v1.66.0 📎 TECHNICAL DOCUMENTS (owner only — PIN gate; partners 403). GET → every file Silitex attached to a Desk answer + whether its text is in the knowledge base · POST {url} → read that file into the knowledge base.
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { listDocs, indexDoc, setPublic, setProduct, docChunks } from "@/lib/desk-docs";
import { productNames } from "@/lib/sheet-product";
import { PORTAL_LANGS } from "@/portal/config";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
export async function GET(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  if (new URL(req.url).searchParams.get("chunks")) return NextResponse.json({ chunks: await docChunks() });
  return NextResponse.json({ docs: await listDocs(), names: productNames() });
}
export async function POST(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const b = await req.json().catch(() => ({})); const url = String(b.url || "");
  const fresh = () => { for (const l of PORTAL_LANGS) { try { revalidatePath("/" + l + "/documents"); } catch {} } try { revalidatePath("/[lang]/products/[slug]", "page"); } catch {} };
  if (typeof b.site === "boolean") { const r = await setPublic(url, b.site); if (r.ok) fresh(); return NextResponse.json(r, { status: r.ok ? 200 : 400 }); }
  if (typeof b.product === "string") { const r = await setProduct(url, b.product); if (r.ok) fresh(); return NextResponse.json(r, { status: r.ok ? 200 : 400 }); }
  const d = (await listDocs()).find((x) => x.url === url); if (!d) return NextResponse.json({ ok: false, error: "file not found" }, { status: 404 });
  const r = await indexDoc(d); return NextResponse.json(r, { status: r.ok ? 200 : 400 });
}
