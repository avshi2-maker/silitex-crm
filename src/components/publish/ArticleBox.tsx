"use client";
// ArticleBox.tsx (src/components/publish/ArticleBox.tsx) · created 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 📰 long article from one answer: ✨ write (English, then Hebrew / Italian / Russian — 4 short AI calls with progress) → edit title / Google description / body per language → ✅ publish to www.sapirim.com/<lang>/articles/<slug> / ⏸ take off. Same safety check as the answer. Export bar included; tokens go to the card's meter.
import { useEffect, useState } from "react";
import { Badge, inputCls, btnPrimary, btnGhost } from "@/components/ui";
import ExportBar from "@/components/ExportBar";
import { useLang } from "@/i18n";
import type { Usage } from "@/lib/types";
import type { SiteLang } from "@/lib/site-answers-types";
import { ART_ORDER, artRisk, hasText, plainOf, wordsOf, type ArtText, type SiteArticle } from "@/lib/site-articles-types";
const LANG_NAME: Record<SiteLang, string> = { en: "English", he: "עברית", it: "Italiano", ru: "Русский" };
const SITE = "https://www.sapirim.com";
type Props = { id: string; article: SiteArticle | null; onArticle: (a: SiteArticle) => void; onUsage: (u: Usage) => void };
export default function ArticleBox({ id, article, onArticle, onUsage }: Props) {
  const { t: tr } = useLang();
  const [art, setArt] = useState<SiteArticle | null>(article); const [lang, setLang] = useState<SiteLang>("he");
  const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [blocked, setBlocked] = useState<string[]>([]);
  useEffect(() => { setArt(article); }, [article]);
  const call = async (body: Record<string, unknown>): Promise<SiteArticle | null> => {
    try {
      const r = await fetch("/api/site-answers", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, ...body }) }); const j = await r.json();
      if (j.usage) onUsage(j.usage as Usage);
      if (j.article) { setArt(j.article as SiteArticle); onArticle(j.article as SiteArticle); return j.article as SiteArticle; }
      setMsg("⚠ " + (j.error || "error")); setBlocked((j.risks as string[]) || []); return null;
    } catch { setMsg("⚠ network"); return null; }
  };
  const writeAll = async () => {
    setMsg(""); setBlocked([]);
    for (let i = 0; i < ART_ORDER.length; i++) {
      const l = ART_ORDER[i]; setBusy("write"); setMsg("⏳ " + LANG_NAME[l] + " · " + (i + 1) + " / " + ART_ORDER.length);
      const a = await call({ action: "article", lang: l }); if (!a) { setBusy(""); return; }
    }
    setBusy(""); setMsg("✓ " + tr("המאמר נכתב — קראו ותקנו לפני פרסום"));
  };
  const act = async (action: string, done: string) => { if (!art) return; setBusy(action); setMsg(""); setBlocked([]); const a = await call({ action, art: art.t }); if (a) setMsg("✓ " + tr(done)); setBusy(""); };
  const edit = (k: keyof ArtText, v: string) => setArt((a) => (a ? { ...a, t: { ...a.t, [lang]: { title: "", desc: "", body: "", ...(a.t[lang] || {}), [k]: v } } } : a));
  const cur: ArtText = art?.t[lang] || { title: "", desc: "", body: "" };
  const live = art?.status === "live"; const risks = art ? artRisk(art) : []; const ready = !!art && hasText(art.t.en) && hasText(art.t.he);
  const dirOf = lang === "he" ? "rtl" : "ltr";
  const tabCls = (on: boolean) => "min-h-[40px] px-3 rounded-lg border text-sm font-semibold " + (on ? "bg-ink-900 text-white border-ink-900" : "bg-white border-slate-300");
  const exportText = art ? ART_ORDER.filter((l) => hasText(art.t[l])).map((l) => { const x = art.t[l] as ArtText; return LANG_NAME[l] + "\n" + x.title + "\n" + x.desc + "\n\n" + plainOf(x.body); }).join("\n\n———\n\n") : "";
  return (
    <div className="rounded-xl border border-slate-300 bg-white p-3 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <b>📰 {tr("מאמר לאתר (Google)")}</b>
        {art && (live ? <Badge tone="green">🌐 {tr("המאמר באתר")}</Badge> : <Badge tone="amber">✍ {tr("טיוטה")}</Badge>)}
        <button type="button" className={(art ? btnGhost : btnPrimary) + " ms-auto"} disabled={!!busy} onClick={writeAll}>{busy === "write" ? "⏳" : "✨"} {art ? tr("כתוב מחדש (4 שפות)") : tr("כתוב מאמר ב-4 שפות")}</button>
      </div>
      {!art && <p className="text-sm text-slate-600">{tr("מאמר ארוך מהתשובה הזו — דף משלו באתר, בארבע שפות, עם הסרטון למעלה. יותר ביטויי חיפוש בגוגל.")}</p>}
      {art && <div className="space-y-2">
        <div className="flex flex-wrap gap-2">{ART_ORDER.map((l) => (<button key={l} type="button" className={tabCls(l === lang)} aria-pressed={l === lang} onClick={() => setLang(l)}>{LANG_NAME[l]}{hasText(art.t[l]) ? "" : " ·  —"}</button>))}</div>
        <label className="block text-xs font-semibold text-slate-600">{tr("כותרת")} <span dir="ltr">({cur.title.length} / 70)</span><input className={inputCls} dir={dirOf} value={cur.title} onChange={(e) => edit("title", e.target.value)} /></label>
        <label className="block text-xs font-semibold text-slate-600">{tr("תיאור לגוגל")} <span dir="ltr">({cur.desc.length} / 155)</span><input className={inputCls} dir={dirOf} value={cur.desc} onChange={(e) => edit("desc", e.target.value)} /></label>
        <label className="block text-xs font-semibold text-slate-600">{tr("גוף המאמר")} <span dir="ltr">({wordsOf(cur.body)} {tr("מילים")})</span><textarea className={inputCls} dir={dirOf} rows={14} value={cur.body} onChange={(e) => edit("body", e.target.value)} /></label>
        <p className="text-xs text-slate-500">{tr("כותרת פרק: שורה שמתחילה ב-## · תבליט: שורה שמתחילה במקף. פרטי הקשר והסרטון מתווספים בדף אוטומטית.")}</p>
        {risks.length > 0 && <div className="flex flex-wrap items-center gap-2 text-sm text-red-700"><b>⛔ {tr("חוסם פרסום")}:</b>{risks.map((r) => (<span key={r} className="px-2 py-0.5 rounded-full border border-red-300 bg-red-50" dir="ltr">{r}</span>))}</div>}
        {blocked.length > 0 && <div className="flex flex-wrap items-center gap-2 text-sm text-red-700"><b>⛔ {tr("השרת חסם")}:</b>{blocked.map((r) => (<span key={r} className="px-2 py-0.5 rounded-full border border-red-300 bg-red-50" dir="ltr">{r}</span>))}</div>}
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={btnGhost} disabled={!!busy} onClick={() => act("article_save", "המאמר נשמר")}>💾 {tr("שמור מאמר")}</button>
          {!live && <button type="button" className={btnPrimary} disabled={!!busy || risks.length > 0 || !ready} onClick={() => act("article_publish", "המאמר פורסם באתר")}>✅ {tr("פרסם מאמר באתר")}</button>}
          {live && <button type="button" className={btnGhost} disabled={!!busy} onClick={() => act("article_unpublish", "המאמר ירד מהאתר")}>⏸ {tr("הורד מאמר מהאתר")}</button>}
          {live && <a className="underline text-sm" dir="ltr" href={SITE + "/" + lang + "/articles/" + art.slug} target="_blank" rel="noopener noreferrer">↗ www.sapirim.com/{lang}/articles/{art.slug}</a>}
        </div>
        <ExportBar title={"www.sapirim.com · " + (art.t.en?.title || art.slug)} text={exportText} filename={"site_article_" + id + ".txt"} />
      </div>}
      {msg && <div className="text-sm">{msg}</div>}
    </div>
  );
}
