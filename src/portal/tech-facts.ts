// tech-facts.ts (src/portal/tech-facts.ts) · updated 22.12.2026 08:00 (Asia/Jerusalem) — v1.91.0 27 more products; the numbers moved to tech-facts-data.ts; + pH, flash point, dangerous-goods transport, more hazard codes, grade note; HS code only where Silitex gave one · created 22.12.2026 07:20 (Asia/Jerusalem) — v1.90.0 🔬 facts printed on Silitex's own TDS / SDS / CoA + the HS code of its export papers, per product (CAS, HS, viscosity, density, shelf life, hazard class). Shown on the product page (4 languages) + Google Product data + read by the website AI.
// ➕ New product = one more line in tech-facts-data.ts. RULES: only what a Silitex sheet says · a missing value stays out · when two sheets disagree the value stays out · never a price, a customer or a project number.
import type { PLang } from "./config";
import { FACTS } from "./tech-facts-data";
type L = Record<PLang, string>;
export type Hazard = "H225" | "H315" | "H317" | "H318" | "H319" | "H400" | "H411" | "H412" | "EUH208" | "EUH210" | "none";
export type TechFact = {
  code: string; product: string; day: string; // day = when these facts were last changed (sitemap)
  cas: { name: string; no: string; pct?: string }[]; ec?: string; hs?: string; ph?: string; flash?: string; un?: string; grade?: string; // un = dangerous goods line · grade = the sheet covers only this grade of the page' family
  visc?: string; density?: string; solids?: string; ri?: string; shelf?: number; // shelf life in months
  signal?: "warning" | "danger"; hazards: Hazard[];
  cyclic: "d5" | "unstated" | "trace" | "l4" | "none"; // trace = D5 and D6 declared, each below 0.5 % · l4 = the product itself is a vPvB substance (not D4 / D5 / D6) · D4/D5/D6: product is D5-based · listed on the SDS without a percentage · no PBT / vPvB at 0.1% or more
};
export const TECH_FACTS: TechFact[] = FACTS;
export const factOf = (p: { code?: string; product: string }) => TECH_FACTS.find((f) => f.product === p.product.trim() && (!p.code || f.code === p.code));
/** the CAS list covers only the components the safety sheet declares (not the whole recipe) */
export const isMix = (f: TechFact) => f.cas.length > 0 && !f.cas.some((c) => /^(9[6-9]|100)/.test(c.pct || ""));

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
  months: { he: "חודשים, באריזה המקורית הסגורה", en: "months in the original sealed packaging", it: "mesi nell'imballo originale sigillato", ru: "мес. в оригинальной закрытой упаковке" } as L,
  hazard: { he: "סיווג סיכון (CLP)", en: "Hazard class (CLP)", it: "Classe di pericolo (CLP)", ru: "Класс опасности (CLP)" } as L,
  transport: { he: "הובלה", en: "Transport", it: "Trasporto", ru: "Перевозка" } as L,
  transportOk: { he: "לא מסווג כחומר מסוכן להובלה לפי ADR, IMDG ו-IATA", en: "Not dangerous goods for transport (ADR, IMDG, IATA)", it: "Non pericoloso per il trasporto (ADR, IMDG, IATA)", ru: "Не является опасным грузом (ADR, IMDG, IATA)" } as L,
  casNote: { he: "רק רכיבים שהיצרן מציין בגיליון הבטיחות בריכוז 0.5% ומעלה, ו-D4 / D5 / D6 אם צוינו.", en: "Only components the manufacturer declares on the safety sheet at 0.5% or more, plus D4 / D5 / D6 when declared.", it: "Solo i componenti dichiarati dal produttore nella scheda di sicurezza a partire dallo 0,5%, più D4 / D5 / D6 se dichiarati.", ru: "Только компоненты, указанные производителем в паспорте безопасности от 0,5%, а также D4 / D5 / D6, если указаны." } as L,
  flash: { he: "נקודת הבזקה", en: "Flash point", it: "Punto di infiammabilità", ru: "Температура вспышки" } as L,
  grade: { he: "הנתונים בטבלה הם לדרגה", en: "The data in this table is for the grade", it: "I dati in tabella sono per il grado", ru: "Данные в таблице относятся к марке" } as L,
  dg: { he: "חומר מסוכן להובלה", en: "Dangerous goods for transport", it: "Merce pericolosa per il trasporto", ru: "Опасный груз при перевозке" } as L,
  reg: { he: "לעמוד הרגולציה", en: "See the regulation page", it: "Vedi la pagina normativa", ru: "Страница о регулировании" } as L,
};
export const SIGNAL: Record<"warning" | "danger", L> = { warning: { he: "אזהרה", en: "Warning", it: "Attenzione", ru: "Осторожно" }, danger: { he: "סכנה", en: "Danger", it: "Pericolo", ru: "Опасно" } };
export const HAZARD: Record<Hazard, L> = {
  H225: { he: "H225 נוזל ואדים דליקים מאוד", en: "H225 Highly flammable liquid and vapour", it: "H225 Liquido e vapori facilmente infiammabili", ru: "H225 Легковоспламеняющаяся жидкость и пар" },
  H317: { he: "H317 עלול לגרום לתגובה אלרגית בעור", en: "H317 May cause an allergic skin reaction", it: "H317 Può provocare una reazione allergica cutanea", ru: "H317 Может вызывать аллергическую кожную реакцию" },
  H400: { he: "H400 רעיל מאוד ליצורים מימיים", en: "H400 Very toxic to aquatic life", it: "H400 Molto tossico per gli organismi acquatici", ru: "H400 Весьма токсично для водных организмов" },
  H411: { he: "H411 רעיל ליצורים מימיים, עם השפעות ארוכות טווח", en: "H411 Toxic to aquatic life with long lasting effects", it: "H411 Tossico per gli organismi acquatici con effetti di lunga durata", ru: "H411 Токсично для водных организмов с долгосрочными последствиями" },
  EUH208: { he: "EUH208 מכיל חומר משמר מסוג איזותיאזולינון. עלול לגרום לתגובה אלרגית", en: "EUH208 Contains an isothiazolinone preservative. May produce an allergic reaction", it: "EUH208 Contiene un conservante isotiazolinonico. Può provocare una reazione allergica", ru: "EUH208 Содержит консервант изотиазолинон. Может вызывать аллергическую реакцию" },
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
  trace: { he: "היצרן מצהיר על D5 ו-D6 (PBT / vPvB), כל אחד מתחת ל-0.5%.", en: "The manufacturer declares D5 and D6 (PBT / vPvB), each below 0.5%.", it: "Il produttore dichiara D5 e D6 (PBT / vPvB), ciascuno sotto lo 0,5%.", ru: "Производитель указывает D5 и D6 (PBT / vPvB), каждый ниже 0,5%." },
  l4: { he: "אינו D4, D5 או D6. לפי גיליון הבטיחות, החומר עצמו (Decamethyltetrasiloxane) מוגדר vPvB.", en: "Not D4, D5 or D6. Per the safety data sheet the substance itself (Decamethyltetrasiloxane) is vPvB.", it: "Non è D4, D5 o D6. Secondo la scheda di sicurezza la sostanza stessa (Decamethyltetrasiloxane) è vPvB.", ru: "Не D4, D5 или D6. Согласно паспорту безопасности само вещество (Decamethyltetrasiloxane) относится к vPvB." },
  none: { he: "ללא חומרי PBT / vPvB בריכוז 0.1% ומעלה, לפי גיליון הבטיחות", en: "No PBT / vPvB substances at 0.1% or more, per the safety data sheet", it: "Nessuna sostanza PBT / vPvB pari o superiore allo 0,1%, secondo la scheda di sicurezza", ru: "Нет веществ PBT / vPvB в концентрации 0,1% и выше, согласно паспорту безопасности" },
};
/** English one-liner per product, for the website AI */
const line = (f: TechFact) => [f.product + " (" + f.code + ")", f.grade && "data for the grade " + f.grade, f.cas.length && "CAS: " + f.cas.map((c) => c.name + " " + c.no + (c.pct ? " " + c.pct : "")).join(", ") + (isMix(f) ? " (declared components only)" : ""), f.ec && "EC " + f.ec, f.hs && "HS customs code " + f.hs + " (manufacturer's export papers; importer confirms)", f.ph && "pH " + f.ph, f.flash && "flash point " + f.flash, f.visc && "viscosity " + f.visc, f.density && "density " + f.density, f.solids && "solids " + f.solids, f.ri && "refractive index " + f.ri, f.shelf && "shelf life " + f.shelf + " months", "hazard: " + (f.signal ? SIGNAL[f.signal].en + ", " : "") + f.hazards.map((h) => HAZARD[h].en).join("; "), CYCLIC[f.cyclic].en, f.un ? FACT_TEXT.dg.en + ": " + f.un : FACT_TEXT.transportOk.en].filter(Boolean).join(" · ");
/** the facts of the products a visitor's question names (name, Silitex code, CAS or HS number); "" when none */
export function factsFor(q: string): string {
  const s = " " + q.toUpperCase().replace(/[^A-Z0-9]+/g, " ") + " "; const has = (x: string) => s.includes(" " + x.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim() + " ");
  return TECH_FACTS.filter((f) => has(f.product) || has(f.code) || (!!f.hs && has(f.hs)) || (!!f.grade && has(f.grade.split(" (")[0])) || f.cas.some((c) => has(c.no))).slice(0, 8).map(line).join("\n");
}
/** Google Product data (schema.org PropertyValue) */
export const factProps = (f: TechFact): [string, string][] => ([["CAS", f.cas.map((c) => c.name + " " + c.no).join(", ")], ["EC number", f.ec || ""], ["HS code", f.hs || ""], ["pH", f.ph || ""], ["Flash point", f.flash || ""], ["Viscosity", f.visc || ""], ["Density", f.density || ""], ["Solid content", f.solids || ""], ["Refractive index", f.ri || ""], ["Shelf life", f.shelf ? f.shelf + " months" : ""]] as [string, string][]).filter(([, v]) => v);
