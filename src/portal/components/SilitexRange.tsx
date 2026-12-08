// SilitexRange.tsx (src/portal/components/SilitexRange.tsx) · updated 08.12.2026 11:30 (Asia/Jerusalem) — v1.38.0 appKey: show one Silitex application block (leather / oil & gas / print pages) · created 06.12.2026 12:20 (Asia/Jerusalem) — v1.29.0 industry landing page block: what Silitex offers this industry (short explanation + product families, parsed from www.silitex.it). A product with a page in our catalogue links to it; otherwise to its Silitex page.
import Link from "next/link";
import type { PLang } from "../config";
import { appsFor, tx, SXL, SX_APPS } from "../silitexSite";
import { productSlugFor } from "../data";
export default function SilitexRange({ lang, ind, appKey }: { lang: PLang; ind: string; appKey?: string }) {
  const apps = appKey ? SX_APPS.filter((a) => a.key === appKey) : appsFor(ind); if (!apps.length) return null;
  const chip = "inline-block px-2 py-0.5 rounded-lg border text-xs bg-white hover:border-brand-500";
  return (
    <>{apps.map((a) => (
      <section key={a.key} className="rounded-lg border bg-white p-5 space-y-3">
        <h2 className="text-2xl font-bold">{SXL.range[lang]} — {tx(a.title, lang)}</h2>
        <p className="text-slate-700">{tx(a.summary, lang)}</p>
        <div className="grid md:grid-cols-2 gap-3">{a.families.map((f) => (
          <div key={f.name.en} className="rounded-xl border p-3 space-y-1">
            <h3 className="font-bold">{tx(f.name, lang)}</h3>
            <p className="text-sm text-slate-600">{tx(f.fn, lang)}</p>
            <div className="flex flex-wrap gap-1" dir="ltr">{f.products.map((p) => { const s = productSlugFor(p.name); return s ? <Link key={p.name} href={"/" + lang + "/products/" + s} className={chip + " font-semibold text-brand-700"}>{p.name}</Link> : <a key={p.name} href={p.url} target="_blank" rel="noopener" className={chip}>{p.name} ↗</a>; })}</div>
          </div>))}</div>
        <a href={a.url} target="_blank" rel="noopener" className="text-xs text-slate-500 underline">{SXL.source[lang]} ↗</a>
      </section>))}</>
  );
}
