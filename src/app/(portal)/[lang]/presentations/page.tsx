// page.tsx (src/app/(portal)/[lang]/presentations/page.tsx) · updated 08.12.2026 17:25 (Asia/Jerusalem) — v1.46.0 index of the Silitex talks: one short card per talk linking to its own page · 08.12.2026 17:00 — v1.44.0 quote block · 08.12.2026 13:10 — v1.43.0 LinkedIn embed removed · created 08.12.2026 12:50 — v1.42.0
import Link from "next/link";
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import { pt } from "@/portal/i18n";
import { meta } from "@/portal/seo";
import { TALKS, PR } from "@/portal/presentations";
import type { PLang } from "@/portal/config";
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/presentations", PR.title[lang], TALKS.map((t) => t.title[lang]).join(" · ") + ". " + PR.lead[lang]); }
export default async function Presentations({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const b = "/" + lang;
  return (
    <PortalPage lang={lang} path="/presentations" crumbs={[{ name: pt(lang, "home"), url: b }, { name: PR.nav[lang], url: b + "/presentations" }]}>
      <div><h1 className="text-3xl font-bold">{PR.title[lang]}</h1><p className="mt-2 text-slate-700 max-w-3xl">{PR.lead[lang]}</p></div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{TALKS.map((t) => (
        <Link key={t.key} href={b + "/presentations/" + t.key} className="group rounded-lg border border-slate-200 bg-white p-5 flex flex-col gap-3 hover:border-brand-500">
          <h2 className="text-xl font-bold group-hover:underline">{t.title[lang]}</h2>
          <p className="text-slate-700 line-clamp-4">{t.intro[lang]}</p>
          <ul className="text-sm text-slate-600 space-y-1">{t.points.map((p) => <li key={p.h.en} className="flex gap-2"><span aria-hidden="true" className="text-brand-500 font-bold">·</span>{p.h[lang]}</li>)}</ul>
          <span className="mt-auto font-bold text-brand-600">{PR.read[lang]}</span>
        </Link>))}</div>
    </PortalPage>
  );
}
