// presentations.ts (src/portal/presentations.ts) · updated 08.12.2026 17:00 (Asia/Jerusalem) — v1.44.0 + second talk: a Silitex sales representative on tailor-made products, purchasing policy and the lean company (from the Hebrew page Avshi supplied; "Seatex" corrected to Silitex; only what the speaker says, no added benefit claims; his name left out until confirmed) · 08.12.2026 13:10 — v1.43.0 the LinkedIn embed (Italian lecture) is removed (Avshi); the page now shows the lecture as a written summary in the page language. Source: Silitex video on LinkedIn (Making Cosmetics), Hebrew text supplied by Avshi 08/12/2026; ingredient names corrected against the Silitex 2026 cosmetics catalogue. "Not flammable" for the 1.5 cSt dimethicone is as stated in the Silitex catalogue. Speaker name and booth number are left out until confirmed with Silitex. · created 08.12.2026 12:50 — v1.42.0
import type { PLang } from "./config";
type T = Record<PLang, string>;
export type Talk = { key: string; title: T; intro: T; points: { h: T; p: T; products: string[] }[]; quote?: T; ctaH: T; ctaP: T; source: T };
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
  {
    key: "partner-view",
    title: { he: "למה עובדים עם Silitex: מבט של איש מכירות מהשטח", en: "Why work with Silitex: a sales representative's view from the field", ru: "Почему работают с Silitex: взгляд торгового представителя", it: "Perché lavorare con Silitex: il punto di vista di un agente sul campo" },
    intro: {
      he: "נציג מכירות שעובד עם Silitex ארבע שנים ברחבי איטליה, בעיקר במרכז ובדרום, מסביר בסרטון מה הלקוחות שלו מעריכים בחברה. אלה שלוש הנקודות שהוא מעלה.",
      en: "A sales representative who has worked with Silitex for four years across Italy, mainly the centre and south, explains in a video what his customers value in the company. These are his three points.",
      ru: "Торговый представитель, четыре года работающий с Silitex по всей Италии, в основном в центре и на юге, рассказывает в видео, что его клиенты ценят в компании. Вот три его тезиса.",
      it: "Un agente che lavora con Silitex da quattro anni in tutta Italia, soprattutto al centro e al sud, spiega in un video che cosa apprezzano i suoi clienti dell'azienda. Ecco i suoi tre punti.",
    },
    points: [
      {
        h: { he: "מוצרים בהתאמה אישית (Tailor-Made)", en: "Tailor-made products", ru: "Продукты под заказ (Tailor-Made)", it: "Prodotti su misura (tailor-made)" },
        p: { he: "Silitex מייצרת מגוון של תוספים וחומרי גלם, ויודעת להתאים מוצר לצורכי הפורמולציה ולשוק של כל לקוח. לדבריו, זה הערך המוסף המרכזי של החברה.", en: "Silitex makes a range of additives and raw materials and can tailor a product to each customer's formulation needs and market. In his words, this is the company's main added value.", ru: "Silitex выпускает широкий ряд добавок и сырья и умеет адаптировать продукт под рецептуру и рынок каждого клиента. По его словам, это главная добавленная ценность компании.", it: "Silitex produce una gamma di additivi e materie prime e sa adattare un prodotto alle esigenze formulative e al mercato di ogni cliente. A suo dire, è il principale valore aggiunto dell'azienda." },
        products: [],
      },
      {
        h: { he: "מדיניות רכש יעילה", en: "An efficient purchasing policy", ru: "Эффективная закупочная политика", it: "Una politica d'acquisto efficiente" },
        p: { he: "לדבריו, מדיניות רכש טובה של חומרי הגלם מאפשרת לחברה להישאר תחרותית גם במוצרים מותאמים.", en: "In his words, a sound purchasing policy for raw materials lets the company stay competitive on tailored products too.", ru: "По его словам, грамотная закупочная политика по сырью позволяет компании оставаться конкурентоспособной и в продуктах под заказ.", it: "A suo dire, una buona politica d'acquisto delle materie prime permette all'azienda di restare competitiva anche sui prodotti su misura." },
        products: [],
      },
      {
        h: { he: "חברה רזה, תשובות מהירות ומדויקות", en: "A lean company with fast, precise answers", ru: "Компактная компания: быстрые и точные ответы", it: "Un'azienda snella, risposte rapide e precise" },
        p: { he: "המבנה הרזה והעבודה המשותפת בצוות מאפשרים לתת ללקוח תשובה ברורה בזמן קצר.", en: "The lean structure and close teamwork make it possible to give the customer a clear answer in a short time.", ru: "Компактная структура и слаженная работа команды позволяют дать клиенту ясный ответ в короткий срок.", it: "La struttura snella e il lavoro di squadra consentono di dare al cliente una risposta chiara in tempi brevi." },
        products: [],
      },
    ],
    quote: {
      he: "מה שהלקוחות מעריכים יותר מכול הוא היכולת לבוא לקראת הדרישות שלהם, בעיקר בפורמולציה, ולמצוא פתרון שמתאים לשוק שלהם. כך גם המכירה קלה יותר, כי הלקוח פותר בעזרתנו בעיות אמיתיות.",
      en: "What customers value most is the ability to meet their requirements, above all in formulation, and to find a solution that fits their market. That also makes selling easier, because the customer solves real problems with our help.",
      ru: "Больше всего клиенты ценят готовность идти навстречу их требованиям, прежде всего в рецептуре, и находить решение, подходящее их рынку. Так и продавать легче: с нашей помощью клиент решает реальные задачи.",
      it: "Ciò che i clienti apprezzano di più è la capacità di venire incontro alle loro richieste, soprattutto nella formulazione, e di trovare una soluzione adatta al loro mercato. Così anche vendere è più facile, perché il cliente risolve con noi problemi reali.",
    },
    ctaH: { he: "יש לכם דרישה מיוחדת בפורמולציה?", en: "Do you have a special formulation requirement?", ru: "У вас особое требование к рецептуре?", it: "Avete un'esigenza formulativa particolare?" },
    ctaP: { he: "ספרו לנו מה נדרש, ונבדוק מול Silitex מה אפשר להתאים.", en: "Tell us what you need and we will check with Silitex what can be tailored.", ru: "Расскажите, что требуется, и мы уточним у Silitex, что можно адаптировать.", it: "Diteci che cosa vi serve e verificheremo con Silitex che cosa si può adattare." },
    source: { he: "מקור: סרטון של Silitex (באיטלקית), LinkedIn. סיכום ותרגום חופשי: ספירים.", en: "Source: a Silitex video (in Italian), LinkedIn. Summary and free translation: Sapirim.", ru: "Источник: видео Silitex (на итальянском), LinkedIn. Краткое изложение и вольный перевод: Sapirim.", it: "Fonte: video di Silitex (in italiano), LinkedIn. Sintesi e traduzione libera: Sapirim." },
  },
];
export const PR: Record<"nav" | "title" | "lead" | "ask" | "prods", T> = {
  nav: { he: "מצגות", en: "Presentations", ru: "Презентации", it: "Presentazioni" },
  title: { he: "מצגות Silitex", en: "Silitex presentations", ru: "Презентации Silitex", it: "Presentazioni Silitex" },
  lead: { he: "מצגות והרצאות של Silitex, מסוכמות בשפה שלכם.", en: "Silitex presentations and talks, summarised in your language.", ru: "Презентации и выступления Silitex в кратком изложении на вашем языке.", it: "Presentazioni e interventi di Silitex, riassunti nella vostra lingua." },
  ask: { he: "בקשת דוגמה או שיחה טכנית", en: "Ask for a sample or a technical talk", ru: "Запросить образец или консультацию", it: "Richiedi un campione o una consulenza" },
  prods: { he: "חומרי הגלם בקטלוג:", en: "The raw materials in the catalogue:", ru: "Сырьё в каталоге:", it: "Le materie prime a catalogo:" },
};
