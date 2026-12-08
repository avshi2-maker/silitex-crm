// TalkCard.tsx (src/portal/components/TalkCard.tsx) · created 08.12.2026 17:25 (Asia/Jerusalem) — v1.46.0 one Silitex talk, full text: intro, points (with catalogue product links), quote, contact line, source. Used by the talk's own page /presentations/<key>.
import Link from "next/link";
import type { PLang } from "../config";
import { PR, type Talk } from "../presentations";
import { productSlugFor } from "../data";
export default function TalkCard({ lang, t }: { lang: PLang; t: Talk }) {
  const b = "/" + lang;
  return (
    <article className="max-w-3xl rounded-lg border border-slate-200 bg-white p-6 md:p-7 space-y-5">
      <p className="text-slate-700">{t.intro[lang]}</p>
      <ul className="space-y-4">{t.points.map((p) => (
        <li key={p.h.en} className="border-s-4 border-brand-500 ps-4 space-y-1">
          <h2 className="font-bold text-lg">{p.h[lang]}</h2>
          <p className="text-slate-700">{p.p[lang]}</p>
          {p.products.length > 0 && <div className="flex flex-wrap items-center gap-2 text-sm pt-1"><span className="text-slate-600">{PR.prods[lang]}</span>{p.products.map((n) => { const s = productSlugFor(n); return s ? <Link key={n} href={b + "/products/" + s} dir="ltr" className="px-2.5 py-1 rounded-full border border-slate-300 font-semibold text-brand-700 hover:border-brand-500">{n}</Link> : <span key={n} dir="ltr" className="px-2.5 py-1 rounded-full border border-slate-300">{n}</span>; })}</div>}
        </li>))}</ul>
      {t.quote && <blockquote className="border-s-4 border-slate-300 ps-4 text-lg text-slate-800">{t.quote[lang]}</blockquote>}
      <div className="rounded-md bg-brand-50 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0"><div className="font-bold">{t.ctaH[lang]}</div><div className="text-slate-700">{t.ctaP[lang]}</div></div>
        <a href="#contact" className="min-h-[44px] px-5 inline-flex items-center rounded-md bg-brand-500 text-white font-bold hover:bg-brand-600">{PR.ask[lang]}</a>
      </div>
      <p className="text-xs text-slate-500">{t.source[lang]}</p>
    </article>
  );
}
