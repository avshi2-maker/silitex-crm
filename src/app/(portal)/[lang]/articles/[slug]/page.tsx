// page.tsx (src/app/(portal)/[lang]/articles/[slug]/page.tsx) · updated 15.12.2026 18:10 (Asia/Jerusalem) — v1.85.0 🎬 a Hub article with a video on top: full-width player + VideoObject schema · updated 13.12.2026 08:25 (Asia/Jerusalem) — v1.63.2 FIX 404: every article address (also the Hub articles, since v1.20.0) answered 404 — the empty generateStaticParams together with the language layout's dynamicParams = false blocked all addresses. Removed: the page is now rendered per request (proved in a separate test app) · updated 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 📰 an article written from a Silitex answer (site_articles) in he / en / it / ru: clip on top, body, links to the FAQ + products, contact buttons; hreflang for the 4 languages; Article + VideoObject JSON-LD. Hub articles (Hebrew) keep working as before · created 18.11.2026 14:45 (Asia/Jerusalem) — v1.20.0 📰 one Hub article on the PUBLIC PORTAL: H1 + body + Article (+ FAQPage) JSON-LD
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortalPage from "@/portal/components/PortalPage";
import JsonLd from "@/portal/components/JsonLd";
import ArticleBody from "@/portal/components/ArticleBody";
import ContactButtons from "@/portal/components/ContactButtons";
import { meta, videoLd } from "@/portal/seo";
import { pt } from "@/portal/i18n";
import { PORTAL_URL, isPLang, type PLang } from "@/portal/config";
import { getArticle, dmy } from "@/portal/hubArticles";
import { liveArticles } from "@/lib/site-articles";
import { artTextOf, plainOf } from "@/lib/site-articles-types";
import { clipPoster } from "@/lib/site-answers-types";

type P = { params: Promise<{ lang: PLang; slug: string }> };
export const revalidate = 300;
export const dynamicParams = true;
const ALL: Record<PLang, string> = { he: "כל המאמרים", en: "All articles", it: "Tutti gli articoli", ru: "Все статьи" };
const ARTS: Record<PLang, string> = { he: "מאמרים", en: "Articles", it: "Articoli", ru: "Статьи" };
const SRC: Record<PLang, string> = { he: "מבוסס על תשובת הצוות הטכני של Silitex S.r.l. (איטליה)", en: "Based on an answer of the Silitex S.r.l. technical team (Italy)", it: "Basato su una risposta del team tecnico di Silitex S.r.l. (Italia)", ru: "На основе ответа технической команды Silitex S.r.l. (Италия)" };
const MORE: Record<PLang, { faq: string; products: string }> = { he: { faq: "עוד תשובות מהצוות הטכני של Silitex", products: "קטלוג המוצרים" }, en: { faq: "More answers from the Silitex technical team", products: "Product catalogue" }, it: { faq: "Altre risposte del team tecnico Silitex", products: "Catalogo prodotti" }, ru: { faq: "Другие ответы технической команды Silitex", products: "Каталог продуктов" } };
const siteArt = async (slug: string) => (await liveArticles()).find((a) => a.slug === slug) || null;
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = isPLang(lang) ? await siteArt(slug) : null;
  if (s) {
    const x = artTextOf(s, lang); const m = meta(lang, "/articles/" + s.slug, x.title, x.desc || x.title);
    return { ...m, openGraph: { ...m.openGraph, type: "article", ...(s.clip ? { images: [clipPoster(s.clip)], videos: [s.clip] } : {}) } };
  }
  const a = await getArticle(slug);
  if (!a) return { title: "מאמר לא נמצא" };
  const url = `${PORTAL_URL}/he/articles/${a.slug}`;
  return { title: `${a.title} · ספירים`, description: a.description || undefined, alternates: { canonical: url }, openGraph: { type: "article", title: a.title, description: a.description || undefined, url, siteName: "Sapirim", locale: "he_IL" } };
}
const PROSE = "text-slate-800 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-8 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-5 [&_p]:mt-3 [&_ul]:list-disc [&_ul]:ps-6 [&_ul]:mt-3 [&_ol]:list-decimal [&_ol]:ps-6 [&_li]:mt-1 [&_a]:underline [&_blockquote]:border-s-4 [&_blockquote]:ps-4 [&_blockquote]:my-4 [&_table]:my-4 [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2 [&_img]:my-4 [&_img]:rounded-xl [&_figure]:my-5 [&_video]:w-full [&_video]:max-w-3xl [&_video]:rounded-xl [&_video]:bg-black";
export default async function Article({ params }: P) {
  const { lang, slug } = await params; if (!isPLang(lang)) notFound();
  const b = "/" + lang;
  const s = await siteArt(slug);
  if (s) {
    const x = artTextOf(s, lang); const path = b + "/articles/" + s.slug; const url = PORTAL_URL + path; const org = { "@type": "Organization", name: "Sapirim", url: PORTAL_URL };
    const video = s.clip ? videoLd({ name: x.title, description: x.desc || x.title, clip: s.clip, date: s.published_at, lang, page: path }) : null;
    const ld: object[] = [{ "@context": "https://schema.org", "@type": "Article", headline: x.title, description: x.desc || undefined, articleBody: plainOf(x.body), inLanguage: lang, datePublished: s.published_at || undefined, dateModified: s.updated_at || s.published_at || undefined, mainEntityOfPage: url, url, author: org, publisher: org, about: [{ "@type": "Organization", name: "Silitex S.r.l.", url: "https://www.silitex.it" }], ...(s.clip ? { image: clipPoster(s.clip) } : {}) }];
    if (video) ld.push(video);
    return (
      <PortalPage lang={lang} path={"/articles/" + s.slug} crumbs={[{ name: pt(lang, "home"), url: b }, { name: ARTS[lang], url: b + "/articles" }, { name: x.title, url: path }]}>
        <JsonLd data={ld} />
        <Link href={b + "/articles"} className="text-sm underline">← {ALL[lang]}</Link>
        <h1 className="text-3xl font-bold">{x.title}</h1>
        <div className="text-xs text-slate-500">{SRC[lang]}{s.published_at ? <span dir="ltr"> · {dmy(s.published_at)}</span> : null}</div>
        {s.clip && <video src={s.clip} poster={clipPoster(s.clip)} controls muted playsInline preload="none" aria-label={x.title} className="w-full max-w-2xl rounded-xl bg-black" />}
        <ArticleBody body={x.body} />
        <div className="flex flex-wrap gap-4 text-sm pt-2"><Link href={b + "/faq"} className="underline font-semibold">{MORE[lang].faq} →</Link><Link href={b + "/products"} className="underline font-semibold">{MORE[lang].products} →</Link></div>
        <ContactButtons lang={lang} place="article" mail />
      </PortalPage>
    );
  }
  if (lang !== "he") notFound();
  const a = await getArticle(slug); if (!a) notFound();
  const url = `${PORTAL_URL}/he/articles/${a.slug}`;
  const ld: object[] = [{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description || undefined, inLanguage: "he", datePublished: a.published_at, dateModified: a.updated_at, mainEntityOfPage: url, author: { "@type": "Person", name: "אבשלום ספיר" }, publisher: { "@type": "Organization", name: "Sapirim", url: PORTAL_URL } }];
  const vid = a.body_html.match(/<video[^>]*\ssrc="(https:\/\/res\.cloudinary\.com\/[^"]+)"(?:[^>]*\sposter="([^"]+)")?/i); // 🎬 a video the Hub put on top of the page → Google video result
  if (vid) ld.push({ "@context": "https://schema.org", "@type": "VideoObject", name: a.title, description: a.description || a.title, contentUrl: vid[1], thumbnailUrl: vid[2] || vid[1].replace(/\.(mp4|mov|webm)$/i, ".jpg"), uploadDate: a.updated_at, inLanguage: "he" });
  if (a.faq?.length) ld.push({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "he", mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  return (
    <PortalPage lang={lang} path={`/articles/${a.slug}`} crumbs={[{ name: "בית", url: "/he" }, { name: "מאמרים", url: "/he/articles" }, { name: a.title, url: `/he/articles/${a.slug}` }]}>
      <JsonLd data={ld} />
      <Link href="/he/articles" className="text-sm underline">← כל המאמרים</Link>
      <h1 className="text-3xl font-bold">{a.title}</h1>
      <div className="text-xs text-slate-500">{dmy(a.published_at)}</div>
      <div className={PROSE} dangerouslySetInnerHTML={{ __html: a.body_html }} />
    </PortalPage>
  );
}
