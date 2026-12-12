"use client";
// VideoBox.tsx (src/components/publish/VideoBox.tsx) · created 12.12.2026 08:20 (Asia/Jerusalem) — v1.60.0 🎬 short clip for a published answer: ① scene (AI, footage only, editable) → ② ready prompt for the video tool (silent, no text) + copy → ③ thin logo frame PNG → ④ upload the finished clip (browser → Cloudinary) → the site plays it above the answer. Also the base for social posts.
import { useRef, useState } from "react";
import { inputCls, btnPrimary, btnGhost } from "@/components/ui";
import { useLang } from "@/i18n";
import type { Usage } from "@/lib/types";
import type { SiteAnswer } from "@/lib/site-answers-types";
import { BRAND, FORMATS, HOW_TO, buildVideoPrompt } from "@/lib/video-brief";
import { bakeOverlay } from "@/lib/overlay-bake";
import { uploadDeskFile } from "@/components/desk/upload";
type Props = { site: SiteAnswer; onSite: (s: SiteAnswer) => void; onScene: (v: string) => void; onUsage: (u: Usage) => void };
export default function VideoBox({ site, onSite, onScene, onUsage }: Props) {
  const { t: tr } = useLang();
  const [format, setFormat] = useState<string>("16:9"); const [title, setTitle] = useState(BRAND.title); const [subtitle, setSubtitle] = useState(site.q_he || BRAND.subtitle);
  const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const fileRef = useRef<HTMLInputElement>(null);
  const scene = site.video_scene || ""; const prompt = scene ? buildVideoPrompt(scene, format) : "";
  const call = async (body: Record<string, unknown>, tag: string) => {
    setBusy(tag); setMsg("");
    try {
      const r = await fetch("/api/site-answers", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: site.id, ...body }) }); const j = await r.json();
      if (j.usage) onUsage(j.usage as Usage);
      if (j.site) { onSite(j.site as SiteAnswer); setMsg("✓"); } else setMsg("⚠ " + (j.error || "error"));
    } catch { setMsg("⚠ network"); }
    setBusy("");
  };
  const copy = () => { navigator.clipboard.writeText(prompt).then(() => setMsg("✓ " + tr("הועתק"))).catch(() => setMsg("⚠")); };
  const frame = async () => {
    setBusy("frame"); setMsg("");
    try { const b = await bakeOverlay(title, subtitle, format); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "sapirim-video-frame-" + format.replace(":", "x") + ".png"; a.click(); }
    catch { setMsg("⚠ " + tr("יצירת שכבת הלוגו נכשלה")); }
    setBusy("");
  };
  const upload = async (file?: File) => {
    if (!file) return; if (!/^video\//.test(file.type)) { setMsg("⚠ " + tr("קובץ וידאו בלבד (MP4)")); return; }
    setBusy("clip"); setMsg("");
    try { const up = await uploadDeskFile(site.id, file); await call({ action: "clip", url: up.url }, "clip"); }
    catch (e: unknown) { setMsg("⚠ " + (e instanceof Error ? e.message : "upload")); setBusy(""); }
    if (fileRef.current) fileRef.current.value = "";
  };
  const chip = (on: boolean) => "min-h-[40px] px-3 rounded-lg border text-sm font-semibold " + (on ? "bg-ink-900 text-white border-ink-900" : "bg-white border-slate-300");
  return (
    <div className="rounded-xl border border-slate-300 bg-slate-50 p-3 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <b>🎬 {tr("סרטון קצר לתשובה")}</b>
        {FORMATS.map((f) => (<button key={f.id} type="button" className={chip(format === f.id)} aria-pressed={format === f.id} onClick={() => setFormat(f.id)}>{f.label}</button>))}
        <button type="button" className={btnGhost + " ms-auto"} disabled={!!busy} onClick={() => call({ action: "scene" }, "scene")}>{busy === "scene" ? "⏳" : "✨"} {scene ? tr("סצנה חדשה") : tr("כתוב סצנה לסרטון")}</button>
      </div>
      {scene && <>
        <textarea className={inputCls} dir="ltr" rows={3} value={scene} onChange={(e) => onScene(e.target.value)} aria-label={tr("סצנה (אנגלית, צילום בלבד)")} />
        <pre className="whitespace-pre-wrap text-sm bg-ink-900 text-white rounded-lg p-3" dir="ltr">{prompt}</pre>
        <div className="grid md:grid-cols-2 gap-2">
          <input className={inputCls} dir="rtl" value={title} onChange={(e) => setTitle(e.target.value)} aria-label={tr("כותרת בשכבת הלוגו")} />
          <input className={inputCls} dir="rtl" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} aria-label={tr("תת-כותרת בשכבת הלוגו")} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={btnPrimary} onClick={copy}>📋 {tr("העתק פרומפט")}</button>
          <button type="button" className={btnGhost} disabled={!!busy} onClick={frame}>{busy === "frame" ? "⏳" : "⬇"} {tr("שכבת לוגו דקה (PNG)")}</button>
          <input ref={fileRef} type="file" accept="video/mp4,video/quicktime,video/webm" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
          <button type="button" className={btnGhost} disabled={!!busy} onClick={() => fileRef.current?.click()}>{busy === "clip" ? "⏳" : "⬆"} {site.video_url ? tr("החלף סרטון") : tr("העלה את הסרטון המוכן")}</button>
          {site.video_url && <button type="button" className={btnGhost} disabled={!!busy} onClick={() => call({ action: "clip", url: "" }, "clip")}>✖ {tr("הסר סרטון")}</button>}
          {msg && <span className="text-sm">{msg}</span>}
        </div>
        <ol className="text-xs text-slate-600 list-decimal ps-5 space-y-0.5" dir="ltr">{HOW_TO.map((h) => (<li key={h}>{tr(h)}</li>))}</ol>
      </>}
      {site.video_url && <video src={site.video_url} controls muted playsInline preload="metadata" className="w-full max-w-md rounded-xl bg-black" />}
    </div>
  );
}
