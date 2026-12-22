// tech-facts.ts (src/portal/tech-facts.ts) · created 22.12.2026 07:20 (Asia/Jerusalem) — v1.90.0 🔬 facts printed on Silitex's own TDS / SDS / CoA + the HS code of its export papers, per product (CAS, HS, viscosity, density, shelf life, hazard class). Shown on the product page (4 languages) + Google Product data + read by the website AI.
// ➕ New product = one more block here. RULES: only what a Silitex sheet says · a missing value stays out · when two sheets disagree the value stays out · never a price, a customer or a project number.
import type { PLang } from "./config";
type L = Record<PLang, string>;
export type Hazard = "H315" | "H318" | "H319" | "H412" | "EUH210" | "none";
export type TechFact = {
  code: string; product: string; day: string; // day = when these facts were last changed (sitemap)
  cas: { name: string; no: string; pct?: string }[]; ec?: string; hs: string;
  visc?: string; density?: string; solids?: string; ri?: string; shelf?: number; // shelf life in months
  signal?: "warning" | "danger"; hazards: Hazard[];
  cyclic: "d5" | "unstated" | "none"; // D4/D5/D6: product is D5-based · listed on the SDS without a percentage · no PBT / vPvB at 0.1% or more
};
export const TECH_FACTS: TechFact[] = [
  { code: "E2120", product: "BODYAMISIL 35", day: "2026-12-22", hs: "39100000", density: "0.98–1.02 g/cm³ (25 °C)", solids: "33–37 % (105 °C)", signal: "danger", hazards: ["H318", "H315"], cyclic: "none",
    cas: [{ name: "Amodimethicone", no: "71750-79-3", pct: "28.5–30 %" }, { name: "Trideceth-12", no: "69011-36-5", pct: "8–9 %" }, { name: "Phenoxyethanol", no: "122-99-6", pct: "< 0.5 %" }, { name: "Cetrimonium Chloride", no: "112-02-7", pct: "< 0.25 %" }] },
  { code: "H2057", product: "DIMETIBLEND", day: "2026-12-22", hs: "39100000", visc: "1400–2000 cSt (25 °C)", density: "0.90–0.94 g/cm³ (25 °C)", shelf: 24, hazards: ["EUH210"], cyclic: "none",
    cas: [{ name: "Dimethiconol", no: "70131-67-8", pct: "12–13.5 %" }] },
  { code: "H2019", product: "BODY BLEND 150-6000", day: "2026-12-22", hs: "29319000", visc: "4000–8000 mPa·s (25 °C)", density: "0.94–0.98 g/cm³ (25 °C)", solids: "14–16 % (105 °C)", shelf: 24, hazards: ["H412"], cyclic: "d5",
    cas: [{ name: "Cyclopentasiloxane (D5)", no: "541-02-6", pct: "82–86 %" }, { name: "D4", no: "556-67-2", pct: "< 0.1 %" }, { name: "D6", no: "540-97-6", pct: "< 0.1 %" }] },
  { code: "PO551", product: "AMODIMETHICONE", day: "2026-12-22", ec: "615-337-4", hs: "39100000", visc: "3000–5000 mPa·s", density: "0.96–1.00 g/cm³ (25 °C)", shelf: 36, signal: "warning", hazards: ["H319", "H315"], cyclic: "unstated",
    cas: [{ name: "Amodimethicone", no: "71750-80-6", pct: "96–100 %" }] },
  { code: "PO625", product: "PHENYL TRIMETHICONE", day: "2026-12-22", ec: "218-320-6", hs: "39100000", visc: "15–30 mm²/s (25 °C)", density: "0.97–0.99 g/cm³ (25 °C)", ri: "1.460 (25 °C)", shelf: 24, hazards: ["none"], cyclic: "none",
    cas: [{ name: "Phenyl Trimethicone", no: "2116-84-9", pct: "100 %" }] },
];
export const factOf = (p: { code?: string; product: string }) => TECH_FACTS.find((f) => f.code === p.code && f.product === p.product.trim());

export const FACT_TEXT = {
  title: { he: "נתונים מגיליונות היצרן", en: "Data from the manufacturer's sheets", it: "Dati dalle schede del produttore", ru: "Данные из документов производителя" } as L,
  source: { he: "מקור: גיליונות TDS / SDS ותעודות אנליזה של Silitex. ערכים אופייניים, לא מפרט מחייב. לפני שימוש יש לקרוא את גיליון הבטיחות המלא.", en: "Source: Silitex TDS / SDS and certificates of analysis. Typical values, not a binding specification. Read the full safety data sheet before use.", it: "Fonte: TDS / SDS e certificati di analisi Silitex. Valori tipici, non specifica vincolante. Leggere la scheda di sicurezza completa prima dell'uso.", ru: "Источник: TDS / SDS и сертификаты анализа Silitex. Типичные значения, не обязательная спецификация. Перед применением прочитайте полный паспорт безопасности." } as L,
  comp: { he: "מספרי CAS", en: "CAS numbers", it: "Numeri CAS", ru: "Номера CAS" } as L,
  ec: { he: "מספר EC", en: "EC number", it: "Numero CE", ru: "Номер EC" } as L,
  hs: { he: "קוד מכס (HS)", en: "HS customs code", it: "Codice doganale (HS)", ru: "Таможенный код (HS)" } as L,
  hsNote: { he: "לפי מסמכי היצוא של היצרן. הסיווג בישראל באחריות היבואן.", en: "As on the manufacturer's export papers. The importer is responsible for the local classification.", it: "Come nei documenti di esportazione del produttore. La classificazione locale è a carico dell'importatore.", ru: "По экспортным документам производителя. За классификацию в своей стране отвечает импортёр." } as L,
  visc: { he: "צמיגות", en: "Viscosity", it: "Viscosità", ru: "Вязкость" } as L,
  density: { he: "צפיפות", en: "Density", it: "Densità", ru: "Плотность" } as L,
  solids: { he: "תכולת מוצקים", en: "Solid content", it: "Contenuto solido", ru: "Содержание твёрдых веществ" } as L,
  ri: { he: "מקדם שבירה", en: "Refractive index", it: "Indice di rifrazione", ru: "Показатель преломления" } as L,
  shelf: { he: "חיי מדף", en: "Shelf life", it: "Durata di conservazione", ru: "Срок годности" } as L,
  months: { he: "חודשים מתאריך הייצור, באריזה המקורית", en: "months from production, in the original packaging", it: "mesi dalla produzione, nell'imballo originale", ru: "мес. с даты производства, в оригинальной упаковке" } as L,
  hazard: { he: "סיווג סיכון (CLP)", en: "Hazard class (CLP)", it: "Classe di pericolo (CLP)", ru: "Класс опасности (CLP)" } as L,
  transport: { he: "הובלה", en: "Transport", it: "Trasporto", ru: "Перевозка" } as L,
  transportOk: { he: "לא מסווג כחומר מסוכן להובלה לפי ADR, IMDG ו-IATA", en: "Not dangerous goods for transport (ADR, IMDG, IATA)", it: "Non pericoloso per il trasporto (ADR, IMDG, IATA)", ru: "Не является опасным грузом (ADR, IMDG, IATA)" } as L,
  reg: { he: "לעמוד הרגולציה", en: "See the regulation page", it: "Vedi la pagina normativa", ru: "Страница о регулировании" } as L,
};
export const SIGNAL: Record<"warning" | "danger", L> = { warning: { he: "אזהרה", en: "Warning", it: "Attenzione", ru: "Осторожно" }, danger: { he: "סכנה", en: "Danger", it: "Pericolo", ru: "Опасно" } };
export const HAZARD: Record<Hazard, L> = {
  H315: { he: "H315 גורם לגירוי בעור", en: "H315 Causes skin irritation", it: "H315 Provoca irritazione cutanea", ru: "H315 Вызывает раздражение кожи" },
  H318: { he: "H318 גורם לנזק חמור לעיניים", en: "H318 Causes serious eye damage", it: "H318 Provoca gravi lesioni oculari", ru: "H318 Вызывает серьёзные повреждения глаз" },
  H319: { he: "H319 גורם לגירוי חמור בעיניים", en: "H319 Causes serious eye irritation", it: "H319 Provoca grave irritazione oculare", ru: "H319 Вызывает серьёзное раздражение глаз" },
  H412: { he: "H412 מזיק ליצורים מימיים, עם השפעות ארוכות טווח", en: "H412 Harmful to aquatic life with long lasting effects", it: "H412 Nocivo per gli organismi acquatici con effetti di lunga durata", ru: "H412 Вредно для водных организмов с долгосрочными последствиями" },
  EUH210: { he: "ללא תווית סיכון (EUH210: גיליון בטיחות זמין לפי בקשה)", en: "No hazard label (EUH210: safety data sheet available on request)", it: "Nessuna etichetta di pericolo (EUH210: scheda dati di sicurezza disponibile su richiesta)", ru: "Без маркировки опасности (EUH210: паспорт безопасности предоставляется по запросу)" },
  none: { he: "לא מסווג כמסוכן", en: "Not classified as hazardous", it: "Non classificato come pericoloso", ru: "Не классифицируется как опасный" },
};
export const CYCLIC: Record<TechFact["cyclic"], L> = {
  d5: { he: "מוצר מבוסס D5, חומר הנמצא ברשימת המועמדים (SVHC) של REACH.", en: "D5-based product. D5 is on the REACH Candidate List (SVHC).", it: "Prodotto a base di D5. Il D5 è nella Candidate List REACH (SVHC).", ru: "Продукт на основе D5. D5 включён в список кандидатов REACH (SVHC)." },
  unstated: { he: "‏D4, D5 ו-D6 מופיעים בגיליון הבטיחות ללא אחוזים. הכמות עדיין לא אומתה, שאלו אותנו.", en: "D4, D5 and D6 are listed on the safety data sheet without percentages. The content is not yet verified, ask us.", it: "D4, D5 e D6 sono indicati nella scheda di sicurezza senza percentuali. Il contenuto non è ancora verificato, chiedeteci.", ru: "D4, D5 и D6 указаны в паспорте безопасности без процентов. Содержание ещё не подтверждено, спросите нас." },
  none: { he: "ללא חומרי PBT / vPvB בריכוז 0.1% ומעלה, לפי גיליון הבטיחות", en: "No PBT / vPvB substances at 0.1% or more, per the safety data sheet", it: "Nessuna sostanza PBT / vPvB pari o superiore allo 0,1%, secondo la scheda di sicurezza", ru: "Нет веществ PBT / vPvB в концентрации 0,1% и выше, согласно паспорту безопасности" },
};
/** English one-liner per product, for the website AI */
const line = (f: TechFact) => [f.product + " (" + f.code + ")", "CAS: " + f.cas.map((c) => c.name + " " + c.no + (c.pct ? " " + c.pct : "")).join(", "), f.ec && "EC " + f.ec, "HS customs code " + f.hs + " (manufacturer's export papers; importer confirms)", f.visc && "viscosity " + f.visc, f.density && "density " + f.density, f.solids && "solids " + f.solids, f.ri && "refractive index " + f.ri, f.shelf && "shelf life " + f.shelf + " months", "hazard: " + (f.signal ? SIGNAL[f.signal].en + ", " : "") + f.hazards.map((h) => HAZARD[h].en).join("; "), CYCLIC[f.cyclic].en, FACT_TEXT.transportOk.en].filter(Boolean).join(" · ");
/** the facts of the products a visitor's question names (name, Silitex code, CAS or HS number); "" when none */
export function factsFor(q: string): string {
  const s = " " + q.toUpperCase().replace(/[^A-Z0-9]+/g, " ") + " "; const has = (x: string) => s.includes(" " + x.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim() + " ");
  return TECH_FACTS.filter((f) => has(f.product) || has(f.code) || has(f.hs) || f.cas.some((c) => has(c.no))).map(line).join("\n");
}
/** Google Product data (schema.org PropertyValue) */
export const factProps = (f: TechFact): [string, string][] => ([["CAS", f.cas.map((c) => c.name + " " + c.no).join(", ")], ["EC number", f.ec || ""], ["HS code", f.hs], ["Viscosity", f.visc || ""], ["Density", f.density || ""], ["Solid content", f.solids || ""], ["Refractive index", f.ri || ""], ["Shelf life", f.shelf ? f.shelf + " months" : ""]] as [string, string][]).filter(([, v]) => v);
