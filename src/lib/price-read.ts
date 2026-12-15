// price-read.ts (src/lib/price-read.ts) · created 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 server only · the Silitex quote reader (moved out of /api/pricelist/parse so the price agent uses the very same reading): a quote / Desk answer → product × pack × €/kg lines.
import { ask } from "./ai";
import type { Usage } from "./types";
export type QuoteLine = { product: string; code: string; pack_label: string; kg: number; eur_kg: number; incoterm: string; countertype: string; inci: string; cas: string; note: string };
const PROMPT = (at: string) => `Read this price quotation from Silitex (Italian silicone producer) and extract EVERY priced product line.
Return ONLY JSON, no prose: {"lines":[{"product":"","code":"","pack_label":"","kg":0,"eur_kg":0,"incoterm":"","countertype":"","inci":"","cas":"","note":""}]}
Rules:
- product = the Silitex trade name exactly as written, with a space between letters and digits like the catalogue ("H160" → "H 160"). code = the [PO###] code if given, else "".
- One line per product × package size. pack_label in English, e.g. "25 kg canister", "200 kg drum", "1000 kg IBC". kg = the package net kg (number).
- eur_kg = price in EUR per kg (number). If the price is per package, divide by kg. If the currency is not EUR, put the price in note and eur_kg 0.
- incoterm as written (EXW, FCA, DAP…), else "".
- countertype = the competitor product it replaces, if stated (e.g. "XIAMETER OFX-8040"), else "".
- inci / cas ONLY if written in the mail. Never invent INCI or CAS.
- note = short English note: what the product is for, low cyclics, samples, TDS/MSDS attached or pending.
- The quote date is ${at}.`;
export async function readQuote(text: string, at: string): Promise<{ lines: QuoteLine[]; usage: Usage; raw: string }> {
  const { text: out, usage } = await ask(PROMPT(at), text.slice(0, 12000), 2000, "en");
  const m = out.match(/\{[\s\S]*\}/); let lines: QuoteLine[] = [];
  try { lines = m ? ((JSON.parse(m[0]).lines as QuoteLine[]) || []) : []; } catch { lines = []; }
  return { lines, usage, raw: lines.length ? "" : out };
}
