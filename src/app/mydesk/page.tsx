"use client";
// page.tsx (src/app/mydesk/page.tsx) · updated 23.12.2026 11:45 (Asia/Jerusalem) — v1.93.0 /mydesk?q=<question id> shows that one card on top (link from the 💶 price box) · updated 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 💶 the price agent card above the Latest box · updated 15.12.2026 06:30 (Asia/Jerusalem) — v1.74.0 🆕 'Latest from Federica and Eleonora' on top of the questions tab · updated 13.12.2026 18:55 (Asia/Jerusalem) — v1.72.0 👁 summary line: how many waiting questions were read + the last portal visit of Federica and Eleonora · updated 13.12.2026 12:10 (Asia/Jerusalem) — v1.64.0 🧵 closed issues (answer closed the subject, time-stamped) have their own folded list, apart from removed questions · updated 09.12.2026 16:05 (Asia/Jerusalem) — v1.53.0 📋 call summary → Desk questions under the Ask box · 09.12.2026 15:45 — v1.52.0 💬 notes from Federica / Eleonora with reply + make-it-a-Desk-question, on top of tab 1 · 09.12.2026 05:40 — v1.49.0 waiting list: tick boxes + select all + 🗑 remove selected (two clicks; kept and restorable) · removed questions folded at the bottom with ↩ restore · 08.12.2026 09:30 — v1.36.0 owner side in IT / RU + delete an article (backup kept) · updated 07.12.2026 11:45 (Asia/Jerusalem) — v1.34.0 four numbered English tabs (1 Questions · 2 Articles · 3 Focus map · 4 Prospects) + Federica's link for each tab + Copy invitation · 07.12.2026 10:55 — v1.33.2 opens on a tab from the address (?tab=a|f|p) · 07.12.2026 10:15 — v1.33.0 + 📰 מאמרים מאומתים tab · 06.12.2026 19:20 — v1.32.2 all texts through tr() (English when the CRM is in English) · updated 06.12.2026 18:40 (Asia/Jerusalem) — v1.32.0 + 🎯 מפת המיקוד tab · created 06.12.2026 17:30 — v1.30.0 📬 דסק SILITEX — Avshi's side (owner only): ask (answer-first check, voice dictation) · waiting / answered lists with date-stamp tickers · prospects for Federica. Federica's side = /desk.
import { useLang } from "@/i18n";
import { useEffect, useState } from "react";
import Link from "next/link";
import AskBox from "@/components/desk/AskBox";
import OwnerQ from "@/components/desk/OwnerQ";
import OwnerNotes from "@/components/desk/OwnerNotes";
import SummaryImport from "@/components/desk/SummaryImport";
import OwnerProspects from "@/components/desk/OwnerProspects";
import OwnerFocus from "@/components/desk/OwnerFocus";
import OwnerArticles from "@/components/desk/OwnerArticles";
import HerLink from "@/components/desk/HerLink";
import LatestSilitex from "@/components/desk/LatestSilitex";
import PriceAgentCard from "@/components/pricelist/PriceAgentCard";
import { DESK_AREAS } from "@/lib/desk-areas";
import { Card, H1, Badge } from "@/components/ui";
import { useStore } from "@/lib/store";
import { isPending, stamp, type DeskQ } from "@/lib/desk-types";
export default function MyDesk() {
  const { t: tr, lang } = useLang(); void lang;
  const { state, ready } = useStore();
  const [items, setItems] = useState<DeskQ[] | null>(null); const [tab, setTab] = useState<"q" | "p" | "f" | "a">("q"); const [all, setAll] = useState(false); const [err, setErr] = useState(""); const [last, setLast] = useState<Record<string, string>>({});
  const [pick, setPick] = useState<string[]>([]); const [sure, setSure] = useState(false); const [busy, setBusy] = useState(false); const [showGone, setShowGone] = useState(false); const [focus, setFocus] = useState("");
  useEffect(() => { const sp = new URLSearchParams(window.location.search); setFocus(sp.get("q") || ""); const t = sp.get("tab"); if (t === "a" || t === "f" || t === "p") setTab(t); }, []);
  useEffect(() => { fetch("/api/desk").then((r) => r.json()).then((j) => { setItems(j.items || []); setLast(j.last || {}); }).catch(() => setErr(tr("הדסק לא נטען — נסו לרענן"))); }, []);
  const change = (q: DeskQ) => { setItems((x) => (x || []).map((y) => (y.id === q.id ? q : y))); if (q.status === "closed") setPick((p) => p.filter((id) => id !== q.id)); };
  const removePicked = async () => { setBusy(true); setErr(""); try { const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "close", ids: pick }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || tr("לא נשמר")); (j.items || []).forEach((q: DeskQ) => change(q)); setPick([]); } catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); } finally { setBusy(false); setSure(false); } };
  const pending = (items || []).filter(isPending).sort((a, b) => Number(b.fresh) - Number(a.fresh) || a.asked_at.localeCompare(b.asked_at));
  const gone = (items || []).filter((q) => q.status === "closed" && !q.closed_at);
  const finished = (items || []).filter((q) => q.status === "closed" && !!q.closed_at).sort((a, b) => (b.closed_at || "").localeCompare(a.closed_at || ""));
  const done = (items || []).filter((q) => q.status === "answered").sort((a, b) => (b.answered_at || "").localeCompare(a.answered_at || ""));
  const today = new Date().toISOString().slice(0, 10); const doneToday = done.filter((q) => (q.answered_at || "").slice(0, 10) === today).length;
  const tabCls = (on: boolean) => "px-4 py-2 rounded-full border text-sm font-bold " + (on ? "bg-ink-900 text-amber-300 border-ink-900" : "bg-white");
  return (
    <div className="space-y-4">
      <H1 sub={tr("שואלים פעם אחת, פדריקה עונה ב-CRM בזמנה, וכל תשובה נשמרת במאגר. בלי לרדוף אחרי מיילים.")}>📬 {tr("Federica Desk — my side")}</H1>
      <nav dir="ltr" aria-label="Federica Desk" className="flex flex-wrap gap-2">{DESK_AREAS.map((a) => <button key={a.k} type="button" aria-pressed={tab === a.k} className={"min-h-[48px] px-5 rounded-xl border-2 text-base font-bold " + (tab === a.k ? "bg-ink-900 text-amber-300 border-ink-900" : "bg-white border-slate-300 hover:border-ink-900")} onClick={() => setTab(a.k)}>{a.n} · {a.icon} {tr(a.t)}</button>)}</nav>
      <HerLink area={DESK_AREAS.find((a) => a.k === tab) || DESK_AREAS[0]} />
      {tab === "q" && <div className="flex flex-wrap items-center gap-2 text-sm">
        <Badge tone="amber">{pending.length} {tr("ממתינות (")}{pending.filter((q) => q.fresh).length} {tr("חדשות)")}</Badge><Badge tone="blue">👁 {pending.filter((q) => Object.keys(q.seen || {}).length > 0).length} {tr("נקראו")}</Badge><Badge tone="green">{doneToday} {tr("נענו היום")}</Badge><Badge tone="slate">{done.length} {tr("תשובות שמורות")}</Badge>
        <span className="text-slate-600">🕑 {tr("כניסה אחרונה לפורטל")}: {["federica", "eleonora"].map((p) => <span key={p} className="me-2"><b>{p.charAt(0).toUpperCase() + p.slice(1)}</b> <span dir="ltr">{last[p] ? stamp(last[p]) : "—"}</span></span>)}</span>
        <Link href="/partners" className="underline text-brand-700">{tr("שאלות מפדריקה אליי")}</Link>
      </div>}
      {err && <Card className="text-red-700">{err}</Card>}
      {tab === "q" && (<>
        {focus && items && <section className="rounded-2xl border-2 border-sky-500 bg-sky-50/50 p-3 space-y-2"><div className="flex items-center gap-3"><h2 className="font-bold flex-1">🔎 {tr("השאלה שנבחרה")}</h2><button type="button" className="text-sm underline min-h-[32px]" onClick={() => { setFocus(""); window.history.replaceState(null, "", "/mydesk"); }}>{tr("סגור")}</button></div>{items.filter((q) => q.id === focus).map((q) => <OwnerQ key={"f-" + q.id} q={q} onChange={change} />)}{!items.some((q) => q.id === focus) && <p className="text-sm text-slate-600">{tr("השאלה לא נמצאה בדסק")}</p>}</section>}
        <PriceAgentCard />
        <LatestSilitex />
        <OwnerNotes onQuestion={(q) => setItems((x) => [q, ...(x || [])])} />
        <AskBox leads={ready ? state.leads.map((l) => ({ id: l.id, name: l.name })) : []} onCreated={(q) => setItems((x) => [q, ...(x || [])])} />
        <SummaryImport waiting={pending} onCreated={(q) => setItems((x) => [q, ...(x || [])])} />
        <h2 className="text-xl font-bold">{tr("ממתינות ל-Silitex (")}{pending.length})</h2>
        {items && !pending.length && <Card className="text-sm text-slate-500">{tr("אין שאלות ממתינות ✓")}</Card>}
        {pending.length > 0 && <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 rounded-xl border bg-white/95 p-2 text-sm">
          <label className="flex items-center gap-2 font-bold"><input type="checkbox" className="w-5 h-5 accent-red-600" checked={pick.length === pending.length} onChange={(e) => setPick(e.target.checked ? pending.map((q) => q.id) : [])} />{tr("לבחור הכל")}</label>
          <span className="text-slate-500">{pick.length} {tr("נבחרו")}</span>
          {pick.length > 0 && (!sure ? <button type="button" className="px-3 py-1.5 rounded-lg border border-red-300 text-red-700 bg-white font-bold" onClick={() => setSure(true)}>🗑 {tr("להסיר")} {pick.length} {tr("מהרשימה")}</button> : <><button type="button" className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-bold" disabled={busy} onClick={removePicked}>{busy ? tr("שומר…") : tr("לאשר הסרה?") + " (" + pick.length + ")"}</button><button type="button" className="underline text-slate-600" onClick={() => setSure(false)}>{tr("ביטול")}</button></>)}
          <span className="text-xs text-slate-500">{tr("מוסרות נשמרות למטה וניתן להחזיר אותן; פדריקה ואלאונורה לא רואות אותן יותר.")}</span>
        </div>}
        {pending.map((q) => <OwnerQ key={q.id} q={q} onChange={change} picked={pick.includes(q.id)} onPick={(on) => setPick((p) => (on ? [...p, q.id] : p.filter((id) => id !== q.id)))} />)}
        <h2 className="text-xl font-bold pt-2">{tr("נענו (")}{done.length})</h2>
        {(all ? done : done.slice(0, 5)).map((q) => <OwnerQ key={q.id} q={q} onChange={change} />)}
        {finished.length > 0 && <details className="pt-2"><summary className="cursor-pointer text-sm font-bold">✅ {tr("נושאים סגורים (")}{finished.length})</summary><div className="space-y-3 pt-2">{finished.map((q) => <OwnerQ key={q.id} q={q} onChange={change} />)}</div></details>}
        {gone.length > 0 && <button type="button" className="block text-sm underline text-slate-600 pt-2" onClick={() => setShowGone(!showGone)}>{showGone ? tr("להסתיר את המוסרות") : "🗑 " + tr("מוסרות (") + gone.length + ")"}</button>}
        {showGone && gone.map((q) => <OwnerQ key={q.id} q={q} onChange={change} />)}
        {done.length > 5 && <button type="button" className="text-sm underline text-slate-600" onClick={() => setAll(!all)}>{all ? tr("הצג פחות") : tr("הצג את כל ") + done.length + tr(" התשובות")}</button>}
      </>)}
      {tab === "f" && <OwnerFocus />}
      {tab === "a" && <OwnerArticles />}
      {tab === "p" && (ready ? <OwnerProspects leads={state.leads} /> : null)}
    </div>
  );
}
