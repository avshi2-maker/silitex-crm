// tech-table.ts (src/portal/tech-table.ts) · created 22.12.2026 08:35 (Asia/Jerusalem) — v1.92.0 🔬 texts (he / en / it / ru) + rows of the "Technical data" page /<lang>/tech-data: every product of tech-facts-data.ts in one searchable table. Nothing to maintain here: a product added there appears here by itself.
import type { PLang } from "./config";
import { TECH_FACTS, HAZARD, SIGNAL, factOf } from "./tech-facts";
import { P_PRODUCTS } from "./data";
type L = Record<PLang, string>;
export const TT = {
  nav: { he: "נתונים טכניים", en: "Technical data", it: "Dati tecnici", ru: "Техданные" } as L,
  h1: { he: "נתונים טכניים: CAS, צמיגות, צפיפות וסיווג סיכון", en: "Technical data: CAS, viscosity, density and hazard class", it: "Dati tecnici: CAS, viscosità, densità e classe di pericolo", ru: "Технические данные: CAS, вязкость, плотность и класс опасности" } as L,
  desc: { he: "מוצרי Silitex בטבלה אחת, לפי גיליונות ה-TDS וה-SDS של היצרן. חיפוש לפי מספר CAS, שם מוצר או קוד.", en: "Silitex products in one table, from the manufacturer's TDS and SDS. Search by CAS number, product name or code.", it: "Prodotti Silitex in un'unica tabella, dalle TDS e SDS del produttore. Ricerca per numero CAS, nome o codice.", ru: "Продукты Silitex в одной таблице по TDS и SDS производителя. Поиск по номеру CAS, названию или коду." } as L,
  search: { he: "מספר CAS, שם מוצר, קוד או מספר EC", en: "CAS number, product name, code or EC number", it: "Numero CAS, nome del prodotto, codice o numero CE", ru: "Номер CAS, название, код или номер EC" } as L,
  all: { he: "הכל", en: "All", it: "Tutti", ru: "Все" } as L,
  shown: { he: "מוצרים", en: "products", it: "prodotti", ru: "продуктов" } as L,
  clear: { he: "ניקוי החיפוש", en: "Clear search", it: "Cancella ricerca", ru: "Сбросить поиск" } as L,
  noPbt: { he: "ללא PBT / vPvB (0.1% ומעלה)", en: "No PBT / vPvB at 0.1% or more", it: "Senza PBT / vPvB ≥ 0,1%", ru: "Без PBT / vPvB ≥ 0,1%" } as L,
  none: { he: "לא נמצא מוצר מתאים בטבלה. כתבו לנו את מספר ה-CAS או את שם המוצר ונבדוק מול היצרן.", en: "No matching product in the table. Send us the CAS number or product name and we will check with the manufacturer.", it: "Nessun prodotto corrispondente nella tabella. Inviateci il numero CAS o il nome e verificheremo con il produttore.", ru: "В таблице нет подходящего продукта. Пришлите номер CAS или название, и мы уточним у производителя." } as L,
  product: { he: "מוצר", en: "Product", it: "Prodotto", ru: "Продукт" } as L,
  viscPh: { he: "צמיגות / pH", en: "Viscosity / pH", it: "Viscosità / pH", ru: "Вязкость / pH" } as L,
  haz: { he: "סיכון (CLP)", en: "Hazard (CLP)", it: "Pericolo (CLP)", ru: "Опасность (CLP)" } as L,
  ship: { he: "הובלה", en: "Transport", it: "Trasporto", ru: "Перевозка" } as L,
  shipOk: { he: "לא מסוכן", en: "Not dangerous", it: "Non pericoloso", ru: "Не опасный" } as L,
  shipDg: { he: "חומר מסוכן", en: "Dangerous goods", it: "Merce pericolosa", ru: "Опасный груз" } as L,
  more: { he: "לכל המוצרים בקטלוג", en: "All catalogue products", it: "Tutti i prodotti del catalogo", ru: "Все продукты каталога" } as L,
  badge: { he: "נתוני יצרן", en: "Manufacturer's data", it: "Dati del produttore", ru: "Данные производителя" } as L,
  filter: { he: "רק עם נתוני יצרן", en: "Only with manufacturer's data", it: "Solo con dati del produttore", ru: "Только с данными производителя" } as L,
};
export const CYC: Record<string, L> = {
  d5: { he: "מבוסס D5", en: "D5-based", it: "A base di D5", ru: "На основе D5" },
  unstated: { he: "כמות לא אומתה", en: "Content not verified", it: "Contenuto non verificato", ru: "Содержание не подтверждено" },
  trace: { he: "D5 ו-D6, כל אחד מתחת ל-0.5%", en: "D5 and D6, each below 0.5%", it: "D5 e D6, ciascuno sotto lo 0,5%", ru: "D5 и D6, каждый ниже 0,5%" },
  l4: { he: "לא D4 / D5 / D6, אך החומר vPvB", en: "Not D4 / D5 / D6, but vPvB", it: "Non D4 / D5 / D6, ma vPvB", ru: "Не D4 / D5 / D6, но vPvB" },
  none: { he: "ללא PBT / vPvB (0.1% ומעלה)", en: "No PBT / vPvB at 0.1% or more", it: "Senza PBT / vPvB ≥ 0,1%", ru: "Без PBT / vPvB ≥ 0,1%" },
};
export type TRow = { slug: string; product: string; code: string; sector: string; grade: string; cas: { name: string; no: string; pct: string }[]; visc: string; ph: string; density: string; signal: string; haz: string[]; hazText: string; cyclic: string; un: string; find: string };
/** the slugs of the products that have manufacturer data (badge + filter on the products list) */
export const FACT_SLUGS: string[] = P_PRODUCTS.filter((p) => factOf(p)).map((p) => p.slug);
/** the newest change in the data (sitemap date of /tech-data) */
export const FACT_DAY = TECH_FACTS.map((f) => f.day).sort().pop() || "";
export function techRows(lang: PLang): TRow[] {
  return P_PRODUCTS.flatMap((p) => { const f = factOf(p); if (!f) return [];
    const nos = [...f.cas.map((c) => c.no), f.ec || "", f.hs || ""].filter(Boolean);
    return [{ slug: p.slug, product: p.product, code: f.code, sector: p.sector, grade: f.grade || "", cas: f.cas.map((c) => ({ name: c.name, no: c.no, pct: c.pct || "" })), visc: f.visc || "", ph: f.ph || "", density: f.density || "",
      signal: f.signal ? SIGNAL[f.signal][lang] : "", haz: f.hazards.filter((h) => h !== "none"), hazText: f.hazards.map((h) => HAZARD[h][lang]).join(" · "), cyclic: f.cyclic, un: f.un || "",
      find: [p.product, f.code, p.inci, f.grade, ...f.cas.map((c) => c.name), ...nos, ...nos.map((x) => x.replace(/-/g, "")), ...f.hazards, f.un].filter(Boolean).join(" ").toLowerCase() }]; }).sort((a, b) => a.product.localeCompare(b.product));
}
