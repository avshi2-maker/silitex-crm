"use client";
// page.tsx (src/app/techdocs/page.tsx) · updated 13.12.2026 17:20 (Asia/Jerusalem) — v1.71.0 🏷 a product name on every sheet: the label shows the product (⚠ amber = not a website product), a click changes it (list of the website products), ↺ back to automatic · 🌐 link to the product page · updated 13.12.2026 17:10 (Asia/Jerusalem) — v1.69.0 📋 link to the documents checklist (all website products × TDS / SDS) · updated 13.12.2026 16:20 (Asia/Jerusalem) — v1.68.2 🔄 read a sheet again (re-checks its kind and price) · 💶 a file that holds a real price opens the price-list quote reader with its text · updated 13.12.2026 15:30 (Asia/Jerusalem) — v1.68.0 ZIP: every file is fetched through /api/desk/file (6 files stored as 'raw' were missing from the ZIP) · updated 13.12.2026 14:40 (Asia/Jerusalem) — v1.67.0 🌐 publish a read TDS / SDS for download on www.sapirim.com (per sheet, or all that are ready) · created 13.12.2026 13:40 (Asia/Jerusalem) — v1.66.0 📎 TECHNICAL DOCUMENTS: every TDS / SDS / CoA Silitex attached to a Desk answer, in one list — open one, ⬇ download all as a ZIP, 📚 read the texts into the knowledge base (the CRM's AI and, for TDS / SDS without prices, the website's AI answer from them).
import { useEffect, useRef, useState } from "react";
import { Card, H1, Badge, inputCls, btnPrimary, btnGhost } from "@/components/ui";
import { useLang } from "@/i18n";
import { fileHref, stamp } from "@/lib/desk-types";
import { KIND_HE, zipName, canPublish, type DocKind, type TechDoc } from "@/lib/desk-docs-types";
import { zipStore } from "@/lib/zip-store";
type F = "all" | DocKind;
const FILTERS: F[] = ["all", "TDS", "SDS", "CoA", "other"];
const ddmmyyyy = () => { const d = new Date(); return String(d.getDate()).padStart(2, "0") + String(d.getMonth() + 1).padStart(2, "0") + d.getFullYear(); };
export default function TechDocsPage() {
  const { t: tr } = useLang();
  const [docs, setDocs] = useState<TechDoc[] | null>(null); const [err, setErr] = useState(""); const [f, setF] = useState<F>("all"); const [find, setFind] = useState("");
  const [names, setNames] = useState<string[]>([]); const [edit, setEdit] = useState<{ url: string; v: string } | null>(null);
  const [run, setRun] = useState<{ what: "zip" | "kb"; done: number; total: number; failed: number } | null>(null); const [notes, setNotes] = useState<Record<string, string>>({}); const stop = useRef(false);
  const load = () => fetch("/api/desk/docs", { cache: "no-store" }).then((r) => r.json()).then((j) => { if (j.error) setErr(String(j.error)); else { setDocs((j.docs as TechDoc[]) || []); setNames((j.names as string[]) || []); } }).catch(() => setErr("network"));
  useEffect(() => { load(); }, []);
  const s = find.trim().toLowerCase();
  const list = (docs || []).filter((d) => (f === "all" || d.kind === f) && (!s || (d.name + " " + d.product + " " + d.project + " " + d.q).toLowerCase().includes(s)));
  const todo = list.filter((d) => !d.kb); const busy = !!run && run.done < run.total;
  const zip = async () => {
    stop.current = false; let failed = 0; const files: { name: string; data: Uint8Array }[] = []; setRun({ what: "zip", done: 0, total: list.length, failed: 0 });
    for (let i = 0; i < list.length && !stop.current; i++) {
      try { const r = await fetch("/api/desk/file?u=" + encodeURIComponent(list[i].url)); if (!r.ok) throw new Error(String(r.status)); files.push({ name: zipName(list[i]), data: new Uint8Array(await r.arrayBuffer()) }); } catch { failed++; }
      setRun({ what: "zip", done: i + 1, total: list.length, failed });
    }
    if (files.length) { const a = document.createElement("a"); a.href = URL.createObjectURL(zipStore(files)); a.download = "silitex_documents_" + ddmmyyyy() + ".zip"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
    setRun((x) => (x ? { ...x, total: x.done } : x));
  };
  const readOne = async (d: TechDoc): Promise<boolean> => {
    try { const r = await fetch("/api/desk/docs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: d.url }) }); const j = await r.json();
      if (j.ok) { setDocs((x) => (x || []).map((y) => (y.url === d.url ? { ...y, kind: j.type === "TDS" ? "TDS" : j.type === "MSDS" ? "SDS" : y.kind, kb: { chars: Number(j.chars) || 0, type: String(j.type || "") } } : y))); setNotes((n) => ({ ...n, [d.url]: "" })); return true; }
      setNotes((n) => ({ ...n, [d.url]: String(j.error || "error") })); return false;
    } catch { setNotes((n) => ({ ...n, [d.url]: "network" })); return false; }
  };
  const site = async (d: TechDoc, on: boolean): Promise<boolean> => {
    try { const r = await fetch("/api/desk/docs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: d.url, site: on }) }); const j = await r.json();
      if (j.ok) { setDocs((x) => (x || []).map((y) => (y.url === d.url ? { ...y, site: on } : y))); setNotes((n) => ({ ...n, [d.url]: "" })); return true; }
      setNotes((n) => ({ ...n, [d.url]: String(j.error || "error") })); return false;
    } catch { setNotes((n) => ({ ...n, [d.url]: "network" })); return false; }
  };
  const rename = async (d: TechDoc, product: string) => {
    try { const r = await fetch("/api/desk/docs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: d.url, product }) }); const j = await r.json();
      if (j.ok) { setDocs((x) => (x || []).map((y) => (y.url === d.url ? { ...y, product: String(j.product || ""), slug: String(j.slug || ""), hand: !!j.hand } : y))); setNotes((n) => ({ ...n, [d.url]: "" })); setEdit(null); }
      else setNotes((n) => ({ ...n, [d.url]: String(j.error || "error") }));
    } catch { setNotes((n) => ({ ...n, [d.url]: "network" })); }
  };
  const noPage = (docs || []).filter((d) => (d.kind === "TDS" || d.kind === "SDS") && !d.slug).length;
  const ready = list.filter((d) => canPublish(d) && !d.site);
  const siteAll = async () => { for (const d of ready) await site(d, true); };
  const readAll = async () => {
    stop.current = false; let failed = 0; const ids = todo.slice(); setRun({ what: "kb", done: 0, total: ids.length, failed: 0 });
    for (let i = 0; i < ids.length && !stop.current; i++) { if (!(await readOne(ids[i]))) failed++; setRun({ what: "kb", done: i + 1, total: ids.length, failed }); }
    setRun((x) => (x ? { ...x, total: x.done } : x));
  };
  const count = (k: F) => (docs || []).filter((d) => k === "all" || d.kind === k).length;
  const tabCls = (on: boolean) => "min-h-[44px] px-4 rounded-xl border-2 text-sm font-bold " + (on ? "bg-ink-900 text-white border-ink-900" : "bg-white text-ink-900 border-slate-300 hover:border-ink-900");
  const kbLabel = (d: TechDoc) => (d.kb ? (d.kb.type === "SALES" ? "🔒 " + tr("במאגר — פנימי בלבד (יש מחיר)") : d.kb.type === "TDS" || d.kb.type === "MSDS" ? "✓ " + tr("במאגר — CRM + אתר") : "✓ " + tr("במאגר — CRM")) : "");
  return (
    <div className="space-y-4">
      <H1 sub={tr("כל ה-TDS, ה-SDS וה-CoA ש-Silitex צירפה לתשובות בדסק. פתיחה, הורדה של הכול כ-ZIP, וקריאת הטקסט למאגר הידע.")}>📎 {tr("מסמכים טכניים")}</H1>
      <div className="flex flex-wrap gap-2">{FILTERS.map((k) => (<button key={k} type="button" className={tabCls(f === k)} aria-pressed={f === k} onClick={() => setF(k)}>{k === "all" ? tr("הכל") : tr(KIND_HE[k])} · <span dir="ltr">{count(k)}</span></button>))}</div>
      <Card className="flex flex-wrap items-center gap-3">
        <input className={inputCls + " !w-64"} placeholder={tr("חיפוש: מוצר, קובץ, #SPR")} value={find} onChange={(e) => setFind(e.target.value)} aria-label={tr("חיפוש")} />
        <a className={btnGhost} href="/desk/docs">📋 {tr("רשימת מעקב: כל מוצרי האתר × TDS / SDS")}</a>
        {!busy && <button type="button" className={btnPrimary} disabled={!list.length} onClick={zip}>⬇ {tr("הורד הכל כ-ZIP")} (<span dir="ltr">{list.length}</span>)</button>}
        {!busy && todo.length > 0 && <button type="button" className={btnGhost} onClick={readAll}>📚 {tr("קרא למאגר הידע")} (<span dir="ltr">{todo.length}</span>)</button>}
        {!busy && ready.length > 0 && <button type="button" className={btnGhost} onClick={siteAll}>🌐 {tr("פרסם באתר את כל המוכנים")} (<span dir="ltr">{ready.length}</span>)</button>}
        {busy && <button type="button" className={btnGhost} onClick={() => { stop.current = true; }}>⏹ {tr("עצור")}</button>}
        {run && <span className="text-sm" dir="ltr">{busy ? "⏳" : "✓"} {run.what === "zip" ? "ZIP" : "KB"} {run.done} / {run.total}{run.failed > 0 ? " · ⚠ " + run.failed : ""}</span>}
      </Card>
      <datalist id="site-products">{names.map((n) => (<option key={n} value={n} />))}</datalist>
      <p className="text-xs text-slate-500">🏷 {tr("לכל מסמך יש שם מוצר: נמצא אוטומטית מקוד Silitex או מהשם שבקובץ, ואפשר לשנות בלחיצה על התווית. מסמך של מוצר שבאתר מופיע גם בדף המוצר שלו ככפתור הורדה.")}{noPage > 0 && <> · <b>⚠ <span dir="ltr">{noPage}</span> {tr("דפי TDS / SDS של מוצר שאינו באתר")}</b></>}</p>
      <p className="text-xs text-slate-500">🌐 {tr("להורדה באתר: רק דף TDS / SDS שנקרא למאגר ואין בו מחיר, ורק אחרי הלחיצה שלך. הדף באתר: www.sapirim.com/he/documents")}</p>
      <p className="text-xs text-slate-500">{tr("במאגר — CRM + אתר: דפי TDS / SDS ללא מחיר; ה-AI של האתר עונה מהם. קובץ שיש בו מחיר נשאר פנימי. קובץ חדש בתשובה נקרא למאגר אוטומטית.")}</p>
      {err && <Card className="text-sm text-red-700">⚠ {err}</Card>}
      {!docs && !err && <Card className="text-sm text-slate-500">⏳</Card>}
      {docs && !list.length && <Card className="text-sm text-slate-500">{tr("אין מסמכים — הם מופיעים כאן כש-Silitex מצרפת קובץ לתשובה.")}</Card>}
      {list.map((d) => (
        <Card key={d.url} className="flex flex-wrap items-center gap-2 text-sm">
          <Badge tone={d.kind === "TDS" ? "blue" : d.kind === "SDS" ? "amber" : "slate"}>{d.kind === "other" ? tr("אחר") : d.kind}</Badge>
          <a href={fileHref(d.url)} target="_blank" rel="noopener" className="font-semibold underline text-brand-700" dir="ltr">📎 {d.name}</a>
          {edit?.url === d.url ? <form className="flex flex-wrap items-center gap-1" onSubmit={(e) => { e.preventDefault(); rename(d, edit.v); }}>
              <input className={inputCls + " !w-56"} dir="ltr" list="site-products" autoFocus value={edit.v} onChange={(e) => setEdit({ url: d.url, v: e.target.value })} aria-label={tr("שם המוצר של המסמך")} placeholder={tr("שם המוצר")} />
              <button type="submit" className={btnPrimary}>✓ {tr("שמור")}</button>
              {d.hand && <button type="button" className={btnGhost} onClick={() => rename(d, "")}>↺ {tr("שם אוטומטי")}</button>}
              <button type="button" className={btnGhost} onClick={() => setEdit(null)}>✕ {tr("ביטול")}</button></form>
            : <button type="button" className={"min-h-[44px] px-3 rounded-full border text-sm " + (d.slug ? "bg-white" : "bg-amber-50 border-amber-400")} dir="ltr" title={d.slug ? tr("מוצר באתר — לחיצה לשינוי השם") : tr("אין מוצר כזה באתר — לחיצה לבחירת מוצר")} onClick={() => setEdit({ url: d.url, v: d.product })}>🏷 {d.product || "—"}{d.hand ? " ✎" : ""}{!d.slug && (d.kind === "TDS" || d.kind === "SDS") ? " ⚠" : ""}</button>}
          {d.slug && edit?.url !== d.url && <a href={"https://www.sapirim.com/he/products/" + d.slug} target="_blank" rel="noopener" className="text-xs underline" title={tr("דף המוצר באתר")}>🌐 {tr("דף המוצר")}</a>}
          {d.project && <a href={"/projects/" + d.project} className="px-2 py-0.5 rounded-full border bg-white underline" dir="ltr">#{d.project}</a>}
          <span className="text-xs text-slate-500" dir="ltr">{d.by} · {stamp(d.at)}</span>
          <span className="ms-auto flex items-center gap-2">
            {d.kb?.type === "SALES" && <a className={btnGhost} href={"/pricelist?doc=" + encodeURIComponent(d.id) + (d.project ? "&ref=" + encodeURIComponent(d.project) : "")}>💶 {tr("הוסף למחירון")}</a>}
            {d.kb && <button type="button" className={btnGhost} disabled={busy} title={tr("קרא מחדש")} aria-label={tr("קרא מחדש")} onClick={() => readOne(d)}>🔄</button>}
            {d.kb ? <span className="text-xs text-emerald-700">{kbLabel(d)}</span> : <button type="button" className={btnGhost} disabled={busy} onClick={() => readOne(d)}>📚 {tr("קרא למאגר")}</button>}
            {d.site ? <><Badge tone="green">🌐 {tr("באתר")}</Badge><button type="button" className={btnGhost} onClick={() => site(d, false)}>⏸ {tr("הורד מהאתר")}</button></> : canPublish(d) ? <button type="button" className={btnGhost} onClick={() => site(d, true)}>🌐 {tr("פרסם באתר")}</button> : null}
            {notes[d.url] && <span className="text-xs text-red-700">⚠ {notes[d.url]}</span>}
          </span>
        </Card>))}
    </div>
  );
}
