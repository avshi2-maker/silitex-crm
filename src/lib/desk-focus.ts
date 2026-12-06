// desk-focus.ts (src/lib/desk-focus.ts) · created 06.12.2026 18:40 (Asia/Jerusalem) — v1.32.0 🎯 server only · FOCUS MAP: the whole prospect list grouped by industry (food excluded, own / Silitex contacts excluded) + Federica's ticks (table desk_focus). She sees per customer only: name, city, website, short note — never prices, contacts or private notes. Her ticks are saved to the knowledge base; ONE task + WhatsApp per save, not per industry.
import { serviceClient } from "./server-data";
import { kbSave, ownerTask } from "./desk-file";
import { sendWhatsApp, oneLine } from "./whatsapp";
import { stamp, type Mark } from "./desk-types";
import type { FocusData, FocusRow } from "./focus-types";
type L = { id: string; name: string; industry: string | null; city: string | null; website: string | null; use_case: string | null; product_match: string | null; recommended_sku: string | null };
type F = { industry: string; mark: string; remark: string; picks: string[]; by: string; fed_at: string | null };
const SHARED = "__shared__", MISSING = "__missing__";
const norm = (s: string | null) => { const t = (s || "").trim(); return t === "Cosmetics" ? "Personal Care & Cosmetics" : t; };
const skip = (l: L) => { const i = norm(l.industry); return !i || /food/i.test(i) || /silitex/i.test(l.name); };
const mk = (v: unknown) => (["strong", "possible", "no"].includes(String(v)) ? String(v) : "") as Mark;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
export async function focusData(partner: string | null): Promise<FocusData> {
  const empty: FocusData = { shared: false, shared_at: null, items: [], missing: "", partner, total: 0 };
  const sb = serviceClient(); if (!sb) return empty;
  const fr = ((await sb.from("desk_focus").select("*")).data || []) as F[]; const fm = new Map(fr.map((f) => [f.industry, f]));
  const sh = fm.get(SHARED); const shared = sh?.mark === "on";
  if (partner && !shared) return empty;
  const leads: L[] = []; for (let f = 0; ; f += 1000) { const { data } = await sb.from("leads").select("id,name,industry,city,website,use_case,product_match,recommended_sku").order("name").range(f, f + 999); if (!data?.length) break; leads.push(...(data as L[])); if (data.length < 1000) break; }
  const blurbs = new Map((((await sb.from("desk_prospects").select("lead_id,blurb")).data || []) as { lead_id: string; blurb: string }[]).map((b) => [b.lead_id, b.blurb]));
  const by = new Map<string, FocusRow>();
  for (const l of leads) { if (skip(l)) continue; const ind = norm(l.industry); const f = fm.get(ind);
    const r = by.get(ind) || { industry: ind, n: 0, matched: 0, mark: mk(f?.mark), remark: f?.remark || "", picks: Array.isArray(f?.picks) ? f!.picks : [], by: f?.by || "", fed_at: f?.fed_at || null, customers: [] };
    r.n++; if (l.product_match || l.recommended_sku) r.matched++;
    r.customers.push({ id: l.id, name: l.name, city: l.city || "", website: l.website || "", note: (blurbs.get(l.id) || l.use_case || "").slice(0, 220) }); by.set(ind, r); }
  const items = [...by.values()].sort((a, b) => b.n - a.n || a.industry.localeCompare(b.industry));
  return { shared, shared_at: sh?.fed_at || null, items, missing: fm.get(MISSING)?.remark || "", partner, total: items.reduce((a, r) => a + r.n, 0) };
}
export async function setShared(on: boolean): Promise<boolean> {
  const sb = serviceClient(); if (!sb) return false; const now = new Date().toISOString();
  return !(await sb.from("desk_focus").upsert({ industry: SHARED, mark: on ? "on" : "", by: "Avshi", fed_at: on ? now : null, updated_at: now })).error;
}
/** Federica's save: only the rows she changed. Returns how many were saved. */
export async function partnerFocus(by: string, b: { items?: { industry?: string; mark?: string; remark?: string; picks?: string[] }[]; missing?: string }): Promise<number> {
  const sb = serviceClient(); if (!sb) return -1; const now = new Date().toISOString();
  const cur = await focusData(by); const known = new Map(cur.items.map((r) => [r.industry, r])); let saved = 0; const strong: string[] = [];
  for (const it of b.items || []) { const r = known.get(String(it.industry || "")); if (!r) continue;
    const mark = mk(it.mark); const remark = String(it.remark || "").slice(0, 1500); const ids = new Set(r.customers.map((c) => c.id)); const picks = (Array.isArray(it.picks) ? it.picks : []).map(String).filter((p) => ids.has(p)).slice(0, 200);
    if (mark === r.mark && remark === r.remark && picks.join() === r.picks.join()) continue;
    const w = await sb.from("desk_focus").upsert({ industry: r.industry, mark, remark, picks, by, fed_at: now, updated_at: now }); if (w.error) continue; saved++;
    if (mark === "strong") strong.push(r.industry);
    const view = mark === "strong" ? "STRONG — focus here" : mark === "possible" ? "POSSIBLE — fits, but price or approval is hard" : mark === "no" ? "NOT FOR US — do not spend time here" : "no mark yet";
    const names = r.customers.filter((c) => picks.includes(c.id)).map((c) => c.name);
    await kbSave("focus-" + slug(r.industry), "Silitex focus in Israel · " + r.industry, "Where is Silitex strong in Israel — industry: " + r.industry + " (" + r.n + " prospects in the Sapirim list).\nSilitex view: " + view + "." + (remark ? "\nRemark: " + remark : "") + (names.length ? "\nStart with: " + names.join(", ") : "") + "\n— " + by + ", " + stamp(now) + " · Silitex Desk focus map", "");
  }
  const missing = String(b.missing ?? "").slice(0, 1500);
  if (b.missing !== undefined && missing !== cur.missing) { const w = await sb.from("desk_focus").upsert({ industry: MISSING, remark: missing, by, fed_at: now, updated_at: now }); if (!w.error) { saved++; if (missing) await kbSave("focus-missing", "Silitex focus in Israel · industries missing from the list", "Industries where Silitex is strong that are missing from the Sapirim prospect list: " + missing + "\n— " + by + ", " + stamp(now) + " · Silitex Desk focus map", ""); } }
  if (saved > 0) { try { const t = "🎯 " + by + " סימנה " + saved + " שורות במפת המיקוד" + (strong.length ? " · חזק: " + strong.slice(0, 4).join(", ") : ""); await ownerTask("focus-" + Date.now().toString(36), t); await sendWhatsApp(oneLine(t + " — /mydesk")); } catch { /* best effort */ } }
  return saved;
}
