// sheet-code.ts (src/lib/sheet-code.ts) · created 23.12.2026 11:45 (Asia/Jerusalem) — v1.93.0 which Silitex code belongs to a priced product when the catalogue is not enough: (1) the file names of the sheets attached to the same answer ("POLIVEG - PV2729 (EN_rev. 3) R.pdf"), (2) names that Silitex uses for two different products (POLIVEG = PO509 detergency and PV2729 food contact) are kept apart as "NAME CODE".
import { CAT26, type CatRow } from "./catalog";
import { keyOf } from "./pricelist";
const CODE = /\b([A-Z]{1,2}\d{3,4}[A-Z]?)\b/g;
/** product name → the different codes the 2026 catalogue lists under it */
export const GRADES = new Map<string, Set<string>>();
export const ROW_BY_CODE = new Map<string, CatRow>();
for (const r of CAT26) if (r.code) { const k = keyOf(r.product); if (!GRADES.has(k)) GRADES.set(k, new Set()); GRADES.get(k)!.add(r.code.toUpperCase()); if (!ROW_BY_CODE.has(r.code.toUpperCase())) ROW_BY_CODE.set(r.code.toUpperCase(), r); }
/** "POLIVEG PV2729" → its parts, only when the name really covers several products */
export function gradeName(product: string): { name: string; code: string } | null {
  const m = product.trim().match(/^(.{3,}?)\s+([A-Z]{1,2}\d{3,4}[A-Z]?)$/i); if (!m) return null;
  const g = GRADES.get(keyOf(m[1])); const code = m[2].toUpperCase(); return g && g.size > 1 && g.has(code) ? { name: m[1].trim(), code } : null;
}
const same = (a: string, b: string) => a === b || (a.startsWith(b) && b.length >= 5 && /^[A-Z]{1,2}$/.test(a.slice(b.length))); // "POLIFOOD 1500 S" = the sheet "POLIFOOD 1500"
/** the code printed on the sheet of THIS product, from the names of the attached files ("" = no sheet, or the sheets do not agree) */
export function codeFromFiles(product: string, files: { name: string }[]): string {
  const k = keyOf(product); const hit = new Set<string>(); if (!k) return "";
  for (const f of files) { const n = f.name.toUpperCase().replace(/_/g, " "); for (const m of Array.from(n.matchAll(CODE))) { const base = keyOf(n.slice(0, m.index)); if (base.length >= 3 && same(k, base)) { hit.add(m[1]); break; } } }
  return hit.size === 1 ? Array.from(hit)[0] : "";
}
/** the final name + code of one priced line */
export function settle(product: string, quoted: string, files: { name: string }[]): { product: string; code: string; note: string; why: string } {
  const done = gradeName(product); if (done) return { product: done.name + " " + done.code, code: done.code, note: "", why: "" };
  const grades = GRADES.get(keyOf(product)); const cat = grades ? Array.from(grades) : []; const sheet = codeFromFiles(product, files); const said = quoted.toUpperCase().replace(/\s/g, "");
  if (cat.length > 1) { const code = sheet || (grades!.has(said) ? said : ""); return code ? { product: product + " " + code, code, note: "code from " + (sheet ? "the attached Silitex sheet" : "the answer") + " · other products with this name: " + cat.filter((c) => c !== code).join(", "), why: "" } : { product, code: "", note: "", why: "Silitex has " + cat.length + " products with this name (" + cat.join(", ") + ") — add the right code after the name" }; }
  if (sheet && cat[0] && sheet !== cat[0]) return { product, code: sheet, note: "code from the attached Silitex sheet (the 2026 catalogue shows " + cat[0] + ")", why: "" };
  return { product, code: sheet || cat[0] || said, note: "", why: "" };
}
