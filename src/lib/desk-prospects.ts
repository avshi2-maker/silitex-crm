// desk-prospects.ts (src/lib/desk-prospects.ts) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 server only · PROSPECT REVIEW (table desk_prospects): Avshi picks which potential customers Federica sees (website, short explanation, stars); she marks Strong / Possible / Not for us, adds her stars, a note and a known competitor price. Her view is saved to the knowledge base and to the customer card.
import { serviceClient } from "./server-data";
import { kbSave, ownerTask } from "./desk-file";
import { stamp, type Mark, type Prospect } from "./desk-types";
const S = (v: unknown, n: number) => String(v ?? "").slice(0, n);
const star = (v: unknown) => Math.max(0, Math.min(5, Math.round(Number(v) || 0)));
export async function listProspects(partner: boolean): Promise<Prospect[]> {
  const sb = serviceClient(); if (!sb) return [];
  let q = sb.from("desk_prospects").select("*").order("shared_at", { ascending: false }); if (partner) q = q.eq("shared", true);
  return ((await q).data || []) as Prospect[];
}
export async function ownerSave(b: Record<string, unknown>): Promise<Prospect | null> {
  const sb = serviceClient(); if (!sb || !b.lead_id) return null; const now = new Date().toISOString();
  const cur = (await sb.from("desk_prospects").select("shared,shared_at").eq("lead_id", String(b.lead_id)).maybeSingle()).data as { shared: boolean; shared_at: string | null } | null;
  const row = { lead_id: S(b.lead_id, 80), name: S(b.name, 160), website: S(b.website, 200), industry: S(b.industry, 120), city: S(b.city, 80), product: S(b.product, 300), competitor: S(b.competitor, 300), blurb: S(b.blurb, 1200), shared: !!b.shared, stars_owner: star(b.stars_owner), shared_at: b.shared ? (cur?.shared ? cur.shared_at : now) : cur?.shared_at || null, updated_at: now };
  const r = await sb.from("desk_prospects").upsert(row).select("*").single(); return r.error ? null : (r.data as Prospect);
}
export async function partnerSave(by: string, b: Record<string, unknown>): Promise<Prospect | null> {
  const sb = serviceClient(); if (!sb) return null; const now = new Date().toISOString(); const id = S(b.lead_id, 80);
  const mark = (["strong", "possible", "no"].includes(String(b.mark)) ? String(b.mark) : "") as Mark;
  const r = await sb.from("desk_prospects").update({ mark, stars_fed: star(b.stars_fed), fed_note: S(b.fed_note, 1500), comp_price: S(b.comp_price, 200), fed_at: now, updated_at: now }).eq("lead_id", id).eq("shared", true).select("*").single();
  if (r.error || !r.data) return null; const p = r.data as Prospect;
  const view = (mark === "strong" ? "Strong" : mark === "possible" ? "Possible" : mark === "no" ? "Not for us" : "no mark") + (p.stars_fed ? " · " + p.stars_fed + "/5 stars" : "");
  const text = "Silitex view on the Israeli prospect " + p.name + " (" + p.industry + "): " + view + "." + (p.product ? "\nProduct proposed: " + p.product : "") + (p.fed_note ? "\nNote: " + p.fed_note : "") + (p.comp_price ? "\nKnown competitor price: " + p.comp_price : "") + "\n— " + by + ", " + stamp(now) + " · Silitex Desk";
  await kbSave("view-" + id, "Silitex view · " + p.name, text, "");
  try { await sb.from("activities").insert({ id: "act-view-" + Date.now().toString(36), lead_id: id, at: now, kind: "silitex", text: "🇮🇹 " + by + ": " + view + (p.fed_note ? " — " + p.fed_note.slice(0, 200) : "") + (p.comp_price ? " · 💶 " + p.comp_price : "") }); await ownerTask("view-" + id + "-" + Date.now().toString(36), "🇮🇹 " + by + " דירגה את " + p.name + ": " + view, id, p.name); } catch { /* best effort */ }
  return p;
}
