// page.tsx (src/app/(portal)/[lang]/articles/page.tsx) · updated 15.12.2026 19:45 (Asia/Jerusalem) — v1.86.1 🎬 mark also on Hub articles that carry a video · updated 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 📰 the list now exists in every language: articles written from the Silitex answers (site_articles, 4 languages) + the Hub articles (Hebrew) + the D4/D5/D6 article · created 18.11.2026 14:45 (Asia/Jerusalem) — v1.20.0 📰 PUBLIC PORTAL מאמרים (Hebrew): Hub articles + the D4/D5/D6 2027 article
import type { Metadata } from "next";
import Link from "next/link";
import PortalPage from "@/portal/components/PortalPage";
import { meta } from "@/portal/seo";
import { pt } from "@/portal/i18n";
import type { PLang } from "@/portal/config";
import { listArticles, dmy } from "@/portal/hubArticles";
import { liveArticles } from "@/lib/site-articles";
import { artTextOf } from "@/lib/site-articles-types";

export const revalidate = 300;
const H: Record<PLang, string> = { he: "מאמרים", en: "Articles", it: "Articoli", ru: "Статьи" };
const D: Record<PLang, string> = { he: "מאמרים מקצועיים על סיליקונים לתעשייה, אמולסיות, נוגדי קצף ופתרונות ייצור — ספירים.", en: "Technical articles on industrial silicones, emulsions, antifoams and production solutions — Sapirim, distributor of Silitex S.r.l. in Israel.", it: "Articoli tecnici su siliconi industriali, emulsioni, antischiuma e soluzioni di produzione — Sapirim, distributore di Silitex S.r.l. in Israele.", ru: "Технические статьи о промышленных силиконах, эмульсиях, пеногасителях и производственных решениях — Sapirim, дистрибьютор Silitex S.r.l. в Израиле." };
const D5: Record<PLang, { t: string; d: string }> = { he: { t: "D4 / D5 / D6 — הרגולציה החדשה של 2027", d: "מה משתנה בסילוקסנים הציקליים ואיך להיערך." }, en: { t: "D4 / D5 / D6 — the new 2027 regulation", d: "What changes for cyclic siloxanes and how to prepare." }, it: { t: "D4 / D5 / D6 — il nuovo regolamento 2027", d: "Cosa cambia per i silossani ciclici e come prepararsi." }, ru: { t: "D4 / D5 / D6 — новое регулирование 2027", d: "Что меняется для циклических силоксанов и как подготовиться." } };
const card = "border rounded-xl p-4 bg-white/70";
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/articles", H[lang], D[lang]); }
export default async function Articles({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const b = "/" + lang;
  const [site, hub] = await Promise.all([liveArticles(), lang === "he" ? listArticles() : Promise.resolve([])]);
  return (
    <PortalPage lang={lang} path="/articles" crumbs={[{ name: pt(lang, "home"), url: b }, { name: H[lang], url: b + "/articles" }]}>
      <h1 className="text-3xl font-bold">{H[lang]}</h1>
      <ul className="space-y-3">
        {site.map((a) => { const x = artTextOf(a, lang); return <li key={a.id} className={card}><Link href={`${b}/articles/${a.slug}`} className="block"><h2 className="text-xl font-bold hover:underline">{a.clip ? "🎬 " : ""}{x.title}</h2>{x.desc && <p className="text-slate-700 mt-1">{x.desc}</p>}{a.published_at && <span className="text-xs text-slate-500" dir="ltr">{dmy(a.published_at)}</span>}</Link></li>; })}
        {hub.map((a) => <li key={a.slug} className={card}><Link href={`/he/articles/${a.slug}`} className="block"><h2 className="text-xl font-bold hover:underline">{a.video ? "🎬 " : ""}{a.title}</h2>{a.description && <p className="text-slate-700 mt-1">{a.description}</p>}<span className="text-xs text-slate-500">{dmy(a.published_at)}</span></Link></li>)}
        <li className={card}><Link href={`${b}/articles/d4-d5-d6-2027`} className="block"><h2 className="text-xl font-bold hover:underline">{D5[lang].t}</h2><p className="text-slate-700 mt-1">{D5[lang].d}</p></Link></li>
      </ul>
    </PortalPage>
  );
}
