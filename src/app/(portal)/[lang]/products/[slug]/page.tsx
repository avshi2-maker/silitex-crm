// page.tsx (src/app/(portal)/[lang]/products/[slug]/page.tsx) · updated 22.12.2026 07:20 (Asia/Jerusalem) — v1.90.0 🔬 box with the data of the manufacturer's sheets (CAS, HS, viscosity, hazard class…) where we have it · updated 13.12.2026 17:20 (Asia/Jerusalem) — v1.71.0 ⬇ the product's own TDS / SDS download buttons (the sheets published in the CRM), refreshed every 5 minutes · updated 18.10.2026 18:10 (Asia/Jerusalem) — PUBLIC PORTAL product page: description, technical data table, catalogue PDF link, Product JSON-LD
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortalPage from "@/portal/components/PortalPage";
import SpecTable from "@/portal/components/SpecTable";
import TechFacts from "@/portal/components/TechFacts";
import { factOf, factProps } from "@/portal/tech-facts";
import JsonLd from "@/portal/components/JsonLd";
import { pt } from "@/portal/i18n";
import { meta, productLd } from "@/portal/seo";
import { P_PRODUCTS, productBySlug } from "@/portal/data";
import { PORTAL_LANGS, type PLang } from "@/portal/config";
import { docsOfProduct } from "@/lib/desk-docs";
export const revalidate = 300;
const DOCS: Record<PLang, string> = { he: "מסמכים להורדה", en: "Documents to download", it: "Documenti da scaricare", ru: "Документы для скачивания" };
const KIND: Record<string, Record<PLang, string>> = { TDS: { he: "TDS · דף נתונים טכני", en: "TDS · technical data sheet", it: "TDS · scheda tecnica", ru: "TDS · технический лист" }, SDS: { he: "SDS · גיליון בטיחות", en: "SDS · safety data sheet", it: "SDS · scheda di sicurezza", ru: "SDS · паспорт безопасности" } };
const ALL: Record<PLang, string> = { he: "כל המסמכים הטכניים", en: "All technical documents", it: "Tutti i documenti tecnici", ru: "Все технические документы" };
export const dynamicParams = false;
export function generateStaticParams() { return PORTAL_LANGS.flatMap((lang) => P_PRODUCTS.map((p) => ({ lang, slug: p.slug }))); }
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params; const p = productBySlug(slug); if (!p) return {};
  return meta(lang, "/products/" + slug, p.product + (p.code ? " (" + p.code + ")" : "") + " — " + p.section, [p.description, p.application, p.inci && "INCI: " + p.inci, p.active_pct && "Active " + p.active_pct + "%"].filter(Boolean).join(". "));
}
export default async function Product({ params }: { params: Promise<{ lang: PLang; slug: string }> }) {
  const { lang, slug } = await params; const p = productBySlug(slug); if (!p) notFound();
  const t = (k: string) => pt(lang, k); const b = "/" + lang; const url = b + "/products/" + slug; const docs = await docsOfProduct(slug); const fact = factOf(p);
  const dl = "min-h-[44px] px-4 inline-flex items-center rounded-xl border-2 border-ink-900 bg-white font-semibold hover:bg-slate-50";
  return (
    <PortalPage lang={lang} path={"/products/" + slug} crumbs={[{ name: t("home"), url: b }, { name: t("products"), url: b + "/products" }, { name: p.product, url }]}>
      <JsonLd data={productLd(p, url, fact ? factProps(fact) : [])} />
      <div dir="ltr" className="space-y-3"><h1 className="text-3xl font-bold">{p.product} {p.code && <span className="text-lg text-slate-400">{p.code}</span>}</h1>
        <p className="text-lg text-slate-700">{p.description}</p></div>
      <section><h2 className="text-xl font-bold mb-2">{t("spec")}</h2><SpecTable p={p} lang={lang} /></section>
      {fact && <TechFacts f={fact} lang={lang} />}
      {docs.length > 0 && <section className="space-y-2"><h2 className="text-xl font-bold">{DOCS[lang]}</h2>
        <div className="flex flex-wrap items-center gap-2">{docs.map((d) => (<a key={d.id} href={`${b}/documents/file/${d.id}`} className={dl} title={d.name} download>⬇ {KIND[d.kind]?.[lang] || d.kind}</a>))}<a href={b + "/documents"} className="underline text-sm min-h-[44px] inline-flex items-center">{ALL[lang]}</a></div></section>}
      <p className="text-xs text-slate-500">{t("source")} {p.sector} {p.edition}{p.pdf && <> · <a href={"/catalogues/" + p.pdf} className="underline" rel="nofollow">{t("tds")}</a></>}</p>
    </PortalPage>
  );
}
