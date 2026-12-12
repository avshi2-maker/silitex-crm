// page.tsx (src/app/(portal)/[lang]/faq/page.tsx) · updated 12.12.2026 08:20 (Asia/Jerusalem) — v1.60.0 a published answer with a clip shows the clip first, the answer under it · updated 12.12.2026 07:00 (Asia/Jerusalem) — v1.58.0 + "Answers from the Silitex technical team": Desk answers Avshi published (table site_answers, status live), in the page language, refreshed every 5 minutes · 08.12.2026 11:55 (Asia/Jerusalem) — v1.38.1 questions + answers in the page language (he / ru / it from faq-i18n.ts), category names translated, internal question hidden · 18.10.2026 18:10 (Asia/Jerusalem) — PUBLIC PORTAL FAQ (public-safe categories; answers in English from the Silitex sources) + FAQPage JSON-LD
import type { Metadata } from "next";
import PortalPage from "@/portal/components/PortalPage";
import JsonLd from "@/portal/components/JsonLd";
import { pt } from "@/portal/i18n";
import { meta, faqLd } from "@/portal/seo";
import { P_FAQ } from "@/portal/data";
import { FAQ_CAT, FAQ_HIDE, faqText } from "@/portal/faq-i18n";
import type { PLang } from "@/portal/config";
import { liveAnswers } from "@/lib/site-answers";
import { siteTextOf, isClipUrl, clipPoster } from "@/lib/site-answers-types";
export const revalidate = 300;
const LIVE_H: Record<PLang, string> = { he: "תשובות מהצוות הטכני של Silitex", en: "Answers from the Silitex technical team", it: "Risposte del team tecnico Silitex", ru: "Ответы технической команды Silitex" };
const ddmmyyyy = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("en-GB", { timeZone: "Asia/Jerusalem" }) : "");
const SHOWN = P_FAQ.filter((f) => !FAQ_HIDE.has(f.n));
export async function generateMetadata({ params }: { params: Promise<{ lang: PLang }> }): Promise<Metadata> { const { lang } = await params; return meta(lang, "/faq", pt(lang, "faq"), SHOWN.slice(0, 5).map((f) => faqText(f, lang).q).join(" · ")); }
export default async function Faq({ params }: { params: Promise<{ lang: PLang }> }) {
  const { lang } = await params; const t = (k: string) => pt(lang, k); const b = "/" + lang;
  const cats = Array.from(new Set(SHOWN.map((f) => f.cat)));
  const live = (await liveAnswers()).map((x) => ({ id: x.id, at: x.published_at, clip: x.video_url && isClipUrl(x.video_url) ? x.video_url : "", ...siteTextOf(x, lang) }));
  return (
    <PortalPage lang={lang} path="/faq" crumbs={[{ name: t("home"), url: b }, { name: t("faq"), url: b + "/faq" }]}>
      <JsonLd data={faqLd([...live.map((x) => ({ q: x.q, a: x.a })), ...SHOWN.map((f) => faqText(f, lang))])} />
      <h1 className="text-3xl font-bold">{t("faq")}</h1>
      {live.length > 0 && (
        <section className="space-y-2"><h2 className="text-xl font-bold">{LIVE_H[lang]}</h2>
          {live.map((x) => (<details key={x.id} className="border rounded-lg p-3" open><summary className="font-semibold cursor-pointer">{x.q}</summary>{x.clip && <video src={x.clip} poster={clipPoster(x.clip)} controls muted playsInline preload="none" aria-label={x.q} className="mt-3 w-full max-w-xl rounded-xl bg-black" />}<p className="mt-2 text-slate-700 whitespace-pre-line">{x.a}</p><p className="text-xs text-slate-400 mt-1" dir="ltr">Silitex S.r.l. · {ddmmyyyy(x.at)}</p></details>))}</section>
      )}
      {cats.map((c) => (
        <section key={c} className="space-y-2"><h2 className="text-xl font-bold">{FAQ_CAT[c]?.[lang] ?? c}</h2>
          {SHOWN.filter((f) => f.cat === c).map((f) => { const x = faqText(f, lang); return <details key={f.n} className="border rounded-lg p-3" open><summary className="font-semibold cursor-pointer">{x.q}</summary><p className="mt-2 text-slate-700">{x.a}</p><p className="text-xs text-slate-400 mt-1" dir="ltr">{f.src}</p></details>; })}</section>
      ))}
    </PortalPage>
  );
}
