"use client";
// page.tsx (src/app/today/page.tsx) · updated 20.12.2026 07:35 (Asia/Jerusalem) — v1.87.0 ☀️ open tasks made on the server (agent / orders / projects / Claude) load into My day by themselves · updated 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 💶 the price agent card on top of the shared-portal view · updated 15.12.2026 06:30 (Asia/Jerusalem) — v1.74.0 🆕 shared-portal view opens with 'Latest from Federica and Eleonora' · updated 15.12.2026 06:10 (Asia/Jerusalem) — v1.73.0 two views: 🤝 my selling tasks with customers · 🇮🇹 the shared portal (Desk answers waiting for me + mails to Silitex) — the choice is remembered; the 'Friday report to Federica' box is gone (the shared portal replaced the Friday report) · updated 17.11.2026 18:10 (Asia/Jerusalem) — v1.18.1 🗑 clean waiting mails: per row + "older than 30 days" + all, with ↩ undo (thread closed, mails kept) · 08.11.2026 12:35 — v1.7.1 "customers with no next step" collapsed to one line (▸ show) · 08.11.2026 07:15 — v1.6.0 🔔 follow-up bot (customer mails without answer → task on the reminder day) + ✉ reminder button on 🔔 tasks (AI friendly reminder → Outlook draft) · 22.10.2026 07:50 — quick add: pick a SUPPLIER / partner too (Pini 🧑‍🔬 on top, Silitex) → task with his name, link to the Hub · 21.10.2026 17:10 (Asia/Jerusalem) — + 📮 Friday-report ticker (Silitex open questions) · 11:30 — + 🎯 daily hunt: 5 leads without a contact person (rotating, best priority first) · 19.10.2026 12:05 — idle customers A→Z · waiting list = all playbook steps owed by others + e-mails waiting for Silitex / customer reply (from the Hub, red after 2 days = follow up) · 🗑️ delete a task · 11:45 — playbook steps: step badge + owner, ✓ opens the next step automatically, steps owned by Silitex / customer / Pini in "waiting for others" · 17.10.2026 08:15 — "My day": every open task (leads, follow-ups, Silitex meetings) by overdue / today / next 7 days; ✓ opens one form → log on the lead + stage + next step; active leads with no next step; quick add; call / WhatsApp links
import { useState } from "react";
import Link from "next/link";
import { useStore, stageHe } from "@/lib/store";
import { isClosed } from "@/config/stages";
import { Card, H1, Badge, inputCls, btnPrimary, btnGhost } from "@/components/ui";
import ExportBar from "@/components/ExportBar";
import DoneForm from "@/components/today/DoneForm";
import { fmtDate, todayIso, addDays } from "@/lib/format";
import type { Task, Lead } from "@/lib/types";
import { useLang } from "@/i18n";
import { parsePlan } from "@/lib/playbook";
import { PLAYBOOKS, OWNER_HE } from "@/config/playbooks";
import DelBtn from "@/components/DelBtn";
import HuntToday from "@/components/today/HuntToday";
import FollowBot from "@/components/today/FollowBot";
import LatestSilitex from "@/components/desk/LatestSilitex";
import PriceAgentCard from "@/components/pricelist/PriceAgentCard";
import ReminderPanel from "@/components/today/ReminderPanel";
import { isFollow } from "@/lib/followup";
import { useEffect } from "react";
import type { Thread } from "@/lib/types";
import { waitingDays } from "@/lib/hub";
import { WAITING_ALERT_DAYS } from "@/config/hub";
const wa = (p?: string) => { const d = (p || "").replace(/\D/g, ""); return d ? "https://wa.me/" + (d.startsWith("0") ? "972" + d.slice(1) : d) : ""; };
export default function TodayPage() {
  const { t: tr } = useLang();
  const { state, ready, mergeServerTasks, completeTask, toggleTask, addTask, advancePlan, removeTask } = useStore();
  const [mails, setMails] = useState<Thread[]>([]);
  // v1.87.0 tasks opened on the server (agent, orders, projects, Claude) join My day without opening the customer page first
  useEffect(() => { if (!ready) return; fetch("/api/tasks-open", { cache: "no-store" }).then((r) => r.json()).then((j) => mergeServerTasks((j.tasks || []) as Task[])).catch(() => {}); }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { fetch("/api/hub/ingest", { cache: "no-store" }).then((r) => r.json()).then((j) => setMails(((j.threads || []) as Thread[]).filter((t) => t.status === "waiting_silitex"))).catch(() => {}); }, []);
  const [gone, setGone] = useState<Thread[]>([]); const [cleanErr, setCleanErr] = useState("");
  const closeMails = async (ts: Thread[], undo = false) => { setCleanErr(""); if (!undo) { setMails((m) => m.filter((x) => !ts.some((t) => t.id === x.id))); setGone(ts); } else { setMails((m) => [...m, ...ts]); setGone([]); }
    const r = await fetch("/api/hub/threads-close", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids: ts.map((t) => t.id), undo }) }).catch(() => null); if (!r?.ok) setCleanErr(tr("הניקוי לא נשמר — נסה שוב")); };
  const [view, setView] = useState<"cust" | "portal">("cust");
  useEffect(() => { try { if (localStorage.getItem("today-view") === "portal") setView("portal"); } catch { /* */ } }, []);
  const pickView = (v: "cust" | "portal") => { setView(v); try { localStorage.setItem("today-view", v); } catch { /* */ } };
  const [pnote, setPnote] = useState(""); const [rem, setRem] = useState(""); const [showIdle, setShowIdle] = useState(false);
  const [open, setOpen] = useState(""); const [q, setQ] = useState({ lead: "", title: "", due: todayIso() }); const [plan, setPlan] = useState<Record<string, string>>({});
  if (!ready) return null;
  const today = todayIso(); const week = addDays(today, 7); const weekAgo = addDays(today, -7);
  const leadOf = (t: Task) => state.leads.find((l) => l.id === t.lead_id);
  const openTasks = state.tasks.filter((t) => !t.done).sort((a, b) => a.due.localeCompare(b.due));
  const isPortal = (t: Task) => t.kind === "desk" || t.lead_id === "silitex";
  const custTasks = openTasks.filter((t) => !isPortal(t)); const portalTasks = openTasks.filter(isPortal); const viewTasks = view === "portal" ? portalTasks : custTasks;
  const custMails = mails.filter((m) => m.dept === "il"); const portalMails = mails.filter((m) => m.dept !== "il"); const vm = view === "portal" ? portalMails : custMails;
  const lateMails = vm.filter((m) => waitingDays(m) >= WAITING_ALERT_DAYS);
  const mailRow = (m: Thread) => { const d = waitingDays(m); const late = d >= WAITING_ALERT_DAYS; return (
    <li key={"m" + m.id} className={"border rounded-xl p-3 bg-white flex flex-wrap items-center gap-2 " + (late ? "border-red-300" : "")}>
      <span className="text-lg">✉️</span>
      <div className="flex-1 min-w-[12rem]"><div className="font-medium" dir="auto">{m.subject}</div><div className="text-xs text-slate-500">{m.refs?.lead_name || (m.dept === "il" ? tr("לקוח") : "Silitex")} · {tr("נשלח")} {fmtDate(m.last_at.slice(0, 10))} · <span className={late ? "text-red-600 font-bold" : ""}><span dir="ltr">{d}</span> {tr("ימים בלי תשובה")}{late ? " — " + tr("לשלוח תזכורת") : ""}</span></div></div>
      <Link href="/hub" className={btnGhost + " text-xs"}>{tr("פתח ב-Hub")}</Link>
      <button className={btnGhost + " text-xs"} title={tr("לא מחכה יותר לתשובה — המייל נשאר בהיסטוריה")} onClick={() => closeMails([m])}>🗑 {tr("נקה")}</button>
    </li>); };
  const waitsOthers = (t: Task) => { const p = parsePlan(t.kind); return !!p && p.owner !== "me"; };
  const mineOpen = viewTasks.filter((t) => !waitsOthers(t));
  const groups = [
    { key: "late", he: "באיחור", tone: "red", items: mineOpen.filter((t) => t.due < today) },
    { key: "today", he: "היום", tone: "blue", items: mineOpen.filter((t) => t.due === today) },
    { key: "week", he: "7 הימים הקרובים", tone: "slate", items: mineOpen.filter((t) => t.due > today && t.due <= week) },
    { key: "wait", he: "ממתין לאחרים (Silitex / לקוח / פיני)", tone: "amber", items: viewTasks.filter(waitsOthers) },
  ];
  const withTask = new Set(openTasks.map((t) => t.lead_id));
  const idle = state.leads.filter((l) => !isClosed(l.stage) && !withTask.has(l.id)).sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
  const doneToday = state.activities.filter((a) => a.at.slice(0, 10) === today && a.kind !== "stage" && a.kind !== "import").length;
  const calls7 = state.activities.filter((a) => a.at.slice(0, 10) >= weekAgo && ["call", "email", "whatsapp", "visit"].includes(a.kind)).length;
  const text = groups.map((g) => tr(g.he) + ":\n" + g.items.map((t) => "  ☐ " + fmtDate(t.due) + " " + t.lead_name + " — " + t.title).join("\n")).join("\n\n");
  const row = (t: Task) => {
    const l = leadOf(t); const ph = l?.contact_phone; const pp = parsePlan(t.kind);
    return (
      <li key={t.id} className="border rounded-xl p-3 bg-white">
        <div className="flex flex-wrap items-center gap-2">
          <button aria-label={tr("בוצע")} onClick={() => setOpen(open === t.id ? "" : t.id)} className="w-9 h-9 shrink-0 rounded-lg border-2 border-slate-300 hover:border-brand-500 text-lg">{open === t.id ? "✎" : ""}</button>
          <div className="flex-1 min-w-[12rem]">
            <div className="font-medium">{t.title}</div>
            <div className="text-xs text-slate-500 flex flex-wrap gap-2 items-center">
              {l ? <Link href={"/leads/" + l.id} className="text-brand-700 font-medium hover:underline">{l.name}</Link> : t.lead_id === "silitex" ? <Link href="/meetings" className="text-brand-700 hover:underline">Silitex</Link> : t.lead_id.startsWith("ct:") ? <Link href="/hub" className="text-brand-700 hover:underline">🧑‍🔬 {t.lead_name}</Link> : <span>{t.lead_name}</span>}
              {l && <Badge tone="blue">{tr(stageHe(l.stage))}</Badge>}
              {l?.contact_name && <span>{l.contact_name}</span>}
              <span className={t.due < today ? "text-red-600 font-bold" : ""}>{fmtDate(t.due)}</span>
              {pp ? <span className="text-[11px] px-1.5 rounded-full bg-brand-50 text-brand-700">🗺️ {tr("שלב")} <span dir="ltr">{pp.seq}/{PLAYBOOKS[pp.tpl]?.steps.length}</span> · {tr(OWNER_HE[pp.owner])}</span> : t.kind && <span className="text-slate-400">{t.kind}</span>}
            </div>
          </div>
          {isFollow(t) && <button className={btnPrimary + " text-xs"} onClick={() => setRem(rem === t.id ? "" : t.id)}>✉ {tr("תזכורת")}</button>}
          {ph && <a href={"tel:" + ph.replace(/\s/g, "")} className={btnGhost + " text-xs"}>📞 {ph}</a>}
          {ph && <a href={wa(ph)} target="_blank" rel="noreferrer" className={btnGhost + " text-xs"}>💬</a>}
          <DelBtn onDelete={() => removeTask(t.id)} title={tr("מחק משימה")} />
        </div>
        {rem === t.id && <ReminderPanel task={t} onClose={() => setRem("")} />}
        {open === t.id && pp && <div className="mt-2 border-t pt-2 flex gap-2"><input className={inputCls + " text-sm"} placeholder={tr("מה היה? (נרשם בתיק הלקוח) — השלב הבא ייפתח לבד")} value={pnote} onChange={(e) => setPnote(e.target.value)} /><button className={btnPrimary + " whitespace-nowrap"} onClick={() => { advancePlan(t.id, pnote); setPnote(""); setOpen(""); }}>✓ {tr("בוצע")}</button><button className={btnGhost} onClick={() => setOpen("")}>{tr("ביטול")}</button></div>}
        {open === t.id && !pp && (l
          ? <DoneForm stage={l.stage} hasLead onCancel={() => setOpen("")} onSave={(o) => { completeTask(t.id, o); setOpen(""); }} />
          : <div className="mt-2 flex gap-2"><button className={btnPrimary} onClick={() => { toggleTask(t.id); setOpen(""); }}>✓ {tr("בוצע")}</button><button className={btnGhost} onClick={() => setOpen("")}>{tr("ביטול")}</button></div>)}
      </li>
    );
  };
  const addQuick = () => { const l = state.leads.find((x) => x.id === q.lead); const c = state.contacts.find((x) => "ct:" + x.id === q.lead); if (!q.title.trim()) return; addTask({ lead_id: c ? "ct:" + c.id : l?.id || "", lead_name: c ? c.name : l?.name || tr("כללי"), title: q.title.trim(), due: q.due, cadence: "once", kind: "manual" }); setQ({ ...q, title: "" }); };
  const planIdle = (l: Lead) => { addTask({ lead_id: l.id, lead_name: l.name, title: plan[l.id] || tr("שיחת בירור: מוצר בשימוש, כמויות, מחיר יעד"), due: today, cadence: "once", kind: "followup" }); };
  const tabCls = (on: boolean) => "min-h-[48px] px-5 rounded-xl border-2 text-base font-bold " + (on ? "bg-ink-900 text-amber-300 border-ink-900" : "bg-white border-slate-300 hover:border-ink-900");
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <H1 sub={tr("כל המשימות שלך במקום אחד: לקוחות, מעקבים, דגימות, פגישות Silitex. ✓ = תיעוד + שלב + צעד הבא בפעולה אחת.")}>☀️ {tr("היום שלי")} · {fmtDate(today)}</H1>
        <div className="flex gap-2 text-sm"><Badge tone="red">{groups[0].items.length} {tr("באיחור")}</Badge><Badge tone="blue">{groups[1].items.length} {tr("היום")}</Badge><Badge tone="green">{doneToday} {tr("תועדו היום")}</Badge><Badge>{calls7} {tr("פניות ב-7 ימים")}</Badge></div>
      </div>
      <nav aria-label={tr("תצוגת היום שלי")} className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={view === "cust"} className={tabCls(view === "cust")} onClick={() => pickView("cust")}>🤝 {tr("המכירות שלי — לקוחות")} · <span dir="ltr">{custTasks.length + custMails.length}</span></button>
        <button type="button" aria-pressed={view === "portal"} className={tabCls(view === "portal")} onClick={() => pickView("portal")}>🇮🇹 {tr("הפורטל המשותף — Silitex")} · <span dir="ltr">{portalTasks.length + portalMails.length}</span></button>
      </nav>
      {view === "portal" && <Card className="text-sm flex flex-wrap items-center gap-3"><span className="flex-1">{tr("כאן רק מה שמגיע מהפורטל המשותף: תשובות של Federica ו-Eleonora שמחכות לטיפול שלך, ומיילים ל-Silitex בלי תשובה.")}</span><Link href="/mydesk" className={btnPrimary}>📬 {tr("פתח את הדסק שלי")}</Link></Card>}
      {view === "portal" && <PriceAgentCard />}
      {view === "portal" && <LatestSilitex />}
      {view === "cust" && <FollowBot />}
      {view === "cust" && ready && <HuntToday leads={state.leads} tasks={state.tasks} activities={state.activities} />}
      {view === "cust" && <Card className="grid md:grid-cols-[1fr_2fr_auto_auto] gap-2 items-end">
        <label className="text-xs text-slate-500">{tr("לקוח")}<select className={inputCls + " mt-1"} value={q.lead} onChange={(e) => setQ({ ...q, lead: e.target.value })}><option value="">{tr("— כללי —")}</option>{state.contacts.length > 0 && <optgroup label={tr("ספקים ושותפים (פיני, Silitex)")}>{[...state.contacts].sort((a, b) => (a.dept === "partner" ? 0 : 1) - (b.dept === "partner" ? 0 : 1) || a.name.localeCompare(b.name)).map((c) => <option key={c.id} value={"ct:" + c.id}>{(c.dept === "partner" ? "🧑‍🔬 " : "🇮🇹 ") + c.name}</option>)}</optgroup>}<optgroup label={tr("לקוחות")}>{[...state.leads].sort((a, b) => a.name.localeCompare(b.name)).map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</optgroup></select></label>
        <label className="text-xs text-slate-500">{tr("משימה")}<input className={inputCls + " mt-1"} placeholder={tr("למשל: להתקשר ללקוח ישן מ-SAP")} value={q.title} onChange={(e) => setQ({ ...q, title: e.target.value })} onKeyDown={(e) => e.key === "Enter" && addQuick()} /></label>
        <label className="text-xs text-slate-500">{tr("תאריך")}<input type="date" className={inputCls + " mt-1"} value={q.due} onChange={(e) => setQ({ ...q, due: e.target.value })} /></label>
        <button className={btnPrimary} onClick={addQuick}>+ {tr("הוסף")}</button>
      </Card>}
      {vm.length > 0 && <Card className="text-sm flex flex-wrap items-center gap-2 border-amber-300 bg-amber-50"><span className="flex-1">✉️ <span dir="ltr">{vm.length}</span> {tr("מיילים ממתינים לתשובה")}</span>
          <button className={btnGhost + " text-xs"} disabled={!vm.some((m) => waitingDays(m) > 30)} onClick={() => { const old = vm.filter((m) => waitingDays(m) > 30); if (old.length && window.confirm(tr("לנקות") + " " + old.length + " " + tr("מיילים שממתינים יותר מ-30 יום? (המיילים נשארים בהיסטוריה, אפשר לבטל)"))) closeMails(old); }}>🧹 {tr("נקה ישנים מ-30 יום")} (<span dir="ltr">{vm.filter((m) => waitingDays(m) > 30).length}</span>)</button>
          <button className={btnGhost + " text-xs"} onClick={() => { if (window.confirm(tr("לנקות את כל") + " " + vm.length + " " + tr("המיילים הממתינים? (המיילים נשארים בהיסטוריה, אפשר לבטל)"))) closeMails(vm); }}>🗑 {tr("נקה הכל")} (<span dir="ltr">{vm.length}</span>)</button></Card>}
        {gone.length > 0 && <Card className="text-sm flex items-center gap-2 bg-slate-800 text-white"><span className="flex-1">🗑 {tr("נוקו")} <span dir="ltr">{gone.length}</span></span><button className="text-xs rounded px-3 py-1 bg-white text-slate-900 font-bold" onClick={() => closeMails(gone, true)}>↩ {tr("בטל")}</button><button className="text-xs px-2" onClick={() => setGone([])}>✕</button></Card>}
        {cleanErr && <div className="text-sm text-red-600">{cleanErr}</div>}
        {groups.map((g) => (
        <Card key={g.key} className="space-y-2">
          <h2 className="font-bold">{tr(g.he)} <Badge tone={g.tone}>{g.items.length + (g.key === "wait" ? vm.length : g.key === "late" ? lateMails.length : 0)}</Badge></h2>
          {g.items.length === 0 && !(g.key === "wait" && vm.length) && !(g.key === "late" && lateMails.length) ? <p className="text-sm text-slate-400">—</p> : <ul className="space-y-2">{g.items.map((t) => row(t))}{(g.key === "wait" ? vm : g.key === "late" ? lateMails : []).map(mailRow)}</ul>}
        </Card>
      ))}
      {view === "cust" && <Card className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-bold">🧭 {tr("לקוחות פעילים בלי צעד הבא")} <Badge tone="amber">{idle.length}</Badge></h2><button className={btnGhost + " text-xs"} onClick={() => setShowIdle(!showIdle)}>{showIdle ? "▾ " + tr("הסתר") : "▸ " + tr("הצג רשימה")}</button><Link href="/leads/import" className={btnGhost + " text-sm"}>📥 {tr("ייבוא לקוחות מ-Excel / SAP")}</Link></div>
        {showIdle && <><p className="text-xs text-slate-500">{tr("ממוין לפי א-ב (שם באנגלית). כל לקוח פעיל צריך משימה פתוחה — אחרת הוא נשכח.")}</p>
        <ul className="divide-y">{idle.slice(0, 40).map((l) => (
          <li key={l.id} className="py-2 flex flex-wrap items-center gap-2 text-sm">
            <Link href={"/leads/" + l.id} className="font-medium text-brand-700 hover:underline min-w-[10rem]">{l.name}</Link>
            <Badge tone="blue">{tr(stageHe(l.stage))}</Badge><span className="text-xs text-slate-500">{l.industry}{l.product_match ? " · " + l.product_match : ""}</span>
            <input className={inputCls + " flex-1 min-w-[12rem]"} placeholder={tr("שיחת בירור: מוצר בשימוש, כמויות, מחיר יעד")} value={plan[l.id] || ""} onChange={(e) => setPlan({ ...plan, [l.id]: e.target.value })} />
            <button className={btnGhost + " text-xs"} onClick={() => planIdle(l)}>+ {tr("להיום")}</button>
          </li>))}</ul>
        {idle.length > 40 && <div className="text-xs text-slate-500">+{idle.length - 40} {tr("נוספים")} · <Link className="underline" href="/leads">{tr("כל הלקוחות")}</Link></div>}</>}
      </Card>}
      <ExportBar title={tr("תוכנית עבודה ") + fmtDate(today)} text={text} />
    </div>
  );
}
