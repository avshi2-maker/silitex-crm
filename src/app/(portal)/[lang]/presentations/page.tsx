// page.tsx (src/app/(portal)/[lang]/presentations/page.tsx) · created 08.12.2026 12:50 (Asia/Jerusalem) — v1.42.0 PUBLIC PORTAL presentations page: Silitex posts / decks as official LinkedIn embeds (loaded lazily), each with "open on LinkedIn" and a contact link.
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import { pt } from "@/portal/i18n";
import { meta } from "@/portal/seo";
import { PRESENTATIONS, PR, embedUrl, postUrl } from "@/portal/presentations";
import type { PLang } from "@/portal/config";
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/presentations", PR.title[lang], PR.lead[lang]); }
export default async function Presentations({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const b = "/" + lang;
  return (
    <PortalPage lang={lang} path="/presentations" crumbs={[{ name: pt(lang, "home"), url: b }, { name: PR.nav[lang], url: b + "/presentations" }]}>
      <div><h1 className="text-3xl font-bold">{PR.title[lang]}</h1><p className="mt-2 text-slate-700 max-w-3xl">{PR.lead[lang]}</p></div>
      <div className="grid lg:grid-cols-2 gap-6 items-start">{PRESENTATIONS.map((p) => (
        <section key={p.urn} className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <iframe src={embedUrl(p.urn)} title={PR.frame[lang]} loading="lazy" allowFullScreen className="block w-full max-w-[504px] mx-auto border-0 rounded-md" style={{ height: p.height }} />
          <div className="flex flex-wrap gap-3 justify-center"><a href={postUrl(p.urn)} target="_blank" rel="noopener" className="min-h-[44px] px-5 inline-flex items-center rounded-md border-2 border-ink-900 font-bold hover:bg-slate-50">{PR.open[lang]}</a><a href="#contact" className="min-h-[44px] px-5 inline-flex items-center rounded-md bg-brand-500 text-white font-bold hover:bg-brand-600">{PR.ask[lang]}</a></div>
        </section>))}</div>
    </PortalPage>
  );
}
