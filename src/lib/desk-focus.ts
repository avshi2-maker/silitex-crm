// desk-focus.ts (src/lib/desk-focus.ts) · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · updated 06.12.2026 19:00 (Asia/Jerusalem) — v1.32.1 numbers now come from the Potential engine (website scans: matched, est. t/yr, top Silitex grades) · company names OFF by default (Silitex distributor rule) — Avshi switches them on · created 06.12.2026 18:40 — v1.32.0 🎯 server only · FOCUS MAP: the whole prospect list grouped by industry (food excluded, own / Silitex contacts excluded) + Federica's ticks (table desk_focus). She sees per customer only: name, city, website, short note — never prices, contacts or private notes. Her ticks are saved to the knowledge base; ONE task + WhatsApp per save, not per industry.
import { serviceClient } from "./server-data";
import { kbSave, ownerTask } from "./desk-file";
import { sendWhatsApp, oneLine } from "./whatsapp";
import { stamp, noHeb, type Mark } from "./desk-types";
import type { FocusData, FocusRow } from "./focus-types";
import { rowsOf, matched } from "./potential";
import type { Lead } from "./types";
type F = { industry: string; mark: string; remark: string; picks: string[]; by: string; fed_at: string | null };
const SHARED = "__shared__", MISSING = "__missing__";
const norm = (s: string | null) => { const t = (s || "").trim(); return t === "Cosmetics" ? "Personal Care & Cosmetics" : t; };
const skip = (l: Lead) => { const i = norm(l.industry); return !i || /food/i.test(i) || /silitex/i.test(l.name); };
const mk = (v: unknown) => (["strong", "possible", "no"].includes(String(v)) ? String(v) : "") as Mark;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
export async function focusData(partner: string | null): Promise<FocusData> {
  const empty: FocusData = { names: false, shared: false, shared_at: null, items: [], missing: "", partner, total: 0 };
  const sb = serviceClient(); if (!sb) return empty;
  const fr = ((await sb.from("desk_focus").select("*")).data || []) as F[]; const fm = new Map(fr.map((f) => [f.industry, f]));
  const sh = fm.get(SHARED); const shared = sh?.mark === "on"; const names = sh?.remark === "names";
  if (partner && !shared) return empty;
  const leads: Lead[] = []; for (let f = 0; ; f += 1000) { const { data } = await sb.from("leads").select("*").order("name").range(f, f + 999); if (!data?.length) break; leads.push(...(data as Lead[])); if (data.length < 1000) break; }
  const rows = rowsOf(leads, []).sort((a, b) => a.lead.name.localeCompare(b.lead.name)); const gc = new Map<string, Map<string, number>>();
  const blurbs = new Map((((await sb.from("desk_prospects").select("lead_id,blurb")).data || []) as { lead_id: string; blurb: string }[]).map((b) => [b.lead_id, b.blurb]));
  const by = new Map<string, FocusRow>();
  for (const pr of rows) { const l = pr.lead; if (skip(l)) continue; const ind = norm(l.industry); const f = fm.get(ind);
    const r = by.get(ind) || { industry: ind, n: 0, matched: 0, scanned: 0, tons: 0, tonsMatched: 0, a: 0, grades: [], mark: mk(f?.mark), remark: f?.remark || "", picks: Array.isArray(f?.picks) ? f!.picks : [], by: f?.by || "", fed_at: f?.fed_at || null, customers: [] };
    r.n++; r.tons += pr.s.tons; if (pr.scanned) r.scanned++; if (pr.s.grade === "A") r.a++; if (matched(pr)) { r.matched++; r.tonsMatched += pr.s.tons; }
    const g = gc.get(ind) || new Map<string, number>(); for (const x of pr.grades) g.set(x, (g.get(x) || 0) + 1); gc.set(ind, g);
    if (!partner || names) r.customers.push({ id: l.id, name: l.name, city: l.city || "", website: l.website || "", note: (blurbs.get(l.id) || l.use_case || "").slice(0, 220) }); by.set(ind, r); }
  for (const r of by.values()) { r.tons = Math.round(r.tons * 10) / 10; r.tonsMatched = Math.round(r.tonsMatched * 10) / 10; r.grades = [...(gc.get(r.industry) || new Map<string, number>()).entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map((x) => x[0]); if (partner) { r.grades = Array.from(new Set(r.grades.map(noHeb).filter(Boolean))); r.customers = r.customers.map((c) => ({ ...c, city: noHeb(c.city), note: noHeb(c.note) })); } if (partner && !names) r.picks = []; }
  const items = [...by.values()].sort((a, b) => b.tonsMatched - a.tonsMatched || b.n - a.n || a.industry.localeCompare(b.industry));
  return { names, shared, shared_at: sh?.fed_at || null, items, missing: fm.get(MISSING)?.remark || "", partner, total: items.reduce((a, r) => a + r.n, 0) };
}
export async function setShared(b: { share?: boolean; names?: boolean }): Promise<boolean> {
  const sb = serviceClient(); if (!sb) return false; const now = new Date().toISOString();
  const cur = (await sb.from("desk_focus").select("mark,remark,fed_at").eq("industry", SHARED).maybeSingle()).data as { mark: string; remark: string; fed_at: string | null } | null;
  const on = typeof b.share === "boolean" ? b.share : cur?.mark === "on"; const names = typeof b.names === "boolean" ? b.names : cur?.remark === "names";
  return !(await sb.from("desk_focus").upsert({ industry: SHARED, mark: on ? "on" : "", remark: names ? "names" : "", by: "Avshi", fed_at: on ? (cur?.mark === "on" ? cur.fed_at : now) : null, updated_at: now })).error;
}
async function keepPicks(industry: string): Promise<string[]> { const sb = serviceClient(); if (!sb) return []; const r = (await sb.from("desk_focus").select("picks").eq("industry", industry).maybeSingle()).data as { picks: string[] } | null; return Array.isArray(r?.picks) ? r!.picks : []; }
/** Federica's save: only the rows she changed. Returns how many were saved. */
export async function partnerFocus(by: string, b: { items?: { industry?: string; mark?: string; remark?: string; picks?: string[] }[]; missing?: string }): Promise<number> {
  const sb = serviceClient(); if (!sb) return -1; const now = new Date().toISOString();
  const cur = await focusData(by); const known = new Map(cur.items.map((r) => [r.industry, r])); let saved = 0; const strong: string[] = [];
  for (const it of b.items || []) { const r = known.get(String(it.industry || "")); if (!r) continue;
    const mark = mk(it.mark); const remark = String(it.remark || "").slice(0, 1500); const ids = new Set(r.customers.map((c) => c.id)); const picks = cur.names ? (Array.isArray(it.picks) ? it.picks : []).map(String).filter((p) => ids.has(p)).slice(0, 200) : await keepPicks(r.industry);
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
