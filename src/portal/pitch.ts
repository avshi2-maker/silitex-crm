// pitch.ts (src/portal/pitch.ts) · created 06.12.2026 11:40 (Asia/Jerusalem) — v1.28.0 Sapirim selling pitch (Avshi 06/12/2026): supply in the quantity each customer really uses — any pack, mixed products in one delivery, no minimum order. Texts in 4 languages + industry landing-page labels.
import type { PLang } from "./config";
type Pitch = { title: string; lead: string; packs: [string, string][]; points: string[] };
export const PITCH: Record<PLang, Pitch> = {
  he: { title: "כל כמות, בכל אריזה — בלי מינימום הזמנה", lead: "לכל קו ייצור יש צריכת סיליקון משלו, בפורמולציה או בתהליך. היצרנים הגדולים מגבילים גודל אריזה ומינימום הזמנה — ספירים מספקת בדיוק את הכמות שאתם צריכים.",
    packs: [["1 טון", "קובייה (IBC)"], ["200 ק\"ג", "חבית"], ["25 ק\"ג", "דלי"], ["1 / 5 / 10 ק\"ג", "אריזות קטנות"]],
    points: ["כל כמות, מכל סוג חומר", "שילוב של כמה חומרים במשלוח אחד", "אספקה ישירות למפעל שלכם", "בלי מינימום הזמנה ובלי הגבלה על צורת האריזה"] },
  en: { title: "Any quantity, any pack — no minimum order", lead: "Every production line has its own silicone consumption, in the formulation or in the process. The large producers limit pack sizes and minimum orders — Sapirim supplies exactly the quantity you need.",
    packs: [["1 ton", "IBC"], ["200 kg", "Drum"], ["25 kg", "Pail"], ["1 / 5 / 10 kg", "Small packs"]],
    points: ["Any quantity of any material", "Several materials combined in one delivery", "Delivered straight to your plant", "No minimum order and no limit on pack type"] },
  ru: { title: "Любое количество, любая тара — без минимального заказа", lead: "У каждой производственной линии свой расход силикона — в рецептуре или в процессе. Крупные производители ограничивают размер тары и минимальный заказ — Sapirim поставляет ровно то количество, которое вам нужно.",
    packs: [["1 тонна", "Куб (IBC)"], ["200 кг", "Бочка"], ["25 кг", "Ведро"], ["1 / 5 / 10 кг", "Малая тара"]],
    points: ["Любое количество любого материала", "Несколько материалов в одной поставке", "Доставка прямо на ваш завод", "Без минимального заказа и без ограничений по таре"] },
  it: { title: "Qualsiasi quantità, qualsiasi imballo — senza ordine minimo", lead: "Ogni linea di produzione ha il proprio consumo di silicone, in formulazione o nel processo. I grandi produttori limitano formati e ordini minimi — Sapirim fornisce esattamente la quantità che vi serve.",
    packs: [["1 ton", "Cisternetta (IBC)"], ["200 kg", "Fusto"], ["25 kg", "Secchio"], ["1 / 5 / 10 kg", "Piccoli imballi"]],
    points: ["Qualsiasi quantità di qualsiasi materiale", "Più materiali in un'unica consegna", "Consegna diretta al vostro stabilimento", "Nessun ordine minimo e nessun vincolo di imballo"] },
};
/** industry landing page: heading suffix + "n matching products" line */
export const IND: Record<"suffix" | "count", Record<PLang, string>> = {
  suffix: { he: "סיליקונים לתעשייה", en: "industrial silicones", ru: "промышленные силиконы", it: "siliconi industriali" },
  count: { he: "מוצרים מתאימים מקטלוג Silitex 2026", en: "matching products from the Silitex 2026 catalogue", ru: "подходящих продуктов из каталога Silitex 2026", it: "prodotti adatti dal catalogo Silitex 2026" },
};
