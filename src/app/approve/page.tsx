"use client";
// page.tsx (src/app/approve/page.tsx) · created 12.12.2026 06:30 (Asia/Jerusalem) — v1.57.0 ✅ APPROVE QUEUE: every potential customer waits here for Avshi's own decision, best first (A/B/C/D priority engine + website scan).
// One card at a time → ✅ Yes / ⏸ Later / ✖ Not for us (+ my stars, note, optional first-contact task) → saved on the customer row and in its history; ↩ undo. Tabs: waiting · approved · later · not for us.
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { Card, H1, inputCls } from "@/components/ui";
import ExportBar from "@/components/ExportBar";
import ProspectCard, { type Decision } from "@/components/approve/ProspectCard";
import DecidedList from "@/components/approve/DecidedList";
import { rowsOf } from "@/lib/potential";
import type { Grade } from "@/lib/priority";
import type { Lead } from "@/lib/types";
import { APPROVAL_KEYS, APPROVAL_UI, approvalOf, decide, type ApprovalKey } from "@/lib/approval";
import { fmtDate, todayIso } from "@/lib/format";
import { useLang } from "@/i18n";
const WORD: Record<string, string> = { yes: "approved", later: "later", no: "not for us" };
export default function ApprovePage() {
  const { t: tr } = useLang();
  const { state, ready, upsertLead, addTask, addActivity } = useStore();
  const [tab, setTab] = useState<ApprovalKey>("wait"); const [ind, setInd] = useState(""); const [g, setG] = useState<Grade | "">(""); const [pick, setPick] = useState("");
  const [last, setLast] = useState<{ id: string; name: string; key: ApprovalKey } | null>(null);
  const rows = useMemo(() => rowsOf(state.leads, state.tasks), [state.leads, state.tasks]);
  if (!ready) return null;
  const count = (k: ApprovalKey) => rows.filter((r) => approvalOf(r.lead) === k).length;
  const inTab = rows.filter((r) => approvalOf(r.lead) === tab);
  const inds = Array.from(new Set(inTab.map((r) => r.lead.industry).filter(Boolean))).map((i) => ({ i, n: inTab.filter((r) => r.lead.industry === i).length })).sort((a, b) => b.n - a.n);
  const list = inTab.filter((r) => (!ind || r.lead.industry === ind) && (!g || r.s.grade === g));
  const cur = list.find((r) => r.lead.id === pick) || list[0];
  const onDecide = (d: Decision) => {
    if (!cur) return; const l = cur.lead;
    upsertLead(decide(l, d.a, d.note, d.stars));
    addActivity(l.id, "note", "Approve queue: " + WORD[d.a] + (d.note.trim() ? " — " + d.note.trim() : ""));
    if (d.task) addTask({ lead_id: l.id, lead_name: l.name, title: "📞 First contact — approved prospect", due: todayIso(), cadence: "once", kind: "followup" });
    setLast({ id: l.id, name: l.name, key: d.a }); setPick("");
  };
  const back = (l: Lead) => { upsertLead(decide(l, null)); addActivity(l.id, "note", "Approve queue: back to the queue"); setLast(null); };
  const undo = () => { const l = last && state.leads.find((x) => x.id === last.id); if (l) { back(l); setPick(l.id); setTab("wait"); } };
  const tabCls = (on: boolean) => "min-h-[48px] px-4 rounded-xl border-2 text-sm font-bold " + (on ? "bg-ink-900 text-white border-ink-900" : "bg-white text-ink-900 border-slate-300 hover:border-ink-900");
  const exportText = list.map((r, i) => (i + 1) + ". " + r.lead.name + " · " + r.lead.industry + " · " + r.s.grade + " " + r.s.total + (r.lead.my_stars ? " · " + r.lead.my_stars + "/5" : "") + (r.lead.approval_note ? " · " + r.lead.approval_note : "")).join("\n");
  return (
    <div className="space-y-4">
      <H1 sub={tr("לקוח אחד בכל פעם, הטוב ביותר ראשון. כן / אחר כך / לא מתאים — ההחלטה נשמרת בכרטיס הלקוח.")}>✅ {tr("תור אישור")}</H1>
      <div className="flex flex-wrap gap-2">{APPROVAL_KEYS.map((k) => (<button key={k} type="button" className={tabCls(tab === k)} aria-pressed={tab === k} onClick={() => { setTab(k); setInd(""); setPick(""); }}>{APPROVAL_UI[k].icon} {tr(APPROVAL_UI[k].he)} · <span dir="ltr">{count(k)}</span></button>))}</div>
      <Card className="flex flex-wrap items-end gap-2">
        <label className="text-xs text-slate-500">{tr("תעשייה")}<select className={inputCls + " mt-1"} value={ind} onChange={(e) => { setInd(e.target.value); setPick(""); }}><option value="">{tr("כל התעשיות")} ({inTab.length})</option>{inds.map((x) => <option key={x.i} value={x.i}>{x.i} ({x.n})</option>)}</select></label>
        <label className="text-xs text-slate-500">{tr("דירוג")}<select className={inputCls + " mt-1"} value={g} onChange={(e) => { setG(e.target.value as Grade | ""); setPick(""); }}><option value="">{tr("הכל")}</option>{(["A", "B", "C", "D"] as Grade[]).map((x) => <option key={x}>{x}</option>)}</select></label>
        <span className="text-sm text-slate-500 ms-auto" dir="ltr">{list.length}</span>
      </Card>
      {last && <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm flex flex-wrap items-center gap-3"><span>{APPROVAL_UI[last.key].icon} <b>{last.name}</b> — {tr(APPROVAL_UI[last.key].he)}</span><button type="button" className="underline font-bold" onClick={undo}>↩ {tr("בטל")}</button></div>}
      {tab === "wait" ? (cur ? (<>
        <ProspectCard key={cur.lead.id} row={cur} onDecide={onDecide} />
        {list.length > 1 && <Card className="space-y-2"><div className="text-sm font-bold">{tr("הבאים בתור")}</div><div className="flex flex-wrap gap-2">{list.filter((r) => r.lead.id !== cur.lead.id).slice(0, 8).map((r) => (<button key={r.lead.id} type="button" className="px-3 py-2 rounded-lg border text-sm bg-white hover:border-ink-900" onClick={() => setPick(r.lead.id)}>{r.s.grade} {r.s.total} · {r.lead.name}</button>))}</div></Card>}
      </>) : <Card className="text-sm text-slate-600">🎉 {tr("התור ריק — כל הלקוחות ברשימה קיבלו החלטה.")}</Card>) : (<>
        <DecidedList rows={list} onBack={back} />
        {list.length > 0 && <ExportBar title={tr(APPROVAL_UI[tab].he) + " · " + fmtDate(todayIso())} text={exportText} filename={"silitex_" + tab + "_" + todayIso() + ".txt"} />}
      </>)}
    </div>
  );
}
