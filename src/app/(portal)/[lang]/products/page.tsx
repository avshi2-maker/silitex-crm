// page.tsx (src/app/(portal)/[lang]/products/page.tsx) · updated 18.10.2026 18:10 (Asia/Jerusalem) — PUBLIC PORTAL product index grouped by catalogue sector (food sector excluded)
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import ProductBrowser, { type PRow } from "@/portal/components/ProductBrowser";
import { pt } from "@/portal/i18n";
import { meta } from "@/portal/seo";
import { P_PRODUCTS } from "@/portal/data";
import { familyOf, antifoamSub } from "@/portal/families";
import type { PLang } from "@/portal/config";
const ROWS: PRow[] = P_PRODUCTS.map((p) => { const text = p.description || p.application || ""; const fam = familyOf(p.section, text); return { slug: p.slug, product: p.product, code: p.code, sector: p.sector, section: p.section, type: p.type, active: p.active_pct, text, inci: p.inci, pdf: p.pdf, fam, sub: fam === "antifoam" ? antifoamSub(p.section) : "" }; });
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/products", pt(lang, "allProducts"), pt(lang, "indIntro")); }
export default async function Products({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const t = (k: string) => pt(lang, k); const b = "/" + lang;
  return (
    <PortalPage lang={lang} path="/products" crumbs={[{ name: t("home"), url: b }, { name: t("products"), url: b + "/products" }]}>
      <h1 className="text-3xl font-bold">{t("allProducts")} ({P_PRODUCTS.length})</h1>
      <ProductBrowser lang={lang} rows={ROWS} />
    </PortalPage>
  );
}
