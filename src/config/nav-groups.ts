// nav-groups.ts (src/config/nav-groups.ts) · updated 13.12.2026 15:55 (Asia/Jerusalem) — v1.68.1 📎 מסמכים טכניים is its own menu line under D · Knowledge (was a tab inside Ask Silitex — hard to find) · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.66.0 + tab 📎 מסמכים טכניים (/techdocs) on the Ask Silitex line · updated 12.12.2026 07:00 (Asia/Jerusalem) — v1.58.0 + 📤 /publish Publish to website (group C) · 12.12.2026 06:30 (Asia/Jerusalem) — v1.57.0 + ✅ /approve Approve queue (first tab of the "who first" line) · 12.12.2026 06:00 — v1.56.0 SMART MENU: Today + 6 lettered groups (A–F), 22 lines instead of 51.
// One menu line = one job. Pages that do the same job sit together as TABS on top of the page (components/PageTabs.tsx) — no screen was changed or deleted.
// Finished / pitch-period pages moved to 🗄 Archive (/archive), each still opens with one click. Partner (Silitex staff) menu unchanged: PARTNER_ITEMS.
// To move a page: change its line here. A page listed nowhere is still reachable by its address.
export type NavTab = { href: string; he: string };
export type NavLine = { href: string; he: string; icon: string; tabs?: NavTab[] };
export type NavGroup = { id: string; letter: string; he: string; open: boolean; lines: NavLine[] };

/** 🗄 pages taken off the menu on 12/12/2026 (kept, listed on /archive) */
export const ARCHIVE_PAGES: (NavTab & { icon: string })[] = [
  { href: "/pitch", he: "הצעת הפצה (Pitch)", icon: "🏁" },
  { href: "/team", he: "הצוות ותהליך המכירה", icon: "👥" },
  { href: "/market", he: "מנוע פיתוח שוק", icon: "🧭" },
  { href: "/market/gaps", he: "נספח פערים", icon: "⛔" },
  { href: "/partner/preview", he: "פורטל ישראל — תצוגה מקדימה (שלב 2)", icon: "🇮🇱" },
  { href: "/report", he: "דוח ליצרן", icon: "📄" },
  { href: "/federica", he: "דוח שבועי לפדריקה", icon: "📮" },
  { href: "/expo-ready", he: "חבילות תערוכה (Expo Ready)", icon: "🎪" },
  { href: "/expo", he: "מצב תערוכה (Expo)", icon: "🪪" },
  { href: "/meetings", he: "פגישות אונליין — Silitex", icon: "🎥" },
  { href: "/satisfaction", he: "שביעות רצון והמלצות", icon: "⭐" },
];

export const NAV_HOME: NavLine = { href: "/", he: "היום", icon: "☀️", tabs: [
  { href: "/", he: "לוח בקרה" }, { href: "/today", he: "היום שלי" }, { href: "/agent", he: "סוכן משרד" },
  { href: "/schedule", he: "יומן יומי/שבועי" }, { href: "/brief", he: "תדריך יומי (בוט)" } ] };

export const NAV_GROUPS: NavGroup[] = [
  { id: "a", letter: "A", he: "לקוחות", open: true, lines: [
    { href: "/approve", he: "תור אישור", icon: "✅", tabs: [{ href: "/approve", he: "תור אישור" }, { href: "/potential", he: "פוטנציאל — מי קודם" }, { href: "/roadmap", he: "מפת דרכים — 6 חודשים" }, { href: "/matrix", he: "מפת שוק — פיני ופדריקה" }] },
    { href: "/leads", he: "לקוחות", icon: "🏭", tabs: [{ href: "/leads", he: "לקוחות פוטנציאליים" }, { href: "/hub", he: "Silitex Hub — התכתבויות" }, { href: "/insight", he: "תובנות לקוחות" }] },
    { href: "/leads/prompt", he: "איתור לקוחות חדשים", icon: "🧲", tabs: [{ href: "/leads/prompt", he: "חיפוש לקוחות עם Claude" }, { href: "/radar", he: "מכ״ם פערי תעשייה" }, { href: "/scan", he: "סריקת אתרי לקוחות" }, { href: "/leads/import", he: "ייבוא" }] },
    { href: "/sheet", he: "דף פגישה להדפסה", icon: "🖨️" },
    { href: "/visits", he: "ביקורים ושטח", icon: "🚗", tabs: [{ href: "/visits", he: "תכנון ביקורים" }, { href: "/field", he: "מצב שטח (נייד)" }, { href: "/capture", he: "תיבת שטח (עיבוד במשרד)" }, { href: "/sales-meetings", he: "פגישות ושיחות מכירה" }, { href: "/mobile", he: "אפליקציות נייד" }] },
  ] },
  { id: "b", letter: "B", he: "עסקאות", open: true, lines: [
    { href: "/offer", he: "הצעות מחיר", icon: "📄" },
    { href: "/orders", he: "הזמנות ומשלוחים", icon: "📦", tabs: [{ href: "/orders", he: "הזמנות (דוגמה / מוצר)" }, { href: "/logistics", he: "לוגיסטיקה ומשלוחים" }] },
    { href: "/pricelist", he: "מחירון Silitex", icon: "💶" },
    { href: "/projects", he: "פרויקטים", icon: "📁", tabs: [{ href: "/projects", he: "פרויקטים (RFQ)" }, { href: "/pipeline", he: "צנרת מכירות" }] },
  ] },
  { id: "c", letter: "C", he: "Silitex Desk", open: true, lines: [
    { href: "/mydesk", he: "Desk", icon: "📬", tabs: [{ href: "/mydesk", he: "הצד שלי" }, { href: "/desk", he: "הצד של פדריקה" }, { href: "/partner", he: "תצוגת שותף" }] },
    { href: "/publish", he: "פרסום לאתר", icon: "📤" },
    { href: "/partners", he: "פעילות שותפים", icon: "🤝" },
  ] },
  { id: "d", letter: "D", he: "ידע", open: true, lines: [
    { href: "/ask", he: "שאל את Silitex", icon: "🔎", tabs: [{ href: "/ask", he: "שאל את Silitex" }, { href: "/kb", he: "מאגר ידע (RAG)" }, { href: "/faq", he: "50 שאלות ותשובות" }, { href: "/desk/knowledge", he: "ידע מהאתר של Silitex" }] },
    { href: "/techdocs", he: "מסמכים טכניים (TDS / SDS)", icon: "📎" },
    { href: "/products", he: "קטלוג מוצרים", icon: "🧪" },
    { href: "/offsets", he: "מקבילות", icon: "🌍", tabs: [{ href: "/offsets", he: "מקבילות עולמיות" }, { href: "/sniper", he: "Offset Sniper" }, { href: "/competitors", he: "מתחרים וערוצי הפצה" }] },
    { href: "/formulations", he: "נוסחאות ומקרי בוחן", icon: "🧴" },
    { href: "/nusil", he: "NuSil CareSil — מעבר ל-cyclic-free", icon: "🧬" },
  ] },
  { id: "e", letter: "E", he: "אתר וקידום", open: true, lines: [
    { href: "/studio", he: "פוסטים", icon: "✍️", tabs: [{ href: "/studio", he: "סטודיו פוסטים" }, { href: "/social", he: "תוכנית פרסום" }, { href: "/campaign", he: "קמפיין" }] },
    { href: "/promo", he: "בריאות האתר", icon: "📣", tabs: [{ href: "/promo", he: "קידום אתר וגוגל" }, { href: "/visibility", he: "נראות ב-AI" }] },
    { href: "/he", he: "תצוגת האתר", icon: "🌐" },
  ] },
  { id: "f", letter: "F", he: "מערכת", open: false, lines: [
    { href: "/archive", he: "ארכיון", icon: "🗄", tabs: [{ href: "/archive", he: "ארכיון" }, ...ARCHIVE_PAGES.map(({ href, he }) => ({ href, he }))] },
    { href: "/guardian", he: "שומר — חסימות, מכשירים, שלמות נתונים", icon: "🛡" },
  ] },
];
export const ALL_LINES: NavLine[] = [NAV_HOME, ...NAV_GROUPS.flatMap((g) => g.lines)];

/** what a Silitex partner sees in the side menu (unchanged from before 12/12/2026) */
export const PARTNER_ITEMS: (NavTab & { icon: string })[] = [
  { href: "/desk", he: "Federica Desk — her side", icon: "🇮🇹" },
  { href: "/ask", he: "שאל את Silitex", icon: "🔎" },
  { href: "/products", he: "קטלוג מוצרים", icon: "🧪" },
  { href: "/offsets", he: "מקבילות עולמיות", icon: "🌍" },
  { href: "/formulations", he: "נוסחאות ומקרי בוחן", icon: "🧴" },
  { href: "/faq", he: "50 שאלות ותשובות", icon: "❓" },
];
export const NAV_OPEN_KEY = "silitex-nav-open-v2"; // new groups 12.12.2026 → fresh open / closed memory
export const NAV_MINI_KEY = "silitex-nav-mini"; // ◀ ▶ icon-strip menu (28.10.2026)
