// site-answers-types.ts (src/lib/site-answers-types.ts) · updated 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 PublishRow.article (the long article written from this answer) · updated 12.12.2026 09:10 (Asia/Jerusalem) — v1.61.0 hub_draft_id / hub_sent_at (the answer + clip sent to the Sapirim Hub pending list) · 12.12.2026 08:20 — v1.60.0 🎬 video_scene (footage-only scene for the short clip) + video_url (the finished clip, shown above the answer on the site) · 12.12.2026 07:40 — v1.59.0 status "skip" (nothing public in the answer, reason in note) · created 12.12.2026 07:00 (Asia/Jerusalem) — v1.58.0 🌐 PUBLISH TO WEBSITE: types + the fixed safety check (client-safe).
// A Desk answer never goes to www.sapirim.com as it is: a public version is prepared (4 languages), Avshi reads / edits it and presses Publish. riskOf() blocks a text that still holds a price, a project number, a contact detail, a person's name or food.
import type { SiteArticle } from "./site-articles-types";
export const SITE_LANGS = ["en", "he", "it", "ru"] as const;
export type SiteLang = (typeof SITE_LANGS)[number];
export type SiteText = { q_en: string; a_en: string; q_he: string; a_he: string; q_it: string; a_it: string; q_ru: string; a_ru: string };
export type SiteAnswer = SiteText & { id: string; cat: string; status: "draft" | "live" | "skip"; note: string | null; video_scene: string | null; video_url: string | null; hub_draft_id: number | null; hub_sent_at: string | null; by: string; answered_at: string | null; prepared_at: string | null; published_at: string | null; updated_at: string | null };
export type PublishRow = { id: string; q: string; answer: string; cat: string; by: string; answered_at: string | null; site: SiteAnswer | null; article?: SiteArticle | null };
export const TEXT_KEYS: (keyof SiteText)[] = ["q_en", "a_en", "q_he", "a_he", "q_it", "a_it", "q_ru", "a_ru"];
const RULES: [RegExp, string][] = [
  [/[€$₪]|\b(eur|euro|usd|nis|ils)\b/i, "price"],
  [/#\s?SPR|\bSPR-\d|\bQ-SPR|\bORD-[SP]/i, "project / order number"],
  [/[\w.+-]+@[\w-]+\.\w/, "e-mail"],
  [/\+\d{2,3}[\s-]?\d{1,2}[\s-]?\d{3}|\b0\d{1,2}-?\d{7}\b/, "phone"],
  [/federica|eleonora|avshi|פדריקה|אלאונורה|אבשי/i, "person's name"],
  [/\bfood\b|מזון|alimentar|пищев/i, "food"],
];
/** what still must not go public in these texts (empty = safe to publish) */
export function riskOf(t: Partial<SiteText>, names: string[] = []): string[] {
  const all = TEXT_KEYS.map((k) => t[k] || "").join("\n"); const low = all.toLowerCase();
  const out = RULES.filter(([re]) => re.test(all)).map(([, label]) => label);
  for (const n of names) { const s = n.trim().toLowerCase(); if (s.length >= 4 && low.includes(s)) out.push("customer name: " + n.trim()); }
  return Array.from(new Set(out));
}
export const siteTextOf = (s: SiteAnswer, lang: SiteLang) => ({ q: s[("q_" + lang) as keyof SiteText] || s.q_en, a: s[("a_" + lang) as keyof SiteText] || s.a_en });
/** a clip may only be a Cloudinary video of this account type (mp4 / mov / webm) */
export const isClipUrl = (u: string) => /^https:\/\/res\.cloudinary\.com\/[\w-]+\/video\/upload\/[\w./,-]+\.(mp4|mov|webm)$/i.test(u);
export const clipPoster = (u: string) => u.replace("/video/upload/", "/video/upload/so_0,q_auto/").replace(/\.(mp4|mov|webm)$/i, ".jpg");
