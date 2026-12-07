"use client";
// page.tsx (src/app/desk/focus/page.tsx) · updated 07.12.2026 11:45 (Asia/Jerusalem) — v1.34.0 FedTabs on top · updated 06.12.2026 19:00 (Asia/Jerusalem) — v1.32.1 numbers now come from the Potential engine (website scans: matched, est. t/yr, top Silitex grades) · company names OFF by default (Silitex distributor rule) — Avshi switches them on · created 06.12.2026 18:40 — v1.32.0 🎯 FOCUS MAP — Federica's side (English): Avshi's whole prospect list by industry; one tick per industry (Strong / Possible / Not for us) + a remark; an industry opens to its customers (name, city, website, short note) with a "start with this one" tick; visible "Save my ticks" button. The owner sees the same page as a read-only preview.
import FedTabs from "@/components/desk/FedTabs";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MARKS, stamp, type Mark } from "@/lib/desk-types";
import type { FocusData, FocusRow } from "@/lib/focus-types";
type Edit = { mark: Mark; remark: string; picks: string[] };
const GRID = "grid gap-4 items-center md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.55fr)_minmax(0,1fr)_minmax(0,1.2fr)]";
const url = (w: string) => (/^https?:\/\//i.test(w) ? w : "https://" + w);
function Row({ r, e, set, ro }: { r: FocusRow; e: Edit; set: (p: Partial<Edit>) => void; ro: boolean }) {
  const [open, setOpen] = useState(false);
  const pick = (id: string) => set({ picks: e.picks.includes(id) ? e.picks.filter((x) => x !== id) : [...e.picks, id] });
  return (
    <div className={"rounded-2xl bg-white p-4 space-y-3 border-2 " + (open ? "border-ink-900" : e.mark ? "border-slate-200" : "border-amber-400")}>
      <div className={GRID}>
        <button type="button" className="text-left min-h-[44px]" onClick={() => setOpen(!open)} aria-expanded={open}><div className="text-[17px] font-extrabold">{r.industry} {open ? "▲" : "▼"}</div><div className="text-[13px] text-slate-500">{r.grades.length ? "Silitex grades matched most: " + r.grades.join(" · ") : "No Silitex grade matched yet"}</div></button>
        <div><div className="text-2xl font-extrabold">{r.n}</div><div className="text-[13px] text-slate-500">{r.n === 1 ? "producer" : "producers"} · {r.matched} with a Silitex match on their website · ~{r.tonsMatched} t/yr est.</div></div>
        <div className="flex flex-wrap gap-1.5">{MARKS.map((m) => <button key={m.k} type="button" disabled={ro} aria-pressed={e.mark === m.k} className={"min-h-[44px] px-3 rounded-xl text-sm font-semibold border " + (e.mark === m.k ? (m.k === "strong" ? "bg-emerald-800 text-white border-emerald-800" : m.k === "possible" ? "bg-amber-700 text-white border-amber-700" : "bg-slate-700 text-white border-slate-700") : "bg-white border-ink-900")} onClick={() => set({ mark: e.mark === m.k ? "" : m.k })}>{m.en}</button>)}</div>
        <input className="w-full border rounded-lg px-3 py-2.5 text-[15px]" disabled={ro} aria-label={"Remark for " + r.industry} placeholder="Which product family? Price level vs the competitors? A tip." value={e.remark} onChange={(ev) => set({ remark: ev.target.value })} />
      </div>
      {open && (
        <div className="border-t pt-3 space-y-2">
          <div className="text-[13px] text-slate-500">{r.customers.length ? "A tick next to a name means \"start with this one\"." : r.scanned + " of " + r.n + " websites analysed · " + r.a + " A-priority accounts · ~" + r.tons + " t/yr estimated for the whole industry. Company names are kept by Sapirim."}{r.fed_at && " Last saved " + stamp(r.fed_at) + (r.by ? " by " + r.by : "") + "."}</div>
          <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">{r.customers.map((c) => (
            <label key={c.id} className="flex items-start gap-2.5 min-h-[44px] px-3 py-2 border rounded-xl text-[15px]"><input type="checkbox" className="w-5 h-5 mt-0.5 shrink-0" disabled={ro} checked={e.picks.includes(c.id)} onChange={() => pick(c.id)} /><span className="min-w-0"><b className="block">{c.name}</b><span className="block text-[13px] text-slate-500">{c.city}{c.website && <>{c.city ? " · " : ""}<a href={url(c.website)} target="_blank" rel="noopener" className="underline text-brand-700 break-all">{c.website.replace(/^https?:\/\//i, "").replace(/\/$/, "")}</a></>}</span>{c.note && <span className="block text-[13px] text-slate-600 mt-0.5">{c.note}</span>}</span></label>))}</div>
        </div>)}
    </div>
  );
}
export default function DeskFocus() {
  const [d, setD] = useState<FocusData | null>(null); const [ed, setEd] = useState<Record<string, Edit>>({}); const [missing, setMissing] = useState(""); const [st, setSt] = useState<"" | "busy" | "ok" | "err">(""); const [n, setN] = useState(0); const [flt, setFlt] = useState<"all" | "wait" | "done">("all");
  const take = (j: FocusData) => { setD(j); setMissing(j.missing || ""); setEd(Object.fromEntries((j.items || []).map((r) => [r.industry, { mark: r.mark, remark: r.remark, picks: r.picks }]))); };
  useEffect(() => { fetch("/api/desk/focus").then((r) => r.json()).then(take).catch(() => setSt("err")); }, []);
  const ro = !!d && !d.partner; const items = useMemo(() => (d?.items || []).map((r) => (d && !d.partner && !d.names ? { ...r, customers: [] } : r)), [d]);
  const dirty = useMemo(() => items.filter((r) => { const e = ed[r.industry]; return e && (e.mark !== r.mark || e.remark !== r.remark || e.picks.join() !== r.picks.join()); }).length + (d && missing !== (d.missing || "") ? 1 : 0), [items, ed, missing, d]);
  const ticked = items.filter((r) => ed[r.industry]?.mark).length;
  const shown = items.filter((r) => flt === "all" || (flt === "wait" ? !ed[r.industry]?.mark : !!ed[r.industry]?.mark));
  const save = async () => { setSt("busy"); try { const r = await fetch("/api/desk/focus", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: items.map((x) => ({ industry: x.industry, ...ed[x.industry] })), missing }) }); const j = await r.json(); if (!r.ok) throw new Error(); setN(j.saved || 0); take(j.data); setSt("ok"); } catch { setSt("err"); } };
  const chip = (k: typeof flt, t: string) => <button type="button" className={"px-3.5 py-2 rounded-full text-sm border " + (flt === k ? "bg-ink-900 text-white border-ink-900 font-semibold" : "bg-white")} onClick={() => setFlt(k)}>{t}</button>;
  return (
    <div dir="ltr" className="space-y-4 text-left max-w-6xl">
      <div><FedTabs on="f" />
        <h1 className="text-3xl font-extrabold text-ink-900">Where is Silitex strong in Israel?</h1>
        <p className="text-slate-600 max-w-4xl">Avshi&apos;s full prospect list: {d ? d.total : "…"} Israeli producers in {items.length || "…"} industries. One tick per industry, and a short remark where you know more. Sapirim is small, so your ticks decide where the next years of sales effort go.</p></div>
      <div className="rounded-2xl bg-ink-900 text-white px-5 py-4 text-[15px]"><b className="text-amber-300">Federica, please tick at your own pace.</b> Strong = our product fits technically and the price can win. Possible = fits, but price or approval is hard. Not for us = do not spend time here.</div>
      {ro && <div className="rounded-xl border-2 border-amber-400 bg-amber-50 px-4 py-3 text-sm">Owner preview — read-only. {d?.shared ? "Shared with Federica on " + stamp(d.shared_at) + "." : "Not shared yet: Federica sees an empty page until you press the share button on your Desk."}</div>}
      {d && !ro && !items.length && <div className="rounded-2xl border bg-white p-5 text-lg">Avshi has not shared the list yet.</div>}
      {items.length > 0 && (<>
        <div className="flex flex-wrap items-center gap-2">{chip("all", "All " + items.length + " industries")}{chip("wait", "Waiting for your tick · " + (items.length - ticked))}{chip("done", "Ticked · " + ticked)}<span className="ms-auto text-sm text-slate-500">Sorted by estimated matched volume · food is not included</span></div>
        <div className={GRID + " px-4 text-xs font-semibold text-slate-500 hidden md:grid"}><div>INDUSTRY · SILITEX GRADES MATCHED</div><div>IN AVSHI&apos;S LIST</div><div>YOUR TICK</div><div>YOUR REMARK</div></div>
        <div className="space-y-2.5">{shown.map((r) => <Row key={r.industry} r={r} e={ed[r.industry] || { mark: "", remark: "", picks: [] }} ro={ro} set={(p) => { setEd((s) => ({ ...s, [r.industry]: { ...s[r.industry], ...p } })); setSt(""); }} />)}</div>
        <div className="flex flex-wrap items-end gap-3 sticky bottom-0 bg-slate-100/95 border-t py-3">
          <label className="flex-[1_1_480px] text-[15px]">An industry where Silitex is strong and it is missing from this list?<input className="block w-full mt-1.5 border rounded-lg px-3 py-3 text-[15px] bg-white" disabled={ro} placeholder="Name the industry and the product" value={missing} onChange={(e) => { setMissing(e.target.value); setSt(""); }} /></label>
          <button type="button" className="min-h-[48px] px-6 rounded-xl bg-brand-500 text-white text-base font-extrabold disabled:opacity-40" disabled={ro || st === "busy" || dirty === 0} onClick={save}>{st === "busy" ? "Saving…" : dirty ? "Save my ticks (" + dirty + ")" : "Save my ticks"}</button>
          {st === "ok" && <span className="text-sm text-emerald-700 font-semibold">✓ Saved {n} {n === 1 ? "row" : "rows"}. Thank you — Avshi sees it now.</span>}
          {st === "err" && <span className="text-sm text-red-700">Not saved — please try again.</span>}
        </div>
      </>)}
    </div>
  );
}
