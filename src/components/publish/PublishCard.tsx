"use client";
// PublishCard.tsx (src/components/publish/PublishCard.tsx) · updated 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 📰 ArticleBox under the clip (long article in 4 languages → its own page on the site) · updated 12.12.2026 09:10 (Asia/Jerusalem) — v1.61.0 📅 Send to the Hub calendar (Hebrew post + clip → pending list) · 12.12.2026 08:20 — v1.60.0 🎬 VideoBox under the texts (scene → prompt → logo frame → finished clip) · 12.12.2026 07:40 — v1.59.0 follows the page (Prepare all) + "not for the public" state with the reason · created 12.12.2026 07:00 (Asia/Jerusalem) — v1.58.0 🌐 one answered Desk question: internal Q&A (never published) → ✨ prepare the public version → edit EN / HE / IT / RU → ✅ publish to www.sapirim.com / ⏸ take off. Red chips = what still blocks publishing. Token meter + export bar.
import { useEffect, useState } from "react";
import { Card, Badge, inputCls, btnPrimary, btnGhost } from "@/components/ui";
import TokenMeter from "@/components/TokenMeter";
import ExportBar from "@/components/ExportBar";
import VideoBox from "@/components/publish/VideoBox";
import ArticleBox from "@/components/publish/ArticleBox";
import { fmtDate } from "@/lib/format";
import { useLang } from "@/i18n";
import type { Usage } from "@/lib/types";
import { riskOf, SITE_LANGS, TEXT_KEYS, type PublishRow, type SiteAnswer, type SiteLang, type SiteText } from "@/lib/site-answers-types";
import type { SiteArticle } from "@/lib/site-articles-types";
const LANG_NAME: Record<SiteLang, string> = { en: "English", he: "עברית", it: "Italiano", ru: "Русский" };
type Props = { row: PublishRow; session: { tokens: number; cost: number }; onUsage: (u: Usage) => void; onChange: (id: string, site: SiteAnswer) => void; onArticle: (id: string, article: SiteArticle) => void };
export default function PublishCard({ row, session, onUsage, onChange, onArticle }: Props) {
  const { t: tr } = useLang();
  const [site, setSite] = useState<SiteAnswer | null>(row.site); const [lang, setLang] = useState<SiteLang>("en");
  const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [usage, setUsage] = useState<Usage | null>(null); const [blocked, setBlocked] = useState<string[]>([]);
  useEffect(() => { setSite(row.site); }, [row.site]); // the page prepared it (Prepare all) → show it
  const post = async (action: string, text?: Partial<SiteText>) => {
    setBusy(action); setMsg(""); setBlocked([]);
    try {
      const r = await fetch("/api/site-answers", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, id: row.id, text }) });
      const j = await r.json();
      if (j.usage) { setUsage(j.usage as Usage); onUsage(j.usage as Usage); }
      if (j.site) { setSite(j.site as SiteAnswer); onChange(row.id, j.site as SiteAnswer); setMsg(j.skip ? "" : action === "hub" ? "✓ " + tr("ממתין לשיבוץ ב-Hub") : action === "publish" ? "✓ " + tr("פורסם באתר") : action === "unpublish" ? "✓ " + tr("ירד מהאתר") : "✓ " + tr("נשמר")); }
      else { setMsg("⚠ " + (j.error || "error")); setBlocked((j.risks as string[]) || []); }
    } catch { setMsg("⚠ network"); }
    setBusy("");
  };
  const edit = (k: keyof SiteText, v: string) => setSite((s) => (s ? { ...s, [k]: v } : s));
  const textNow = (): Partial<SiteText> & { video_scene?: string } => (site ? { ...Object.fromEntries(TEXT_KEYS.map((k) => [k, site[k]])), video_scene: site.video_scene || "" } : {});
  const fromBox = (s: SiteAnswer) => { setSite(s); onChange(row.id, s); };
  const skip = site?.status === "skip"; const pub = site && !skip ? site : null;
  const risks = pub ? riskOf(pub) : []; const live = site?.status === "live";
  const qk = ("q_" + lang) as keyof SiteText; const ak = ("a_" + lang) as keyof SiteText;
  const exportText = site && site.status !== "skip" ? SITE_LANGS.map((l) => LANG_NAME[l] + "\nQ: " + site[("q_" + l) as keyof SiteText] + "\nA: " + site[("a_" + l) as keyof SiteText]).join("\n\n") : "";
  const tabCls = (on: boolean) => "min-h-[40px] px-3 rounded-lg border text-sm font-semibold " + (on ? "bg-ink-900 text-white border-ink-900" : "bg-white border-slate-300");
  const dirOf = lang === "he" ? "rtl" : "ltr";
  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {live ? <Badge tone="green">🌐 {tr("באתר")}</Badge> : skip ? <Badge tone="red">🔒 {tr("לא לציבור")}</Badge> : site ? <Badge tone="amber">✍ {tr("טיוטה")}</Badge> : <Badge tone="slate">{tr("לא הוכן")}</Badge>}
        <span className="text-slate-500">{row.cat}</span><span className="text-slate-500">· {row.by}</span><span className="text-slate-500" dir="ltr">· {fmtDate(row.answered_at)}</span>
        {live && site?.published_at && <span className="text-xs text-emerald-700 ms-auto" dir="ltr">{tr("פורסם")} {fmtDate(site.published_at)}</span>}
      </div>
      <details className="rounded-lg bg-slate-50 border p-3 text-sm" open={!pub}>
        <summary className="cursor-pointer font-semibold">🔒 {tr("השאלה והתשובה הפנימיות (לא מתפרסמות)")}</summary>
        <div className="mt-2 space-y-2" dir="ltr"><p className="font-medium">{row.q}</p><p className="whitespace-pre-line text-slate-700">{row.answer}</p></div>
      </details>
      {skip && <div className="text-sm text-amber-800 rounded-lg border border-amber-300 bg-amber-50 p-2" dir="ltr">⚠ {tr("אין בתשובה הזו תוכן לציבור")}: {site?.note}</div>}
      {pub && <div className="space-y-2">
        <div className="flex flex-wrap gap-2">{SITE_LANGS.map((l) => (<button key={l} type="button" className={tabCls(l === lang)} aria-pressed={l === lang} onClick={() => setLang(l)}>{LANG_NAME[l]}</button>))}</div>
        <input className={inputCls} dir={dirOf} value={pub[qk]} onChange={(e) => edit(qk, e.target.value)} aria-label={tr("שאלה לציבור")} />
        <textarea className={inputCls} dir={dirOf} rows={5} value={pub[ak]} onChange={(e) => edit(ak, e.target.value)} aria-label={tr("תשובה לציבור")} />
        {risks.length > 0 && <div className="flex flex-wrap items-center gap-2 text-sm text-red-700"><b>⛔ {tr("חוסם פרסום")}:</b>{risks.map((r) => (<span key={r} className="px-2 py-0.5 rounded-full border border-red-300 bg-red-50" dir="ltr">{r}</span>))}</div>}
        {blocked.length > 0 && <div className="flex flex-wrap items-center gap-2 text-sm text-red-700"><b>⛔ {tr("השרת חסם")}:</b>{blocked.map((r) => (<span key={r} className="px-2 py-0.5 rounded-full border border-red-300 bg-red-50" dir="ltr">{r}</span>))}</div>}
      </div>}
      {pub && <VideoBox site={pub} onSite={fromBox} onScene={(v) => setSite((s) => (s ? { ...s, video_scene: v } : s))} onUsage={(u) => { setUsage(u); onUsage(u); }} />}
      {pub && <ArticleBox id={row.id} article={row.article || null} onArticle={(x) => onArticle(row.id, x)} onUsage={(u) => { setUsage(u); onUsage(u); }} />}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={site ? btnGhost : btnPrimary} disabled={!!busy} onClick={() => post("prepare")}>{busy === "prepare" ? "⏳" : "✨"} {site ? tr("הכן מחדש") : tr("הכן גרסה לציבור")}</button>
        {pub && <button type="button" className={btnGhost} disabled={!!busy} onClick={() => post("save", textNow())}>💾 {tr("שמור")}</button>}
        {pub && !live && <button type="button" className={btnPrimary} disabled={!!busy || risks.length > 0} onClick={() => post("publish", textNow())}>✅ {tr("פרסם ב-www.sapirim.com")}</button>}
        {live && <button type="button" className={btnGhost} disabled={!!busy} onClick={() => post("unpublish", textNow())}>⏸ {tr("הורד מהאתר")}</button>}
        {pub && <button type="button" className={btnGhost} disabled={!!busy || risks.length > 0} onClick={async () => { await post("save", textNow()); await post("hub"); }}>{busy === "hub" ? "⏳" : "📅"} {pub.hub_sent_at ? tr("עדכן ב-Hub") : tr("שלח ליומן הפרסומים ב-Hub")}</button>}
        {msg && <span className="text-sm">{msg}</span>}
      </div>
      {pub?.hub_sent_at && <div className="text-xs text-slate-600">📅 {tr("נשלח ל-Hub")} <span dir="ltr">{fmtDate(pub.hub_sent_at)}</span> · <a className="underline" href="https://hub.marble-art.co.il/calendar" target="_blank" rel="noopener noreferrer">hub.marble-art.co.il/calendar</a></div>}
      {usage && <TokenMeter usage={usage} sessionTokens={session.tokens} sessionCost={session.cost} busy={busy === "prepare"} />}
      {pub && <ExportBar title={"www.sapirim.com · " + pub.q_en} text={exportText} filename={"site_answer_" + row.id + ".txt"} />}
    </Card>
  );
}
