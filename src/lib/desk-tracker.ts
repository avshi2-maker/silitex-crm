// desk-tracker.ts (src/lib/desk-tracker.ts) · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.70.0 ✕ a sheet uploaded on the checklist can be taken back (removeUpload) and put back (restoreUpload); the row is kept with removed_at, the file itself is never deleted · created 13.12.2026 17:10 (Asia/Jerusalem) — v1.69.0 📋 server only · DOCUMENTS CHECKLIST: every product shown on www.sapirim.com (P_PRODUCTS) × TDS / SDS — received or still missing. "Received" = a file in the technical-documents library that names the product (its Silitex code, or its name) — from a Desk answer or uploaded on the checklist itself (table desk_doc_uploads).
import { serviceClient } from "./server-data";
import { listDocs, retire, indexDoc } from "./desk-docs";
import { P_PRODUCTS } from "@/portal/data";
export type Got = { name: string; at: string | null; by: string; up?: string };
export type Gone = { id: string; product: string; kind: string; name: string; by: string; removed_at: string };
export type TrackRow = { product: string; code: string; sector: string; tds: Got | null; sds: Got | null };
export type Tracker = { rows: TrackRow[]; total: number; tds: number; sds: number; removed: Gone[] };
const norm = (s: string) => " " + s.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim() + " ";
export async function tracker(): Promise<Tracker> {
  const docs = (await listDocs()).filter((d) => d.kind === "TDS" || d.kind === "SDS");
  const prods = P_PRODUCTS.map((p) => ({ p, n: norm(p.product), c: p.code && p.code.length >= 3 ? norm(p.code) : "" })).sort((a, b) => b.n.length - a.n.length);
  const rows = new Map<string, TrackRow>(P_PRODUCTS.map((p) => [p.product, { product: p.product, code: p.code || "", sector: p.sector, tds: null, sds: null }]));
  for (const d of docs) {
    const hay = norm(d.name) + norm(d.product);
    const hit = rows.has(d.product) ? d.product : (prods.find((x) => x.c && hay.includes(x.c)) || prods.find((x) => x.n.length > 5 && hay.includes(x.n)))?.p.product;
    if (!hit) continue; const r = rows.get(hit)!; const got: Got = { name: d.name, at: d.at, by: d.by, up: d.up };
    if (d.kind === "TDS") { if (!r.tds) r.tds = got; } else if (!r.sds) r.sds = got;
  }
  const list = [...rows.values()].sort((a, b) => a.product.localeCompare(b.product));
  const sb = serviceClient(); const g = sb ? await sb.from("desk_doc_uploads").select("id, product, kind, name, by, removed_at").not("removed_at", "is", null).order("removed_at", { ascending: false }).limit(200) : null;
  return { rows: list, total: list.length, tds: list.filter((r) => r.tds).length, sds: list.filter((r) => r.sds).length, removed: ((g?.data || []) as Gone[]) };
}
type Up = { id: string; product: string; kind: string; name: string; url: string; by: string; at: string; removed_at: string | null };
/** ✕ take back a sheet uploaded on the checklist (wrong file / wrong product). Federica and Eleonora can take back what the Silitex side uploaded; Avshi can take back any. Kept in the table, restorable. */
export async function removeUpload(id: string, partner: boolean): Promise<{ ok: boolean; error?: string }> {
  const sb = serviceClient(); if (!sb) return { ok: false, error: "no db" };
  const r = await sb.from("desk_doc_uploads").select("id, product, kind, name, url, by, at, removed_at").eq("id", id).maybeSingle(); const u = r.data as Up | null; if (!u || u.removed_at) return { ok: false, error: "not found" };
  if (partner && u.by === "Avshi") return { ok: false, error: "This sheet was uploaded by Avshi — please ask him to remove it." };
  const w = await sb.from("desk_doc_uploads").update({ removed_at: new Date().toISOString() }).eq("id", id); if (w.error) return { ok: false, error: w.error.message };
  await retire(u.url).catch(() => {}); return { ok: true };
}
export async function restoreUpload(id: string): Promise<{ ok: boolean; error?: string }> {
  const sb = serviceClient(); if (!sb) return { ok: false, error: "no db" };
  const r = await sb.from("desk_doc_uploads").select("id, product, kind, name, url, by, at, removed_at").eq("id", id).maybeSingle(); const u = r.data as Up | null; if (!u || !u.removed_at) return { ok: false, error: "not found" };
  const w = await sb.from("desk_doc_uploads").update({ removed_at: null }).eq("id", id); if (w.error) return { ok: false, error: w.error.message };
  await indexDoc({ url: u.url, name: u.name, product: u.product, by: u.by, at: u.at }).catch(() => null); return { ok: true };
}
/** a file uploaded on the checklist for ONE product (Federica / Eleonora, or Avshi) */
export async function addUpload(by: string, product: string, kind: string, file: { name?: string; url?: string }): Promise<{ ok: boolean; error?: string }> {
  const sb = serviceClient(); if (!sb) return { ok: false, error: "no db" };
  const p = P_PRODUCTS.find((x) => x.product === product); if (!p) return { ok: false, error: "unknown product" };
  if (kind !== "TDS" && kind !== "SDS") return { ok: false, error: "kind" };
  const url = String(file.url || ""); if (!/^https:\/\/res\.cloudinary\.com\/[a-z0-9_-]+\/(raw|image)\/upload\/(v\d+\/)?silitex\/desk\/docs\//i.test(url)) return { ok: false, error: "file" };
  const r = await sb.from("desk_doc_uploads").insert({ id: "up-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), product: p.product, kind, name: String(file.name || "file.pdf").slice(0, 160), url, by: by.slice(0, 40), at: new Date().toISOString() });
  return r.error ? { ok: false, error: r.error.message } : { ok: true };
}
