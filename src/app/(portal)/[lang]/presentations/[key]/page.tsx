// page.tsx (src/app/(portal)/[lang]/presentations/[key]/page.tsx) · created 08.12.2026 17:25 (Asia/Jerusalem) — v1.46.0 each Silitex talk has its own page and address (own title + description, Article structured data, language alternates), so search engines and AI models index it as one subject.
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import TalkCard from "@/portal/components/TalkCard";
import JsonLd from "@/portal/components/JsonLd";
import { pt } from "@/portal/i18n";
import { meta, articleLd } from "@/portal/seo";
import { TALKS, PR } from "@/portal/presentations";
import { PORTAL_LANGS, type PLang } from "@/portal/config";
export function generateStaticParams() { return PORTAL_LANGS.flatMap((lang) => TALKS.map((t) => ({ lang, key: t.key }))); }
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang; key: string }> }): Promise<Metadata> { const { lang, key } = await params; const t = TALKS.find((x) => x.key === key); if (!t) return {}; return meta(lang, "/presentations/" + key, t.title[lang], t.intro[lang] + " " + t.points.map((p) => p.h[lang]).join(" · ")); }
export default async function TalkPage({ params }: { params: Promise<{ lang: PLang; key: string }> }) {
  const { lang, key } = await params; const t = TALKS.find((x) => x.key === key); if (!t) notFound(); const b = "/" + lang; const path = "/presentations/" + key;
  const text = [t.intro[lang], ...t.points.map((p) => p.h[lang] + ". " + p.p[lang]), t.quote?.[lang] || ""].filter(Boolean).join(" ");
  return (
    <PortalPage lang={lang} path={path} crumbs={[{ name: pt(lang, "home"), url: b }, { name: PR.nav[lang], url: b + "/presentations" }, { name: t.title[lang], url: b + path }]}>
      <JsonLd data={articleLd({ headline: t.title[lang], description: t.intro[lang], body: text, url: b + path, lang, date: t.date, about: t.points.flatMap((p) => p.products) })} />
      <h1 className="text-3xl font-bold max-w-3xl">{t.title[lang]}</h1>
      <TalkCard lang={lang} t={t} />
      <Link href={b + "/presentations"} className="inline-flex font-semibold text-brand-600 hover:underline">{PR.all[lang]}</Link>
    </PortalPage>
  );
}
