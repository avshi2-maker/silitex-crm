// PortalPage.tsx (src/portal/components/PortalPage.tsx) · updated 25.12.2026 18:15 (Asia/Jerusalem) — v1.96.0 🌍 supply line under the contact buttons + phone per language · updated 22.12.2026 08:35 (Asia/Jerusalem) — v1.92.0 top menu: + Technical data (next to Products); header uses the full screen width so the menu stays on one line · updated 15.12.2026 19:30 (Asia/Jerusalem) — v1.86.0 top menu: + Articles tab (menu a touch tighter so it still fits one line) · updated 15.12.2026 16:35 (Asia/Jerusalem) — v1.84.0 header: the Sapirim logo + the Silitex logo (files from the sapirim-brand skill, /assets/brand) instead of the typed name · updated 13.12.2026 14:40 (Asia/Jerusalem) — v1.67.0 footer: Technical documents (TDS / SDS downloads) · updated 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 footer: the Articles list link in every language · updated 08.12.2026 17:55 (Asia/Jerusalem) — v1.47.1 footer: firewall mark (shield + "protected") next to the version · updated 08.12.2026 13:10 (Asia/Jerusalem) — v1.43.0 menu a little tighter so it stays on one line · 08.12.2026 12:50 — v1.42.0 menu: Presentations · 08.12.2026 12:35 — v1.41.0 digital clock + date back, in the slim top bar · 08.12.2026 12:10 — v1.39.1 page background light green instead of white (navy / black bands unchanged); footer Facebook link = silicones page · 08.12.2026 11:55 — v1.38.1 version line kept clear of the floating buttons · 08.12.2026 11:35 — v1.38.0 NEW LOOK (navy + blue on white, Heebo): slim top bar (phone · mail · languages), white header with one "talk to us" button, clock + version out of the header (version = small line in the footer), contact band on every page, navy footer WITHOUT street address and dealer number (Avshi 08/12/2026); `wide` = full-width sections (home page) · 06.12.2026 12:20 (Asia/Jerusalem) — v1.29.0 footer link: technologies · 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 contact buttons counted (ContactButtons) + always-visible ContactBar (phone bottom bar / desktop corner) + call button · 18.11.2026 14:45 (Asia/Jerusalem) — v1.20.0 📰 מאמרים footer link (he) · 16.11.2026 09:50 — footer: legal business identity (ספיר אבשלום · עוסק מורשה 052866969) for Meta business verification · 21.10.2026 10:55 — footer links: competitor codes + D4/D5/D6 2027 article · 10:15 — page background pictures (drops / lab / industry / molecules / workshop) fading into the gold page colour · 20.10.2026 19:05 — no sideways scroll (hover card hidden with display:none + overflow clip) — header brand no longer cut · 18:20 — regulation menu item opens a hover/focus preview of the 2027 announcement; commit id next to the version · 18:30 — free match report button in the CTA box · 18:15 — NEW badge on regulation + 2027 announcement pop-up · 18:05 — header re-laid: brand right + bigger, menu centred with wider spacing, clock / version / language on the left · 17:55 — + IT language, version stamp, "back to home" button on every page · 17:40 — light-gold background, live clock + date in header, flooring moved into Sapirim Group (bigger gold link), LinkedIn in footer · 16:30 — + complementary (silicone-free) + flooring nav · 13:50 — + "Sapirim Group" nav item (activities + AI portfolio) · 18.10.2026 18:00 — PUBLIC PORTAL page frame (server): header with nav + language switch (same page in he/en/ru), breadcrumbs, content, contact call-to-action, footer, Organization JSON-LD.
import Link from "next/link";
import type { ReactNode } from "react";
import { PORTAL_LANGS, CONTACT, type PLang } from "../config";
import { pt } from "../i18n";
import { orgLd, crumbsLd } from "../seo";
import { gt } from "../group";
import { st } from "../scope";
import JsonLd from "./JsonLd";
import RegPopup from "./RegPopup";
import PortalClock from "./PortalClock";
import ContactButtons from "./ContactButtons";
import ContactBar from "./ContactBar";
import { POP } from "../reg2027";
import { MT } from "../match";
import { SXL } from "../silitexSite";
import { ht } from "../home";
import { PR } from "../presentations";
import { TT } from "../tech-table";
import { phoneFor, SUPPLY, telLink, mailLink } from "../contact";
import { APP_VERSION } from "@/config/app";
const BACK: Record<PLang, string> = {"he": "← חזרה לדף הבית", "en": "← Back to home", "ru": "← На главную", "it": "← Torna alla home"};
const COMMIT = process.env.NEXT_PUBLIC_COMMIT || "local";
const SHIELD: Record<string, string> = { he: "מוגן", en: "Protected", ru: "Защищено", it: "Protetto" };
const noIcon = (s: string) => s.replace(/^[^A-Za-z\u0590-\u05FF\u0400-\u04FF]+/, "");
function RegNav({ lang, href, label }: { lang: PLang; href: string; label: string }) {
  const card = "hidden group-hover:block group-focus-within:block absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50 w-[22rem] max-w-[90vw]";
  return (
    <span className="relative group">
      <Link href={href} className="hover:underline">{label}<sup className="ms-1 rounded bg-brand-500 text-white text-[10px] font-bold px-1.5 py-0.5">{POP.badge[lang]}</sup></Link>
      <span className={card} role="tooltip">
        <span className="block rounded-lg bg-white text-slate-900 shadow-2xl border border-slate-300 p-4 space-y-2 text-start font-normal">
          <span className="block text-xs font-bold text-brand-600">{POP.badge[lang]} · D4 / D5 / D6 · 06/06/2027</span>
          <span className="block font-bold text-base leading-snug">{POP.title[lang]}</span>
          <span className="block text-[13px] leading-relaxed text-slate-700">{POP.text[lang]}</span>
          <Link href={href + "#checker"} className="block text-center rounded-md bg-brand-500 text-white font-bold text-sm py-2 hover:bg-brand-600">{POP.cta[lang]}</Link>
        </span>
      </span>
    </span>
  );
}
const FL: Record<string, Record<PLang, string>> = { codes: { he: "חלופות לפי קוד מוצר של מתחרים", en: "Alternatives by competitor code", ru: "Аналоги по кодам конкурентов", it: "Alternative per codice concorrente" }, art: { he: "D4 / D5 / D6: מה משתנה ב-2026–2027", en: "D4 / D5 / D6: what changes in 2026–2027", ru: "D4 / D5 / D6: что меняется в 2026–2027", it: "D4 / D5 / D6: cosa cambia nel 2026–2027" } };
const LN: Record<PLang, string> = { he: "עב", en: "EN", ru: "RU", it: "IT" };
export default function PortalPage({ lang, path, crumbs, wide, children }: { lang: PLang; path: string; crumbs?: { name: string; url: string }[]; wide?: boolean; children: ReactNode }) {
  const t = (k: string) => pt(lang, k); const base = "/" + lang;
  const nav: [string, string][] = [["/industries", "industries"], ["/products", "products"], ["/alternatives", "alternatives"], ["/regulation", "regulation"], ["/faq", "faq"]];
  const fl = "hover:underline";
  return (
    <div className="min-h-screen overflow-x-clip" style={{ background: "#EDF6EE" }}>
      <JsonLd data={crumbs?.length ? [orgLd(), crumbsLd(crumbs)] : orgLd()} />
      <div className="text-white text-sm" style={{ background: "#415364" }}>
        <div className="max-w-[1720px] mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
          <div className="flex flex-wrap gap-x-5"><a href={telLink} dir="ltr" className="hover:underline">{phoneFor(lang)}</a><a href={mailLink} dir="ltr" className="hover:underline">{CONTACT.email}</a></div>
          <PortalClock />
          <div className="flex gap-1" aria-label={t("lang")}>{PORTAL_LANGS.map((l) => <Link key={l} href={"/" + l + path} hrefLang={l} className={"px-2 py-0.5 rounded " + (l === lang ? "bg-white text-ink-900 font-bold" : "hover:underline")}>{LN[l]}</Link>)}</div>
        </div>
      </div>
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-[1720px] mx-auto px-4 py-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href={base} className="flex items-center gap-2 shrink-0" dir="ltr" title={t("brand")}><img src="/assets/brand/sapirim-logo.png" alt={"Sapirim — " + (t("brand").split("—")[1]?.trim() || "")} width={422} height={106} className="h-9 w-auto" /><span aria-hidden className="h-8 w-px bg-slate-300" /><img src="/assets/brand/silitex-logo.png" alt="Silitex" width={326} height={62} className="h-5 w-auto" /></Link>
          <nav aria-label={t("home")} className="flex flex-wrap items-center gap-x-[9px] min-[1360px]:gap-x-[13px] gap-y-2 font-medium text-[13.5px] min-[1360px]:text-[14.5px] ms-auto min-w-0">{nav.map(([p, k]) => k === "regulation" ? <RegNav key={k} lang={lang} href={base + p} label={t(k)} /> : k === "products" ? <span key={k} className="contents"><Link href={base + p} className="hover:underline">{t(k)}</Link><Link href={base + "/tech-data"} className="hover:underline">{TT.nav[lang]}</Link></span> : <Link key={k} href={base + p} className="hover:underline">{t(k)}</Link>)}<Link href={base + "/presentations"} className="hover:underline">{PR.nav[lang]}</Link><Link href={base + "/articles"} className="hover:underline">{ht(lang, "articles")}</Link><Link href={base + "/complementary"} className="hover:underline">{st(lang, "comp").split("—")[0].trim()}</Link><Link href={base + "/group"} className="hover:underline">{gt(lang, "group")}</Link></nav>
          <a href="#contact" className="min-h-[44px] px-5 inline-flex items-center rounded-md bg-brand-500 text-white font-bold hover:bg-brand-600 shrink-0">{ht(lang, "talk")}</a>
        </div>
      </header>
      {wide ? <main>{children}</main> : (
        <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
          {path !== "" && <Link href={base} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">{BACK[lang]}</Link>}
          {crumbs && crumbs.length > 1 && <div className="text-xs text-slate-500 flex flex-wrap gap-1">{crumbs.map((c, i) => <span key={c.url}>{i > 0 && " › "}{i < crumbs.length - 1 ? <Link href={c.url} className="hover:underline">{c.name}</Link> : c.name}</span>)}</div>}
          {children}
        </main>)}
      <section id="contact" className="bg-ink-900 text-white scroll-mt-4">
        <div className="max-w-7xl mx-auto px-4 py-14 flex flex-wrap items-center justify-between gap-7">
          <div className="flex-[999_1_460px] min-w-0"><h2 className="text-3xl font-bold">{t("cta")}</h2><p className="mt-2 text-lg text-slate-200">{t("ctaText")}</p></div>
          <div><ContactButtons lang={lang} place="cta" dark extra={{ href: base + "/match", label: noIcon(MT.nav[lang]) }} />
          {SUPPLY[lang] && <p className="mt-4 font-semibold text-white">{SUPPLY[lang]}</p>}</div>
        </div>
      </section>
      <RegPopup lang={lang} path={path} />
      <ContactBar lang={lang} />
      <footer className="text-slate-300 text-[15px] pb-16 md:pb-0" style={{ background: "#071C33" }}>
        <div className="max-w-7xl mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div><div className="text-[22px] font-bold text-white">Sapirim</div><p className="mt-2">{t("aboutText")}</p></div>
          <div className="flex flex-col gap-2"><b className="text-white">{ht(lang, "site")}</b><Link href={base + "/codes"} className={fl}>{FL.codes[lang]}</Link><Link href={base + "/articles/d4-d5-d6-2027"} className={fl}>{FL.art[lang]}</Link><Link href={base + "/technologies"} className={fl}>{SXL.tech[lang]}</Link><Link href={base + "/articles"} className={fl}>{ht(lang, "articles")}</Link><Link href={base + "/documents"} className={fl}>{({ he: "מסמכים טכניים (TDS / SDS)", en: "Technical documents (TDS / SDS)", it: "Documenti tecnici (TDS / SDS)", ru: "Техдокументы (TDS / SDS)" } as Record<string, string>)[lang]}</Link><Link href={base + "/match"} className={fl}>{noIcon(MT.nav[lang])}</Link></div>
          <div className="flex flex-col gap-2"><b className="text-white">{ht(lang, "contact")}</b><span>{lang === "he" ? CONTACT.nameHe : CONTACT.name} · <a href={telLink} dir="ltr" className={fl}>{phoneFor(lang)}</a></span><a href={mailLink} dir="ltr" className={fl + " self-start"}>{CONTACT.email}</a>
            <span className="flex flex-wrap gap-x-4">{CONTACT.linkedin && <a href={CONTACT.linkedin} target="_blank" rel="noopener" className="underline">LinkedIn</a>}{CONTACT.facebook && <a href={CONTACT.facebook} target="_blank" rel="noopener" className="underline">Facebook</a>}</span></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pb-6 md:pl-40 text-xs text-slate-400 flex flex-wrap justify-between gap-2"><span>{t("disclaimer")}</span><span className="inline-flex items-center gap-2"><span title="Vercel Firewall · protected site (08/12/2026)" aria-label="protected" className="inline-flex items-center gap-1 rounded-full border border-emerald-400/60 px-2 py-0.5 font-semibold text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />🛡️ {SHIELD[lang]}</span><span dir="ltr" title="version · commit">© Sapirim · {APP_VERSION} · {COMMIT}</span></span></div>
      </footer>
    </div>
  );
}
