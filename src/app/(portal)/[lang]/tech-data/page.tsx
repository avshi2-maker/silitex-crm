// page.tsx (src/app/(portal)/[lang]/tech-data/page.tsx) · created 22.12.2026 08:35 (Asia/Jerusalem) — v1.92.0 🔬 PUBLIC PORTAL · Technical data: every product with manufacturer-sheet data in one searchable table (CAS, viscosity, density, hazard, D4/D5/D6, transport). he / en / it / ru. Data: src/portal/tech-facts-data.ts
import type { Metadata } from "next";
import Link from "next/link";
import PortalPage from "@/portal/components/PortalPage";
import ContactButtons from "@/portal/components/ContactButtons";
import TechTable, { type TableText } from "@/portal/components/TechTable";
import JsonLd from "@/portal/components/JsonLd";
import { meta } from "@/portal/seo";
import { pt } from "@/portal/i18n";
import { PORTAL_LANGS, PORTAL_URL, type PLang } from "@/portal/config";
import { TT, CYC, techRows } from "@/portal/tech-table";
import { FACT_TEXT, HAZARD } from "@/portal/tech-facts";
export const dynamicParams = false;
export function generateStaticParams() { return PORTAL_LANGS.map((lang) => ({ lang })); }
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/tech-data", TT.h1[lang], TT.desc[lang]); }
export default async function TechData({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const b = "/" + lang; const rows = techRows(lang);
  const t: TableText = { search: TT.search[lang], all: TT.all[lang], shown: TT.shown[lang], clear: TT.clear[lang], noPbt: TT.noPbt[lang], none: TT.none[lang], product: TT.product[lang], cas: FACT_TEXT.comp[lang], viscPh: TT.viscPh[lang], density: FACT_TEXT.density[lang], haz: TT.haz[lang], ship: TT.ship[lang], shipOk: TT.shipOk[lang], shipDg: TT.shipDg[lang], notHaz: HAZARD.none[lang], cyc: Object.fromEntries(Object.entries(CYC).map(([k, v]) => [k, v[lang]])) };
  const list = { "@context": "https://schema.org", "@type": "ItemList", name: TT.h1[lang], numberOfItems: rows.length, itemListElement: rows.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.product, url: PORTAL_URL + b + "/products/" + r.slug })) };
  return (
    <PortalPage lang={lang} path="/tech-data" crumbs={[{ name: pt(lang, "home"), url: b }, { name: TT.nav[lang], url: b + "/tech-data" }]}>
      <JsonLd data={list} />
      <h1 className="text-3xl font-bold">{TT.h1[lang]}</h1>
      <p className="text-slate-700">{TT.desc[lang]}</p>
      <TechTable lang={lang} rows={rows} t={t} />
      <p className="text-xs text-slate-500">{FACT_TEXT.source[lang]}</p>
      <p><Link href={b + "/products"} className="underline font-semibold min-h-[44px] inline-flex items-center">{TT.more[lang]}</Link></p>
      <ContactButtons lang={lang} place="tech-data" mail />
    </PortalPage>
  );
}
