// page.tsx (src/app/(portal)/[lang]/presentations/page.tsx) · updated 08.12.2026 17:00 (Asia/Jerusalem) — v1.44.0 optional quote block; product chips only when a point has products · 08.12.2026 13:10 — v1.43.0 LinkedIn embed removed; Silitex talks shown as written summaries in the page language, with links to the catalogue products they mention · created 08.12.2026 12:50 — v1.42.0
import Link from "next/link";
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import { pt } from "@/portal/i18n";
import { meta } from "@/portal/seo";
import { TALKS, PR } from "@/portal/presentations";
import { productSlugFor } from "@/portal/data";
import type { PLang } from "@/portal/config";
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/presentations", PR.title[lang], TALKS.map((t) => t.title[lang]).join(" · ") + ". " + PR.lead[lang]); }
export default async function Presentations({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const b = "/" + lang;
  return (
    <PortalPage lang={lang} path="/presentations" crumbs={[{ name: pt(lang, "home"), url: b }, { name: PR.nav[lang], url: b + "/presentations" }]}>
      <div><h1 className="text-3xl font-bold">{PR.title[lang]}</h1><p className="mt-2 text-slate-700 max-w-3xl">{PR.lead[lang]}</p></div>
      {TALKS.map((t) => (
        <article key={t.key} className="max-w-3xl rounded-lg border border-slate-200 bg-white p-6 md:p-7 space-y-5">
          <h2 className="text-2xl font-bold">{t.title[lang]}</h2>
          <p className="text-slate-700">{t.intro[lang]}</p>
          <ul className="space-y-4">{t.points.map((p) => (
            <li key={p.h.en} className="border-s-4 border-brand-500 ps-4 space-y-1">
              <h3 className="font-bold text-lg">{p.h[lang]}</h3>
              <p className="text-slate-700">{p.p[lang]}</p>
              {p.products.length > 0 && <div className="flex flex-wrap items-center gap-2 text-sm pt-1"><span className="text-slate-600">{PR.prods[lang]}</span>{p.products.map((n) => { const s = productSlugFor(n); return s ? <Link key={n} href={b + "/products/" + s} dir="ltr" className="px-2.5 py-1 rounded-full border border-slate-300 font-semibold text-brand-700 hover:border-brand-500">{n}</Link> : <span key={n} dir="ltr" className="px-2.5 py-1 rounded-full border border-slate-300">{n}</span>; })}</div>}
            </li>))}</ul>
          {t.quote && <blockquote className="border-s-4 border-slate-300 ps-4 text-lg text-slate-800">{t.quote[lang]}</blockquote>}
          <div className="rounded-md bg-brand-50 p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0"><div className="font-bold">{t.ctaH[lang]}</div><div className="text-slate-700">{t.ctaP[lang]}</div></div>
            <a href="#contact" className="min-h-[44px] px-5 inline-flex items-center rounded-md bg-brand-500 text-white font-bold hover:bg-brand-600">{PR.ask[lang]}</a>
          </div>
          <p className="text-xs text-slate-500">{t.source[lang]}</p>
        </article>))}
    </PortalPage>
  );
}
