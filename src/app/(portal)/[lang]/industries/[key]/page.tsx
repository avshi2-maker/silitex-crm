// page.tsx (src/app/(portal)/[lang]/industries/[key]/page.tsx) · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.70.0 "Typical questions" in every language (was Hebrew only) · updated 08.12.2026 12:00 (Asia/Jerusalem) — v1.39.0 foam-control band on the antifoam industries · 08.12.2026 11:40 — v1.38.0 NEW LOOK: industry picture on top; leather / oil & gas / print pages = Silitex range block only (no catalogue table) · 06.12.2026 12:20 (Asia/Jerusalem) — v1.29.0 cosmetics = full landing text (CosmeticsLanding); every industry: 'The Silitex range' block parsed from silitex.it (SilitexRange) · 06.12.2026 11:40 (Asia/Jerusalem) — v1.28.0 LANDING PAGE: heading '<industry> — industrial silicones', contact buttons in the first screen, 📦 supply pitch box, product count · 18.10.2026 18:35 (Asia/Jerusalem) — phone layout — PUBLIC PORTAL industry page: typical questions + matching Silitex products (catalogue 2026) with key data and links
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortalPage from "@/portal/components/PortalPage";
import { pt } from "@/portal/i18n";
import { meta } from "@/portal/seo";
import { P_INDUSTRIES, industryRows, productSlugFor, isExtraInd } from "@/portal/data";
import { questionsFor } from "@/portal/industry-q";
import { IND_SUB } from "@/portal/home";
import { PORTAL_LANGS, type PLang } from "@/portal/config";
import ContactButtons from "@/portal/components/ContactButtons";
import SupplyPitch from "@/portal/components/SupplyPitch";
import CosmeticsLanding from "@/portal/components/CosmeticsLanding";
import SilitexRange from "@/portal/components/SilitexRange";
import FoamDemo, { FOAM_INDUSTRIES } from "@/portal/components/FoamDemo";
import { IND, PITCH } from "@/portal/pitch";
export const dynamicParams = false;
export function generateStaticParams() { return PORTAL_LANGS.flatMap((lang) => P_INDUSTRIES.map((i) => ({ lang, key: i.key }))); }
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang; key: string }> }): Promise<Metadata> {
  const { lang, key } = await params; const i = P_INDUSTRIES.find((x) => x.key === key); if (!i) return {};
  return meta(lang, "/industries/" + key, i.name[lang] + " — " + IND.suffix[lang], i.name[lang] + " — " + IND.suffix[lang] + ". " + PITCH[lang].title + ". " + [...industryRows(key).slice(0, 6).map((r) => r.product), IND_SUB[key]?.[lang]].filter(Boolean).join(", ") + ". " + pt(lang, "indIntro"));
}
export default async function Industry({ params }: { params: Promise<{ lang: PLang; key: string }> }) {
  const { lang, key } = await params; const i = P_INDUSTRIES.find((x) => x.key === key); if (!i) notFound();
  const t = (k: string) => pt(lang, k); const b = "/" + lang; const rows = industryRows(key); const qs = questionsFor(key, lang);
  return (
    <PortalPage lang={lang} path={"/industries/" + key} crumbs={[{ name: t("home"), url: b }, { name: t("industries"), url: b + "/industries" }, { name: i.name[lang], url: b + "/industries/" + key }]}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={"/assets/portal/ind-" + key + ".jpg"} alt="" width={1200} height={676} className="block w-full h-48 md:h-72 object-cover rounded-lg bg-slate-200" />
      <section className="space-y-2"><h1 className="text-3xl font-bold">{i.name[lang]} — {IND.suffix[lang]}</h1><p className="text-slate-700">{rows.length ? t("indIntro") : IND_SUB[key]?.[lang]}</p>{rows.length > 0 && <p className="text-sm text-slate-500">{rows.length} {IND.count[lang]}</p>}
        <ContactButtons lang={lang} place={"industry-" + key} /></section>
      {key === "cosm" && <CosmeticsLanding lang={lang} />}
      {FOAM_INDUSTRIES.includes(key) && <FoamDemo lang={lang} />}
      <SupplyPitch lang={lang} />
      <SilitexRange lang={lang} ind={key} appKey={isExtraInd(key) ? key : undefined} />
      {qs.length > 0 && <section><h2 className="font-bold mb-1">{t("typicalQ")}</h2><ul className="list-disc ps-6 text-slate-700">{qs.map((q) => <li key={q}>{q}</li>)}</ul></section>}
      {rows.length > 0 && <div className="overflow-x-auto"><table className="w-full text-sm border" dir="ltr"><thead className="bg-slate-50"><tr><th className="p-2 text-left">Product</th><th className="p-2 text-left">Code</th><th className="p-2 text-left hidden md:table-cell">{t("inci")}</th><th className="p-2 text-left">{t("active")}</th><th className="p-2 text-left hidden md:table-cell">{t("application")}</th></tr></thead>
        <tbody>{rows.map((r) => { const s = productSlugFor(r.product); return <tr key={r.id} className="border-t align-top"><td className="p-2 font-medium">{s ? <Link href={b + "/products/" + s} className="text-brand-700 underline">{r.product}</Link> : r.product}<div className="md:hidden text-xs font-normal text-slate-500 mt-1">{r.application || r.description}</div></td><td className="p-2">{r.code}</td><td className="p-2 hidden md:table-cell">{r.inci}</td><td className="p-2">{r.active_pct && r.active_pct + "%"}</td><td className="p-2 hidden md:table-cell">{r.application || r.description}</td></tr>; })}</tbody></table></div>}
    </PortalPage>
  );
}
