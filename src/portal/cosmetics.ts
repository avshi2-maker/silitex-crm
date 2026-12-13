// cosmetics.ts (src/portal/cosmetics.ts) · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.70.0 Italian and Russian text added (the IT / RU pages showed English) · created 06.12.2026 12:20 (Asia/Jerusalem) — v1.29.0 COSMETICS landing-page text (Avshi's own text, 06/12/2026): what Sapirim offers personal care — hair care · skin care · colour cosmetics · benefits · support. Hebrew + English (RU / IT pages show the English text).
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
const it: Cosm = {
  intro: [
    "Sapirim offre una gamma in crescita: un mix equilibrato di siliconi collaudati e convenienti e di ingredienti speciali ad alte prestazioni — e negli anni ha dimostrato di saper rispondere in ogni situazione. Sapirim è flessibile nella personalizzazione: know-how per i reparti R&S e controllo qualità, e forniture in quantità adatte a ogni cliente.",
    "I siliconi sono usati in molti settori e nella cura della persona la loro diffusione continua a crescere: permettono di sviluppare formulazioni più efficaci e più gradevoli. Spesso il beneficio si ottiene con una piccola quantità di silicone. È la forza degli ingredienti intelligenti.",
  ],
  areasLead: "Sapirim offre soluzioni per tutta la cura della persona: capelli, pelle e make-up.",
  areas: [
    { icon: "💇", title: "Cura dei capelli", text: "Nei prodotti per capelli i siliconi migliorano il condizionamento e rispondono alle richieste crescenti dei consumatori: controllo dell'effetto crespo, più lucentezza, protezione dal calore e del colore, pettinabilità più facile e una morbidezza che dura." },
    { icon: "🧴", title: "Cura della pelle", text: "I siliconi migliorano idratazione e luminosità e lasciano la pelle morbida e fresca. Migliorano anche la stendibilità e la resistenza all'acqua delle formulazioni per la pelle." },
    { icon: "💄", title: "Make-up", text: "I siliconi danno al make-up un tocco elegante e setoso e migliorano la dispersione uniforme dei pigmenti. Migliorano anche la lunga tenuta e la resistenza all'acqua della formulazione." },
  ],
  benefitsTitle: "I siliconi per la cura della persona offrono",
  benefits: ["Un tocco morbido, liscio e setoso", "Massima lucentezza e luminosità", "Effetti estetici migliorati, compreso il finish opaco", "Applicazione facile e scorrevole", "Lubrificazione non grassa, pettinabilità facile ed effetto antistatico", "Protezione duratura per capelli, pelle e colore"],
  supportTitle: "Cosa ricevete da Sapirim",
  support: ["Supporto nello sviluppo delle formulazioni", "Campioni per le prove", "Ore di laboratorio su accordo", "Consigli sugli ingredienti attivi"],
  reg: "Verificate la vostra formulazione rispetto ai limiti D4 / D5 / D6",
};
const ru: Cosm = {
  intro: [
    "Sapirim предлагает растущий ассортимент: сбалансированное сочетание проверенных экономичных силиконов и специальных высокоэффективных ингредиентов — и за годы работы доказала, что справляется в любой ситуации. Sapirim гибко подходит к индивидуальным задачам: знания для отделов разработки и контроля качества и поставки в объёмах, подходящих каждому заказчику.",
    "Силиконы применяются во многих отраслях, а в средствах личной гигиены и косметике их популярность продолжает расти: они позволяют создавать более эффективные и более привлекательные рецептуры. Часто результат достигается небольшим количеством силикона. В этом сила умных ингредиентов.",
  ],
  areasLead: "Sapirim предлагает решения для всей косметики: уход за волосами, уход за кожей и декоративная косметика.",
  areas: [
    { icon: "💇", title: "Уход за волосами", text: "В средствах для волос силиконы улучшают кондиционирование и отвечают растущим запросам потребителей: контроль пушистости, больше блеска, защита от нагрева и защита цвета, лёгкое расчёсывание и долгое ощущение мягкости." },
    { icon: "🧴", title: "Уход за кожей", text: "Силиконы улучшают увлажнение и сияние и оставляют ощущение мягкой, свежей кожи. Они также улучшают распределение и водостойкость рецептур для кожи." },
    { icon: "💄", title: "Декоративная косметика", text: "Силиконы придают декоративной косметике элегантную шелковистость и улучшают равномерное распределение пигментов. Они также повышают стойкость и водостойкость рецептуры." },
  ],
  benefitsTitle: "Силиконы для косметики дают",
  benefits: ["Мягкое, гладкое, шелковистое ощущение", "Максимальный блеск и сияние", "Улучшенные эстетические эффекты, включая матовый финиш", "Лёгкое, ровное нанесение", "Нежирное скольжение, лёгкое расчёсывание и антистатический эффект", "Долговременную защиту волос, кожи и цвета"],
  supportTitle: "Что вы получаете от Sapirim",
  support: ["Помощь в разработке рецептур", "Образцы для испытаний", "Лабораторные часы по договорённости", "Рекомендации по активным ингредиентам"],
  reg: "Проверьте свою рецептуру на соответствие ограничениям D4 / D5 / D6",
};
export const COSM: Record<PLang, Cosm> = { he, en, ru, it };
