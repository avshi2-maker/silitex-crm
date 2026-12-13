// page.tsx (src/app/(portal)/[lang]/documents/page.tsx) · updated 13.12.2026 17:20 (Asia/Jerusalem) — v1.71.0 🏷 every sheet sits under its product name; a product that has a page on the site is a link to it · created 13.12.2026 14:40 (Asia/Jerusalem) — v1.67.0 🌐 PUBLIC PORTAL · Technical documents: the Silitex TDS / SDS sheets Avshi published (table site_docs), grouped by product, each a download link. he / en / it / ru.
import type { Metadata } from "next";
import Link from "next/link";
import PortalPage from "@/portal/components/PortalPage";
import ContactButtons from "@/portal/components/ContactButtons";
import { meta } from "@/portal/seo";
import { pt } from "@/portal/i18n";
import type { PLang } from "@/portal/config";
import { publicDocs } from "@/lib/desk-docs";
import type { PublicDoc } from "@/lib/desk-docs-types";
export const revalidate = 300;
const H: Record<PLang, string> = { he: "מסמכים טכניים — TDS ו-SDS להורדה", en: "Technical documents — TDS and SDS downloads", it: "Documenti tecnici — TDS e SDS da scaricare", ru: "Технические документы — TDS и SDS для скачивания" };
const D: Record<PLang, string> = { he: "דפי נתונים טכניים (TDS) וגיליונות בטיחות (SDS) של מוצרי Silitex S.r.l. — להורדה ישירה. ספירים, מפיץ Silitex בישראל.", en: "Technical data sheets (TDS) and safety data sheets (SDS) of Silitex S.r.l. products — direct download. Sapirim, distributor of Silitex in Israel.", it: "Schede tecniche (TDS) e schede di sicurezza (SDS) dei prodotti Silitex S.r.l. — download diretto. Sapirim, distributore Silitex in Israele.", ru: "Технические листы (TDS) и паспорта безопасности (SDS) продуктов Silitex S.r.l. — прямая загрузка. Sapirim, дистрибьютор Silitex в Израиле." };
const KIND: Record<string, Record<PLang, string>> = { TDS: { he: "TDS · דף נתונים טכני", en: "TDS · technical data sheet", it: "TDS · scheda tecnica", ru: "TDS · технический лист" }, SDS: { he: "SDS · גיליון בטיחות", en: "SDS · safety data sheet", it: "SDS · scheda di sicurezza", ru: "SDS · паспорт безопасности" } };
const EMPTY: Record<PLang, string> = { he: "המסמכים יעלו לכאן בקרוב. צריכים דף טכני או גיליון בטיחות למוצר מסוים? כתבו לנו ונשלח.", en: "The documents will be here soon. Need a technical or safety sheet for a specific product? Write to us and we will send it.", it: "I documenti saranno presto disponibili. Serve una scheda tecnica o di sicurezza per un prodotto? Scriveteci e la invieremo.", ru: "Документы скоро появятся. Нужен технический лист или паспорт безопасности для конкретного продукта? Напишите нам — пришлём." };
const OTHER: Record<PLang, string> = { he: "מסמכים נוספים", en: "Other documents", it: "Altri documenti", ru: "Другие документы" };
const MORE: Record<PLang, string> = { he: "לא מצאתם את המסמך? כתבו לנו את שם המוצר.", en: "Did not find the sheet? Send us the product name.", it: "Non trovate la scheda? Inviateci il nome del prodotto.", ru: "Не нашли документ? Пришлите название продукта." };
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/documents", H[lang], D[lang]); }
export default async function Documents({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const b = "/" + lang; const docs = await publicDocs();
  const groups = new Map<string, PublicDoc[]>(); for (const d of docs) { const k = d.product || ""; if (!groups.has(k)) groups.set(k, []); groups.get(k)!.push(d); }
  return (
    <PortalPage lang={lang} path="/documents" crumbs={[{ name: pt(lang, "home"), url: b }, { name: H[lang], url: b + "/documents" }]}>
      <h1 className="text-3xl font-bold">{H[lang]}</h1>
      <p className="text-slate-700">{D[lang]}</p>
      {!docs.length && <p className="border rounded-xl p-4 bg-white/70">{EMPTY[lang]}</p>}
      {[...groups.entries()].map(([product, list]) => (
        <section key={product || "-"} className="border rounded-xl p-4 bg-white/70 space-y-2">
          <h2 className="text-xl font-bold" dir="ltr">{list[0].slug ? <Link href={`${b}/products/${list[0].slug}`} className="underline">{product}</Link> : product || OTHER[lang]}</h2>
          <ul className="space-y-1">{list.map((d) => (<li key={d.id} className="flex flex-wrap items-center gap-2"><a href={`${b}/documents/file/${d.id}`} className="underline font-semibold min-h-[44px] inline-flex items-center" download>⬇ {KIND[d.kind]?.[lang] || d.kind}</a><span className="text-xs text-slate-500" dir="ltr">{d.name}</span></li>))}</ul>
        </section>))}
      <p className="text-sm text-slate-600">{MORE[lang]}</p>
      <ContactButtons lang={lang} place="documents" mail />
    </PortalPage>
  );
}
