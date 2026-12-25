// desk-articles.ts (src/lib/desk-articles.ts) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 🤝 shareArticle (column shared) · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · updated 08.12.2026 09:30 (Asia/Jerusalem) — v1.36.0 owner side in IT / RU + delete an article (backup kept) · updated 07.12.2026 11:25 (Asia/Jerusalem) — v1.33.4 listArticles re-splits by itself any article stored as one block (not started by Federica) · 07.12.2026 10:40 — v1.33.1 owner {id, resplit} re-splits an article Federica has not started · created 07.12.2026 10:15 — v1.33.0 📰 server only · VERIFIED ARTICLES (table desk_articles). Owner: create / send / take back. Partner (Federica): sees only sent + approved articles, saves her review at any time, approves when every section is ticked. On approval: the verified text + confirmed products go to the knowledge base (WITHOUT prices), ONE owner task + WhatsApp. Prices are shown to the owner only and are never exported or published.
import { serviceClient } from "./server-data";
import { kbSave, ownerTask } from "./desk-file";
import { sendWhatsApp, oneLine } from "./whatsapp";
import { stamp, whoOf, nextShare } from "./desk-types";
import type { DeskShare } from "./fq-types";
import { emptyReview, verifiedText, splitArticle, type Article, type ArtReview, type ArtSection, type ArtProduct, type SecMark } from "./article-types";
type Row = Record<string, unknown>;
const toArt = (r: Row): Article => { const rv = (r.review || {}) as Partial<ArtReview>; return { id: String(r.id), title: String(r.title || ""), industry: String(r.industry || ""), sections: (Array.isArray(r.sections) ? r.sections : []) as ArtSection[], review: { sections: rv.sections || {}, products: Array.isArray(rv.products) ? rv.products : [], note: rv.note || "" }, status: (["draft", "sent", "approved"].includes(String(r.status)) ? r.status : "draft") as Article["status"], who: whoOf(r.who), share: (r.shared as DeskShare) || null, by: String(r.by || ""), sent_at: (r.sent_at as string) || null, saved_at: (r.saved_at as string) || null, approved_at: (r.approved_at as string) || null, created_at: (r.created_at as string) || null }; };
export async function listArticles(partner: string | null): Promise<Article[]> {
  const sb = serviceClient(); if (!sb) return [];
  const { data } = await sb.from("desk_articles").select("*").order("created_at", { ascending: false });
  const all = ((data || []) as Row[]).map(toArt);
  // self-heal: an article stored as 1–2 giant sections that Federica has not started is re-split with the current splitter
  for (const x of all) { if (x.sections.length < 3 && x.status !== "approved" && !x.saved_at) { const txt = x.sections.map((q) => q.text).join("\n\n"); const sp = splitArticle(txt.startsWith(x.title) ? txt : x.title + ".\n\n" + txt); const first = sp.sections[0]; if (sp.sections.length > 2 && first) { const w = await sb.from("desk_articles").update({ sections: sp.sections, updated_at: new Date().toISOString() }).eq("id", x.id); if (!w.error) x.sections = sp.sections; } } }
  return all.filter((a) => !partner || a.status !== "draft");
}
async function one(id: string): Promise<Article | null> { const sb = serviceClient(); if (!sb) return null; const { data } = await sb.from("desk_articles").select("*").eq("id", id).maybeSingle(); return data ? toArt(data as Row) : null; }
/** owner: {create:{title, industry, sections}} · {id, send:true|false} */
export async function ownerArticle(b: { create?: { title?: string; industry?: string; sections?: ArtSection[]; draft?: boolean; who?: string }; id?: string; send?: boolean; resplit?: boolean; who?: string }): Promise<Article | null> {
  const sb = serviceClient(); if (!sb) return null; const now = new Date().toISOString();
  if (b.create) { const secs = (Array.isArray(b.create.sections) ? b.create.sections : []).map((s, k) => ({ i: k + 1, title: String(s.title || "").slice(0, 200), text: String(s.text || "").slice(0, 12000) })).filter((s) => s.text).slice(0, 40);
    const title = String(b.create.title || "").trim().slice(0, 200); if (!title || !secs.length) return null; const id = "art-" + Date.now().toString(36);
    const w = await sb.from("desk_articles").insert({ id, title, industry: String(b.create.industry || "").slice(0, 120), who: whoOf(b.create.who), sections: secs, review: emptyReview(), status: b.create.draft ? "draft" : "sent", sent_at: b.create.draft ? null : now, updated_at: now }); return w.error ? null : one(id); }
  if (b.id && b.resplit) { const a = await one(b.id); if (!a || a.status === "approved" || a.saved_at) return a; const sp = splitArticle(a.title + "\n\n" + a.sections.map((x) => (x.title === "Introduction" ? "" : x.title + "\n") + x.text).join("\n\n")); if (sp.sections.length <= a.sections.length) return a;
    const w = await sb.from("desk_articles").update({ sections: sp.sections, updated_at: now }).eq("id", a.id); return w.error ? null : one(a.id); }
  if (b.id && b.who && typeof b.send !== "boolean" && !b.resplit) { const w = await sb.from("desk_articles").update({ who: whoOf(b.who), shared: null, updated_at: now }).eq("id", b.id); return w.error ? null : one(b.id); }
  if (b.id && typeof b.send === "boolean") { const a = await one(b.id); if (!a || a.status === "approved") return a; const w = await sb.from("desk_articles").update({ status: b.send ? "sent" : "draft", sent_at: b.send ? now : a.sent_at, updated_at: now }).eq("id", a.id); return w.error ? null : one(a.id); }
  return null;
}
/** owner deletes an article: never one Federica saved or approved; the row is copied to desk_articles_trash first */
export async function deleteArticle(id: string): Promise<"ok" | "kept" | "error"> {
  const sb = serviceClient(); if (!sb || !id) return "error"; const { data } = await sb.from("desk_articles").select("*").eq("id", id).maybeSingle(); if (!data) return "error";
  const a = toArt(data as Row); if (a.status === "approved" || a.saved_at) return "kept";
  const bk = await sb.from("desk_articles_trash").insert({ id: a.id + "-" + Date.now().toString(36), article_id: a.id, title: a.title, data }); if (bk.error) return "error";
  const d = await sb.from("desk_articles").delete().eq("id", a.id); return d.error ? "error" : "ok";
}
const mk = (v: unknown) => (["ok", "fix", "remove"].includes(String(v)) ? String(v) : "") as SecMark;
function cleanReview(a: Article, r: Partial<ArtReview>): ArtReview {
  const sections: ArtReview["sections"] = {}; for (const s of a.sections) { const x = r.sections?.[String(s.i)]; if (x) sections[String(s.i)] = { mark: mk(x.mark), remark: String(x.remark || "").slice(0, 3000) }; }
  const products: ArtProduct[] = (Array.isArray(r.products) ? r.products : []).slice(0, 30).map((p) => ({ name: String(p.name || "").slice(0, 160), fit: (["yes", "source", "no"].includes(String(p.fit)) ? p.fit : "") as ArtProduct["fit"], price: String(p.price || "").slice(0, 200), dosage: String(p.dosage || "").slice(0, 400), files: (Array.isArray(p.files) ? p.files : []).slice(0, 8).map((f) => ({ name: String(f.name || "").slice(0, 160), url: String(f.url || "") })).filter((f) => /^https:\/\/res\.cloudinary\.com\//.test(f.url)) })).filter((p) => p.name.trim());
  return { sections, products, note: String(r.note || "").slice(0, 3000) };
}
/** 🤝 a partner passes an article that was sent only to her on to her colleague (or takes it back) */
export async function shareArticle(partner: string, id: string, on: boolean, note = ""): Promise<Article | string> {
  const sb = serviceClient(); if (!sb) return "not saved"; const a = await one(id); if (!a || a.status === "draft") return "article not found";
  const s = nextShare(a, partner, on, note); if (typeof s === "string") return s;
  const w = await sb.from("desk_articles").update({ shared: s, updated_at: new Date().toISOString() }).eq("id", id); return w.error ? "not saved" : { ...a, share: s };
}
/** partner: {id, review, approve?} → saved article, or an error text */
export async function partnerArticle(by: string, b: { id?: string; review?: Partial<ArtReview>; approve?: boolean }): Promise<Article | string> {
  const sb = serviceClient(); if (!sb) return "not saved"; const a = await one(String(b.id || "")); if (!a || a.status === "draft") return "article not found";
  if (a.status === "approved") return "already approved";
  const now = new Date().toISOString(); const review = cleanReview(a, b.review || {}); const next: Article = { ...a, review };
  if (b.approve && a.sections.some((s) => !review.sections[String(s.i)]?.mark)) return "tick every section before approving";
  const w = await sb.from("desk_articles").update({ review, by, saved_at: now, updated_at: now, ...(b.approve ? { status: "approved", approved_at: now } : {}) }).eq("id", a.id); if (w.error) return "not saved";
  if (b.approve) { try { next.status = "approved"; next.by = by; next.approved_at = now;
    await kbSave(a.id, "Verified article · " + a.title, verifiedText(next), "");
    const priced = review.products.filter((p) => p.price.trim()).length; const t = "📰 " + by + " אישרה מאמר: " + a.title.slice(0, 70) + " · " + review.products.length + " מוצרים" + (priced ? " · 💶 " + priced + " מחירים" : "");
    await ownerTask("art-" + Date.now().toString(36), t); await sendWhatsApp(oneLine(t + " — /mydesk")); } catch { /* best effort */ } }
  return (await one(a.id)) || next;
}
