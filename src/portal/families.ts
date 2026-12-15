// families.ts (src/portal/families.ts) · updated 15.12.2026 12:20 (Asia/Jerusalem) — v1.81.0 product card links say what they are: the sector catalogue by name, and "no data sheet on the site yet" on the WhatsApp request · created 08.12.2026 12:25 (Asia/Jerusalem) — v1.40.0 product families for the fast filter on /products (205 products): family from the catalogue section name; antifoams get a second level (silicone · polyether-modified · silicone-free · powder · eco · special uses). Client-safe (no data imports).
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
  cat: { he: "קטלוג {s} 2026 — כל מוצרי התחום (PDF)", en: "{s} catalogue 2026 — all products of the sector (PDF)", ru: "Каталог «{s}» 2026 — все продукты сектора (PDF)", it: "Catalogo {s} 2026 — tutti i prodotti del settore (PDF)" },
  tds: { he: "אין עדיין דף נתונים באתר — בקש TDS / SDS בוואטסאפ", en: "No data sheet on the site yet — request TDS / SDS on WhatsApp", ru: "Листа данных на сайте пока нет — запросить TDS / SDS в WhatsApp", it: "Scheda non ancora sul sito — richiedi TDS / SDS su WhatsApp" },
  tdsText: { he: "שלום אבשי, אבקש דף נתונים טכני (TDS) וגיליון בטיחות (SDS) למוצר: ", en: "Hello Avshi, please send the technical data sheet (TDS) and safety data sheet (SDS) for: ", ru: "Здравствуйте, Авши! Прошу прислать TDS и SDS на продукт: ", it: "Buongiorno Avshi, vorrei ricevere TDS e SDS del prodotto: " },
  active: { he: "פעיל", en: "active", ru: "актив.", it: "attivo" },
  clear: { he: "נקה סינון", en: "Clear filter", ru: "Сбросить", it: "Azzera filtro" },
  sector: { he: "תחום", en: "Sector", ru: "Сектор", it: "Settore" },
};
// 08.12.2026 12:35 — v1.41.0 catalogue labels in Hebrew / Russian / Italian (sector · section · product type). English page keeps the catalogue wording.
type T3 = { he: string; ru: string; it: string };
export const SECTOR_T: Record<string, T3> = {
  "Cosmetics": { he: "קוסמטיקה", ru: "Косметика", it: "Cosmetica" },
  "Detergency": { he: "דטרגנטים וניקוי", ru: "Моющие средства", it: "Detergenza" },
  "Paint & Coating": { he: "צבעים וציפויים", ru: "Краски и покрытия", it: "Pitture e rivestimenti" },
  "Water Treatment": { he: "טיפול במים", ru: "Водоподготовка", it: "Trattamento acque" },
};
export const SECTION_T: Record<string, T3> = {
  "Antifoams for biogas plants": { he: "נוגדי קצף למתקני ביוגז", ru: "Пеногасители для биогазовых установок", it: "Antischiuma per impianti di biogas" },
  "Antifoams for eco label": { he: "נוגדי קצף לתו סביבתי", ru: "Пеногасители для экомаркировки", it: "Antischiuma per marchio ecologico" },
  "Antifoams for oxidation tanks": { he: "נוגדי קצף לבריכות חמצון", ru: "Пеногасители для аэротенков", it: "Antischiuma per vasche di ossidazione" },
  "Antifoams for slurry": { he: "נוגדי קצף לתרחיפים", ru: "Пеногасители для шламов", it: "Antischiuma per torbide" },
  "Antifoams for solvent based systems": { he: "נוגדי קצף למערכות על בסיס ממס", ru: "Пеногасители для систем на растворителях", it: "Antischiuma per sistemi al solvente" },
  "Antifoams in powder": { he: "נוגדי קצף באבקה", ru: "Порошковые пеногасители", it: "Antischiuma in polvere" },
  "Antifoams solvent based / dry washing": { he: "נוגדי קצף על בסיס ממס / ניקוי יבש", ru: "Пеногасители на растворителе / химчистка", it: "Antischiuma al solvente / lavaggio a secco" },
  "Car care": { he: "טיפוח רכב", ru: "Автокосметика", it: "Car care" },
  "ECO FRIENDLY antifoams in water emulsion and 100% active": { he: "נוגדי קצף ירוקים באמולסיה מימית ו-100% פעיל", ru: "Экологичные пеногасители: водная эмульсия и 100% актив", it: "Antischiuma eco-friendly in emulsione acquosa e 100% attivi" },
  "Eco-friendly antifoams": { he: "נוגדי קצף ירוקים", ru: "Экологичные пеногасители", it: "Antischiuma eco-friendly" },
  "Hydro repellent & anti stain for fabric": { he: "דוחי מים ונוגדי כתמים לבדים", ru: "Гидрофобизаторы и грязеотталкивающие средства для тканей", it: "Idrorepellenti e antimacchia per tessuti" },
  "Hydrocarbons based antifoams at 100% active": { he: "נוגדי קצף על בסיס פחמימנים, 100% פעיל", ru: "Пеногасители на углеводородной основе, 100% актив", it: "Antischiuma a base di idrocarburi, 100% attivi" },
  "Hydrorepellents - water based and solvent based": { he: "דוחי מים על בסיס מים ועל בסיס ממס", ru: "Гидрофобизаторы на водной основе и на растворителе", it: "Idrorepellenti a base acqua e a solvente" },
  "Hydrorepellents in powder": { he: "דוחי מים באבקה", ru: "Порошковые гидрофобизаторы", it: "Idrorepellenti in polvere" },
  "Infographic page (application overview)": { he: "סקירת יישומים", ru: "Обзор применений", it: "Panoramica applicazioni" },
  "Modified polyether silicone antifoams and de-aerating agents at 100% active": { he: "נוגדי קצף ומסלקי אוויר פוליאתר-סיליקון, 100% פעיל", ru: "Полиэфир-силиконовые пеногасители и деаэраторы, 100% актив", it: "Antischiuma e disaeranti polietere-siliconici, 100% attivi" },
  "Modified polyether silicone antifoams and de-aerating agents in water emulsion": { he: "נוגדי קצף ומסלקי אוויר פוליאתר-סיליקון באמולסיה מימית", ru: "Полиэфир-силиконовые пеногасители и деаэраторы в водной эмульсии", it: "Antischiuma e disaeranti polietere-siliconici in emulsione acquosa" },
  "Natural Based Products": { he: "מוצרים על בסיס טבעי", ru: "Продукты на натуральной основе", it: "Prodotti a base naturale" },
  "Powder antifoams (silicone free)": { he: "נוגדי קצף באבקה (ללא סיליקון)", ru: "Порошковые пеногасители (без силикона)", it: "Antischiuma in polvere (senza silicone)" },
  "Raw Materials": { he: "חומרי גלם", ru: "Сырьё", it: "Materie prime" },
  "Raw materials & special additives": { he: "חומרי גלם ותוספים מיוחדים", ru: "Сырьё и специальные добавки", it: "Materie prime e additivi speciali" },
  "Raw materials for special softeners": { he: "חומרי גלם למרככים מיוחדים", ru: "Сырьё для специальных мягчителей", it: "Materie prime per ammorbidenti speciali" },
  "Silicone Blends": { he: "תערובות סיליקון", ru: "Силиконовые смеси", it: "Miscele siliconiche" },
  "Silicone Emulsions": { he: "אמולסיות סיליקון", ru: "Силиконовые эмульсии", it: "Emulsioni siliconiche" },
  "Silicone antifoams for liquid detergents": { he: "נוגדי קצף סיליקוניים לדטרגנטים נוזליים", ru: "Силиконовые пеногасители для жидких моющих средств", it: "Antischiuma siliconici per detergenti liquidi" },
  "Silicone antifoams for liquid detergents resistant to acid/alkaline pH and high temperature": { he: "נוגדי קצף סיליקוניים לדטרגנטים נוזליים, עמידים ב-pH חומצי/בסיסי ובטמפרטורה גבוהה", ru: "Силиконовые пеногасители для жидких моющих средств, стойкие к кислому/щелочному pH и высокой температуре", it: "Antischiuma siliconici per detergenti liquidi, resistenti a pH acido/alcalino e alte temperature" },
  "Silicone based antifoams": { he: "נוגדי קצף על בסיס סיליקון", ru: "Пеногасители на силиконовой основе", it: "Antischiuma a base siliconica" },
  "Silicone free antifoams for glues": { he: "נוגדי קצף ללא סיליקון לדבקים", ru: "Бессиликоновые пеногасители для клеёв", it: "Antischiuma senza silicone per colle" },
  "Silicone free antifoams in water emulsion": { he: "נוגדי קצף ללא סיליקון באמולסיה מימית", ru: "Бессиликоновые пеногасители в водной эмульсии", it: "Antischiuma senza silicone in emulsione acquosa" },
  "Silicone resins for high temperature": { he: "שרפי סיליקון לטמפרטורה גבוהה", ru: "Силиконовые смолы для высоких температур", it: "Resine siliconiche per alte temperature" },
  "Silicone-free antifoams": { he: "נוגדי קצף ללא סיליקון", ru: "Бессиликоновые пеногасители", it: "Antischiuma senza silicone" },
  "Softeners": { he: "מרככים", ru: "Мягчители", it: "Ammorbidenti" },
  "Special silicone softeners": { he: "מרככים סיליקוניים מיוחדים", ru: "Специальные силиконовые мягчители", it: "Ammorbidenti siliconici speciali" },
  "Wax emulsions": { he: "אמולסיות שעווה", ru: "Восковые эмульсии", it: "Emulsioni di cera" },
  "Waxes in water emulsion": { he: "שעוות באמולסיה מימית", ru: "Воски в водной эмульсии", it: "Cere in emulsione acquosa" },
  "Wetting - levelling - surface tension modifiers - antifoams": { he: "הרטבה, פילוס, משני מתח פנים ונוגדי קצף", ru: "Смачиватели, выравниватели, модификаторы поверхностного натяжения, пеногасители", it: "Bagnanti, livellanti, modificatori di tensione superficiale, antischiuma" },
};
export const TYPE_T: Record<string, T3> = {
  "amber colour nano emulsion": { he: "ננו-אמולסיה בגוון ענבר", ru: "наноэмульсия янтарного цвета", it: "nanoemulsione color ambra" },
  "anhydrous base": { he: "בסיס נטול מים", ru: "безводная основа", it: "base anidra" },
  "anhydrous compound": { he: "קומפאונד נטול מים", ru: "безводный компаунд", it: "compound anidro" },
  "anhydrous fluid": { he: "נוזל נטול מים", ru: "безводная жидкость", it: "fluido anidro" },
  "anhydrous powder": { he: "אבקה נטולת מים", ru: "безводный порошок", it: "polvere anidra" },
  "blend": { he: "תערובת", ru: "смесь", it: "miscela" },
  "compound": { he: "קומפאונד", ru: "компаунд", it: "compound" },
  "dispersion": { he: "דיספרסיה", ru: "дисперсия", it: "dispersione" },
  "dispersion in alcohol": { he: "דיספרסיה באלכוהול", ru: "дисперсия в спирте", it: "dispersione in alcol" },
  "dispersion in organic solvent": { he: "דיספרסיה בממס אורגני", ru: "дисперсия в органическом растворителе", it: "dispersione in solvente organico" },
  "dispersion in perchloroethylene": { he: "דיספרסיה בפרכלורואתילן", ru: "дисперсия в перхлорэтилене", it: "dispersione in percloroetilene" },
  "emulsion": { he: "אמולסיה", ru: "эмульсия", it: "emulsione" },
  "fluid": { he: "נוזל", ru: "жидкость", it: "fluido" },
  "hazelnut color emulsion": { he: "אמולסיה בגוון אגוז", ru: "эмульсия орехового цвета", it: "emulsione color nocciola" },
  "hazelnut colour emulsion": { he: "אמולסיה בגוון אגוז", ru: "эмульсия орехового цвета", it: "emulsione color nocciola" },
  "polymers dispersed in solvent": { he: "פולימרים מפוזרים בממס", ru: "полимеры, диспергированные в растворителе", it: "polimeri dispersi in solvente" },
  "ivory colour emulsion": { he: "אמולסיה בגוון שנהב", ru: "эмульсия цвета слоновой кости", it: "emulsione color avorio" },
  "macroemulsion": { he: "מאקרו-אמולסיה", ru: "макроэмульсия", it: "macroemulsione" },
  "microemulsion": { he: "מיקרו-אמולסיה", ru: "микроэмульсия", it: "microemulsione" },
  "nano colourless dispersion": { he: "ננו-דיספרסיה חסרת צבע", ru: "бесцветная нанодисперсия", it: "nanodispersione incolore" },
  "nano dispersion": { he: "ננו-דיספרסיה", ru: "нанодисперсия", it: "nanodispersione" },
  "powder": { he: "אבקה", ru: "порошок", it: "polvere" },
  "self-emulsifying compound": { he: "קומפאונד מתחלב מעצמו", ru: "самоэмульгирующийся компаунд", it: "compound autoemulsionante" },
  "solution": { he: "תמיסה", ru: "раствор", it: "soluzione" },
  "water based dispersion": { he: "דיספרסיה על בסיס מים", ru: "водная дисперсия", it: "dispersione a base acqua" },
  "water based emulsion": { he: "אמולסיה על בסיס מים", ru: "водная эмульсия", it: "emulsione a base acqua" },
  "water based microemulsion": { he: "מיקרו-אמולסיה על בסיס מים", ru: "водная микроэмульсия", it: "microemulsione a base acqua" },
  "water dispersion": { he: "דיספרסיה מימית", ru: "водная дисперсия", it: "dispersione acquosa" },
  "water emulsion": { he: "אמולסיה מימית", ru: "водная эмульсия", it: "emulsione acquosa" },
  "water microemulsion": { he: "מיקרו-אמולסיה מימית", ru: "водная микроэмульсия", it: "microemulsione acquosa" },
  "white emulsion": { he: "אמולסיה לבנה", ru: "белая эмульсия", it: "emulsione bianca" },
};
const tr3 = (m: Record<string, T3>, s: string, lang: PLang) => (lang === "en" ? s : m[s]?.[lang] ?? s);
export const sectorName = (s: string, lang: PLang) => tr3(SECTOR_T, s, lang);
export const sectionName = (s: string, lang: PLang) => tr3(SECTION_T, cleanSection(s), lang);
export const typeName = (s: string, lang: PLang) => tr3(TYPE_T, s, lang);
