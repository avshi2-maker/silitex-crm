// price-read.ts (src/lib/price-read.ts) · updated 23.12.2026 11:45 (Asia/Jerusalem) — v1.93.0 names of attached files are part of the text · updated 15.12.2026 11:10 (Asia/Jerusalem) — v1.80.0 validity per price line (current stock vs new batch) · created 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 server only · the Silitex quote reader (moved out of /api/pricelist/parse so the price agent uses the very same reading): a quote / Desk answer → product × pack × €/kg lines.
import { ask } from "./ai";
import type { Usage } from "./types";
export type QuoteLine = { product: string; code: string; pack_label: string; kg: number; eur_kg: number; validity?: string; incoterm: string; countertype: string; inci: string; cas: string; note: string };
const PROMPT = (at: string) => `Read this price quotation from Silitex (Italian silicone producer) and extract EVERY priced product line.
Return ONLY JSON, no prose: {"lines":[{"product":"","code":"","pack_label":"","kg":0,"eur_kg":0,"validity":"","incoterm":"","countertype":"","inci":"","cas":"","note":""}]}
Rules:
- product = the Silitex trade name exactly as written, with a space between letters and digits like the catalogue ("H160" → "H 160"). code = the [PO###] code if given, else "".
- One line per product × package size. pack_label in English, e.g. "25 kg canister", "200 kg drum", "1000 kg IBC". kg = the package net kg (number).
- eur_kg = price in EUR per kg (number). If the price is per package, divide by kg. If the currency is not EUR, put the price in note and eur_kg 0.
- validity = WHICH stock / batch / period this price belongs to, short, in English, with any date exactly as written: e.g. "current stock — while stock lasts", "new batch — arrival January 2027", "valid until 31/01/2027", "from 2027". Silitex often gives TWO prices for the same product and pack: the current stock price and the price of the next batch / new arrival. Return them as two lines, each with its own validity — two lines with the same product and pack must NEVER have the same validity. "" only when the mail says nothing about it.
- incoterm as written (EXW, FCA, DAP…), else "".
- countertype = the competitor product it replaces, if stated (e.g. "XIAMETER OFX-8040"), else "".
- inci / cas ONLY if written in the mail. Never invent INCI or CAS.
- note = short English note: what the product is for, low cyclics, samples. A list "FILES ATTACHED TO THE ANSWER" shows the sheets that DID come with it: never write that a listed sheet is missing.
- The quote date is ${at}.`;
export async function readQuote(text: string, at: string): Promise<{ lines: QuoteLine[]; usage: Usage; raw: string }> {
  const { text: out, usage } = await ask(PROMPT(at), text.slice(0, 12000), 2000, "en");
  const m = out.match(/\{[\s\S]*\}/); let lines: QuoteLine[] = [];
  try { lines = m ? ((JSON.parse(m[0]).lines as QuoteLine[]) || []) : []; } catch { lines = []; }
  return { lines, usage, raw: lines.length ? "" : out };
}
