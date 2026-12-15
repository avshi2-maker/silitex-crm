// pricelist-save.ts (src/lib/pricelist-save.ts) · created 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 server only · upsertPrice(): one product into table price_list; a new or changed pack price is appended to history (never lost). Moved out of /api/pricelist so the price agent saves the same way.
import { serviceClient } from "./server-data";
import { keyOf, type PriceRow, type PriceHist } from "./pricelist";
const COLS = ["product", "code", "sector", "inci", "cas", "rda", "packs", "tds_url", "sds_url", "po_ref", "countertype", "notes"] as const;
export async function upsertPrice(sb: NonNullable<ReturnType<typeof serviceClient>>, row: Partial<PriceRow>): Promise<PriceRow> {
  if (!row.product) throw new Error("product required");
  const id = keyOf(row.product);
  const cur = (await sb.from("price_list").select("*").eq("id", id).maybeSingle()).data as PriceRow | null;
  const next: Record<string, unknown> = { id, updated_at: new Date().toISOString() };
  for (const k of COLS) if (k in row) next[k] = (row as Record<string, unknown>)[k] ?? (k === "rda" ? null : k === "packs" ? [] : "");
  const hist: PriceHist[] = [...(cur?.history || [])];
  const old = new Map((cur?.packs || []).map((p) => [p.label.toLowerCase(), p.eur_kg]));
  for (const p of row.packs || []) if (old.get(p.label.toLowerCase()) !== p.eur_kg) hist.push({ at: p.quoted_at || new Date().toISOString().slice(0, 10), label: p.label, eur_kg: p.eur_kg, source: p.source || "" });
  next.history = hist;
  const r = await sb.from("price_list").upsert({ ...(cur || {}), ...next }).select("*").single();
  if (r.error) throw new Error(r.error.message);
  return r.data as PriceRow;
}
