// page.tsx (src/app/(portal)/[lang]/page.tsx) · updated 08.12.2026 12:10 (Asia/Jerusalem) — v1.39.1 light-green page, alternate bands lighter · 08.12.2026 12:00 — v1.39.0 + foam-control band (3 pictures + silent clip) · 08.12.2026 11:40 — v1.38.0 NEW LOOK home: navy first screen (headline · commitment text · two buttons · silent hair clip), numbers strip, one finder box (search + AI), 14 industry photo tiles, technologies, manufacturer band (ISO), packs, regulation · 06.12.2026 12:35 (Asia/Jerusalem) — v1.29.1 meta description carries the supply pitch · 06.12.2026 11:40 (Asia/Jerusalem) — v1.28.0 📦 supply pitch box under the first screen; industries: cosmetics first, rest A–Z · 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 contact buttons in the first screen (WhatsApp · call · form) · 20.10.2026 18:40 (Asia/Jerusalem) — finder: free-text example chip · 18:30 — free match report banner · 18.10.2026 18:05 — PUBLIC PORTAL home: who we are, competitor-code finder, industries grid, regulation teaser, latest FAQ.
import Link from "next/link";
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import CodeFinder from "@/portal/components/CodeFinder";
import IndustryTiles from "@/portal/components/IndustryTiles";
import SupplyPitch from "@/portal/components/SupplyPitch";
import FoamDemo from "@/portal/components/FoamDemo";
import { MT } from "@/portal/match";
import { pt } from "@/portal/i18n";
import { meta } from "@/portal/seo";
import { P_INDUSTRIES, P_FAMILIES, P_PRODUCTS } from "@/portal/data";
import { PITCH } from "@/portal/pitch";
import { ht, MAKER_CERTS } from "@/portal/home";
import { SX_TECH, SXL, tx } from "@/portal/silitexSite";
import type { PLang } from "@/portal/config";
const NEED_EX: Record<string, string> = { he: "קרם הגנה לשמש", en: "sunscreen cream", ru: "солнцезащитный крем", it: "crema solare" };
const noIcon = (s: string) => s.replace(/^[^A-Za-z\u0590-\u05FF\u0400-\u04FF]+/, "");
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "", pt(lang, "brand"), pt(lang, "tagline") + " " + PITCH[lang].title + "."); }
export default async function Home({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const t = (k: string) => pt(lang, k); const h = (k: string) => ht(lang, k); const b = "/" + lang;
  const wrap = "max-w-7xl mx-auto px-4"; const h2 = "text-[28px] font-bold";
  const video = '<video src="/assets/portal/hero-hair.mp4" poster="/assets/portal/hero-hair.jpg" autoplay muted loop playsinline preload="metadata" aria-label="' + h("video").replace(/"/g, "") + '" style="display:block;width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:12px;background:#17406B"></video>';
  const stats: [string | number, string][] = [[35, h("years")], [P_PRODUCTS.length, t("products")], [P_FAMILIES.length, t("alternatives")], [P_INDUSTRIES.length, t("industries")]];
  const arrow = lang === "he" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6";
  return (
    <PortalPage lang={lang} path="" wide>
      <section className="bg-ink-900 text-white">
        <div className={wrap + " py-14 md:py-[72px] flex flex-wrap items-center gap-12"}>
          <div className="flex-[1_1_480px] min-w-0 flex flex-col gap-5">
            <div className="text-[15px] font-bold tracking-wide text-amber-300">{h("eyebrow")}</div>
            <h1 className="text-[32px] md:text-[40px] font-bold">{h("h1")}</h1>
            <p className="text-[19px] font-semibold max-w-[620px]">{h("lead")}</p>
            <p className="text-slate-200 max-w-[620px]">{h("body")}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={b + "/match"} className="min-h-[52px] px-7 inline-flex items-center rounded-md bg-white text-ink-900 font-bold text-lg hover:bg-slate-100">{noIcon(MT.nav[lang])}</Link>
              <a href="#finder" className="min-h-[52px] px-7 inline-flex items-center rounded-md border-2 border-white text-white font-bold text-lg hover:bg-white/10">{h("cta2")}</a>
            </div>
          </div>
          <div className="flex-[0_1_340px] min-w-[240px] mx-auto" dangerouslySetInnerHTML={{ __html: video }} />
        </div>
      </section>
      <section className="border-b border-slate-200">
        <div className={wrap + " py-7 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"}>{stats.map(([n, label]) => <div key={label}><div className="text-[40px] leading-tight font-bold text-brand-500">{n}</div><div className="text-slate-600">{label}</div></div>)}</div>
      </section>
      <section className="bg-white/60">
        <div className={wrap + " py-14"}><CodeFinder lang={lang} title={t("finder")} hint={t("finderHint")} none={t("finderNone")} note={h("aiNote")} examples={["DOWSIL 1520", "Dow Corning 556", "SILFOAM SE 47", "BELSIL", "TEGO Antifoam", NEED_EX[lang]]} /></div>
      </section>
      <section id="industries" className="scroll-mt-4">
        <div className={wrap + " py-16 space-y-6"}>
          <div><h2 className={h2}><Link href={b + "/industries"} className="hover:underline">{t("industries")}</Link></h2><p className="mt-1 text-slate-600">{h("indLead")}</p></div>
          <IndustryTiles lang={lang} />
          <div className="pt-4"><h2 className={h2}><Link href={b + "/technologies"} className="hover:underline">{SXL.tech[lang]}</Link></h2><p className="mt-1 text-slate-600">{h("techLead")}</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">{SX_TECH.map((x) => <Link key={x.key} href={b + "/technologies"} className="min-h-[56px] px-4 flex items-center justify-between gap-3 border border-slate-300 rounded-md font-bold bg-white hover:border-brand-500"><span>{tx(x.title, lang)}</span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" className="shrink-0 stroke-brand-500"><path d={arrow} /></svg></Link>)}</div>
        </div>
      </section>
      <FoamDemo lang={lang} clip />
      <section className="border-t border-slate-200">
        <div className={wrap + " py-14 space-y-5"}>
          <div><h2 className={h2}>{h("maker")}</h2><p className="mt-1 text-slate-600 max-w-3xl">{h("makerLead")}</p></div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">{MAKER_CERTS.map((c) => <div key={c.code} className="border border-slate-300 rounded-lg p-4"><div className="text-lg font-bold text-brand-500" dir="ltr">{c.code}</div><div className="text-slate-600">{c.what[lang]}</div></div>)}</div>
        </div>
      </section>
      <section className="bg-white/60"><div className={wrap + " py-14"}><SupplyPitch lang={lang} /></div></section>
      <section>
        <div className={wrap + " py-14 flex flex-wrap items-center justify-between gap-6"}>
          <div className="flex-[999_1_520px] min-w-0"><h2 className="text-[26px] font-bold">{t("regulation")}</h2><p className="mt-1 text-slate-600">{t("regIntro")}</p></div>
          <Link href={b + "/regulation"} className="min-h-[48px] px-6 inline-flex items-center rounded-md border-2 border-ink-900 font-bold hover:bg-slate-50">{h("guide")}</Link>
        </div>
      </section>
    </PortalPage>
  );
}
