// page.tsx (src/app/(portal)/[lang]/industries/page.tsx) · updated 06.12.2026 11:40 (Asia/Jerusalem) — v1.28.0 cosmetics first, rest A–Z · 18.10.2026 18:05 (Asia/Jerusalem) — PUBLIC PORTAL industries index
import Link from "next/link";
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import { pt } from "@/portal/i18n";
import { meta } from "@/portal/seo";
import IndustryTiles from "@/portal/components/IndustryTiles";
import type { PLang } from "@/portal/config";
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/industries", pt(lang, "industries"), pt(lang, "indIntro")); }
export default async function Industries({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const t = (k: string) => pt(lang, k); const b = "/" + lang;
  return (
    <PortalPage lang={lang} path="/industries" crumbs={[{ name: t("home"), url: b }, { name: t("industries"), url: b + "/industries" }]}>
      <h1 className="text-3xl font-bold">{t("industries")}</h1><p className="text-slate-700">{t("indIntro")}</p>
      <IndustryTiles lang={lang} />
    </PortalPage>
  );
}
