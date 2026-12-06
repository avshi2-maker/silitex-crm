// route.ts (src/app/api/desk/sign/route.ts) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 POST {id} → signed params for a DIRECT browser → Cloudinary upload of an answer file (TDS, SDS, price list). The file never passes through our server. Partner or owner.
import { NextResponse } from "next/server";
import { cfg, cfgError, sign } from "@/lib/cloudinary";
export const runtime = "nodejs";
export async function POST(req: Request) {
  const c = cfg(); if (!c) return NextResponse.json({ error: cfgError() }, { status: 503 });
  const b = await req.json().catch(() => ({}));
  const id = String(b.id || "").replace(/[^A-Z0-9-]/gi, "").slice(0, 30); if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  const params: Record<string, string | number> = { folder: "silitex/desk/" + id, tags: ["silitex-desk", "q-" + id].join(","), timestamp: Math.floor(Date.now() / 1000) };
  return NextResponse.json({ cloud: c.cloud, api_key: c.key, signature: sign(params, c.secret), ...params });
}
