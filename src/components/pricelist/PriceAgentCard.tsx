"use client";
// PriceAgentCard.tsx (src/components/pricelist/PriceAgentCard.tsx) · updated 15.12.2026 11:10 (Asia/Jerusalem) — v1.80.0 validity box per price; two prices for one pack are explained (current stock / new batch + quote date) and cannot be saved until the validity tells them apart · created 15.12.2026 10:20 (Asia/Jerusalem) — v1.78.0 💶 PRICE AGENT card: the new Silitex prices, already read and put on the right product, wait here for ONE click. Sure lines are ticked; a doubtful line is unticked with its reason. Everything can be corrected (name, pack, price) before "Confirm and save". Shown only when a price waits — on My day (shared portal), My Desk and the price list. Token meter + export bar.
import { useEffect, useState } from "react";
import { useLang } from "@/i18n";
import { inputCls, btnGhost, btnPrimary } from "@/components/ui";
import TokenMeter from "@/components/TokenMeter";
import ExportBar from "@/components/ExportBar";
import { stamp } from "@/lib/desk-types";
import type { AgentItem, AgentLine, AgentState } from "@/lib/price-agent-types";
import type { Usage } from "@/lib/types";
type Row = AgentLine & { on: boolean };
type Item = Omit<AgentItem, "lines"> & { lines: Row[] };
export default function PriceAgentCard({ onSaved }: { onSaved?: () => void }) {
  const { t: tr } = useLang();
  const [items, setItems] = useState<Item[]>([]); const [reading, setReading] = useState(true); const [busy, setBusy] = useState(false); const [note, setNote] = useState(""); const [err, setErr] = useState(""); const [hide, setHide] = useState(false);
  const load = async () => {
    setReading(true); setErr("");
    try { for (let turn = 0; turn < 8; turn++) { const j = (await (await fetch("/api/pricelist/agent", { cache: "no-store" })).json()) as AgentState & { error?: string }; if (j.error) break;
        setItems((j.items || []).map((it) => ({ ...it, lines: it.lines.map((l) => ({ ...l, on: l.sure })) }))); if (!j.more) break; } }
    catch { setErr("load"); }
    setReading(false);
  };
  useEffect(() => { void load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- the card reads once when it opens
  const setL = (id: string, i: number, patch: Partial<Row>) => setItems((x) => x.map((it) => (it.id === id ? { ...it, lines: it.lines.map((l, k) => (k === i ? { ...l, ...patch } : l)) } : it)));
  const dupKey = (l: Row) => l.product.trim().toUpperCase() + "|" + l.pack_label.trim().toLowerCase();
  const twins = (it: Item, l: Row) => it.lines.filter((x) => dupKey(x) === dupKey(l));
  /** two ticked prices of one product and pack that the validity does not tell apart → saving waits */
  const clash = items.flatMap((it) => it.lines.filter((l) => l.on && twins(it, l).filter((x) => x.on && (x.validity || "").trim().toLowerCase() === (l.validity || "").trim().toLowerCase()).length > 1)).length;
  const chosen = items.reduce((n, it) => n + it.lines.filter((l) => l.on && l.product.trim() && l.eur_kg > 0).length, 0);
  const save = async () => {
    setBusy(true); setErr(""); setNote(""); let done = 0; let ticked = 0; const left: Item[] = [];
    for (const it of items) { const lines = it.lines.filter((l) => l.on && l.product.trim() && l.eur_kg > 0); if (!lines.length) { left.push(it); continue; }
      try { const r = await fetch("/api/pricelist/agent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: it.id, lines }) }); const j = await r.json(); if (!r.ok || !j.ok) throw new Error(j.error || "not saved"); done += lines.length; ticked += Number(j.ticked) || 0; }
      catch (e: unknown) { setErr((e instanceof Error ? e.message : "error") + " · " + it.q.slice(0, 60)); left.push(it); } }
    setItems(left); setBusy(false); if (done) { setNote("✓ " + done + " " + tr("מחירים נשמרו במחירון") + (ticked ? " · " + ticked + " " + tr("תזכורות סומנו") : "")); onSaved?.(); }
  };
  const skip = async (id: string) => { setBusy(true); try { await fetch("/api/pricelist/agent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ skip: id }) }); setItems((x) => x.filter((it) => it.id !== id)); } catch { /* stays */ } setBusy(false); };
  if (hide || (!reading && !items.length && !note && !err)) return null;
  if (reading && !items.length) return <div className="rounded-2xl border bg-white p-3 text-sm text-slate-500">💶 {tr("בודק אם הגיעו מחירים חדשים מ-Silitex…")}</div>;
  const usage: Usage | null = items.some((it) => it.usage) ? items.reduce<Usage>((a, it) => ({ input_tokens: a.input_tokens + (it.usage?.input_tokens || 0), output_tokens: a.output_tokens + (it.usage?.output_tokens || 0), cost_usd: a.cost_usd + (it.usage?.cost_usd || 0), model: it.usage?.model || a.model }), { input_tokens: 0, output_tokens: 0, cost_usd: 0, model: "" }) : null;
  const text = items.map((it) => it.by + " " + stamp(it.at) + (it.project ? " #" + it.project : "") + "\n" + it.lines.map((l) => "  " + (l.on ? "[x] " : "[ ] ") + l.product + (l.code ? " [" + l.code + "]" : "") + " — " + l.pack_label + (l.validity ? " (" + l.validity + ")" : "") + " — €" + l.eur_kg + "/kg" + (l.incoterm ? " " + l.incoterm : "")).join("\n")).join("\n\n");
  const cell = inputCls + " !py-1.5";
  return (
    <section className="rounded-2xl border-2 border-amber-500 bg-amber-50/60 p-4 space-y-3" aria-label={tr("מחירים חדשים מ-Silitex")}>
      <div className="flex flex-wrap items-center gap-2"><h2 className="text-lg font-bold">💶 {tr("מחירים חדשים מ-Silitex")}</h2>{items.length > 0 && <span className="px-2.5 py-1 rounded-full bg-amber-200 text-amber-900 text-xs font-bold"><span dir="ltr">{items.reduce((n, it) => n + it.lines.length, 0)}</span> {tr("מחכים לאישור שלך")}</span>}{reading && <span className="text-xs text-slate-500">⏳ {tr("קורא עוד תשובות…")}</span>}</div>
      {items.length > 0 && <p className="text-sm text-slate-700">{tr("הסוכן קרא את התשובות, תיקן את שם המוצר לפי קוד Silitex והשאיר מסומן רק מה שבטוח. אפשר לתקן שם, אריזה, תוקף ומחיר. כש-Silitex נותנת שני מחירים לאותה אריזה (מלאי נוכחי / אצווה חדשה) — כל מחיר נשמר עם התוקף ותאריך ההצעה שלו. שום דבר לא נשמר לפני האישור.")}</p>}
      {items.map((it) => (
        <div key={it.id} className="rounded-xl border bg-white p-3 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600"><b className="text-ink-900">{it.by}</b><span dir="ltr">{stamp(it.at)}</span>{it.project && <a href={"/projects/" + it.project} className="underline" dir="ltr">#{it.project}</a>}<span className="flex-1 min-w-[10rem] truncate" dir="ltr" title={it.q}>{it.q}</span><button type="button" className="underline min-h-[32px]" disabled={busy} onClick={() => skip(it.id)}>✕ {tr("לא למחירון")}</button></div>
          {it.lines.map((l, i) => (
            <div key={i} className="grid grid-cols-[auto_minmax(0,1.7fr)_minmax(0,1.1fr)_minmax(0,1.5fr)_6rem] gap-2 items-start">
              <input type="checkbox" className="w-5 h-5 mt-2" checked={l.on} onChange={(e) => setL(it.id, i, { on: e.target.checked })} aria-label={tr("לכלול במחירון") + " · " + l.product} />
              <div><input className={cell} dir="ltr" value={l.product} onChange={(e) => setL(it.id, i, { product: e.target.value })} aria-label={tr("מוצר")} />
                <div className="text-[11px] text-slate-500" dir="ltr">{l.code}{l.read_as && l.read_as.trim().toUpperCase() !== l.product.trim().toUpperCase() ? (l.code ? " · " : "") + "read as “" + l.read_as + "”" : ""}{l.match === "catalog" ? " · ✓" : ""}</div>
                {l.why && <div className="text-xs text-amber-800 font-semibold" dir="ltr">⚠ {l.why}</div>}</div>
              <input className={cell} dir="ltr" value={l.pack_label} onChange={(e) => setL(it.id, i, { pack_label: e.target.value })} aria-label={tr("אריזה")} />
              <div><input className={cell + (twins(it, l).length > 1 && !(l.validity || "").trim() ? " !border-red-500" : "")} dir="ltr" list="pa-validity" placeholder={tr("תוקף: מלאי נוכחי / אצווה חדשה")} value={l.validity || ""} onChange={(e) => setL(it.id, i, { validity: e.target.value })} aria-label={tr("תוקף המחיר")} />
                {twins(it, l).length > 1 && <div className={"text-[11px] font-semibold " + ((l.validity || "").trim() ? "text-slate-600" : "text-red-700")} dir="ltr">{twins(it, l).length} prices for this pack · quoted {stamp(it.at).slice(0, 10)}</div>}</div>
              <div><input className={cell + " font-bold"} dir="ltr" type="number" step="0.01" value={l.eur_kg} onChange={(e) => setL(it.id, i, { eur_kg: Number(e.target.value) })} aria-label="€/kg" />{l.old !== null && <div className="text-[11px] text-slate-500" dir="ltr">{tr("היה ")}€{l.old}</div>}</div>
            </div>))}
        </div>))}
      <datalist id="pa-validity"><option value="current stock — while stock lasts" /><option value="new batch" /><option value="new batch — from 2027" /></datalist>
      {clash > 0 && <p className="text-sm font-semibold text-red-700">⚠ {tr("שני מחירים לאותו מוצר ואותה אריזה: מלא תוקף שונה לכל אחד (מלאי נוכחי / אצווה חדשה) או בטל סימון של אחד.")}</p>}
      {usage && <TokenMeter usage={usage} sessionTokens={usage.input_tokens + usage.output_tokens} sessionCost={usage.cost_usd} busy={reading} />}
      {items.length > 0 && <ExportBar title="New prices from Silitex" text={text} filename="silitex_new_prices.txt" />}
      <div className="flex flex-wrap items-center gap-2">
        {items.length > 0 && <button type="button" className={btnPrimary + " min-h-[48px] !px-6"} disabled={busy || !chosen || clash > 0} onClick={save}>{busy ? tr("שומר…") : "✓ " + tr("אשר ושמור במחירון")} (<span dir="ltr">{chosen}</span>)</button>}
        <button type="button" className={btnGhost} onClick={() => setHide(true)}>{tr("לא עכשיו")}</button>
        {note && <span className="text-sm font-semibold text-emerald-800">{note}</span>}{err && <span className="text-sm text-red-700">⚠ {err === "load" ? tr("המחירים החדשים לא נטענו — רענן את הדף") : err}</span>}
        {items.length > 0 && <span className="text-xs text-slate-600">{tr("השמירה: מחירון + היסטוריית מחירים + סימון התזכורות. המחירים פנימיים בלבד.")}</span>}
      </div>
    </section>
  );
}
