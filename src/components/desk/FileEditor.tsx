"use client";
// FileEditor.tsx (src/components/desk/FileEditor.tsx) · created 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 📎 attach files to a question / follow-up for Silitex: Excel, CSV, PDF, Word, pictures, MP4. Button, drag & drop, or Ctrl+V of a screenshot. Straight to Cloudinary (signed). Up to 8 files · documents 10 MB · pictures 20 MB · video 100 MB.
import { useRef, useState } from "react";
import { useLang } from "@/i18n";
import { btnGhost } from "@/components/ui";
import type { FqFile } from "@/lib/fq-types";
import { uploadDeskFile } from "./upload";
import { iconOf } from "./FileChips";
const OK = /\.(xlsx?|csv|pdf|docx?|png|jpe?g|webp|mp4|mov)$/i; const MAX = 8;
const cap = (n: string) => (/\.(mp4|mov)$/i.test(n) ? 100 : /\.(png|jpe?g|webp)$/i.test(n) ? 20 : 10);
export default function FileEditor({ id, files, setFiles, onBusy }: { id: string; files: FqFile[]; setFiles: (f: FqFile[]) => void; onBusy?: (b: boolean) => void }) {
  const { t: tr } = useLang(); const pick = useRef<HTMLInputElement>(null);
  const [now, setNow] = useState(""); const [err, setErr] = useState(""); const [over, setOver] = useState(false);
  const add = async (list: File[]) => {
    if (!list.length || now) return; setErr(""); onBusy?.(true); const done = [...files]; const bad: string[] = [];
    for (const [i, f] of list.entries()) {
      if (done.length >= MAX) { bad.push(tr("אפשר לצרף עד 8 קבצים")); break; }
      if (!OK.test(f.name)) { bad.push(f.name + " — " + tr("סוג הקובץ לא נתמך")); continue; }
      if (f.size > cap(f.name) * 1024 * 1024) { bad.push(f.name + " — " + tr("הקובץ גדול מדי, המקסימום") + " " + cap(f.name) + " MB"); continue; }
      setNow(i + 1 + "/" + list.length + " · " + f.name);
      try { done.push(await uploadDeskFile(id, f, false, cap(f.name))); setFiles([...done]); } catch (e: unknown) { bad.push(f.name + " — " + (e instanceof Error ? e.message : "upload")); }
    }
    setNow(""); setErr(bad.join(" · ")); onBusy?.(false); if (pick.current) pick.current.value = "";
  };
  const paste = (e: React.ClipboardEvent) => { const l = Array.from(e.clipboardData.files); if (l.length) { e.preventDefault(); void add(l.map((f, i) => (OK.test(f.name) && f.name !== "image.png" ? f : new File([f], "screenshot-" + Date.now().toString(36) + (i || "") + ".png", { type: f.type })))); } };
  const box = "rounded-xl border-2 border-dashed p-2 flex flex-wrap items-center gap-2 " + (over ? "border-brand-500 bg-pink-50" : "border-slate-300 bg-slate-50");
  return (
    <div className={box} tabIndex={0} onPaste={paste} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); void add(Array.from(e.dataTransfer.files)); }}>
      <input ref={pick} type="file" multiple className="hidden" accept=".xls,.xlsx,.csv,.pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.mp4,.mov" onChange={(e) => void add(Array.from(e.target.files || []))} />
      <button type="button" className={btnGhost + " min-h-[40px]"} disabled={!!now} onClick={() => pick.current?.click()}>📎 {now ? tr("מעלה…") : tr("לצרף קבצים")}</button>
      {now ? <span className="text-xs text-slate-600" dir="ltr">⏳ {now}</span> : <span className="text-xs text-slate-600">{tr("Excel, CSV, PDF, Word, תמונות, MP4 — אפשר גם לגרור לכאן")}</span>}
      {files.map((f) => <span key={f.url} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border bg-white text-sm break-all" dir="ltr">{iconOf(f.name)} {f.name}<button type="button" aria-label={tr("להסיר") + " " + f.name} className="ms-1 min-w-[28px] min-h-[28px] text-red-700 font-bold" disabled={!!now} onClick={() => setFiles(files.filter((x) => x.url !== f.url))}>✕</button></span>)}
      {err && <span className="basis-full text-sm text-red-700">⚠ {err}</span>}
    </div>
  );
}
