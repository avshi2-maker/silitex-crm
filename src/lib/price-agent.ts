// price-agent.ts (src/lib/price-agent.ts) · updated 23.12.2026 11:45 (Asia/Jerusalem) — v1.93.0 the code comes from the sheet Silitex attached (lib/sheet-code) and two products with one name stay apart ("POLIVEG PV2729"); the reader sees the names of the attached files; every waiting price says which question / customer / project it answers · updated 15.12.2026 11:10 (Asia/Jerusalem) — v1.80.0 validity: two prices for the same product and pack (current stock / new batch) are kept apart — the saved pack is pack · validity with the quote date; the same pack twice without a validity is refused · created 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 💶 server only · PRICE AGENT. Every Silitex answer on the Desk that holds a price is read by itself (the same reader as "Import a price offer"), the product name is put right (the catalogue name by the Silitex code — "PO 625" → PHENYL TRIMETHICONE — or by the name), a price we already hold is dropped, and the rest waits on ONE card for Avshi's "Confirm and save". Saving = price list + price history + the "💶 יש מחיר" reminders ticked. A doubtful line (unknown product, "if we are not wrong", "about") is shown unticked with the reason. State per answer: table hub_tokens, id "price:<question id>".
import { serviceClient } from "./server-data";
import { deskAll } from "./desk";
import { projectOf } from "./desk-file";
import { fullQA, type Fq } from "./fq-types";
import { readQuote } from "./price-read";
import { upsertPrice } from "./pricelist-save";
import { keyOf, mergeList, type PriceRow, type ListRow } from "./pricelist";
import { CAT26 } from "./catalog";
import { fmtDate } from "./format";
import type { AgentItem, AgentLine, AgentState } from "./price-agent-types";
import { settle, gradeName, ROW_BY_CODE } from "./sheet-code";
import type { Usage } from "./types";
const READER = 3; // version of the reader: a waiting card read by an older reader is read again (2 = validity · 3 = code from the attached sheet)
export const fullLabel = (pack: string, validity: string) => (pack.trim() + (validity.trim() ? " · " + validity.trim() : "")).slice(0, 110);
type Saved = { v?: number; state: "pending" | "saved" | "skipped" | "none"; answered_at: string; lines: AgentLine[]; usage?: Usage };
const HAS_PRICE = /(€|\beur(o)?\b)\s?\d|\d\s?(€|\beur(o)?\b)|\d\s?\/\s?kg/i;
const DOUBT = /if we are not wrong|not sure|to be confirmed|indicative|approx|circa|\babout\b|~\s?€|€\s?~|≈/i;
const codeKey = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
const BY_CODE = new Map<string, string>(); for (const r of CAT26) if (r.code && r.code.length >= 3 && !BY_CODE.has(codeKey(r.code))) BY_CODE.set(codeKey(r.code), r.product);
const BY_NAME = new Map<string, string>(CAT26.map((r) => [keyOf(r.product), r.product]));
/** the catalogue name of a quoted product: by its name, else by its Silitex code (also when the "name" that was read IS the code), else a name inside the text that was read */
export function rightName(product: string, code: string, list: Map<string, ListRow>): { product: string; match: AgentLine["match"]; near?: string } {
  const g = gradeName(product); if (g) return { product: g.name + " " + g.code, match: "catalog" };
  const k = keyOf(product); const byName = BY_NAME.get(k); if (byName) return { product: byName, match: "catalog" };
  const byCode = BY_CODE.get(codeKey(code)) || BY_CODE.get(codeKey(product)) || BY_CODE.get(codeKey((product.match(/\b[A-Z]{1,2}\s?\d{3,4}\b/i) || [""])[0]));
  if (byCode) return { product: byCode, match: "catalog" };
  const inList = list.get(k); if (inList?.inDb) return { product: inList.product, match: "list" };
  const inside = [...BY_NAME.entries()].filter(([key]) => key.length >= 6 && k.includes(key)).sort((a, b) => b[0].length - a[0].length)[0];
  return { product: product.trim(), match: "new", near: inside?.[1] };
}
const isAnswer = (f: Fq) => !!f.answered_at && (f.status === "answered" || f.status === "closed") && HAS_PRICE.test(fullQA(f).a);
async function states(ids: string[]): Promise<Map<string, Saved>> {
  const sb = serviceClient(); const m = new Map<string, Saved>(); if (!sb || !ids.length) return m;
  const r = await sb.from("hub_tokens").select("id, last_result").in("id", ids.map((i) => "price:" + i));
  for (const x of (r.data || []) as { id: string; last_result: string }[]) { try { m.set(x.id.slice(6), JSON.parse(x.last_result) as Saved); } catch { /* unreadable → read again */ } }
  return m;
}
async function put(id: string, s: Saved) { const sb = serviceClient(); if (sb) await sb.from("hub_tokens").upsert({ id: "price:" + id, last_result: JSON.stringify(s), updated_at: new Date().toISOString() }); }
async function listNow(): Promise<Map<string, ListRow>> { const sb = serviceClient(); const r = sb ? await sb.from("price_list").select("*").limit(2000) : null; return new Map(mergeList(((r?.data || []) as PriceRow[])).map((x) => [keyOf(x.product), x])); }
/** read ONE answer: lines with the right names; a price we already hold is left out. Saves the state. */
export async function readAnswer(f: Fq, list?: Map<string, ListRow>): Promise<Saved> {
  const all = fullQA(f); const at = (f.answered_at || "").slice(0, 10); const byKey = list || (await listNow()); const files = f.x?.files || [];
  let out: Saved = { state: "none", answered_at: f.answered_at || "", lines: [] };
  try {
    const r = await readQuote("QUESTION:\n" + all.q + "\n\nANSWER:\n" + all.a + (files.length ? "\n\nFILES ATTACHED TO THE ANSWER:\n" + files.map((x) => x.name).join("\n") : ""), at); if (r.usage.mock) return out;
    const doubt = DOUBT.test(all.a); const lines: AgentLine[] = [];
    for (const l of r.lines) { const eur = Number(l.eur_kg) || 0; if (!l.product || eur <= 0) continue;
      const n0 = rightName(String(l.product), String(l.code || ""), byKey); const fix = settle(n0.product, String(l.code || ""), files); const n = { ...n0, product: fix.product }; const cur = byKey.get(keyOf(n.product)); const label = String(l.pack_label || (l.kg ? l.kg + " kg" : "pack")); const validity = String(l.validity || "").trim(); const full = fullLabel(label, validity).toLowerCase();
      if (cur?.packs.some((p) => Math.abs(p.eur_kg - eur) < 0.0005 && (p.label.toLowerCase() === label.toLowerCase() || p.label.toLowerCase() === full || (!!p.kg && p.kg === Number(l.kg))))) continue;
      const old = cur?.packs.find((p) => p.label.toLowerCase() === full || p.label.toLowerCase() === label.toLowerCase())?.eur_kg ?? null;
      const why = n.match === "new" ? "Not in the catalogue under this name" + (n.near ? " (closest: " + n.near + ")" : "") : fix.why ? fix.why : doubt ? "The answer itself is not sure" : "";
      lines.push({ product: n.product, code: fix.code || cur?.catCode || cur?.code || String(l.code || ""), codeNote: fix.note, pack_label: label, kg: Number(l.kg) || 0, eur_kg: eur, validity, incoterm: String(l.incoterm || ""), read_as: String(l.product), match: n.match, sure: !why, why, old, note: String(l.note || ""), countertype: String(l.countertype || ""), inci: String(l.inci || "") || (fix.code && ROW_BY_CODE.get(fix.code)?.inci) || "", cas: String(l.cas || "") }); }
    out = { v: READER, state: lines.length ? "pending" : r.lines.some((l) => Number(l.eur_kg) > 0) ? "saved" : "none", answered_at: f.answered_at || "", lines, usage: r.usage };
  } catch { return out; }
  await put(f.id, out); return out;
}
/** after a new answer: read it at once so the card is ready (never throws) */
export async function readNew(id: string): Promise<void> { try { const f = (await deskAll()).find((x) => x.id === id); if (f && isAnswer(f)) await readAnswer(f); } catch { /* the card reads it later */ } }
async function leadNames(ids: string[]): Promise<Map<string, string>> { const sb = serviceClient(); const u = Array.from(new Set(ids)).slice(0, 200); if (!sb || !u.length) return new Map(); const r = await sb.from("leads").select("id, name").in("id", u); return new Map(((r.data || []) as { id: string; name: string }[]).map((x) => [x.id, x.name])); }
/** the card: every priced answer that waits for Avshi's OK. Reads up to `max` unread answers per call; `more` = still unread. */
export async function pendingPrices(max = 3): Promise<AgentState> {
  const all = (await deskAll()).filter(isAnswer); const st = await states(all.map((f) => f.id)); const list = await listNow();
  const names = await leadNames(all.flatMap((f) => f.leads || [])); const items: AgentItem[] = []; let read = 0; let more = 0;
  for (const f of all.sort((a, b) => String(b.answered_at).localeCompare(String(a.answered_at)))) {
    let s = st.get(f.id); if (s && s.answered_at !== (f.answered_at || "") && s.state !== "skipped") s = undefined;
    if (s && s.state === "pending" && s.v !== READER) s = undefined;
    if (!s) { if (read >= max) { more++; continue; } read++; s = await readAnswer(f, list); }
    if (s.state !== "pending" || !s.lines.length) continue;
    items.push({ id: f.id, q: (f.x?.follow?.q || f.q).replace(/\s+/g, " ").slice(0, 160), by: f.x?.by || f.who, at: f.answered_at || "", project: projectOf(f), first: (f.x?.thread?.[0]?.q || f.q).replace(/\s+/g, " ").slice(0, 400), customer: (f.leads || []).map((id) => names.get(id) || "").filter(Boolean).join(" · "), files: (f.x?.files || []).length, lines: s.lines, usage: s.usage });
  }
  return { items, more };
}
/** ✓ Confirm and save: the chosen lines of one answer → price list (+ history), the answer's "💶" reminders ticked, state saved */
export async function savePrices(id: string, lines: AgentLine[]): Promise<{ ok: boolean; error?: string; products?: string[]; ticked?: number }> {
  const sb = serviceClient(); if (!sb) return { ok: false, error: "no db" };
  const f = (await deskAll()).find((x) => x.id === id); if (!f) return { ok: false, error: "answer not found" };
  const byKey = await listNow(); const at = (f.answered_at || "").slice(0, 10); const project = projectOf(f); const src = (f.x?.by || f.who) + " " + fmtDate(at) + " — Desk" + (project ? " #" + project : "");
  const rows = new Map<string, Partial<PriceRow>>(); const seen = new Set<string>();
  for (const l of lines) { const key = keyOf(String(l.product || "")) + "|" + fullLabel(String(l.pack_label || ""), String(l.validity || "")).toLowerCase(); if (seen.has(key)) return { ok: false, error: "two prices for " + l.product + " " + l.pack_label + " — fill the validity of each (current stock / new batch)" }; seen.add(key); }
  for (const l of lines) { const eur = Number(l.eur_kg) || 0; const name = String(l.product || "").trim(); if (!name || eur <= 0) continue;
    const n = rightName(name, "", byKey); const k = keyOf(n.product); const cur = byKey.get(k); const prev = rows.get(k);
    const base: Partial<PriceRow> = prev || { product: cur?.product || n.product, code: gradeName(n.product)?.code || (l.codeNote && keyOf(n.product) === k ? String(l.code || "") : "") || cur?.code || cur?.catCode || String(l.code || ""), inci: cur?.inci || String(l.inci || ""), cas: cur?.cas || String(l.cas || ""), countertype: String(l.countertype || "") || cur?.countertype || "", notes: cur?.inDb ? cur.notes : String(l.note || ""), packs: [...(cur?.inDb ? cur.packs : [])], sector: cur?.inDb ? cur.sector : "" };
    const validity = String(l.validity || "").trim().slice(0, 60);
    const pack = { label: fullLabel(String(l.pack_label || (l.kg ? l.kg + " kg" : "pack")).slice(0, 60), validity), kg: Number(l.kg) || 0, eur_kg: eur, incoterm: String(l.incoterm || ""), quoted_at: at, source: src, ...(validity ? { validity } : {}) };
    const packs = (base.packs || []).filter((p) => p.label.toLowerCase() !== pack.label.toLowerCase()); packs.push(pack);
    rows.set(k, { ...base, packs, ...(project ? { po_ref: "#" + project } : {}) }); }
  if (!rows.size) return { ok: false, error: "nothing chosen" };
  try { for (const r of rows.values()) await upsertPrice(sb, r); } catch (e: unknown) { return { ok: false, error: e instanceof Error ? e.message : "save failed" }; }
  const t = await sb.from("tasks").update({ done: true }).like("id", "task-desk-" + id + "-%").eq("done", false).like("title", "%💶%").select("id");
  await put(id, { state: "saved", answered_at: f.answered_at || "", lines: [] });
  return { ok: true, products: [...rows.values()].map((r) => String(r.product)), ticked: (t.data || []).length };
}
/** ✕ not a price for the list (kept out of the card; the answer itself is untouched) */
export async function skipPrices(id: string): Promise<{ ok: boolean }> { const f = (await deskAll()).find((x) => x.id === id); await put(id, { state: "skipped", answered_at: f?.answered_at || "", lines: [] }); return { ok: true }; }
