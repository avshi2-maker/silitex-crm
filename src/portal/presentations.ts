// presentations.ts (src/portal/presentations.ts) · updated 08.12.2026 13:10 (Asia/Jerusalem) — v1.43.0 the LinkedIn embed (Italian lecture) is removed (Avshi); the page now shows the lecture as a written summary in the page language. Source: Silitex video on LinkedIn (Making Cosmetics), Hebrew text supplied by Avshi 08/12/2026; ingredient names corrected against the Silitex 2026 cosmetics catalogue. "Not flammable" for the 1.5 cSt dimethicone is as stated in the Silitex catalogue. Speaker name and booth number are left out until confirmed with Silitex. · created 08.12.2026 12:50 — v1.42.0
import type { PLang } from "./config";
type T = Record<PLang, string>;
export type Talk = { key: string; title: T; intro: T; points: { h: T; p: T; products: string[] }[]; ctaH: T; ctaP: T; source: T };
export const TALKS: Talk[] = [
  {
    key: "hair-serums",
    title: { he: "פתרונות סיליקון לפורמולציות שיער מבית Silitex", en: "Silitex silicone solutions for hair-care formulations", ru: "Силиконовые решения Silitex для рецептур по уходу за волосами", it: "Soluzioni siliconiche Silitex per formulazioni capelli" },
    intro: {
      he: "בתערוכת Making Cosmetics הציג הקוסמטולוג של Silitex דוגמאות של מוצרים מוגמרים, שמראות איך משלבים את חומרי הגלם של Silitex בפיתוח פורמולציות קוסמטיות לשיער.",
      en: "At the Making Cosmetics exhibition, the Silitex cosmetologist presented finished-product examples showing how Silitex raw materials are used in developing hair-care formulations.",
      ru: "На выставке Making Cosmetics косметолог Silitex представил примеры готовых продуктов, показывающие, как сырьё Silitex используется при разработке рецептур по уходу за волосами.",
      it: "Alla fiera Making Cosmetics il cosmetologo di Silitex ha presentato esempi di prodotti finiti che mostrano come le materie prime Silitex si inseriscono nello sviluppo di formulazioni per capelli.",
    },
    points: [
      {
        h: { he: "חלופה לציקלופנטסילוקסן (D5) בסרום קלאסי", en: "An alternative to cyclopentasiloxane (D5) in a classic serum", ru: "Альтернатива циклопентасилоксану (D5) в классической сыворотке", it: "Un'alternativa al ciclopentasilossano (D5) nel siero classico" },
        p: {
          he: "בסרום הקלאסי לאיטום השערה ולמניעת קצוות מפוצלים (\"קריסטלים נוזליים\"), הנשא המחזורי הוחלף בדימתיקון בצמיגות 1.5 cSt, שלפי קטלוג Silitex אינו דליק. זו דוגמה מוחשית למוצר מוגמר שיצרנים יכולים להפיק מחומרי הגלם האלה.",
          en: "In the classic sealing serum against split ends (\"liquid crystals\"), the cyclic carrier was replaced with a 1.5 cSt dimethicone, listed as not flammable in the Silitex catalogue. It is a concrete example of a finished product that manufacturers can make with these raw materials.",
          ru: "В классической сыворотке для запечатывания волос и против секущихся кончиков («жидкие кристаллы») циклический носитель заменён диметиконом вязкостью 1,5 сСт, который в каталоге Silitex указан как негорючий. Это наглядный пример готового продукта, который производители могут получить из этого сырья.",
          it: "Nel classico siero sigillante contro le doppie punte (\"cristalli liquidi\") il veicolo ciclico è stato sostituito con un dimeticone da 1,5 cSt, indicato come non infiammabile nel catalogo Silitex. È un esempio concreto di prodotto finito che i produttori possono ottenere con queste materie prime.",
        },
        products: ["DIMETHICONE 1,5 cSt", "CYCLOPENTASILOXANE"],
      },
      {
        h: { he: "סרום ברק (Glossing Serum) עשיר", en: "A rich glossing serum", ru: "Насыщенная сыворотка для блеска (Glossing Serum)", it: "Un glossing serum ricco" },
        p: {
          he: "פורמולציה שמשלבת הגנה מקצוות מפוצלים עם סירוק קל יותר, באמצעות אמודימתיקון, ועם ברק גבוה ומיידי, באמצעות פניל טרימתיקון.",
          en: "A formulation that combines protection against split ends with easier combing, through amodimethicone, and a high, immediate shine, through phenyl trimethicone.",
          ru: "Рецептура, сочетающая защиту от секущихся кончиков с более лёгким расчёсыванием (амодиметикон) и сильным мгновенным блеском (фенилтриметикон).",
          it: "Una formulazione che unisce la protezione dalle doppie punte a una pettinabilità migliore, grazie all'amodimeticone, e a una lucentezza elevata e immediata, grazie al fenil trimeticone.",
        },
        products: ["AMODIMETHICONE", "PHENYL TRIMETHICONE"],
      },
    ],
    ctaH: { he: "מפתחים מוצרי טיפוח לשיער?", en: "Developing hair-care products?", ru: "Разрабатываете средства по уходу за волосами?", it: "Sviluppate prodotti per capelli?" },
    ctaP: { he: "נשמח לשלוח דוגמאות של חומרי הגלם ולעבור איתכם על הפורמולציה.", en: "We will gladly send samples of the raw materials and go over the formulation with you.", ru: "Мы с радостью отправим образцы сырья и обсудим с вами рецептуру.", it: "Saremo lieti di inviarvi campioni delle materie prime e di rivedere con voi la formulazione." },
    source: { he: "מקור: הרצאה מצולמת של Silitex (באיטלקית), LinkedIn. סיכום ותרגום: ספירים.", en: "Source: a recorded Silitex talk (in Italian), LinkedIn. Summary and translation: Sapirim.", ru: "Источник: видеозапись выступления Silitex (на итальянском), LinkedIn. Краткое изложение и перевод: Sapirim.", it: "Fonte: intervento video di Silitex (in italiano), LinkedIn. Sintesi e traduzione: Sapirim." },
  },
];
export const PR: Record<"nav" | "title" | "lead" | "ask" | "prods", T> = {
  nav: { he: "מצגות", en: "Presentations", ru: "Презентации", it: "Presentazioni" },
  title: { he: "מצגות Silitex", en: "Silitex presentations", ru: "Презентации Silitex", it: "Presentazioni Silitex" },
  lead: { he: "מצגות והרצאות של Silitex, מסוכמות בשפה שלכם.", en: "Silitex presentations and talks, summarised in your language.", ru: "Презентации и выступления Silitex в кратком изложении на вашем языке.", it: "Presentazioni e interventi di Silitex, riassunti nella vostra lingua." },
  ask: { he: "בקשת דוגמה או שיחה טכנית", en: "Ask for a sample or a technical talk", ru: "Запросить образец или консультацию", it: "Richiedi un campione o una consulenza" },
  prods: { he: "חומרי הגלם בקטלוג:", en: "The raw materials in the catalogue:", ru: "Сырьё в каталоге:", it: "Le materie prime a catalogo:" },
};
