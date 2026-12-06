"use client";
// OwnerProspects.tsx (src/components/desk/OwnerProspects.tsx) · updated 06.12.2026 19:20 (Asia/Jerusalem) — v1.32.2 all texts through tr() (English when the CRM is in English) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 PROSPECT REVIEW — Avshi's side: pick a potential customer from the CRM → website, short English explanation (own text or ✨ AI draft from the CRM facts, with token meter + export bar), star grade (first guess from the CRM facts, editable), "share with Federica", visible Save. Her mark / stars / note / competitor price show on the same row with date stamps.
import { useLang } from "@/i18n";
import { useEffect, useState } from "react";
import Stars from "./Stars";
import TokenMeter from "@/components/TokenMeter";
import ExportBar from "@/components/ExportBar";
import { Card, inputCls, btnGhost, btnPrimary } from "@/components/ui";
import { MARKS, stamp, type Prospect } from "@/lib/desk-types";
import type { Lead, Usage } from "@/lib/types";
/** first guess, from CRM facts only (no AI): 2 + Tier 1 + a product match + a known contact */
const guess = (l: Lead) => Math.min(5, 2 + (/Tier 1/.test(l.tier || "") ? 1 : 0) + (l.product_match || l.recommended_sku ? 1 : 0) + (l.contact_email || l.contact_phone ? 1 : 0));
const blank = (l: Lead): Prospect => ({ lead_id: l.id, name: l.name, website: (l as Lead & { website?: string }).website || "", industry: l.industry || "", city: l.city || "", product: l.recommended_sku || l.product_match || "", competitor: l.competitor_offset || "", blurb: "", shared: false, stars_owner: guess(l), stars_fed: 0, mark: "", fed_note: "", comp_price: "", shared_at: null, fed_at: null, updated_at: null });
function Row({ p0, lead, onSaved, onUse }: { p0: Prospect; lead?: Lead; onSaved: (p: Prospect) => void; onUse: (u: Usage) => void }) {
  const { t: tr, lang } = useLang(); void lang;
  const [p, setP] = useState(p0); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [use, setUse] = useState<Usage | null>(null);
  const set = (k: keyof Prospect, v: string | number | boolean) => { setP({ ...p, [k]: v }); setMsg(""); };
  const save = async () => { setBusy("save"); try { const r = await fetch("/api/desk/prospects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) }); const j = await r.json(); if (!r.ok || !j.item) throw new Error(); setP(j.item); onSaved(j.item); setMsg(tr("✓ נשמר")); } catch { setMsg(tr("⚠ לא נשמר")); } finally { setBusy(""); } };
  const draft = async () => {
    setBusy("ai"); setMsg("");
    const facts = ["Company: " + p.name, "Industry: " + p.industry + (lead?.sub_industry ? " / " + lead.sub_industry : ""), p.city && "City: " + p.city, p.website && "Website: " + p.website, lead?.use_case && "Possible silicone use: " + lead.use_case, p.product && "Silitex product match: " + p.product, p.competitor && "Uses today (competitor): " + p.competitor, lead?.source && "Source: " + lead.source].filter(Boolean).join("\n");
    try { const r = await fetch("/api/desk/prospects/draft", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ facts }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error); setP((x) => ({ ...x, blurb: j.text })); setUse(j.usage); onUse(j.usage); } catch (e: unknown) { setMsg("⚠ " + (e instanceof Error ? e.message : "AI")); } finally { setBusy(""); }
  };
  const m = MARKS.find((x) => x.k === p.mark);
  return (
    <div className={"rounded-xl border-2 p-3 space-y-2 " + (p.fed_at ? "border-emerald-400 bg-emerald-50/40" : p.shared ? "border-amber-500 bg-amber-50" : "border-slate-300 bg-white")}>
      <div className="flex flex-wrap items-center gap-2"><b className="text-lg">{p.name}</b><span className="text-sm text-slate-500">{[p.industry, p.city].filter(Boolean).join(" · ")}</span><span className="ms-auto flex items-center gap-2 text-sm">{tr("הדירוג שלי:")} <Stars value={p.stars_owner} onChange={(n) => set("stars_owner", n)} label={tr("הדירוג שלי")} /></span></div>
      <div className="grid md:grid-cols-3 gap-2">
        <input className={inputCls} dir="ltr" placeholder={tr("אתר (www…)")} value={p.website} onChange={(e) => set("website", e.target.value)} />
        <input className={inputCls} dir="ltr" placeholder="Silitex product proposed" value={p.product} onChange={(e) => set("product", e.target.value)} />
        <input className={inputCls} dir="ltr" placeholder="Uses today (competitor material)" value={p.competitor} onChange={(e) => set("competitor", e.target.value)} />
      </div>
      <textarea className={inputCls} dir="ltr" rows={2} placeholder="Short explanation in English: ex-customer of Sapirim? products sold in the past? what they make, what silicone use is possible" value={p.blurb} onChange={(e) => set("blurb", e.target.value)} />
      {use && <><TokenMeter usage={use} sessionTokens={use.input_tokens + use.output_tokens} sessionCost={use.cost_usd} busy={busy === "ai"} /><ExportBar title={"Prospect · " + p.name} text={p.blurb} filename={"prospect-" + p.lead_id} /></>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={btnGhost} disabled={!!busy} onClick={draft}>{busy === "ai" ? tr("מנסח…") : tr("✨ נסח באנגלית מנתוני ה-CRM")}</button>
        <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" className="w-5 h-5" checked={p.shared} onChange={(e) => set("shared", e.target.checked)} /> {tr("שתף עם פדריקה")}</label>
        <button type="button" className={btnPrimary} disabled={!!busy} onClick={save}>{busy === "save" ? tr("שומר…") : tr("💾 שמור")}</button>
        {msg && <span className="text-sm">{msg}</span>}
        <span className="text-[11px] font-mono text-slate-500" dir="ltr">{p.shared_at && "🕓 shared " + stamp(p.shared_at)}{p.fed_at && " · Federica " + stamp(p.fed_at)}</span>
      </div>
      {p.fed_at && <div dir="ltr" className="text-left rounded-lg bg-white border p-2 text-sm flex flex-wrap items-center gap-2"><b>Federica:</b>{m && <span className={"px-2 py-0.5 rounded-full border text-xs font-bold " + m.cls}>{m.en}</span>}<Stars value={p.stars_fed} label="Federica" />{p.fed_note && <span>{p.fed_note}</span>}{p.comp_price && <span className="font-bold">💶 {p.comp_price}</span>}</div>}
    </div>
  );
}
export default function OwnerProspects({ leads }: { leads: Lead[] }) {
  const { t: tr, lang } = useLang(); void lang;
  const [rows, setRows] = useState<Prospect[]>([]); const [s, setS] = useState(""); const [tot, setTot] = useState({ t: 0, c: 0 });
  useEffect(() => { fetch("/api/desk/prospects").then((r) => r.json()).then((j) => setRows(j.items || [])).catch(() => {}); }, []);
  const have = new Set(rows.map((r) => r.lead_id)); const term = s.trim().toLowerCase();
  const hits = term.length < 2 ? [] : leads.filter((l) => !have.has(l.id) && (l.name + " " + l.industry + " " + (l.city || "")).toLowerCase().includes(term)).slice(0, 8);
  const shared = rows.filter((r) => r.shared).length; const seen = rows.filter((r) => r.fed_at).length;
  return (
    <div className="space-y-3">
      <Card className="space-y-2">
        <div className="flex flex-wrap items-center gap-3"><h3 className="font-bold text-lg flex-1">{tr("לקוחות פוטנציאליים לפדריקה")}</h3><span className="text-sm text-slate-600">{shared} {tr("משותפים ·")} {seen} {tr("עם תשובה שלה ·")} {leads.length} {tr("במאגר")}</span></div>
        <p className="text-sm text-slate-600">{tr("חפשו לקוח, הוסיפו אתר והסבר קצר, דרגו בכוכבים ושתפו. מומלץ 5 בשבוע, לא את כל המאגר. הכוכבים הראשונים הם הצעה לפי נתוני ה-CRM (Tier, התאמת מוצר, איש קשר) — משנים בלחיצה.")}</p>
        <input className={inputCls} placeholder={tr("חיפוש לקוח במאגר (שם / תעשייה / עיר)")} value={s} onChange={(e) => setS(e.target.value)} />
        {hits.length > 0 && <ul className="divide-y border rounded-lg bg-white">{hits.map((l) => <li key={l.id} className="flex items-center gap-2 p-2 text-sm"><b className="flex-1">{l.name}</b><span className="text-slate-500">{l.industry}</span><button type="button" className={btnGhost} onClick={() => { setRows((x) => [blank(l), ...x]); setS(""); }}>{tr("+ הוסף")}</button></li>)}</ul>}
        {tot.t > 0 && <div className="text-xs text-slate-500" dir="ltr">AI drafts this session: {tot.t.toLocaleString("en-US")} tokens · ${tot.c.toFixed(4)}</div>}
      </Card>
      {rows.map((r) => <Row key={r.lead_id} p0={r} lead={leads.find((l) => l.id === r.lead_id)} onSaved={(n) => setRows((x) => x.map((y) => (y.lead_id === n.lead_id ? n : y)))} onUse={(u) => setTot((x) => ({ t: x.t + u.input_tokens + u.output_tokens, c: x.c + u.cost_usd }))} />)}
      {!rows.length && <Card className="text-sm text-slate-500">{tr("עוד לא נבחרו לקוחות. התחילו בחיפוש למעלה.")}</Card>}
    </div>
  );
}
