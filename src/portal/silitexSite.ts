// silitexSite.ts (src/portal/silitexSite.ts) · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.70.0 Italian and Russian pages show the Silitex range and the technologies in their own language (data/silitex_site_i18n.json, keyed by the English text; a text without a translation falls back to English) · created 06.12.2026 12:20 (Asia/Jerusalem) — v1.29.0 typed access to data/silitex_site.json (parsed 06/12/2026 from www.silitex.it — Applications + Technologies, food left out). appsFor(industry) → the Silitex application blocks shown on our industry landing pages.
import site from "@/data/silitex_site.json";
import i18n from "@/data/silitex_site_i18n.json";
import type { PLang } from "./config";
type T2 = { en: string; he: string };
export type SxFamily = { name: T2; fn: T2; products: { name: string; url: string }[] };
export type SxApp = { key: string; ind: string; title: T2; url: string; summary: T2; families: SxFamily[] };
export type SxTech = { key: string; title: T2; url: string; summary: T2 };
const S = site as unknown as { applications: SxApp[]; technologies: SxTech[]; parsed: string };
export const SX_APPS = S.applications; export const SX_TECH = S.technologies;
export const appsFor = (ind: string) => SX_APPS.filter((a) => a.ind === ind);
const TR = i18n as Record<string, { it?: string; ru?: string }>;
/** the text in the page language: Hebrew and English from the data file, Italian and Russian from the translation file */
export const tx = (t: T2, lang: PLang) => (lang === "he" ? t.he : lang === "en" ? t.en : TR[t.en]?.[lang] || t.en);
export const SXL: Record<"range" | "source" | "tech" | "techIntro" | "more", Record<PLang, string>> = {
  range: { he: "המגוון של Silitex", en: "The Silitex range", ru: "Ассортимент Silitex", it: "La gamma Silitex" },
  source: { he: "מקור: אתר Silitex", en: "Source: Silitex website", ru: "Источник: сайт Silitex", it: "Fonte: sito Silitex" },
  tech: { he: "טכנולוגיות", en: "Technologies", ru: "Технологии", it: "Tecnologie" },
  techIntro: { he: "הטכנולוגיות שמאחורי מוצרי Silitex — קומפאונדים ואמולסיות על בסיס מים, מפותחים ומיוצרים באיטליה.", en: "The technologies behind Silitex products — compounds and water-based emulsions, developed and made in Italy.", ru: "Технологии продуктов Silitex — компаунды и водные эмульсии, разработанные и произведённые в Италии.", it: "Le tecnologie dei prodotti Silitex — compound ed emulsioni a base acqua, sviluppati e prodotti in Italia." },
  more: { he: "לעמוד באתר Silitex ↗", en: "Silitex page ↗", ru: "Страница Silitex ↗", it: "Pagina Silitex ↗" },
};
