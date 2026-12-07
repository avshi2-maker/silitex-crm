// desk-areas.ts (src/lib/desk-areas.ts) · created 07.12.2026 11:45 (Asia/Jerusalem) — v1.34.0 📬 ONE list of the four Federica Desk areas — same number, same English name and same order on Avshi's side (/mydesk tabs) and on Federica's side (/desk tabs). `k` = tab key on /mydesk, `her` = Federica's page.
export type DeskArea = { k: "q" | "a" | "f" | "p"; n: number; icon: string; t: string; her: string; what: string };
export const DESK_AREAS: DeskArea[] = [
  { k: "q", n: 1, icon: "📬", t: "Questions", her: "/desk", what: "Avshi's questions — answer at your own pace" },
  { k: "a", n: 2, icon: "📰", t: "Articles", her: "/desk/articles", what: "Industry articles to review and approve" },
  { k: "f", n: 3, icon: "🎯", t: "Focus map", her: "/desk/focus", what: "Where is Silitex strong? One tick per industry" },
  { k: "p", n: 4, icon: "⭐", t: "Prospects", her: "/desk/prospects", what: "Single customers Avshi wants your view on" },
];
