"use client";
// useStore.ts (src/lib/store/useStore.ts) · updated 12.12.2026 06:30 (Asia/Jerusalem) — v1.57.0 pull also brings newer Approve-queue decisions (approval / stars / note) made in another browser · 10.11.2026 13:30 (Asia/Jerusalem) — v1.9.8 mergeServerTasks: tasks opened on the server (📁 project follow-up) join this browser · 09.11.2026 11:55 — v1.9.5 pulls server-created customers (Hub WhatsApp / forms) into the browser · 29.10.2026 05:45 — generateSchedule rolls open daily tasks to today (no duplicate copies) · 25.10.2026 06:15 — one row per customer id everywhere (duplicate list rows fixed + cleaned on load; import dedupes a file) · 22.10.2026 18:20 — importLeads: import notes sent 2 s after the customers (no foreign-key race) · 07:50 — completeTask: a done task of a supplier / partner (lead_id ct:…) is logged on his Hub thread · 19.10.2026 12:05 (Asia/Jerusalem) — + removeTask / removeActivity (delete garbage) · 11:45 — + account playbooks: startPlan / advancePlan / setTaskDue / stopPlan · 17.10.2026 07:40 — + completeTask (done + log + stage + next step), importLeads (Excel/SAP), toggleTask now syncs to Supabase · 10.10.2026 05:50
// React hook exposing state + mutations. Each mutation: update local → save → sync to Supabase.
import { useEffect, useState, useCallback } from "react";
import { EMPTY, loadState, saveState, clearState, sync, remove, type State } from "./state";
import { buildSchedule, rollDaily } from "./cadence";
import { stageHe } from "@/config/stages";
import { uid, todayIso, addDays } from "@/lib/format";
import type { Lead, Task, Activity, KbDoc, KbChunk, Stage, Sample, Doc, Shipment, SilitexContact, Thread, HubMsg } from "@/lib/types";
import { FOLLOWUP_DAYS } from "@/config/sales";
import { buildDemo } from "@/data/demo";
import { PLAYBOOKS } from "@/config/playbooks";
/** one entry per lead id — keeps the most recently updated copy, original order */
function uniqLeads(leads: Lead[]): Lead[] {
  const best = new Map<string, Lead>(); for (const l of leads) { const b = best.get(l.id); if (!b || (l.updated_at || "") > (b.updated_at || "")) best.set(l.id, l); }
  if (best.size === leads.length) return leads;
  const seen = new Set<string>(); const out: Lead[] = []; for (const l of leads) { if (seen.has(l.id)) continue; seen.add(l.id); out.push(best.get(l.id)!); } return out;
}
import { parsePlan, stepTask } from "@/lib/playbook";

let pulled: Promise<Lead[]> | null = null; // one request per page load, shared by every useStore()
function pullServerLeads(): Promise<Lead[]> { if (!pulled) pulled = fetch("/api/lead/pull", { cache: "no-store" }).then((r) => (r.ok ? r.json() : { leads: [] })).then((j) => (j.leads || []) as Lead[]).catch(() => []); return pulled; }

export function useStore() {
  const [state, setState] = useState<State>(EMPTY);
  const [ready, setReady] = useState(false);
  useEffect(() => { const st = loadState(); const leads = uniqLeads(st.leads); const out = leads === st.leads ? st : { ...st, leads }; if (out !== st) saveState(out); setState(out); setReady(true); }, []);
  // ⬇ customers created on the server (Hub WhatsApp routing, forms) → added to this browser once (local copies are never overwritten)
  useEffect(() => { if (!ready) return; pullServerLeads().then((srv) => { if (!srv.length) return; update((s) => { const have = new Set(s.leads.map((l) => l.id)); const add = srv.filter((l) => !have.has(l.id)); const ap = new Map(srv.filter((l) => l.approval_at).map((l) => [l.id, l])); let changed = false; const merged = s.leads.map((l) => { const v = ap.get(l.id); if (!v || String(v.approval_at) <= String(l.approval_at || "")) return l; changed = true; return { ...l, approval: v.approval, approval_at: v.approval_at, approval_note: v.approval_note, my_stars: v.my_stars }; }); return add.length || changed ? { ...s, leads: [...add, ...merged] } : s; }); }); }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps -- v1.57.0: a newer Approve-queue decision made in another browser / phone joins this one
  // every write passes uniqLeads: one row per customer id (a search file listing the same company twice used to add it twice — ICL ×4, 25.10.2026)
  const update = useCallback((fn: (s: State) => State) => { setState((prev) => { const next = fn(prev); const leads = uniqLeads(next.leads); const out = leads === next.leads ? next : { ...next, leads }; saveState(out); return out; }); }, []);

  const addActivity = (lead_id: string, kind: string, text: string) => {
    const a: Activity = { id: uid("act"), lead_id, at: new Date().toISOString(), kind, text };
    update((s) => ({ ...s, activities: [a, ...s.activities] })); sync("activities", a);
  };
  const upsertLead = (raw: Lead) => {
    const now = new Date().toISOString(); const lead: Lead = { ...raw, created_at: raw.created_at || now, updated_at: now };
    update((s) => ({ ...s, leads: s.leads.some((l) => l.id === lead.id) ? s.leads.map((l) => (l.id === lead.id ? lead : l)) : [lead, ...s.leads] }));
    sync("leads", lead);
  };
  const removeLead = (id: string) => {
    update((s) => ({ ...s, leads: s.leads.filter((l) => l.id !== id), tasks: s.tasks.filter((t) => t.lead_id !== id), activities: s.activities.filter((a) => a.lead_id !== id), samples: s.samples.filter((x) => x.lead_id !== id), docs: s.docs.filter((d) => d.lead_id !== id) }));
    ["tasks", "activities", "samples", "docs"].forEach((t) => state[t as "tasks"].filter((r) => r.lead_id === id).forEach((r) => remove(t, r.id))); remove("leads", id);
  };
  const setStage = (id: string, stage: Stage) => {
    update((s) => ({ ...s, leads: s.leads.map((l) => (l.id === id ? { ...l, stage } : l)) }));
    addActivity(id, "stage", "שלב עודכן: " + stageHe(stage));
  };
  const addTask = (t: Omit<Task, "id" | "done">) => { const task: Task = { ...t, id: uid("task"), done: false }; update((s) => ({ ...s, tasks: [task, ...s.tasks] })); sync("tasks", task); return task; };
  const toggleTask = (id: string) => { update((s) => ({ ...s, tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })); const cur = state.tasks.find((t) => t.id === id); if (cur) sync("tasks", { ...cur, done: !cur.done }); };
  /** "done + log" from /today: closes the task, logs the outcome on the lead, optional stage move + next step task (one action, no double typing) */
  const completeTask = (id: string, o: { note: string; kind: string; stage?: Stage; nextTitle?: string; nextDue?: string }) => {
    const t = state.tasks.find((x) => x.id === id); if (!t) return;
    update((s) => ({ ...s, tasks: s.tasks.map((x) => (x.id === id ? { ...x, done: true } : x)) })); sync("tasks", { ...t, done: true });
    const lead = state.leads.find((l) => l.id === t.lead_id);
    if (lead) {
      addActivity(lead.id, o.kind, t.title + (o.note.trim() ? " — " + o.note.trim() : ""));
      if (o.stage && o.stage !== lead.stage) setStage(lead.id, o.stage);
      if (o.nextDue) { const nl = { ...lead, stage: o.stage || lead.stage, next_action_at: o.nextDue, updated_at: new Date().toISOString() }; update((s) => ({ ...s, leads: s.leads.map((l) => (l.id === lead.id ? nl : l)) })); sync("leads", nl); }
    }
    if (t.lead_id.startsWith("ct:")) { const cid = t.lead_id.slice(3); const ct = state.contacts.find((c) => c.id === cid); if (ct) { const now = new Date().toISOString(); const ex = state.threads.find((x) => x.contact_id === cid && x.topic === "technical" && x.subject.startsWith("פגישות")); const th = ex || addThread({ dept: ct.dept, contact_id: cid, subject: "פגישות · " + ct.name, topic: "technical", refs: {}, owner: "sapirim", status: "open", created_at: now, last_at: now }); addMsg({ thread_id: th.id, at: now, from: "Avshi Sapir", to: ct.name, direction: "out", body: "✓ " + t.title + (o.note.trim() ? " — " + o.note.trim() : ""), source: "manual" }); } }
    if (o.nextDue && o.nextTitle?.trim()) addTask({ lead_id: t.lead_id, lead_name: t.lead_name, title: o.nextTitle.trim(), due: o.nextDue, cadence: "once", kind: "followup" });
  };
  /** ACCOUNT PLAYBOOKS — start: creates step 1 (or any step) as a real task */
  const startPlan = (leadId: string, tpl: string, due: string, seq = 1) => {
    const lead = state.leads.find((l) => l.id === leadId); if (!lead) return; const t = stepTask(lead, tpl, seq, due); if (!t) return;
    update((s) => ({ ...s, tasks: [t, ...s.tasks.filter((x) => !(x.lead_id === leadId && !x.done && parsePlan(x.kind)))] })); sync("tasks", t);
    state.tasks.filter((x) => x.lead_id === leadId && !x.done && parsePlan(x.kind)).forEach((x) => remove("tasks", x.id));
    addActivity(leadId, "plan", "תוכנית עבודה הופעלה: " + PLAYBOOKS[tpl].he + " — שלב " + seq);
  };
  /** done on a playbook step → log + stage move + next step opens with its own due date */
  const advancePlan = (taskId: string, note: string, kind = "note") => {
    const t = state.tasks.find((x) => x.id === taskId); const p = parsePlan(t?.kind); if (!t || !p) return;
    const step = PLAYBOOKS[p.tpl]?.steps[p.seq - 1]; const next = PLAYBOOKS[p.tpl]?.steps[p.seq];
    completeTask(taskId, { note, kind, stage: step?.stage });
    const lead = state.leads.find((l) => l.id === t.lead_id);
    if (lead && next) { const nt = stepTask(lead, p.tpl, p.seq + 1, addDays(todayIso(), next.wait)); if (nt) { update((s) => ({ ...s, tasks: [nt, ...s.tasks] })); sync("tasks", nt); } }
    else if (lead) addActivity(lead.id, "plan", "תוכנית העבודה הושלמה ✓");
  };
  /** tasks created on the server (📁 project 🔔 follow-up) → into this browser once (local copies win) */
  const mergeServerTasks = (rows: Task[]) => { if (!rows?.length) return; update((s) => { const have = new Set(s.tasks.map((t) => t.id)); const add = rows.filter((t) => !have.has(t.id)); return add.length ? { ...s, tasks: [...add, ...s.tasks] } : s; }); };
  const removeTask = (id: string) => { update((s) => ({ ...s, tasks: s.tasks.filter((x) => x.id !== id) })); remove("tasks", id); };
  const removeActivity = (id: string) => { update((s) => ({ ...s, activities: s.activities.filter((x) => x.id !== id) })); remove("activities", id); };
  const setTaskDue = (id: string, due: string) => { const t = state.tasks.find((x) => x.id === id); if (!t || !due) return; const n = { ...t, due }; update((s) => ({ ...s, tasks: s.tasks.map((x) => (x.id === id ? n : x)) })); sync("tasks", n); };
  const stopPlan = (leadId: string) => { const open = state.tasks.filter((x) => x.lead_id === leadId && !x.done && parsePlan(x.kind)); update((s) => ({ ...s, tasks: s.tasks.filter((x) => !open.some((o) => o.id === x.id)) })); open.forEach((x) => remove("tasks", x.id)); addActivity(leadId, "plan", "תוכנית העבודה הופסקה"); };
  /** bulk import (Excel / SAP export): new leads added, existing (same id) replaced */
  const importLeads = (rows: Lead[]) => {
    const now = new Date().toISOString(); const list = uniqLeads(rows.map((r) => ({ ...r, created_at: r.created_at || now, updated_at: now }))); // same company twice in one file → once
    update((s) => { const ids = new Set(list.map((l) => l.id)); return { ...s, leads: [...list, ...s.leads.filter((l) => !ids.has(l.id))] }; });
    list.forEach((l) => sync("leads", l));
    const acts: Activity[] = list.map((l) => ({ id: uid("act"), lead_id: l.id, at: now, kind: "import", text: "יובא מ-Excel / SAP" + (l.source ? " · " + l.source : "") }));
    update((s) => ({ ...s, activities: [...acts, ...s.activities] }));
    setTimeout(() => acts.forEach((a) => sync("activities", a)), 2000); // customers first, their import notes after (foreign key)
  };
  const addSpend = (tokens: number, cost: number) => update((s) => ({ ...s, spend: { tokens: s.spend.tokens + tokens, cost: s.spend.cost + cost } }));
  const addKbDoc = (doc: KbDoc, chunks: KbChunk[]) => { update((s) => ({ ...s, kbDocs: [doc, ...s.kbDocs], kbChunks: [...chunks, ...s.kbChunks] })); sync("kb_docs", doc); chunks.forEach((c) => sync("kb_chunks", c)); };
  const removeKbDoc = (id: string) => update((s) => ({ ...s, kbDocs: s.kbDocs.filter((d) => d.id !== id), kbChunks: s.kbChunks.filter((c) => c.doc_id !== id) }));
  const generateSchedule = () => update((s) => { const today = todayIso(); const rolled = rollDaily(s.tasks, today); const by = new Map(rolled.map((t) => [t.id, t])); const tasks = s.tasks.map((t) => by.get(t.id) || t); rolled.forEach((t) => sync("tasks", t)); return { ...s, tasks: [...tasks, ...buildSchedule(s.leads, tasks, today)] }; }); // one rolling daily task per lead (29.10.2026)
  const addSample = (sm: Omit<Sample, "id">) => { const sample: Sample = { ...sm, id: uid("smp") }; update((s) => ({ ...s, samples: [sample, ...s.samples] })); sync("samples", sample); addActivity(sm.lead_id, "sample", "Sample: " + sm.sku + " " + sm.kg + " kg"); };
  const setSampleStatus = (id: string, status: Sample["status"], result?: string) => update((s) => ({ ...s, samples: s.samples.map((x) => (x.id === id ? { ...x, status, result: result ?? x.result } : x)) }));
  const addDoc = (d: Omit<Doc, "id">) => {
    const doc: Doc = { ...d, id: uid("doc") }; update((s) => ({ ...s, docs: [doc, ...s.docs] })); sync("docs", doc);
    addActivity(d.lead_id, d.kind, (d.kind === "offer" ? "הצעת מחיר נשלחה: " : "מסמך נשלח: ") + d.title + " (" + d.via + ")");
    const days = FOLLOWUP_DAYS[d.kind] ?? 3;
    addTask({ lead_id: d.lead_id, lead_name: d.lead_name, title: (d.kind === "offer" ? "מעקב הצעת מחיר — " : "מעקב מסמך — ") + d.title, due: addDays(d.sent_at, days), cadence: "once", kind: "followup" });
    return doc;
  };
  const setDocStatus = (id: string, status: Doc["status"]) => {
    update((s) => ({ ...s, docs: s.docs.map((x) => (x.id === id ? { ...x, status } : x)) }));
    const d = state.docs.find((x) => x.id === id); if (d) { addActivity(d.lead_id, d.kind, d.title + " → " + status); sync("docs", { ...d, status }); }
  };
  const addShipment = (sh: Omit<Shipment, "id">) => { const s: Shipment = { ...sh, id: uid("shp") }; update((st) => ({ ...st, shipments: [s, ...st.shipments] })); sync("shipments", s); if (s.lead_id) addActivity(s.lead_id, "shipment", "משלוח " + s.ref + " — בקשת נתונים נשלחה ל-Silitex"); return s; };
  const updateShipment = (id: string, patch: Partial<Shipment>) => { update((st) => ({ ...st, shipments: st.shipments.map((x) => (x.id === id ? { ...x, ...patch } : x)) })); const cur = state.shipments.find((x) => x.id === id); if (cur) sync("shipments", { ...cur, ...patch }); };
  const removeShipment = (id: string) => { update((st) => ({ ...st, shipments: st.shipments.filter((x) => x.id !== id) })); remove("shipments", id); };
  const upsertContact = (c: SilitexContact) => { update((st) => ({ ...st, contacts: st.contacts.some((x) => x.id === c.id) ? st.contacts.map((x) => (x.id === c.id ? c : x)) : [...st.contacts, c] })); sync("silitex_contacts", c); };
  const removeContact = (id: string) => { update((st) => ({ ...st, contacts: st.contacts.filter((x) => x.id !== id) })); remove("silitex_contacts", id); };
  const addThread = (t: Omit<Thread, "id"> & { id?: string }) => { const th: Thread = { ...t, id: t.id || uid("thr") }; update((st) => ({ ...st, threads: [th, ...st.threads] })); sync("threads", th); if (th.refs.lead_id) addActivity(th.refs.lead_id, "hub", "התכתבות Silitex: " + th.subject); return th; };
  const updateThread = (id: string, patch: Partial<Thread>) => { update((st) => ({ ...st, threads: st.threads.map((x) => (x.id === id ? { ...x, ...patch } : x)) })); const cur = state.threads.find((x) => x.id === id); if (cur) sync("threads", { ...cur, ...patch }); };
  const removeThread = (id: string) => { update((st) => ({ ...st, threads: st.threads.filter((x) => x.id !== id), msgs: st.msgs.filter((m) => m.thread_id !== id) })); state.msgs.filter((m) => m.thread_id === id).forEach((m) => remove("hub_messages", m.id)); remove("threads", id); };
  const addMsg = (m: Omit<HubMsg, "id"> & { id?: string }) => { const msg: HubMsg = { ...m, id: m.id || uid("msg") }; update((st) => ({ ...st, msgs: [...st.msgs, msg], threads: st.threads.map((t) => (t.id === m.thread_id ? { ...t, last_at: m.at, status: t.status === "closed" ? "open" : m.direction === "in" ? "waiting_us" : "waiting_silitex" } : t)) })); sync("hub_messages", msg); return msg; };
  const loadDemo = () => update((s) => ({ ...s, ...buildDemo(), demo: true }));
  const reset = () => { clearState(); setState(EMPTY); };

  return { state, ready, mergeServerTasks, upsertLead, removeLead, addActivity, setStage, addTask, toggleTask, completeTask, startPlan, advancePlan, setTaskDue, stopPlan, removeTask, removeActivity, importLeads, addSpend, addKbDoc, removeKbDoc, generateSchedule, addSample, setSampleStatus, addDoc, setDocStatus, addShipment, updateShipment, removeShipment, upsertContact, removeContact, addThread, updateThread, removeThread, addMsg, loadDemo, reset };
}
