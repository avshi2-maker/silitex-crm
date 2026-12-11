// route.ts (src/app/api/desk/file/route.ts) · created 11.12.2026 11:40 (Asia/Jerusalem) — v1.53.2 📎 opens a Desk file (TDS / SDS PDF) that Cloudinary refuses to deliver publicly (401: PDF delivery is off on the account; files uploaded via /auto/upload became "image" type). GET ?u=<the stored Cloudinary URL> → the server fetches it through Cloudinary's signed download API and streams it back. Only files of this account under silitex/desk/. Partner or owner (behind the gate).
import { cfg, sign } from "@/lib/cloudinary";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const c = cfg(); if (!c) return new Response("Cloudinary not configured", { status: 503 });
  const u = new URL(req.url).searchParams.get("u") || "";
  const m = /^https:\/\/res\.cloudinary\.com\/([a-z0-9_-]+)\/(image|raw|video)\/upload\/(?:v\d+\/)?(silitex\/desk\/[A-Za-z0-9_\/-]+?)(?:\.([a-z0-9]{2,5}))?$/i.exec(u);
  if (!m || m[1] !== c.cloud) return new Response("not a Desk file", { status: 400 });
  const [, , rt, publicId, fmt] = m;
  const params: Record<string, string | number> = { public_id: rt === "raw" && fmt ? publicId + "." + fmt : publicId, timestamp: Math.floor(Date.now() / 1000), type: "upload", ...(rt !== "raw" && fmt ? { format: fmt } : {}) };
  const q = new URLSearchParams({ ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])), api_key: c.key, signature: sign(params, c.secret) });
  const r = await fetch("https://api.cloudinary.com/v1_1/" + c.cloud + "/" + rt + "/download?" + q.toString(), { cache: "no-store" });
  if (!r.ok || !r.body) return new Response("file not available (" + r.status + ")", { status: 502 });
  const name = (publicId.split("/").pop() || "file") + (fmt ? "." + fmt : "");
  const type = fmt?.toLowerCase() === "pdf" ? "application/pdf" : r.headers.get("content-type") || "application/octet-stream";
  return new Response(r.body, { headers: { "Content-Type": type, "Content-Disposition": "inline; filename=\"" + name + "\"", "Cache-Control": "private, max-age=3600" } });
}
