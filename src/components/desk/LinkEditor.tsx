"use client";
// LinkEditor.tsx (src/components/desk/LinkEditor.tsx) · created 09.12.2026 05:55 (Asia/Jerusalem) — v1.50.0 🔗 add links to a new Desk question: quick picks (www.sapirim.com in IT / EN / presentations) or any https address + a short label. The links travel with the question as buttons, untouched by the AI rewrite.
import { useState } from "react";
import { useLang } from "@/i18n";
import { inputCls, btnGhost } from "@/components/ui";
import type { DeskLink } from "./LinkChips";
const QUICK: DeskLink[] = [
  { label: "www.sapirim.com (Italiano)", url: "https://www.sapirim.com/it" },
  { label: "www.sapirim.com (English)", url: "https://www.sapirim.com/en" },
  { label: "Presentations", url: "https://www.sapirim.com/it/presentations" },
];
export default function LinkEditor({ links, setLinks }: { links: DeskLink[]; setLinks: (l: DeskLink[]) => void }) {
  const { t: tr } = useLang();
  const [open, setOpen] = useState(false); const [url, setUrl] = useState(""); const [label, setLabel] = useState(""); const [err, setErr] = useState("");
  const add = (l: DeskLink) => { if (!links.some((x) => x.url === l.url)) setLinks([...links, l].slice(0, 6)); };
  const addOwn = () => { let u = url.trim(); if (!/^https?:\/\//i.test(u)) u = "https://" + u; u = u.replace(/^http:\/\//i, "https://"); try { new URL(u); } catch { setErr(tr("כתובת לא תקינה")); return; } add({ label: label.trim().slice(0, 60), url: u }); setUrl(""); setLabel(""); setErr(""); };
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={btnGhost} onClick={() => setOpen(!open)}>🔗 {tr("להוסיף קישור")}</button>
        {links.map((l) => <span key={l.url} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border bg-sky-50 text-sm" dir="ltr">🔗 {l.label || l.url}<button type="button" aria-label={tr("להסיר קישור")} className="ms-1 text-red-700 font-bold" onClick={() => setLinks(links.filter((x) => x.url !== l.url))}>✕</button></span>)}
      </div>
      {open && <div className="rounded-lg border bg-slate-50 p-2 space-y-2">
        <div className="flex flex-wrap gap-2">{QUICK.map((l) => <button key={l.url} type="button" className={btnGhost} onClick={() => add(l)} dir="ltr">+ {l.label}</button>)}</div>
        <div className="flex flex-wrap items-center gap-2"><input className={inputCls + " !w-80"} dir="ltr" placeholder="https://…" value={url} onChange={(e) => setUrl(e.target.value)} /><input className={inputCls + " !w-56"} dir="ltr" placeholder={tr("שם הכפתור (לא חובה)")} value={label} onChange={(e) => setLabel(e.target.value)} /><button type="button" className={btnGhost} disabled={url.trim().length < 4} onClick={addOwn}>{tr("להוסיף")}</button>{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>
      </div>}
    </div>
  );
}
