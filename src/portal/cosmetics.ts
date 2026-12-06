// cosmetics.ts (src/portal/cosmetics.ts) · created 06.12.2026 12:20 (Asia/Jerusalem) — v1.29.0 COSMETICS landing-page text (Avshi's own text, 06/12/2026): what Sapirim offers personal care — hair care · skin care · colour cosmetics · benefits · support. Hebrew + English (RU / IT pages show the English text).
import type { PLang } from "./config";
export type Cosm = { intro: string[]; areasLead: string; areas: { icon: string; title: string; text: string }[]; benefitsTitle: string; benefits: string[]; supportTitle: string; support: string[]; reg: string };
const he: Cosm = {
  intro: [
    "ספירים מציעה מגוון הולך וגדל: שילוב מאוזן של סיליקונים מוכחים וחסכוניים עם רכיבים מיוחדים בעלי ביצועים גבוהים — ולאורך השנים הוכיחה שהיא מספקת בכל מצב. לספירים גמישות רחבה בהתאמה אישית: ידע למחלקות הפיתוח ובקרת האיכות, ואספקה בכמויות המותאמות לכל לקוח.",
    "סיליקונים משמשים בתעשיות רבות, ובטיפוח האישי הפופולריות שלהם ממשיכה לגדול — הם מאפשרים לפתח פורמולציות יעילות ומושכות יותר. לעיתים קרובות היתרון מושג בכמות קטנה של סיליקון. זה כוחם של רכיבים חכמים.",
  ],
  areasLead: "ספירים מציעה פתרונות בכל תחומי הטיפוח האישי: טיפוח שיער, טיפוח עור וקוסמטיקה צבעונית.",
  areas: [
    { icon: "💇", title: "טיפוח שיער", text: "במוצרי טיפוח שיער הסיליקונים משפרים את פעולת המרכך ועונים על דרישות הצרכנים הגוברות: שליטה בקרזול, ברק מוגבר, הגנה מפני חום ושמירה על הצבע, סירוק קל יותר ותחושה רכה לאורך זמן." },
    { icon: "🧴", title: "טיפוח עור", text: "סיליקונים משפרים את הלחות והזוהר ומעניקים לעור תחושה רכה ורעננה. בנוסף הם משפרים את יכולת המריחה ואת העמידות במים של פורמולות לעור." },
    { icon: "💄", title: "קוסמטיקה צבעונית", text: "סיליקונים מעניקים לקוסמטיקה צבעונית תחושה אלגנטית ומשיית ומשפרים פיזור אחיד של פיגמנטים. הם גם משפרים את עמידות הפורמולה לאורך זמן ואת העמידות במים." },
  ],
  benefitsTitle: "סיליקונים לטיפוח אישי מציעים",
  benefits: ["מגע רך, חלק ומשיי", "מקסימום ברק וזוהר", "אפקטים אסתטיים משופרים, כולל גימור מט", "מריחה חלקה וקלה", "סיכוך לא שומני, סירוק קל ואפקט אנטי-סטטי", "הגנה לאורך זמן על שיער, עור וצבע"],
  supportTitle: "מה מקבלים מספירים",
  support: ["סיוע בפיתוח פורמולציות", "דוגמאות לבדיקה", "שעות מעבדה בתיאום", "המלצה על חומרים פעילים"],
  reg: "בדקו את הפורמולציה שלכם מול מגבלות D4 / D5 / D6",
};
const en: Cosm = {
  intro: [
    "Sapirim offers a growing range: a balanced mix of proven, cost-effective silicones and high-performance specialty ingredients — and over the years has shown it can deliver in every situation. Sapirim is flexible in customisation: know-how for R&D and quality-control departments, and supply in quantities adapted to each customer.",
    "Silicones are used in many industries, and their popularity in personal care keeps growing — they make it possible to develop more effective and more attractive formulations. The benefit is often achieved with a small amount of silicone. That is the power of smart ingredients.",
  ],
  areasLead: "Sapirim offers solutions across personal care: hair care, skin care and colour cosmetics.",
  areas: [
    { icon: "💇", title: "Hair care", text: "In hair-care products silicones improve conditioning and meet growing consumer demands: frizz control, more shine, heat and colour protection, easier combing and a long-lasting soft feel." },
    { icon: "🧴", title: "Skin care", text: "Silicones improve moisture and glow and give skin a soft, fresh feel. They also improve the spreadability and water resistance of skin formulations." },
    { icon: "💄", title: "Colour cosmetics", text: "Silicones give colour cosmetics an elegant, silky feel and improve even pigment dispersion. They also improve the long-lasting wear and water resistance of the formulation." },
  ],
  benefitsTitle: "Silicones for personal care offer",
  benefits: ["A soft, smooth, silky touch", "Maximum shine and glow", "Enhanced aesthetic effects, including a matte finish", "Smooth, easy application", "Non-greasy lubrication, easy combing and an antistatic effect", "Long-lasting protection for hair, skin and colour"],
  supportTitle: "What you get from Sapirim",
  support: ["Help with formulation development", "Samples for testing", "Laboratory hours by arrangement", "Recommendations on active ingredients"],
  reg: "Check your formulation against the D4 / D5 / D6 limits",
};
export const COSM: Record<PLang, Cosm> = { he, en, ru: en, it: en };
