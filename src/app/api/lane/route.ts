// route.ts (src/app/api/lane/route.ts) · created 12.12.2026 07:40 (Asia/Jerusalem) — v1.59.0 🏁 DAILY LANE numbers for the dashboard (owner only): Desk waiting / answered · answers not yet prepared for the site / live · open #SPR projects · offers draft / sent · open orders. Read-only counts.
import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/server-data";
import { listFq } from "@/lib/fq";
import { ENDED } from "@/config/projects";
import { stagesOf } from "@/config/orders";
export const runtime = "nodejs"; export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const sb = serviceClient(); if (!sb) return NextResponse.json({ error: "no db" }, { status: 500 });
  const [fq, sites, projects, offers, orders] = await Promise.all([
    listFq(), sb.from("site_answers").select("id, status").limit(1000), sb.from("projects").select("id, stage").limit(2000),
    sb.from("offers").select("id, data").limit(500), sb.from("orders").select("id, kind, stage").limit(1000),
  ]);
  const items = "error" in fq ? [] : fq.items.filter((f) => f.party === "silitex");
  const answered = items.filter((f) => f.status === "answered" && f.answer.trim().length > 20);
  const site = new Map(((sites.data || []) as { id: string; status: string }[]).map((s) => [s.id, s.status]));
  const offerRows = ((offers.data || []) as { data: { status?: string } | null }[]).map((o) => o.data?.status || "draft");
  const open = ((orders.data || []) as { kind: string; stage: string }[]).filter((o) => { const st = stagesOf(o.kind); return o.stage !== st[st.length - 1].id && o.stage !== "cancelled"; });
  return NextResponse.json({
    desk: { waiting: items.filter((f) => f.status === "new" || f.status === "asked").length, answered: answered.length },
    publish: { todo: answered.filter((f) => !site.has(f.id) || site.get(f.id) === "draft").length, live: Array.from(site.values()).filter((s) => s === "live").length },
    projects: { open: ((projects.data || []) as { stage: string }[]).filter((p) => !ENDED.includes(p.stage)).length },
    offers: { draft: offerRows.filter((s) => s !== "sent").length, sent: offerRows.filter((s) => s === "sent").length },
    orders: { open: open.length },
  });
}
