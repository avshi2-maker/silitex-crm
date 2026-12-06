// page.tsx (src/app/(portal)/[lang]/technologies/page.tsx) · created 06.12.2026 12:20 (Asia/Jerusalem) — v1.29.0 PUBLIC PORTAL technologies page: Silitex compounds · emulsions · micro-emulsions · nano-emulsions · R&D — short explanation + link to the Silitex page (parsed from www.silitex.it).
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import { pt } from "@/portal/i18n";
import { meta } from "@/portal/seo";
import { SX_TECH, SXL, tx } from "@/portal/silitexSite";
import type { PLang } from "@/portal/config";
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/technologies", SXL.tech[lang] + " — Silitex", SXL.techIntro[lang]); }
export default async function Technologies({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const b = "/" + lang;
  return (
    <PortalPage lang={lang} path="/technologies" crumbs={[{ name: pt(lang, "home"), url: b }, { name: SXL.tech[lang], url: b + "/technologies" }]}>
      <h1 className="text-3xl font-bold">{SXL.tech[lang]} — Silitex</h1><p className="text-slate-700">{SXL.techIntro[lang]}</p>
      <div className="grid md:grid-cols-2 gap-3">{SX_TECH.map((t) => (
        <section key={t.key} className="rounded-2xl border bg-white p-5 space-y-2">
          <h2 className="text-xl font-extrabold">{tx(t.title, lang)}</h2>
          <p className="text-slate-700 leading-relaxed">{tx(t.summary, lang)}</p>
          <a href={t.url} target="_blank" rel="noopener" className="text-sm text-brand-700 underline">{SXL.more[lang]}</a>
        </section>))}</div>
    </PortalPage>
  );
}
