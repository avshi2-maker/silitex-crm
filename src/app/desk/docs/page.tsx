"use client";
// page.tsx (src/app/desk/docs/page.tsx) · updated 15.12.2026 07:10 (Asia/Jerusalem) — v1.75.0 📥 bulk drop: drag or choose any number of PDF files — each is filed under its product by the code in its name; the list shows Filed / Sapirim checks per file · updated 13.12.2026 13:40 (Asia/Jerusalem) — v1.70.0 ✕ next to a sheet uploaded here takes it back (asks first); "Removed sheets" at the bottom puts one back · created 13.12.2026 17:10 (Asia/Jerusalem) — v1.69.0 📋 DOCUMENTS CHECKLIST (Federica / Eleonora and Avshi): every product on www.sapirim.com with its TDS and SDS — ✓ received (file, date) or an upload button. Progress on top, "missing only", search, and a CSV of the whole list to follow internally. English / Italian / Russian on the partner side.
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n";
import { stamp } from "@/lib/desk-types";
import { uploadDeskFile } from "@/components/desk/upload";
import type { TrackRow, Tracker } from "@/lib/desk-tracker";
const btn = "min-h-[44px] px-4 rounded-xl border border-ink-900 bg-white text-sm font-semibold hover:bg-slate-50 disabled:opacity-40";
export default function DocsChecklist() {
  const { t: tr } = useLang();
  const [data, setData] = useState<Tracker | null>(null); const [err, setErr] = useState(""); const [find, setFind] = useState(""); const [missing, setMissing] = useState(true); const [busy, setBusy] = useState(""); const [note, setNote] = useState("");
  const many = useRef<HTMLInputElement>(null); const [drop, setDrop] = useState<{ name: string; state: "wait" | "ok" | "check" | "err"; info: string }[]>([]); const [over, setOver] = useState(false);
  const pick = useRef<HTMLInputElement>(null); const target = useRef<{ product: string; kind: "TDS" | "SDS" } | null>(null);
  const load = () => fetch("/api/desk/tracker", { cache: "no-store" }).then((r) => r.json()).then((j) => setData(j as Tracker)).catch(() => setErr("The list could not be loaded. Please refresh."));
  useEffect(() => { load(); }, []);
  const choose = (product: string, kind: "TDS" | "SDS") => { target.current = { product, kind }; pick.current?.click(); };
  const upload = async (files: FileList | null) => {
    const t = target.current; const f = files?.[0]; if (!t || !f) return; setBusy(t.product + t.kind); setNote("");
    try { const up = await uploadDeskFile("docs", f); const r = await fetch("/api/desk/tracker", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ product: t.product, kind: t.kind, file: up }) }); const j = await r.json(); if (!r.ok || !j.ok) throw new Error(j.error || "not saved");
      setData((d) => (d ? { ...d, tds: d.tds + (t.kind === "TDS" ? 1 : 0), sds: d.sds + (t.kind === "SDS" ? 1 : 0), rows: d.rows.map((x) => (x.product === t.product ? { ...x, [t.kind === "TDS" ? "tds" : "sds"]: { name: f.name, at: new Date().toISOString(), by: "" } } : x)) } : d)); setNote("✓ " + t.product + " · " + t.kind); }
    catch (e: unknown) { setNote("⚠ " + (e instanceof Error ? e.message : "upload failed")); }
    setBusy(""); if (pick.current) pick.current.value = "";
  };
  const bulk = async (files: FileList | null) => {
    const list = Array.from(files || []).slice(0, 300); if (!list.length || busy) return; setBusy("bulk"); setNote("");
    setDrop(list.map((f) => ({ name: f.name, state: "wait", info: "" })));
    const set = (i: number, state: "ok" | "check" | "err", info: string) => setDrop((d) => d.map((x, k) => (k === i ? { ...x, state, info } : x)));
    for (let i = 0; i < list.length; i++) { const f = list[i];
      if (!/\.pdf$/i.test(f.name)) { set(i, "err", tr("PDF files only")); continue; }
      try { const up = await uploadDeskFile("docs", f); const r = await fetch("/api/desk/tracker", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ bulk: true, file: up }) }); const j = await r.json(); if (!r.ok || !j.ok) throw new Error(j.error || "not saved");
        set(i, j.matched ? "ok" : "check", j.matched ? String(j.product) + " · " + String(j.kind) : tr("Product not recognised — Sapirim will file it")); }
      catch (e: unknown) { set(i, "err", e instanceof Error ? e.message : "upload failed"); } }
    await load(); setBusy(""); if (many.current) many.current.value = "";
  };
  const act = async (body: Record<string, string>, ask: string) => { if (ask && !window.confirm(ask)) return; setBusy("x"); setNote("");
    try { const r = await fetch("/api/desk/tracker", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok || !j.ok) throw new Error(j.error || "not saved"); await load(); }
    catch (e: unknown) { setNote("⚠ " + (e instanceof Error ? e.message : "not saved")); }
    setBusy(""); };
  const csv = () => { if (!data) return; const q = (s: string) => '"' + s.replace(/"/g, '""') + '"';
    const lines = ["Product,Code,Sector,TDS,TDS file,SDS,SDS file", ...data.rows.map((r) => [q(r.product), q(r.code), q(r.sector), r.tds ? "received" : "MISSING", q(r.tds?.name || ""), r.sds ? "received" : "MISSING", q(r.sds?.name || "")].join(","))];
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" })); a.download = "sapirim_tds_sds_checklist.csv"; a.click(); };
  const s = find.trim().toLowerCase();
  const list = (data?.rows || []).filter((r) => (!missing || !r.tds || !r.sds) && (!s || (r.product + " " + r.code + " " + r.sector).toLowerCase().includes(s)));
  const cell = (r: TrackRow, kind: "TDS" | "SDS") => { const g = kind === "TDS" ? r.tds : r.sds; const k = r.product + kind;
    return g ? <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs" title={g.name}>✓ {kind} · {stamp(g.at).slice(0, 10)}{g.up && <button type="button" disabled={!!busy} onClick={() => act({ remove: g.up! }, tr("Remove this sheet?") + "\n" + r.product + " · " + kind + " · " + g.name)} aria-label={tr("Remove this sheet") + " " + r.product + " " + kind} title={tr("Remove this sheet")} className="ms-1 w-7 h-7 rounded-md border border-red-300 bg-white text-red-700 font-bold hover:bg-red-50 disabled:opacity-40">✕</button>}</span>
      : <button type="button" className={btn} disabled={!!busy} onClick={() => choose(r.product, kind)}>{busy === k ? tr("Uploading…") : "📎 " + kind}</button>; };
  return (
    <div dir="ltr" className="max-w-5xl mx-auto space-y-4 text-left">
      <a href="/desk" className="text-sm underline">← {tr("Back to the Desk")}</a>
      <h1 className="text-3xl font-extrabold text-ink-900">📋 {tr("TDS and SDS for the products on www.sapirim.com")}</h1>
      <p className="text-slate-700">{tr("Every product shown on the website is listed here. A green mark means we already have the sheet. Where a sheet is missing, press the button and choose the PDF — that is all. You can do a few at a time; the list remembers.")}</p>
      {data && <div className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-ink-900 bg-white p-4">
        <b className="text-lg">TDS {data.tds} / {data.total}</b><b className="text-lg">SDS {data.sds} / {data.total}</b>
        <span className="text-sm text-slate-600">{tr("still missing")}: TDS {data.total - data.tds} · SDS {data.total - data.sds}</span>
        <button type="button" className={btn + " ms-auto"} onClick={csv}>⬇ {tr("Download the list (Excel / CSV)")}</button>
      </div>}
      <section aria-label={tr("Drop many files at once")} className={"rounded-2xl border-2 border-dashed p-5 text-center space-y-2 " + (over ? "border-brand-500 bg-brand-50" : "border-slate-400 bg-white")} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); void bulk(e.dataTransfer.files); }}>
        <div className="text-lg font-bold">📥 {tr("Fastest way: drop all your PDF files here")}</div>
        <div className="text-sm text-slate-600">{tr("Any number of files, in Italian or English. We file each one under its product by the code in the file name. No need to choose the product.")}</div>
        <button type="button" className={btn} disabled={!!busy} onClick={() => many.current?.click()}>{busy === "bulk" ? tr("Uploading…") : "📂 " + tr("Choose files")}</button>
        <input ref={many} type="file" accept=".pdf,application/pdf" multiple className="hidden" onChange={(e) => bulk(e.target.files)} />
        {drop.length > 0 && <div className="text-start space-y-1 pt-2">
          <div className="text-sm font-semibold">{drop.filter((d) => d.state !== "wait").length} / {drop.length} · ✓ {drop.filter((d) => d.state === "ok").length}{drop.some((d) => d.state === "check") ? " · " + tr("to check") + " " + drop.filter((d) => d.state === "check").length : ""}{drop.some((d) => d.state === "err") ? " · ⚠ " + drop.filter((d) => d.state === "err").length : ""}</div>
          <ul className="max-h-64 overflow-auto space-y-1 text-sm">{drop.map((d, i) => (<li key={i} className="flex flex-wrap items-center gap-2 rounded-lg border bg-white px-2 py-1"><span className={"px-2 py-0.5 rounded-full text-xs font-bold " + (d.state === "ok" ? "bg-emerald-100 text-emerald-900" : d.state === "check" ? "bg-amber-100 text-amber-900" : d.state === "err" ? "bg-red-100 text-red-800" : "bg-slate-100 text-slate-600")}>{d.state === "ok" ? tr("Filed") : d.state === "check" ? tr("Sapirim checks") : d.state === "err" ? "⚠" : "⏳"}</span><span className="flex-1 min-w-[12rem] break-all">{d.name}</span><span className="text-slate-600">{d.info}</span></li>))}</ul>
        </div>}
      </section>
      <div className="flex flex-wrap items-center gap-3">
        <input className="min-h-[44px] w-72 border rounded-xl px-3 bg-white" placeholder={tr("Search: product or code")} value={find} onChange={(e) => setFind(e.target.value)} aria-label={tr("Search: product or code")} />
        <label className="flex items-center gap-2 text-sm font-semibold min-h-[44px]"><input type="checkbox" className="w-5 h-5" checked={missing} onChange={(e) => setMissing(e.target.checked)} />{tr("Show only products with a missing sheet")}</label>
        {note && <span className="text-sm">{note}</span>}
      </div>
      <input ref={pick} type="file" accept=".pdf,application/pdf" className="hidden" onChange={(e) => upload(e.target.files)} />
      {err && <div className="text-red-700">⚠ {err}</div>}
      {!data && !err && <div className="text-slate-500">⏳</div>}
      {data && !list.length && <div className="rounded-2xl border bg-white p-5 text-lg">{tr("Nothing is missing here. Thank you!")}</div>}
      <div className="space-y-2">{list.map((r) => (
        <div key={r.product} className="flex flex-wrap items-center gap-3 rounded-xl border bg-white p-3">
          <div className="flex-1 min-w-[220px]"><b>{r.product}</b>{r.code && <span className="ms-2 text-sm text-slate-500">{r.code}</span>}<div className="text-xs text-slate-500">{r.sector}</div></div>
          {cell(r, "TDS")}{cell(r, "SDS")}
        </div>))}</div>
      {data && data.removed.length > 0 && <details className="rounded-xl border bg-white p-3"><summary className="cursor-pointer font-semibold">{tr("Removed sheets")} ({data.removed.length})</summary>
        <div className="mt-2 space-y-2">{data.removed.map((g) => (
          <div key={g.id} className="flex flex-wrap items-center gap-3 text-sm"><span className="flex-1 min-w-[220px]"><b>{g.product}</b> · {g.kind} · {g.name} <span className="text-slate-500">· {stamp(g.removed_at).slice(0, 10)}</span></span><button type="button" className={btn} disabled={!!busy} onClick={() => act({ restore: g.id }, "")}>↩ {tr("Put back")}</button></div>))}</div></details>}
    </div>
  );
}
