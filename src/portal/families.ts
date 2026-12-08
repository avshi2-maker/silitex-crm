// families.ts (src/portal/families.ts) · created 08.12.2026 12:25 (Asia/Jerusalem) — v1.40.0 product families for the fast filter on /products (205 products): family from the catalogue section name; antifoams get a second level (silicone · polyether-modified · silicone-free · powder · eco · special uses). Client-safe (no data imports).
import type { PLang } from "./config";
type T = Record<PLang, string>;
export const FAMS: { key: string; name: T }[] = [
  { key: "antifoam", name: { he: "נוגדי קצף", en: "Antifoams", ru: "Пеногасители", it: "Antischiuma" } },
  { key: "softener", name: { he: "מרככים", en: "Softeners", ru: "Мягчители", it: "Ammorbidenti" } },
  { key: "repellent", name: { he: "דוחי מים", en: "Water repellents", ru: "Гидрофобизаторы", it: "Idrorepellenti" } },
  { key: "emulsion", name: { he: "אמולסיות ושעוות", en: "Emulsions & waxes", ru: "Эмульсии и воски", it: "Emulsioni e cere" } },
  { key: "raw", name: { he: "חומרי גלם ותערובות", en: "Raw materials & blends", ru: "Сырьё и смеси", it: "Materie prime e miscele" } },
  { key: "car", name: { he: "טיפוח רכב", en: "Car care", ru: "Автокосметика", it: "Car care" } },
  { key: "other", name: { he: "אחר", en: "Other", ru: "Другое", it: "Altro" } },
];
export const AF_SUBS: { key: string; name: T }[] = [
  { key: "silicone", name: { he: "סיליקוניים", en: "Silicone", ru: "Силиконовые", it: "Siliconici" } },
  { key: "polyether", name: { he: "פוליאתר-סיליקון", en: "Polyether-modified", ru: "Полиэфир-силиконовые", it: "Polietere modificati" } },
  { key: "sfree", name: { he: "ללא סיליקון", en: "Silicone-free", ru: "Без силикона", it: "Senza silicone" } },
  { key: "powder", name: { he: "אבקה", en: "Powder", ru: "Порошковые", it: "In polvere" } },
  { key: "eco", name: { he: "ירוקים", en: "Eco-friendly", ru: "Экологичные", it: "Eco-friendly" } },
  { key: "special", name: { he: "שימושים מיוחדים", en: "Special uses", ru: "Специальное применение", it: "Usi speciali" } },
];
export function familyOf(section: string, text: string): string {
  if (/anti.?foam|defoam|de-?aerat/i.test(section) || (/infographic/i.test(section) && /anti.?foam|defoam/i.test(text))) return "antifoam";
  if (/soften/i.test(section)) return "softener";
  if (/repellent/i.test(section)) return "repellent";
  if (/car care/i.test(section)) return "car";
  if (/emulsion|wax/i.test(section)) return "emulsion";
  if (/raw material|blend|resin|natural based/i.test(section)) return "raw";
  return "other";
}
export function antifoamSub(section: string): string {
  if (/powder/i.test(section)) return "powder";
  if (/polyether/i.test(section)) return "polyether";
  if (/eco|natural/i.test(section)) return "eco";
  if (/biogas|oxidation|slurry|solvent|glue|wetting|infographic/i.test(section)) return "special";
  if (/silicone.?free|hydrocarbon/i.test(section)) return "sfree";
  return "silicone";
}
/** section name as shown on the public site (food wording left out) */
export const cleanSection = (s: string) => s.replace(/\s*&\s*food contact/i, "").replace(/\s*\(self-emulsifying in water\)/i, "");
export const PF: Record<string, T> = {
  search: { he: "חיפוש מהיר: שם מוצר, קוד, INCI או שימוש", en: "Fast filter: product name, code, INCI or use", ru: "Быстрый фильтр: название, код, INCI или применение", it: "Filtro rapido: nome, codice, INCI o uso" },
  all: { he: "הכול", en: "All", ru: "Все", it: "Tutti" },
  shown: { he: "מוצרים מוצגים", en: "products shown", ru: "продуктов показано", it: "prodotti mostrati" },
  none: { he: "אין מוצר מתאים לסינון הזה.", en: "No product matches this filter.", ru: "Нет продуктов по этому фильтру.", it: "Nessun prodotto corrisponde a questo filtro." },
  cat: { he: "קטלוג (PDF)", en: "Catalogue (PDF)", ru: "Каталог (PDF)", it: "Catalogo (PDF)" },
  tds: { he: "בקשת TDS / SDS", en: "Request TDS / SDS", ru: "Запросить TDS / SDS", it: "Richiedi TDS / SDS" },
  tdsText: { he: "שלום אבשי, אבקש דף נתונים טכני (TDS) וגיליון בטיחות (SDS) למוצר: ", en: "Hello Avshi, please send the technical data sheet (TDS) and safety data sheet (SDS) for: ", ru: "Здравствуйте, Авши! Прошу прислать TDS и SDS на продукт: ", it: "Buongiorno Avshi, vorrei ricevere TDS e SDS del prodotto: " },
  active: { he: "פעיל", en: "active", ru: "актив.", it: "attivo" },
  clear: { he: "נקה סינון", en: "Clear filter", ru: "Сбросить", it: "Azzera filtro" },
  sector: { he: "תחום", en: "Sector", ru: "Сектор", it: "Settore" },
};
