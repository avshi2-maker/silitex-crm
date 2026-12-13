// route.ts (src/app/(portal)/[lang]/documents/file/[id]/route.ts) · created 13.12.2026 14:40 (Asia/Jerusalem) — v1.67.0 🌐 PUBLIC download of ONE published sheet: /<lang>/documents/file/<id>. Only ids in site_docs (published by Avshi) are served; the file's storage address never leaves the server. Public like every /<lang>/ portal page — no change to the PIN gate.
import { publicFile } from "@/lib/desk-docs";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
export async function GET(_req: Request, { params }: { params: Promise<{ lang: string; id: string }> }) {
  const { id } = await params;
  const f = await publicFile(id); if (!f) return new Response("Not found", { status: 404 });
  const name = f.name.replace(/[^\w .()\-]+/g, "_").slice(0, 120) || "document.pdf";
  return new Response(f.data as unknown as BodyInit, { headers: { "Content-Type": /\.pdf$/i.test(f.name) ? "application/pdf" : "application/octet-stream", "Content-Disposition": "attachment; filename=\"" + name + "\"; filename*=UTF-8''" + encodeURIComponent(f.name), "Cache-Control": "public, max-age=3600", "X-Robots-Tag": "noindex" } });
}
