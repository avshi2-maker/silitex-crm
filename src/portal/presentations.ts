// presentations.ts (src/portal/presentations.ts) · updated 25.12.2026 18:15 (Asia/Jerusalem) — v1.96.0 🌍 en / it / ru: company texts speak to customers worldwide (no 'Israel'), phone as +972 · updated 08.12.2026 17:40 (Asia/Jerusalem) — v1.47.0 + fourth talk: H3i Italy 2026 (Andrea + Alice, water treatment), from the two Hebrew pages + Italian transcripts Avshi supplied; "Sinetex"/"Syditex" corrected to Silitex; first names only (surname from an automatic transcript, unconfirmed); the "benefits for distributors" layer, the follow-up letter generator and the embed-code box are left out · updated 08.12.2026 17:25 (Asia/Jerusalem) — v1.46.0 each talk gets its own page (/presentations/<key>); date = day published on sapirim.com · 08.12.2026 17:15 — v1.45.0 + third talk: Jessica (Silitex commercial back office) at Making Cosmetics 2026, Milan — from the Hebrew page + Italian transcript Avshi supplied; only what she says, the "benefits for distributors" layer and the form addressed to the Silitex back office are left out; exhibition name and year now confirmed by this transcript · 08.12.2026 17:00 — v1.44.0 + second talk: a Silitex sales representative on tailor-made products, purchasing policy and the lean company (from the Hebrew page Avshi supplied; "Seatex" corrected to Silitex; only what the speaker says, no added benefit claims; his name left out until confirmed) · 08.12.2026 13:10 — v1.43.0 the LinkedIn embed (Italian lecture) is removed (Avshi); the page now shows the lecture as a written summary in the page language. Source: Silitex video on LinkedIn (Making Cosmetics), Hebrew text supplied by Avshi 08/12/2026; ingredient names corrected against the Silitex 2026 cosmetics catalogue. "Not flammable" for the 1.5 cSt dimethicone is as stated in the Silitex catalogue. Speaker name and booth number are left out until confirmed with Silitex. · created 08.12.2026 12:50 — v1.42.0
import type { PLang } from "./config";
type T = Record<PLang, string>;
export type Talk = { key: string; date: string; title: T; intro: T; points: { h: T; p: T; products: string[] }[]; quote?: T; ctaH: T; ctaP: T; source: T };
export const TALKS: Talk[] = [
  {
    key: "hair-serums", date: "2026-12-08",
    title: { he: "פתרונות סיליקון לפורמולציות שיער מבית Silitex", en: "Silitex silicone solutions for hair-care formulations", ru: "Силиконовые решения Silitex для рецептур по уходу за волосами", it: "Soluzioni siliconiche Silitex per formulazioni capelli" },
    intro: {
      he: "בתערוכת Making Cosmetics 2026 במילאנו הציג הקוסמטולוג של Silitex דוגמאות של מוצרים מוגמרים, שמראות איך משלבים את חומרי הגלם של Silitex בפיתוח פורמולציות קוסמטיות לשיער.",
      en: "At the Making Cosmetics 2026 exhibition in Milan, the Silitex cosmetologist presented finished-product examples showing how Silitex raw materials are used in developing hair-care formulations.",
      ru: "На выставке Making Cosmetics 2026 в Милане косметолог Silitex представил примеры готовых продуктов, показывающие, как сырьё Silitex используется при разработке рецептур по уходу за волосами.",
      it: "Alla fiera Making Cosmetics 2026 di Milano il cosmetologo di Silitex ha presentato esempi di prodotti finiti che mostrano come le materie prime Silitex si inseriscono nello sviluppo di formulazioni per capelli.",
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
    key: "partner-view", date: "2026-12-08",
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
  {
    key: "back-office", date: "2026-12-08",
    title: { he: "מהתערוכה לפרויקט: איך Silitex מלווה לקוח", en: "From the exhibition to a project: how Silitex follows up with a customer", ru: "От выставки к проекту: как Silitex сопровождает клиента", it: "Dalla fiera al progetto: come Silitex segue il cliente" },
    intro: {
      he: "ג'סיקה מצוות הבק-אופיס המסחרי של Silitex מסכמת בסרטון את היום השני בתערוכת Making Cosmetics 2026 במילאנו, ומתארת איך החברה עובדת עם לקוחות.",
      en: "Jessica, from the Silitex commercial back office, sums up day two of Making Cosmetics 2026 in Milan in a video and describes how the company works with customers.",
      ru: "Джессика из коммерческого бэк-офиса Silitex подводит в видео итоги второго дня выставки Making Cosmetics 2026 в Милане и рассказывает, как компания работает с клиентами.",
      it: "Jessica, del back office commerciale di Silitex, riassume in un video il secondo giorno di Making Cosmetics 2026 a Milano e racconta come l'azienda lavora con i clienti.",
    },
    points: [
      {
        h: { he: "קודם מקשיבים, אחר כך מפתחים", en: "Listen first, then develop", ru: "Сначала слушать, потом разрабатывать", it: "Prima l'ascolto, poi lo sviluppo" },
        p: { he: "לדבריה, המפגש עם הלקוחות הוא הזדמנות להבין מה מעניין אותם במוצרים ובטכנולוגיות החדשות, מה הם צריכים בפועל, ולפתח עבורם פתרון ייעודי.", en: "In her words, meeting customers is a chance to understand what interests them in the products and new technologies, what they actually need, and to develop a dedicated solution for them.", ru: "По её словам, встреча с клиентами — это возможность понять, что их интересует в продуктах и новых технологиях, что им действительно нужно, и разработать для них специальное решение.", it: "A suo dire, l'incontro con i clienti è l'occasione per capire l'interesse sui prodotti e sulle nuove tecnologie, le loro reali esigenze, e sviluppare per loro qualcosa di dedicato." },
        products: [],
      },
      {
        h: { he: "המחלקה המסחרית והמחלקה הטכנית עובדות יחד", en: "The commercial and technical departments work together", ru: "Коммерческий и технический отделы работают вместе", it: "Reparto commerciale e reparto tecnico lavorano insieme" },
        p: { he: "היא מתארת אווירת שיתוף פעולה טובה בין אנשי המסחר לאנשי הטכני, ומבקרים שרוצים להבין מה החברה עושה, איך, ובאילו טכנולוגיות.", en: "She describes a good climate of cooperation between the commercial and technical colleagues, and visitors curious to understand what the company does, how, and with which technologies.", ru: "Она описывает хорошую атмосферу сотрудничества между коммерческими и техническими коллегами и посетителей, которым интересно понять, что делает компания, как и с помощью каких технологий.", it: "Descrive un ottimo clima di collaborazione tra i colleghi del reparto commerciale e del reparto tecnico, e visitatori curiosi di capire che cosa fa l'azienda, come lo fa e con quali tecnologie." },
        products: [],
      },
      {
        h: { he: "המשך בטלפון ובדוא\"ל, עד פרויקט חדש", en: "Follow-up by phone and e-mail, through to a new project", ru: "Продолжение по телефону и почте — до нового проекта", it: "Il seguito al telefono e via mail, fino a un nuovo progetto" },
        p: { he: "אחרי התערוכה היא ממשיכה את הקשר עם הלקוחות בטלפון ובדוא\"ל, כדי להעמיק בנושאים שעלו ולפתח פרויקטים ושיתופי פעולה חדשים.", en: "After the exhibition she continues with customers by phone and e-mail, to go deeper into the topics raised and develop new projects and collaborations.", ru: "После выставки она продолжает общение с клиентами по телефону и почте, чтобы углубиться в затронутые темы и развивать новые проекты и сотрудничество.", it: "Dopo la fiera prosegue con i clienti al telefono e via mail, per approfondire gli argomenti trattati e sviluppare nuovi progetti e nuove collaborazioni." },
        products: [],
      },
    ],
    quote: {
      he: "התערוכה היא גם רגע של הקשבה, שבו אנחנו יכולים להבין באמת את הצרכים של הלקוחות שלנו ולפתח עבורם משהו ייעודי.",
      en: "The exhibition is also a moment of listening, where we can really understand the needs our customers have and then develop something dedicated for them.",
      ru: "Выставка — это ещё и момент, когда мы слушаем: мы можем по-настоящему понять потребности наших клиентов и затем разработать для них что-то специальное.",
      it: "La fiera è anche un momento di ascolto dove possiamo capire effettivamente le esigenze che hanno i nostri clienti e sviluppare poi per loro qualcosa di dedicato.",
    },
    ctaH: { he: "רוצים לבדוק פתרון ייעודי למוצר שלכם?", en: "Want to explore a dedicated solution for your product?", ru: "Хотите обсудить специальное решение для вашего продукта?", it: "Volete valutare una soluzione dedicata per il vostro prodotto?" },
    ctaP: { he: "ספירים היא הכתובת שלכם בישראל: נעביר את הדרישה ל-Silitex ונלווה אתכם בעברית.", en: "Sapirim is your contact: we pass the requirement to Silitex and stay with you through the process.", ru: "Sapirim — ваш контакт: мы передадим запрос в Silitex и будем сопровождать вас.", it: "Sapirim è il vostro riferimento: trasmettiamo la richiesta a Silitex e vi seguiamo nel percorso." },
    source: { he: "מקור: סרטון של Silitex (באיטלקית), Making Cosmetics 2026, LinkedIn. סיכום ותרגום: ספירים.", en: "Source: a Silitex video (in Italian), Making Cosmetics 2026, LinkedIn. Summary and translation: Sapirim.", ru: "Источник: видео Silitex (на итальянском), Making Cosmetics 2026, LinkedIn. Краткое изложение и перевод: Sapirim.", it: "Fonte: video di Silitex, Making Cosmetics 2026, LinkedIn. Sintesi: Sapirim." },
  },
  {
    key: "h3i-2026", date: "2026-12-08",
    title: { he: "Silitex בתערוכת H3i Italy 2026: אמולסיות, תוספים וטיפול במים", en: "Silitex at H3i Italy 2026: emulsions, additives and water treatment", ru: "Silitex на выставке H3i Italy 2026: эмульсии, добавки и водоочистка", it: "Silitex a H3i Italy 2026: emulsioni, additivi e depurazione delle acque" },
    intro: {
      he: "שני אנשי צוות של Silitex, אנדראה ואליס, מסכמים בסרטון קצר את H3i Italy 2026, תערוכת חומרי הגלם לתעשיית הניקוי הביתי, התעשייתי והמוסדי (HI&I). אלה עיקרי הדברים שלהם.",
      en: "Two Silitex team members, Andrea and Alice, sum up H3i Italy 2026 in a short video. H3i is the raw-materials exhibition for household, industrial and institutional cleaning (HI&I). These are their main points.",
      ru: "Двое сотрудников Silitex, Андреа и Аличе, в коротком видео подводят итоги H3i Italy 2026 — выставки сырья для бытовой, промышленной и профессиональной химии (HI&I). Вот главное из сказанного.",
      it: "Due persone del team Silitex, Andrea e Alice, riassumono in un breve video H3i Italy 2026, la fiera delle materie prime per la detergenza domestica, industriale e istituzionale (HI&I). Ecco i punti principali.",
    },
    points: [
      {
        h: { he: "יצרנית של אמולסיות כימיות ותוספים", en: "A maker of chemical emulsions and additives", ru: "Производитель химических эмульсий и добавок", it: "Un produttore di emulsioni chimiche e additivi" },
        p: { he: "אנדראה מציג את Silitex כחברה שמייצרת אמולסיות כימיות ותוספים. לדבריו החברה מציגה ב-H3i מאז שהתערוכה נוסדה, נמנית עם המציגים המייסדים שלה, ותשתתף בה גם בהמשך.", en: "Andrea presents Silitex as a company that makes chemical emulsions and additives. In his words, the company has exhibited at H3i since the fair began, is one of its founding exhibitors, and will take part again.", ru: "Андреа представляет Silitex как компанию, производящую химические эмульсии и добавки. По его словам, компания участвует в H3i с момента основания выставки, входит в число её экспонентов-основателей и будет участвовать снова.", it: "Andrea presenta Silitex come un'azienda che produce emulsioni chimiche e additivi. A suo dire l'azienda è presente a H3i da quando la fiera è nata, è tra gli espositori fondatori e parteciperà ancora." },
        products: [],
      },
      {
        h: { he: "טיפול במים: ליווי מסחרי עם הכשרה טכנית", en: "Water treatment: account management with technical training", ru: "Водоочистка: ведение клиентов с технической подготовкой", it: "Depurazione delle acque: gestione clienti con formazione tecnica" },
        p: { he: "אליס עובדת ב-Silitex כמעט שלוש שנים. אחרי תקופת הכשרה טכנית על המוצרים לתחום טיהור המים, היא מנהלת את תיק הלקוחות בתחום הזה. היא מתארת חברה שעושה הרבה מחקר כימי, בסביבה דינמית ועם מטרות משותפות.", en: "Alice has worked at Silitex for almost three years. After a period of technical training on the products for water purification, she manages the customer portfolio in that sector. She describes a company that does a lot of chemical research, in a dynamic environment with shared goals.", ru: "Аличе работает в Silitex почти три года. После технического обучения по продуктам для очистки воды она ведёт клиентский портфель в этом направлении. Она описывает компанию, которая много занимается химическими исследованиями, с динамичной средой и общими целями.", it: "Alice lavora in Silitex da quasi tre anni. Dopo un periodo di training tecnico sui prodotti per la depurazione delle acque, gestisce il pacchetto clienti di questo settore. Descrive un'azienda che fa molta ricerca chimica, in un ambiente dinamico e con obiettivi comuni." },
        products: [],
      },
      {
        h: { he: "מהתערוכה להמשך העבודה", en: "From the fair to the follow-up", ru: "От выставки к дальнейшей работе", it: "Dalla fiera al seguito" },
        p: { he: "לדברי אנדראה, במהדורת 2026 הייתה השתתפות מצוינת והארגון של Step Exhibitions היה טוב מאוד. אליס פגשה בתערוכה אנשים שהיא מדברת איתם בדרך כלל בטלפון, וממשיכה איתם בימים שאחריה כדי לקדם את הנושאים שעלו.", en: "According to Andrea, the 2026 edition had excellent attendance and Step Exhibitions organised it very well. Alice met people at the fair she usually speaks to by phone, and follows up with them in the days after to move the topics forward.", ru: "По словам Андреа, на выставке 2026 года была отличная посещаемость, а Step Exhibitions очень хорошо её организовала. Аличе встретила на выставке людей, с которыми обычно общается по телефону, и в следующие дни продолжает с ними работу по обсуждённым темам.", it: "Secondo Andrea l'edizione 2026 ha avuto un'ottima partecipazione e Step Exhibitions l'ha organizzata molto bene. Alice ha incontrato in fiera persone con cui di solito parla al telefono e le risente nei giorni successivi per portare avanti gli argomenti trattati." },
        products: [],
      },
    ],
    quote: {
      he: "תמיד היה לנו המשך טוב, בכל שנה, וזו הסיבה שתמיד חזרנו.",
      en: "We have always had a good follow-up, every year, and that is why we have always come back.",
      ru: "У нас всегда было хорошее продолжение, каждый год, и поэтому мы всегда возвращались.",
      it: "Abbiamo sempre avuto un seguito buono, ogni anno, ed è il motivo per cui siamo sempre tornati.",
    },
    ctaH: { he: "מייצרים חומרי ניקוי או מטפלים במים?", en: "Making cleaning products or treating water?", ru: "Производите моющие средства или занимаетесь водоочисткой?", it: "Producete detergenti o trattate acque?" },
    ctaP: { he: "נשמח להתאים לכם מוצר מקטלוג Silitex ולשלוח דוגמה.", en: "We will gladly match a product from the Silitex catalogue to your need and send a sample.", ru: "Мы с радостью подберём продукт из каталога Silitex и отправим образец.", it: "Saremo lieti di individuare il prodotto adatto nel catalogo Silitex e di inviarvi un campione." },
    source: { he: "מקור: סרטון של Silitex (באיטלקית), H3i Italy 2026, LinkedIn. סיכום ותרגום: ספירים.", en: "Source: a Silitex video (in Italian), H3i Italy 2026, LinkedIn. Summary and translation: Sapirim.", ru: "Источник: видео Silitex (на итальянском), H3i Italy 2026, LinkedIn. Краткое изложение и перевод: Sapirim.", it: "Fonte: video di Silitex (in italiano), H3i Italy 2026, LinkedIn. Sintesi e traduzione: Sapirim." },
  },
];
export const PR: Record<"nav" | "title" | "lead" | "ask" | "prods" | "read" | "all", T> = {
  read: { he: "לקריאה", en: "Read", ru: "Читать", it: "Leggi" },
  all: { he: "כל המצגות", en: "All presentations", ru: "Все презентации", it: "Tutte le presentazioni" },
  nav: { he: "מצגות", en: "Presentations", ru: "Презентации", it: "Presentazioni" },
  title: { he: "מצגות Silitex", en: "Silitex presentations", ru: "Презентации Silitex", it: "Presentazioni Silitex" },
  lead: { he: "מצגות והרצאות של Silitex, מסוכמות בשפה שלכם.", en: "Silitex presentations and talks, summarised in your language.", ru: "Презентации и выступления Silitex в кратком изложении на вашем языке.", it: "Presentazioni e interventi di Silitex, riassunti nella vostra lingua." },
  ask: { he: "בקשת דוגמה או שיחה טכנית", en: "Ask for a sample or a technical talk", ru: "Запросить образец или консультацию", it: "Richiedi un campione o una consulenza" },
  prods: { he: "חומרי הגלם בקטלוג:", en: "The raw materials in the catalogue:", ru: "Сырьё в каталоге:", it: "Le materie prime a catalogo:" },
};
