// sheet-product.ts (src/lib/sheet-product.ts) · updated 15.12.2026 12:40 (Asia/Jerusalem) — v1.81.1 a name typed by hand also finds the one website product that starts with it · created 13.12.2026 17:20 (Asia/Jerusalem) — v1.71.0 🏷 PRODUCT NAME ON EVERY SHEET (server side — it holds the whole catalogue). sheetProduct(): which website product a TDS / SDS file belongs to — by the Silitex code in the file name ("… - E595 (EN_rev.16)"), then by the product name (Italian spelling folded: CICLO… = CYCLO…, DIMETHI… = DIMETI…). A sheet of a product that is not on the website still gets its own name, read from the file name. One rule for the library, the checklist, www.sapirim.com/<lang>/documents and the product pages.
import { P_PRODUCTS, type PProduct } from "@/portal/data";
export type SheetProduct = { product: string; slug: string };
const norm = (s: string) => " " + s.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim() + " ";
/** spelling-tolerant form of a name: Y = I, TH = T, PH = F, double letters once */
const fold = (s: string) => norm(s).replace(/Y/g, "I").replace(/TH/g, "T").replace(/PH/g, "F").replace(/([A-Z])\1/g, "$1");
const PRODS = P_PRODUCTS.map((p) => ({ p, f: fold(p.product), c: p.code && p.code.length >= 3 ? norm(p.code) : "" })).sort((a, b) => b.f.length - a.f.length);
const BY_NAME = new Map<string, PProduct>(P_PRODUCTS.map((p) => [p.product.toUpperCase().trim(), p]));
/** the website product with exactly this name (or nothing) */
export const exactProduct = (name: string): PProduct | undefined => BY_NAME.get(name.toUpperCase().trim());
/** every product name on the website (for the "choose a product" list) */
export const productNames = (): string[] => P_PRODUCTS.map((p) => p.product).sort((a, b) => a.localeCompare(b));
function match(src: string): PProduct | undefined {
  if (!src.trim()) return undefined; const n = norm(src); const f = fold(src);
  return (PRODS.find((x) => x.c && n.includes(x.c)) || PRODS.find((x) => x.f.length > 5 && f.includes(x.f)))?.p;
}
/** a readable product name from a Silitex file name: "OLIO DI SILICONE 20 cSt - PO156 (EN_Rev. 8) T.pdf" → "OLIO DI SILICONE 20" */
export function sheetName(file: string): string {
  return file.replace(/\.[a-z0-9]{2,5}$/i, "").replace(/\([^)]*\)/g, " ").replace(/[_ -]*\b(eng|ita|en|it)[-_ ]?20\d\d\b/gi, " ").replace(/\s+-\s+[A-Z]{1,2}\d{2,5}\b.*$/, " ").replace(/\s+[A-Z]\s*$/, " ").replace(/\s+[A-Z]{1,2}\d{3,5}\s*$/, " ").replace(/\s+cst\s*$/i, " ").replace(/^(tds|m?sds)[_ -]+/i, "").replace(/[_\s]+/g, " ").trim().slice(0, 80);
}
/** file = the file's name · given = the product named with it (Desk question, checklist row) · trust = the product was chosen by hand for this very file (checklist upload), so it wins */
export function sheetProduct(file: string, given = "", trust = false): SheetProduct {
  const own = exactProduct(given); if (own && trust) return { product: own.product, slug: own.slug };
  const hit = match(file) || own || match(given);
  return hit ? { product: hit.product, slug: hit.slug } : { product: given.trim() || sheetName(file), slug: "" };
}
/** a name set by hand in the CRM: linked to the product page when it is a website product */
/** a name typed by hand without picking from the list: the ONE website product whose name starts with it ("SILICONE FLUIDS" → "SILICONE FLUIDS (PDMS)"); two candidates = no guess */
function startsOne(name: string): PProduct | undefined { const n = name.toUpperCase().replace(/\s+/g, " ").trim(); if (n.length < 5) return undefined; const c = P_PRODUCTS.filter((x) => x.product.toUpperCase().startsWith(n + " ") || x.product.toUpperCase().startsWith(n + "(")); return c.length === 1 ? c[0] : undefined; }
export function setByHand(name: string): SheetProduct { const p = exactProduct(name) || startsOne(name); return p ? { product: p.product, slug: p.slug } : { product: name.trim().slice(0, 80), slug: "" }; }
