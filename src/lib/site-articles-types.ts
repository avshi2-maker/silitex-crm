// site-articles-types.ts (src/lib/site-articles-types.ts) · created 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 📰 ARTICLE FROM AN ANSWER: types + the same fixed safety check as the FAQ (client-safe).
// One long article per prepared answer, in EN / HE / IT / RU, on its own page www.sapirim.com/<lang>/articles/<slug>. Body = plain text: a line starting with "## " is a section heading, a line starting with "- " is a bullet. No HTML is ever stored or rendered.
import { riskOf, type SiteLang } from "./site-answers-types";
export type ArtText = { title: string; desc: string; body: string };
export type SiteArticle = { id: string; slug: string; status: "draft" | "live"; t: Partial<Record<SiteLang, ArtText>>; prepared_at: string | null; published_at: string | null; updated_at: string | null };
export const ART_ORDER: SiteLang[] = ["en", "he", "it", "ru"];
const EMPTY: ArtText = { title: "", desc: "", body: "" };
export const hasText = (x?: ArtText | null): x is ArtText => !!x && !!x.title.trim() && !!x.body.trim();
/** the text of a language, English when that language was not written */
export const artTextOf = (a: Pick<SiteArticle, "t">, lang: SiteLang): ArtText => (hasText(a.t[lang]) ? (a.t[lang] as ArtText) : a.t.en || EMPTY);
/** what still must not go public in the article (empty = safe to publish) */
export function artRisk(a: Pick<SiteArticle, "t">, names: string[] = []): string[] {
  const all = ART_ORDER.map((l) => { const x = a.t[l]; return x ? [x.title, x.desc, x.body].join("\n") : ""; }).join("\n");
  return riskOf({ a_en: all }, names);
}
/** web address part from the English title: latin letters, digits and dashes only (the same in every language) */
export const slugOf = (title: string) => title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70).replace(/-+$/, "");
export type ArtBlock = { k: "h2" | "p"; text: string } | { k: "ul"; items: string[] };
export function blocksOf(body: string): ArtBlock[] {
  const out: ArtBlock[] = []; let para: string[] = []; let list: string[] = [];
  const flush = () => { if (para.length) { out.push({ k: "p", text: para.join(" ") }); para = []; } if (list.length) { out.push({ k: "ul", items: list }); list = []; } };
  for (const raw of body.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    if (/^#{1,3}\s+/.test(line)) { flush(); out.push({ k: "h2", text: line.replace(/^#{1,3}\s+/, "") }); continue; }
    if (/^[-•*]\s+/.test(line)) { if (para.length) { out.push({ k: "p", text: para.join(" ") }); para = []; } list.push(line.replace(/^[-•*]\s+/, "")); continue; }
    if (list.length) { out.push({ k: "ul", items: list }); list = []; }
    para.push(line);
  }
  flush(); return out;
}
export const plainOf = (body: string) => body.replace(/^#{1,3}\s+/gm, "").replace(/^[-*]\s+/gm, "• ");
export const wordsOf = (body: string) => (body.trim() ? body.trim().split(/\s+/).length : 0);
