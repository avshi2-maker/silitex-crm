// page.tsx (src/app/(portal)/[lang]/faq/page.tsx) · updated 08.12.2026 11:55 (Asia/Jerusalem) — v1.38.1 questions + answers in the page language (he / ru / it from faq-i18n.ts), category names translated, internal question hidden · 18.10.2026 18:10 (Asia/Jerusalem) — PUBLIC PORTAL FAQ (public-safe categories; answers in English from the Silitex sources) + FAQPage JSON-LD
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import JsonLd from "@/portal/components/JsonLd";
import { pt } from "@/portal/i18n";
import { meta, faqLd } from "@/portal/seo";
import { P_FAQ } from "@/portal/data";
import { FAQ_CAT, FAQ_HIDE, faqText } from "@/portal/faq-i18n";
import type { PLang } from "@/portal/config";
const SHOWN = P_FAQ.filter((f) => !FAQ_HIDE.has(f.n));
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/faq", pt(lang, "faq"), SHOWN.slice(0, 5).map((f) => faqText(f, lang).q).join(" · ")); }
export default async function Faq({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const t = (k: string) => pt(lang, k); const b = "/" + lang;
  const cats = Array.from(new Set(SHOWN.map((f) => f.cat)));
  return (
    <PortalPage lang={lang} path="/faq" crumbs={[{ name: t("home"), url: b }, { name: t("faq"), url: b + "/faq" }]}>
      <JsonLd data={faqLd(SHOWN.map((f) => faqText(f, lang)))} />
      <h1 className="text-3xl font-bold">{t("faq")}</h1>
      {cats.map((c) => (
        <section key={c} className="space-y-2"><h2 className="text-xl font-bold">{FAQ_CAT[c]?.[lang] ?? c}</h2>
          {SHOWN.filter((f) => f.cat === c).map((f) => { const x = faqText(f, lang); return <details key={f.n} className="border rounded-lg p-3" open><summary className="font-semibold cursor-pointer">{x.q}</summary><p className="mt-2 text-slate-700">{x.a}</p><p className="text-xs text-slate-400 mt-1" dir="ltr">{f.src}</p></details>; })}</section>
      ))}
    </PortalPage>
  );
}
