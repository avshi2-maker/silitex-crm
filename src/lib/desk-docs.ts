// desk-docs.ts (src/lib/desk-docs.ts) · updated 15.12.2026 07:10 (Asia/Jerusalem) — v1.75.0 a voice answer's recording is not a technical document (kept out of the library) · updated 13.12.2026 17:20 (Asia/Jerusalem) — v1.71.0 🏷 every sheet carries a product name: set by hand (table doc_products, setProduct) or found from the file name (lib/sheet-product) — the 12 published sheets without a name now sit under their product · publicDocs(): product + its page (slug), the same file published twice is listed once · docsOfProduct(): the sheets of one product page · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.70.0 a checklist upload that was taken back is not in the library; retire(): off the website + marked "(removed)" in the knowledge base (nothing is deleted from the file store) · updated 13.12.2026 17:10 (Asia/Jerusalem) — v1.69.0 the library also holds the sheets uploaded on the documents checklist (desk_doc_uploads) · updated 13.12.2026 16:20 (Asia/Jerusalem) — v1.68.2 rows carry their document id (price-list link) · updated 13.12.2026 15:30 (Asia/Jerusalem) — v1.68.0 kind from the text (kindFromText) and a real-price test (hasPrice) — Silitex TDS were wrongly held back by the '€ 200.000' company footer; a read sheet shows its real kind; docChunks() for the Ask Silitex page · updated 13.12.2026 14:40 (Asia/Jerusalem) — v1.67.0 🌐 setPublic / publicDocs / publicFile: Avshi publishes a read TDS / SDS (no price) for download on the website (table site_docs) · created 13.12.2026 13:40 (Asia/Jerusalem) — v1.66.0 📎 server only · TECHNICAL DOCUMENTS from the Silitex Desk.
// listDocs(): every file attached to a Desk answer (TDS / SDS / CoA …) · indexDoc(): reads a PDF's text into the knowledge base (kb_docs / kb_chunks, id "doc-…") so the CRM's AI answers from it · techFor(): the few passages of PUBLIC technical sheets (TDS / SDS only, never a file that holds a price) that fit a visitor's question — for the website's AI helper.
import { createHash } from "crypto";
import { extractText, getDocumentProxy } from "unpdf";
import { serviceClient, saveKbServer } from "./server-data";
import { cfg, sign } from "./cloudinary";
import { deskAll, toDesk, projectsByLead } from "./desk";
import { kindOf, kindFromText, hasPrice, canPublish, type TechDoc, type PublicDoc } from "./desk-docs-types";
import type { KbChunk } from "./types";
import type { KbDoc } from "./types";
import { sheetProduct, setByHand } from "./sheet-product";
import { isAudioName } from "./desk-voice";
const idOf = (url: string) => "doc-" + createHash("sha1").update(url).digest("hex").slice(0, 16);
/** product names set by hand (table doc_products) — they win over the automatic match */
async function handNames(): Promise<Map<string, string>> { const sb = serviceClient(); const m = new Map<string, string>(); if (!sb) return m; const r = await sb.from("doc_products").select("id, product").limit(3000); for (const x of (r.data || []) as { id: string; product: string }[]) if (x.product) m.set(x.id, x.product); return m; }
const productOf = (q: string, ref: string) => ref || (q.match(/—\s*([A-Z0-9][A-Za-z0-9 .\-/]{2,40}?)\s*(?:\(|:)/)?.[1] || "").trim();
export async function listDocs(): Promise<TechDoc[]> {
  const sb = serviceClient(); const [all, byLead, hand] = await Promise.all([deskAll(), projectsByLead(), handNames()]);
  const nameOf = (id: string, file: string, given: string, trust: boolean) => { const h = hand.get(id); return h ? { ...setByHand(h), hand: true } : sheetProduct(file, given, trust); };
  const kb = new Map<string, { chars: number; type: string }>();
  if (sb) { const r = await sb.from("kb_docs").select("id, doc_type, chunks").like("id", "doc-%").limit(2000); for (const x of (r.data || []) as { id: string; doc_type: string; chunks: number }[]) kb.set(x.id, { chars: (x.chunks || 0) * 3000, type: x.doc_type }); }
  const live = new Set<string>(); if (sb) { const r = await sb.from("site_docs").select("id").limit(2000); for (const x of (r.data || []) as { id: string }[]) live.add(x.id); }
  const out: TechDoc[] = []; const seen = new Set<string>();
  for (const f of all) { const d = toDesk(f, true, byLead);
    for (const file of f.x?.files || []) { if (seen.has(file.url) || isAudioName(file.name) || isAudioName(file.url)) continue; seen.add(file.url);
      const k = kb.get(idOf(file.url)); const byKb = k?.type === "TDS" ? "TDS" : k?.type === "MSDS" ? "SDS" : null;
      out.push({ id: idOf(file.url), url: file.url, name: file.name, kind: byKb || kindOf(file.name), qid: f.id, q: f.q.slice(0, 200), ...nameOf(idOf(file.url), file.name, productOf(f.q, f.x?.ref?.product || ""), false), project: d.project, by: f.x?.by || "Silitex", at: f.answered_at, kb: kb.get(idOf(file.url)) || null, site: live.has(idOf(file.url)) }); } }
  if (sb) { const u = await sb.from("desk_doc_uploads").select("id, product, kind, name, url, by, at").is("removed_at", null).order("at").limit(3000);
    for (const x of (u.data || []) as { id: string; product: string; kind: string; name: string; url: string; by: string; at: string }[]) { if (seen.has(x.url)) continue; seen.add(x.url); const k = kb.get(idOf(x.url)); const byKb = k?.type === "TDS" ? "TDS" : k?.type === "MSDS" ? "SDS" : null;
      out.push({ id: idOf(x.url), url: x.url, name: x.name, kind: byKb || (x.kind === "SDS" ? "SDS" : "TDS"), qid: "docs-all", q: "TDS / SDS checklist — website products", ...nameOf(idOf(x.url), x.name, x.product, true), project: "", by: x.by, at: x.at, kb: k || null, site: live.has(idOf(x.url)), up: x.id }); } }
  return out.sort((a, b) => a.product.localeCompare(b.product) || a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name));
}
/** the file's bytes through Cloudinary's signed download (works for raw and for old "image"-type PDFs) — only files of this account under silitex/desk/ */
export async function bytesOf(u: string): Promise<Uint8Array | null> {
  const c = cfg(); if (!c) return null;
  const m = /^https:\/\/res\.cloudinary\.com\/([a-z0-9_-]+)\/(image|raw|video)\/upload\/(?:v\d+\/)?(silitex\/desk\/[A-Za-z0-9_\/-]+?)(?:\.([a-z0-9]{2,5}))?$/i.exec(u);
  if (!m || m[1] !== c.cloud) return null;
  const [, , rt, publicId, fmt] = m;
  const params: Record<string, string | number> = { public_id: rt === "raw" && fmt ? publicId + "." + fmt : publicId, timestamp: Math.floor(Date.now() / 1000), type: "upload", ...(rt !== "raw" && fmt ? { format: fmt } : {}) };
  const q = new URLSearchParams({ ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])), api_key: c.key, signature: sign(params, c.secret) });
  const r = await fetch("https://api.cloudinary.com/v1_1/" + c.cloud + "/" + rt + "/download?" + q.toString(), { cache: "no-store", signal: AbortSignal.timeout(25000) });
  if (!r.ok) return null; const b = new Uint8Array(await r.arrayBuffer()); return b.length > 25 * 1024 * 1024 ? null : b;
}
function chunks(text: string, size = 3000, max = 14): string[] { const out: string[] = []; let rest = text; while (rest.length && out.length < max) { let cut = rest.length <= size ? rest.length : rest.lastIndexOf("\n", size); if (cut < size * 0.5) cut = Math.min(size, rest.length); out.push(rest.slice(0, cut).trim()); rest = rest.slice(cut); } return out.filter(Boolean); }
export type Indexed = { ok: boolean; chars?: number; type?: string; error?: string };
/** one Desk file → knowledge base. PDF and plain text are read; other formats are reported, not guessed. */
export async function indexDoc(d: Pick<TechDoc, "url" | "name" | "product" | "by" | "at">): Promise<Indexed> {
  const pdf = /\.pdf$/i.test(d.url) || /\.pdf$/i.test(d.name); const txt = /\.(txt|csv|md)$/i.test(d.name);
  if (!pdf && !txt) return { ok: false, error: "רק PDF או טקסט נקראים למאגר" };
  const buf = await bytesOf(d.url); if (!buf) return { ok: false, error: "הקובץ לא נפתח" };
  let text = "";
  try { if (pdf) { const doc = await getDocumentProxy(buf); const r = await extractText(doc, { mergePages: true }); const t: unknown = r.text; text = Array.isArray(t) ? t.join("\n") : String(t || ""); } else text = new TextDecoder("utf-8").decode(buf); }
  catch { return { ok: false, error: "לא ניתן לקרוא את ה-PDF (ייתכן שהוא סרוק כתמונה)" }; }
  text = text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  if (text.length < 80) return { ok: false, error: "אין טקסט ב-PDF (סרוק כתמונה)" };
  const kind = kindFromText(d.name, text); const type: KbDoc["doc_type"] = hasPrice(text.slice(0, 30000)) || /price|listino|prezz/i.test(d.name) ? "SALES" : kind === "TDS" ? "TDS" : kind === "SDS" ? "MSDS" : "OTHER";
  const id = idOf(d.url); const title = ("Silitex " + (kind === "other" ? "document" : kind) + " · " + (d.product ? d.product + " · " : "") + d.name).slice(0, 140); const parts = chunks(text);
  const doc: KbDoc = { id, title, doc_type: type, product_ref: d.product || "", created_at: d.at || new Date().toISOString(), chunks: parts.length };
  const ok = await saveKbServer(doc, parts.map((t, i) => ({ id: id + "-" + i, doc_id: id, title, doc_type: type, product_ref: d.product || "", text: (i === 0 ? title + "\n" : "") + t }))).catch(() => false);
  return ok ? { ok: true, chars: text.length, type } : { ok: false, error: "לא נשמר במאגר" };
}
/** after an answer with files: read the new ones into the knowledge base (best effort, never throws, at most 4 per call) */
export async function indexNew(qid: string): Promise<number> {
  try { const docs = (await listDocs()).filter((d) => d.qid === qid && !d.kb).slice(0, 4); let n = 0; for (const d of docs) if ((await indexDoc(d)).ok) n++; return n; } catch { return 0; }
}
const words = (s: string) => Array.from(new Set(s.toLowerCase().split(/[^a-z0-9Ѐ-ӿ֐-׿]+/).filter((w) => w.length > 2)));
let memo: { at: number; rows: { title: string; product: string; text: string }[] } | null = null;
/** PUBLIC technical passages for the website helper: TDS / SDS only (a file that holds a price is stored as SALES and never comes here) */
export async function techFor(q: string, n = 3): Promise<string> {
  const sb = serviceClient(); if (!sb) return "";
  if (!memo || Date.now() - memo.at > 600000) { const r = await sb.from("kb_chunks").select("title, product_ref, text, doc_type").like("id", "doc-%").in("doc_type", ["TDS", "MSDS"]).limit(1500); if (r.error) return ""; memo = { at: Date.now(), rows: ((r.data || []) as { title: string; product_ref: string; text: string }[]).map((x) => ({ title: x.title, product: x.product_ref || "", text: x.text })) }; }
  const qw = words(q); if (!qw.length || !memo.rows.length) return "";
  const scored = memo.rows.map((r) => { const hay = (r.title + " " + r.text).toLowerCase(); let s = 0; for (const w of qw) if (hay.includes(w)) s += r.product && r.product.toLowerCase().includes(w) ? 4 : 1; return { r, s }; }).filter((x) => x.s >= 2).sort((a, b) => b.s - a.s).slice(0, n);
  return scored.map((x) => "[" + x.r.title + "]\n" + x.r.text.slice(0, 900)).join("\n\n");
}
/** 🌐 publish / take off one sheet. Only a file that was read into the knowledge base as TDS / SDS (so: no price in it) can go public. */
export async function setPublic(url: string, on: boolean): Promise<{ ok: boolean; error?: string }> {
  const sb = serviceClient(); if (!sb) return { ok: false, error: "no db" };
  const id = idOf(url);
  pub = null;
  if (!on) { const r = await sb.from("site_docs").delete().eq("id", id); return r.error ? { ok: false, error: r.error.message } : { ok: true }; }
  const d = (await listDocs()).find((x) => x.url === url); if (!d) return { ok: false, error: "file not found" };
  if (!canPublish(d)) return { ok: false, error: d.kb ? "הקובץ פנימי (יש בו מחיר או שאינו TDS / SDS)" : "קודם קוראים את הקובץ למאגר" };
  const r = await sb.from("site_docs").upsert({ id, url: d.url, name: d.name.slice(0, 200), kind: d.kind === "SDS" ? "SDS" : "TDS", product: d.product.slice(0, 80), published_at: new Date().toISOString() });
  return r.error ? { ok: false, error: r.error.message } : { ok: true };
}
/** a sheet that was taken back on the checklist: off the website, and its passages stay in the knowledge base only as "(removed)" of type OTHER — so neither the site helper nor a product match uses them. Reading the file again (restore) puts it back. */
export async function retire(url: string): Promise<void> {
  const sb = serviceClient(); if (!sb) return; const id = idOf(url);
  await sb.from("site_docs").delete().eq("id", id); pub = null;
  const d = await sb.from("kb_docs").select("title").eq("id", id).maybeSingle(); const title = (d.data as { title: string } | null)?.title; if (!title || title.startsWith("(removed) ")) return;
  const t = ("(removed) " + title).slice(0, 150);
  await sb.from("kb_docs").update({ doc_type: "OTHER", title: t, product_ref: "" }).eq("id", id);
  await sb.from("kb_chunks").update({ doc_type: "OTHER", title: t, product_ref: "" }).eq("doc_id", id);
  memo = null;
}
/** what visitors may download (no file addresses leave the server — the page links to /<lang>/documents/file/<id>) */
let pub: { at: number; rows: PublicDoc[] } | null = null;
export async function publicDocs(): Promise<PublicDoc[]> {
  if (pub && Date.now() - pub.at < 20000) return pub.rows;
  const sb = serviceClient(); if (!sb) return [];
  const [r, hand] = await Promise.all([sb.from("site_docs").select("id, name, kind, product, published_at").order("product").limit(1000), handNames()]); if (r.error) return pub?.rows || [];
  const seen = new Set<string>(); const rows: PublicDoc[] = [];
  for (const x of (r.data || []) as Omit<PublicDoc, "slug">[]) { const h = hand.get(x.id); const p = h ? setByHand(h) : sheetProduct(x.name, x.product); const k = p.product + "|" + x.kind + "|" + x.name; if (seen.has(k)) continue; seen.add(k); rows.push({ ...x, ...p }); }
  rows.sort((a, b) => a.product.localeCompare(b.product) || b.kind.localeCompare(a.kind) || a.name.localeCompare(b.name));
  pub = { at: Date.now(), rows }; return rows;
}
/** the published sheets of ONE website product (its page shows them as download buttons) */
export async function docsOfProduct(slug: string): Promise<PublicDoc[]> { return (await publicDocs()).filter((d) => d.slug === slug); }
/** 🏷 the product name of one sheet, set by hand ("" = back to the automatic name). Follows the sheet everywhere: library, checklist, website downloads, knowledge base. */
export async function setProduct(url: string, product: string): Promise<{ ok: boolean; error?: string; product?: string; slug?: string; hand?: boolean }> {
  const sb = serviceClient(); if (!sb) return { ok: false, error: "no db" };
  const id = idOf(url); const name = product.replace(/\s+/g, " ").trim().slice(0, 80);
  const w = name ? await sb.from("doc_products").upsert({ id, product: name, updated_at: new Date().toISOString() }) : await sb.from("doc_products").delete().eq("id", id);
  if (w.error) return { ok: false, error: w.error.message };
  pub = null; memo = null;
  const d = (await listDocs()).find((x) => x.url === url); if (!d) return { ok: false, error: "file not found" };
  await sb.from("site_docs").update({ product: d.product.slice(0, 80) }).eq("id", id);
  await sb.from("kb_docs").update({ product_ref: d.product }).eq("id", id).not("title", "like", "(removed) %");
  await sb.from("kb_chunks").update({ product_ref: d.product }).eq("doc_id", id).not("title", "like", "(removed) %");
  return { ok: true, product: d.product, slug: d.slug, hand: !!d.hand };
}
export async function publicFile(id: string): Promise<{ name: string; data: Uint8Array } | null> {
  const sb = serviceClient(); if (!sb || !/^doc-[a-f0-9]{16}$/.test(id)) return null;
  const r = await sb.from("site_docs").select("url, name").eq("id", id).maybeSingle(); const row = r.data as { url: string; name: string } | null; if (!row) return null;
  const data = await bytesOf(row.url); return data ? { name: row.name, data } : null;
}
/** every passage of the read Desk documents + the saved Silitex answers — for the owner's Ask Silitex page (never sent to a partner or to the public) */
export async function docChunks(): Promise<KbChunk[]> {
  const sb = serviceClient(); if (!sb) return [];
  const out: KbChunk[] = [];
  for (let f = 0; f < 6000; f += 1000) { const r = await sb.from("kb_chunks").select("id,doc_id,title,doc_type,product_ref,text").or("id.like.doc-%,doc_type.eq.ANSWER").not("title", "like", "(removed) %").order("id").range(f, f + 999); if (r.error || !r.data?.length) break; out.push(...(r.data as KbChunk[])); if (r.data.length < 1000) break; }
  return out;
}
