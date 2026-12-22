// route.ts (src/app/api/portal/sitemap/route.ts) · updated 22.12.2026 08:18 (Asia/Jerusalem) — v1.92.3 a corrected product text carries its day · updated 22.12.2026 07:20 (Asia/Jerusalem) — v1.90.0 a product page with sheet data carries the day that data changed · updated 15.12.2026 13:10 (Asia/Jerusalem) — v1.82.0 REAL <lastmod>: the day the content changed (a product page = the day its newest sheet was published), no longer "today" on every page · updated 13.12.2026 14:40 (Asia/Jerusalem) — v1.67.0 + the Technical documents page (4 languages) · updated 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 + the articles list in every language + every article written from a Silitex answer (4 languages, hreflang) · updated 18.11.2026 14:45 (Asia/Jerusalem) — v1.20.0 + 📰 Hub articles (he) · 21.10.2026 10:55 — + competitor-code pages + articles · 18.10.2026 18:20 — sitemap.xml for the PUBLIC PORTAL: every page in he/en/ru with hreflang alternates (Google + Bing → ChatGPT search)
import { PORTAL_URL, PORTAL_LANGS } from "@/portal/config";
import { allPortalPaths } from "@/portal/codes";
import { listArticles } from "@/portal/hubArticles";
import { liveArticles } from "@/lib/site-articles";
import { publicDocs } from "@/lib/desk-docs";
import { TECH_FACTS } from "@/portal/tech-facts";
import { productSlugFor } from "@/portal/data";
import { FACT_DAY } from "@/portal/tech-table";
import { TEXT_DAY } from "@/portal/public-text";
/** the day the portal's fixed content (catalogue, texts, page layout) last changed — bump it with every such change. Pages with their own date (a product with newly published sheets, an article) use the later of the two. A real <lastmod> is what tells Google / the Hub re-index agent which pages to read again. */
const CONTENT_DAY = "2026-12-15";
export const revalidate = 300;
export async function GET() {
  const day = CONTENT_DAY; const later = (a: string, b: string) => (a > b ? a : b);
  const docDay = new Map<string, string>(); let lastDoc = "";
  for (const d of await publicDocs().catch(() => [])) { const at = String(d.published_at || "").slice(0, 10); if (!at) continue; lastDoc = later(lastDoc, at); if (d.slug) docDay.set(d.slug, later(docDay.get(d.slug) || "", at)); }
  for (const f of TECH_FACTS) { const s = productSlugFor(f.product); if (s) docDay.set(s, later(docDay.get(s) || "", f.day)); }
  for (const [s, d] of Object.entries(TEXT_DAY)) docDay.set(s, later(docDay.get(s) || "", d));
  const dayOf = (path: string) => (path === "/tech-data" ? later(day, FACT_DAY) : path === "/products" ? later(later(day, lastDoc), FACT_DAY) : path.startsWith("/products/") ? later(day, docDay.get(path.slice(10)) || "") : day);
  const urls = allPortalPaths().flatMap((path) => PORTAL_LANGS.map((l) => "<url><loc>" + PORTAL_URL + "/" + l + path + "</loc><lastmod>" + dayOf(path) + "</lastmod>" + PORTAL_LANGS.map((a) => '<xhtml:link rel="alternate" hreflang="' + a + '" href="' + PORTAL_URL + "/" + a + path + '"/>').join("") + "</url>"));
  const alt = (path: string) => PORTAL_LANGS.map((a) => '<xhtml:link rel="alternate" hreflang="' + a + '" href="' + PORTAL_URL + "/" + a + path + '"/>').join("");
  urls.push(...PORTAL_LANGS.map((l) => "<url><loc>" + PORTAL_URL + "/" + l + "/articles</loc><lastmod>" + day + "</lastmod>" + alt("/articles") + "</url>"));
  urls.push(...PORTAL_LANGS.map((l) => "<url><loc>" + PORTAL_URL + "/" + l + "/documents</loc><lastmod>" + later(day, lastDoc) + "</lastmod>" + alt("/documents") + "</url>"));
  const arts = await listArticles();
  urls.push(...arts.map((x) => "<url><loc>" + PORTAL_URL + "/he/articles/" + encodeURI(x.slug) + "</loc><lastmod>" + x.updated_at.slice(0, 10) + "</lastmod></url>"));
  for (const a of await liveArticles()) { const path = "/articles/" + a.slug; urls.push(...PORTAL_LANGS.map((l) => "<url><loc>" + PORTAL_URL + "/" + l + path + "</loc><lastmod>" + (a.updated_at || a.published_at || day).slice(0, 10) + "</lastmod>" + alt(path) + "</url>")); }
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls.join("\n") + "\n</urlset>";
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
