// home.ts (src/portal/home.ts) · updated 25.12.2026 18:15 (Asia/Jerusalem) — v1.96.0 🌍 en / it / ru: company texts speak to customers worldwide (no 'Israel'), phone as +972 · updated 08.12.2026 12:00 (Asia/Jerusalem) — v1.39.0 + foam-control section texts · created 08.12.2026 11:25 (Asia/Jerusalem) — v1.38.0 NEW LOOK texts (he / en / ru / it): first screen, numbers strip, industry tile sub-lines, the three extra Silitex markets (leather · oil & gas · print), manufacturer band (ISO certificates — source: www.silitex.it, 08/12/2026), header + footer labels.
import type { PLang } from "./config";
type T = Record<PLang, string>;
export const HOME: Record<string, T> = {
  eyebrow: { he: "35 שנות ניסיון בסיליקונים לתעשייה בישראל", en: "35 years of industrial silicones in various applications", ru: "35 лет опыта: промышленные силиконы для разных применений", it: "35 anni di siliconi industriali in varie applicazioni" },
  h1: { he: "סיליקונים לתעשייה. כל כמות, בלי מינימום הזמנה.", en: "Industrial silicones. Any quantity, no minimum order.", ru: "Промышленные силиконы. Любое количество, без минимального заказа.", it: "Siliconi industriali. Qualsiasi quantità, senza ordine minimo." },
  lead: { he: "ספירים היא יותר מספק סיליקונים. אנחנו שותף שמלווה את המפעל שלכם.", en: "Sapirim is more than a silicone supplier. We are a partner that stays with your plant.", ru: "Sapirim — больше, чем поставщик силиконов. Мы партнёр, который сопровождает ваш завод.", it: "Sapirim è più di un fornitore di siliconi. Siamo un partner che accompagna il vostro stabilimento." },
  body: {
    he: "מבחירת החומר המתאים ועד האספקה לקו הייצור, 35 שנות ניסיון בשוק הסיליקונים הישראלי והקשר הישיר עם היצרן Silitex באיטליה נותנים לכם ביטחון בחומר הגלם. כך אתם דואגים פחות ללוחות זמנים, לתקציב ולמסמכי הרגולציה, ומתמקדים במוצר שלכם: מקוסמטיקה וחקלאות ועד בנייה, צבעים וטקסטיל.",
    en: "From choosing the right material to delivery at your production line, 35 years in industrial silicones and a direct line to the manufacturer, Silitex in Italy, give you confidence in your raw material. You worry less about timelines, budget and regulatory documents, and focus on your product: from cosmetics and agriculture to construction, paints and textiles.",
    ru: "От выбора подходящего материала до поставки на производственную линию: 35 лет работы с промышленными силиконами и прямая связь с производителем Silitex (Италия) дают вам уверенность в сырье. Вы меньше беспокоитесь о сроках, бюджете и нормативных документах и сосредоточены на своём продукте: от косметики и сельского хозяйства до строительства, красок и текстиля.",
    it: "Dalla scelta del materiale giusto alla consegna in linea di produzione, 35 anni nei siliconi industriali e il contatto diretto con il produttore, Silitex in Italia, vi danno fiducia nella materia prima. Vi preoccupate meno di tempi, budget e documenti normativi e vi concentrate sul vostro prodotto: dalla cosmetica e dall'agricoltura all'edilizia, alle vernici e al tessile.",
  },
  cta2: { he: "מצאו חלופה למוצר שלכם", en: "Find an alternative to your product", ru: "Найдите аналог вашего продукта", it: "Trova un'alternativa al tuo prodotto" },
  video: { he: "סרטון קצר ללא קול: ריסוס ספריי שיער במספרה", en: "Short silent clip: hair spray in a salon", ru: "Короткое видео без звука: лак для волос в салоне", it: "Breve video senza audio: spray per capelli in salone" },
  years: { he: "שנות ניסיון", en: "years of experience", ru: "лет опыта", it: "anni di esperienza" },
  indLead: { he: "בחרו את התחום שלכם וראו את המוצרים והחלופות המתאימים.", en: "Pick your field and see the matching products and alternatives.", ru: "Выберите свою отрасль и посмотрите подходящие продукты и аналоги.", it: "Scegliete il vostro settore e vedete prodotti e alternative adatti." },
  techLead: { he: "אותם מוצרים, מסודרים לפי משפחת החומר.", en: "The same products, arranged by material family.", ru: "Те же продукты, сгруппированные по семействам материалов.", it: "Gli stessi prodotti, ordinati per famiglia di materiale." },
  aiNote: { he: "עוזר ה-AI עונה רק מתוך נתוני המוצרים של Silitex. מחירים נמסרים בהצעה אישית בלבד.", en: "The AI helper answers only from Silitex product data. Prices are given in a personal offer only.", ru: "ИИ-помощник отвечает только по данным о продуктах Silitex. Цены — только в индивидуальном предложении.", it: "L'assistente IA risponde solo dai dati dei prodotti Silitex. I prezzi sono forniti solo in un'offerta personale." },
  maker: { he: "היצרן: Silitex S.r.l, איטליה", en: "The manufacturer: Silitex S.r.l., Italy", ru: "Производитель: Silitex S.r.l., Италия", it: "Il produttore: Silitex S.r.l., Italia" },
  makerLead: { he: "המוצרים מיוצרים במפעל Silitex בקולוניה ונטה שבמחוז ורונה, תחת מערכות ניהול מאושרות.", en: "The products are made at the Silitex plant in Cologna Veneta, province of Verona, under certified management systems.", ru: "Продукты производятся на заводе Silitex в Колонья-Венета (провинция Верона) по сертифицированным системам менеджмента.", it: "I prodotti sono realizzati nello stabilimento Silitex di Cologna Veneta (Verona), con sistemi di gestione certificati." },
  foamT: { he: "נוגדי קצף סיליקוניים: מינון קטן, שליטה בקצף", en: "Silicone antifoams: a small dose, foam under control", ru: "Силиконовые пеногасители: малая доза — пена под контролем", it: "Antischiuma siliconici: piccola dose, schiuma sotto controllo" },
  foamL: { he: "קצף מאט קווי ייצור, גורם לגלישות ומפריע למילוי. נוגד קצף סיליקוני שובר את הקצף הקיים ומונע את חזרתו, והוא אחת ממשפחות המוצרים המרכזיות של Silitex.", en: "Foam slows production lines, causes overflow and disturbs filling. A silicone antifoam knocks down existing foam and keeps it from coming back, and it is one of the main Silitex product families.", ru: "Пена замедляет производственные линии, вызывает переливы и мешает розливу. Силиконовый пеногаситель разрушает уже образовавшуюся пену и не даёт ей вернуться; это одно из основных семейств продуктов Silitex.", it: "La schiuma rallenta le linee di produzione, provoca tracimazioni e disturba il riempimento. Un antischiuma siliconico abbatte la schiuma presente e ne impedisce il ritorno, ed è una delle principali famiglie di prodotti Silitex." },
  foam1: { he: "מוסיפים טיפה", en: "Add a drop", ru: "Добавляем каплю", it: "Si aggiunge una goccia" },
  foam2: { he: "הקצף קורס", en: "The foam collapses", ru: "Пена оседает", it: "La schiuma collassa" },
  foam3: { he: "נוזל שקט", en: "Calm liquid", ru: "Спокойная жидкость", it: "Liquido calmo" },
  foamNote: { he: "הדמיה להמחשה בלבד.", en: "Illustration only.", ru: "Изображение приведено для иллюстрации.", it: "Immagini a solo scopo illustrativo." },
  foamBtn: { he: "מצאו נוגד קצף מתאים", en: "Find a suitable antifoam", ru: "Подобрать пеногаситель", it: "Trova l'antischiuma adatto" },
  foamVideo: { he: "סרטון קצר ללא קול: טיפת נוגד קצף מורידה קצף בכוס מעבדה", en: "Short silent clip: a drop of antifoam brings foam down in a lab beaker", ru: "Короткое видео без звука: капля пеногасителя осаждает пену в лабораторном стакане", it: "Breve video senza audio: una goccia di antischiuma abbatte la schiuma in un becher" },
  guide: { he: "למדריך המלא", en: "Read the full guide", ru: "Полное руководство", it: "Leggi la guida completa" },
  talk: { he: "דברו איתנו", en: "Talk to us", ru: "Связаться", it: "Contattaci" },
  site: { he: "באתר", en: "On this site", ru: "На сайте", it: "Nel sito" },
  contact: { he: "יצירת קשר", en: "Contact", ru: "Контакты", it: "Contatti" },
  articles: { he: "מאמרים", en: "Articles", ru: "Статьи", it: "Articoli" },
};
export const ht = (lang: PLang, k: string) => HOME[k]?.[lang] ?? HOME[k]?.en ?? k;
/** manufacturer band — source: www.silitex.it (read 08/12/2026) */
export const MAKER_CERTS: { code: string; what: T }[] = [
  { code: "ISO 9001:2015", what: { he: "ניהול איכות", en: "Quality management", ru: "Менеджмент качества", it: "Gestione qualità" } },
  { code: "ISO 14001:2015", what: { he: "ניהול סביבתי", en: "Environmental management", ru: "Экологический менеджмент", it: "Gestione ambientale" } },
  { code: "ISO 45001:2023", what: { he: "בטיחות ובריאות בעבודה", en: "Occupational health & safety", ru: "Охрана труда и безопасность", it: "Salute e sicurezza sul lavoro" } },
  { code: "Certiquality", what: { he: "תעודת הצטיינות", en: "Certificate of Excellence", ru: "Сертификат превосходства", it: "Certificato di Eccellenza" } },
  { code: "GOTS-ICEA", what: { he: "אישור למוצרים נבחרים", en: "Approval for selected products", ru: "Одобрение для отдельных продуктов", it: "Approvazione per prodotti selezionati" } },
];
/** one short line under each industry tile */
export const IND_SUB: Record<string, T> = {
  cosm: { he: "טיפוח שיער, עור וצבע", en: "Hair, skin and colour care", ru: "Уход за волосами и кожей, декоративная косметика", it: "Cura di capelli, pelle e colore" },
  agro: { he: "נוגדי קצף ומשטחים", en: "Antifoams and spreaders", ru: "Пеногасители и растекатели", it: "Antischiuma e bagnanti" },
  build: { he: "דוחי מים וחומרי איטום", en: "Water repellents and sealing", ru: "Гидрофобизаторы и герметизация", it: "Idrorepellenti e sigillatura" },
  clean: { he: "שליטה בקצף", en: "Foam control", ru: "Контроль пены", it: "Controllo della schiuma" },
  water: { he: "נוגדי קצף לתהליך", en: "Process antifoams", ru: "Технологические пеногасители", it: "Antischiuma di processo" },
  textile: { he: "מרככים וגימור", en: "Softeners and finishing", ru: "Мягчители и отделка", it: "Ammorbidenti e finissaggio" },
  metal: { he: "נוזלי עיבוד ושחרור", en: "Working fluids and release", ru: "Рабочие жидкости и разделители", it: "Fluidi di lavorazione e distacco" },
  paper: { he: "נוגדי קצף וציפויי שחרור", en: "Antifoams and release coatings", ru: "Пеногасители и антиадгезионные покрытия", it: "Antischiuma e rivestimenti distaccanti" },
  plastic: { he: "חומרי שחרור ועזרי תהליך", en: "Release agents and process aids", ru: "Разделительные составы и добавки", it: "Distaccanti e ausiliari di processo" },
  paint: { he: "זרימה, פילוס ונוגדי קצף", en: "Flow, levelling and antifoams", ru: "Розлив, выравнивание и пеногасители", it: "Scorrimento, livellamento e antischiuma" },
  auto: { he: "ברק והגנה", en: "Shine and protection", ru: "Блеск и защита", it: "Lucentezza e protezione" },
  leather: { he: "גימור עור", en: "Leather finishing", ru: "Отделка кожи", it: "Rifinizione della pelle" },
  oilgas: { he: "נוגדי קצף ושוברי אמולסיה", en: "Antifoams and demulsifiers", ru: "Пеногасители и деэмульгаторы", it: "Antischiuma e disemulsionanti" },
  print: { he: "אנטי-סטטיים לדפוס אופסט", en: "Antistatics for offset printing", ru: "Антистатики для офсетной печати", it: "Antistatici per stampa offset" },
};
