// route.ts (src/app/api/portal/sitemap/route.ts) · updated 13.12.2026 14:40 (Asia/Jerusalem) — v1.67.0 + the Technical documents page (4 languages) · updated 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 + the articles list in every language + every article written from a Silitex answer (4 languages, hreflang) · updated 18.11.2026 14:45 (Asia/Jerusalem) — v1.20.0 + 📰 Hub articles (he) · 21.10.2026 10:55 — + competitor-code pages + articles · 18.10.2026 18:20 — sitemap.xml for the PUBLIC PORTAL: every page in he/en/ru with hreflang alternates (Google + Bing → ChatGPT search)
import { PORTAL_URL, PORTAL_LANGS } from "@/portal/config";
import { allPortalPaths } from "@/portal/codes";
import { listArticles } from "@/portal/hubArticles";
import { liveArticles } from "@/lib/site-articles";
export const revalidate = 300;
export async function GET() {
  const day = new Date().toISOString().slice(0, 10);
  const urls = allPortalPaths().flatMap((path) => PORTAL_LANGS.map((l) => "<url><loc>" + PORTAL_URL + "/" + l + path + "</loc><lastmod>" + day + "</lastmod>" + PORTAL_LANGS.map((a) => '<xhtml:link rel="alternate" hreflang="' + a + '" href="' + PORTAL_URL + "/" + a + path + '"/>').join("") + "</url>"));
  const alt = (path: string) => PORTAL_LANGS.map((a) => '<xhtml:link rel="alternate" hreflang="' + a + '" href="' + PORTAL_URL + "/" + a + path + '"/>').join("");
  urls.push(...PORTAL_LANGS.map((l) => "<url><loc>" + PORTAL_URL + "/" + l + "/articles</loc><lastmod>" + day + "</lastmod>" + alt("/articles") + "</url>"));
  urls.push(...PORTAL_LANGS.map((l) => "<url><loc>" + PORTAL_URL + "/" + l + "/documents</loc><lastmod>" + day + "</lastmod>" + alt("/documents") + "</url>"));
  const arts = await listArticles();
  urls.push(...arts.map((x) => "<url><loc>" + PORTAL_URL + "/he/articles/" + encodeURI(x.slug) + "</loc><lastmod>" + x.updated_at.slice(0, 10) + "</lastmod></url>"));
  for (const a of await liveArticles()) { const path = "/articles/" + a.slug; urls.push(...PORTAL_LANGS.map((l) => "<url><loc>" + PORTAL_URL + "/" + l + path + "</loc><lastmod>" + (a.updated_at || a.published_at || day).slice(0, 10) + "</lastmod>" + alt(path) + "</url>")); }
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls.join("\n") + "\n</urlset>";
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
