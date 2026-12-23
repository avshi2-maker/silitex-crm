"use client";
// AskBox.tsx (src/components/desk/AskBox.tsx) · updated 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 📎 attach files (Excel, CSV, PDF, Word, pictures, MP4) + character count · updated 09.12.2026 05:55 (Asia/Jerusalem) — v1.50.0 🔗 add links (quick picks www.sapirim.com IT/EN/presentations or any https) + 📬 'send as written' (no AI check — for messages / announcements already in English) · 08.12.2026 10:20 — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · updated 08.12.2026 06:00 (Asia/Jerusalem) — v1.34.2 the check answers in the CRM language; answer box direction follows its text · 06.12.2026 19:20 — v1.32.2 all texts through tr() (English when the CRM is in English) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 Avshi asks: type or 🎙 dictate (Hebrew) → "בדוק במאגר" (answer-first check, AI) → found: the saved answer with sources · not found: the English text for Federica (editable) → visible "שלח לפדריקה" button. Token meter + export bar under the AI result.
import { useLang } from "@/i18n";
import { useRef, useState } from "react";
import TokenMeter from "@/components/TokenMeter";
import LinkEditor from "./LinkEditor";
import FileEditor from "./FileEditor";
import { Q_MAX, type FqFile } from "@/lib/fq-types";
import type { DeskLink } from "./LinkChips";
import ExportBar from "@/components/ExportBar";
import { Card, inputCls, btnPrimary, btnGhost } from "@/components/ui";
import type { Usage } from "@/lib/types";
import type { DeskQ } from "@/lib/desk-types";
type Check = { found: boolean; answer_he: string; sources: { title: string; text: string }[]; q_en: string; usage: Usage };
type SR = { lang: string; interimResults: boolean; continuous: boolean; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null; start: () => void; stop: () => void };
export default function AskBox({ leads, onCreated }: { leads: { id: string; name: string }[]; onCreated: (q: DeskQ) => void }) {
  const { t: tr, lang } = useLang(); void lang;
  const [q, setQ] = useState(""); const [product, setProduct] = useState(""); const [project, setProject] = useState(""); const [lead, setLead] = useState(""); const [prio, setPrio] = useState("important"); const [who, setWho] = useState("Federica");
  const [busy, setBusy] = useState(""); const [err, setErr] = useState(""); const [res, setRes] = useState<Check | null>(null); const [en, setEn] = useState(""); const [tot, setTot] = useState({ t: 0, c: 0 }); const [rec, setRec] = useState(false); const [sent, setSent] = useState(false); const [links, setLinks] = useState<DeskLink[]>([]); const [files, setFiles] = useState<FqFile[]>([]); const [upl, setUpl] = useState(false); const [box] = useState(() => "new-" + Date.now().toString(36));
  const sr = useRef<SR | null>(null);
  const dictate = () => {
    if (rec) { sr.current?.stop(); return; }
    const W = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }; const C = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (!C) { setErr(tr("הדפדפן הזה לא תומך בהכתבה — אפשר להקליד, או להשתמש ב-Chrome")); return; }
    const r = new C(); r.lang = "he-IL"; r.interimResults = false; r.continuous = true;
    r.onresult = (e) => { const last = e.results[e.results.length - 1]; if (last?.[0]) setQ((x) => (x ? x + " " : "") + last[0].transcript.trim()); };
    r.onend = () => setRec(false); r.onerror = () => setRec(false); sr.current = r; setRec(true); setErr(""); r.start();
  };
  const check = async () => {
    setBusy("check"); setErr(""); setRes(null); setSent(false);
    try { const r = await fetch("/api/desk/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q, product, lang }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || tr("שגיאה")); setRes(j as Check); setEn(j.q_en || ""); setTot((x) => ({ t: x.t + j.usage.input_tokens + j.usage.output_tokens, c: x.c + j.usage.cost_usd })); }
    catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); } finally { setBusy(""); }
  };
  const send = async (direct?: boolean) => {
    setBusy("send"); setErr("");
    try { const text = direct ? q.trim() : en; const id = leads.find((l) => l.name === lead)?.id || ""; const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "create", q: text, he: direct ? "" : q, product, project, lead: id, prio, who, links, files }) }); const j = await r.json(); if (!r.ok || !j.item) throw new Error(j.error || tr("לא נשלח")); onCreated(j.item as DeskQ); setQ(""); setProduct(""); setProject(""); setLead(""); setRes(null); setEn(""); setLinks([]); setFiles([]); setSent(true); }
    catch (e: unknown) { setErr(e instanceof Error ? e.message : tr("שגיאה")); } finally { setBusy(""); }
  };
  const out = res ? (res.found ? tr("תשובה מהמאגר:\n") + res.answer_he + tr("\n\nמקורות:\n") + res.sources.map((s) => "• " + s.title).join("\n") : tr("שאלה ל-Silitex:\n") + en) : "";
  return (
    <Card className="space-y-3 border-2 border-ink-900">
      <div className="flex items-center gap-2"><h3 className="font-bold text-lg flex-1">{tr("שאלה חדשה ל-Silitex")}</h3><button type="button" onClick={dictate} className={btnGhost + (rec ? " !bg-red-600 !text-white animate-pulse" : "")}>{rec ? tr("⏹ עצור הכתבה") : tr("🎙 הכתבה בקול")}</button></div>
      <textarea className={inputCls + " text-base"} rows={3} placeholder={tr("כתבו או הכתיבו בעברית. למשל: מה ה-TDS והצהרת D4/D5/D6 ל-PEG-12 Dimethicone PO667?")} value={q} onChange={(e) => { setQ(e.target.value); setRes(null); }} />
      <div className="grid md:grid-cols-5 gap-2">
        <input className={inputCls} dir="ltr" placeholder={tr("מוצר / קוד (PO667)")} value={product} onChange={(e) => setProduct(e.target.value)} />
        <input className={inputCls} dir="ltr" placeholder={tr("פרויקט (SPR-0004)")} value={project} onChange={(e) => setProject(e.target.value)} />
        <input className={inputCls} list="desk-leads" placeholder={tr("לקוח (לא חובה)")} value={lead} onChange={(e) => setLead(e.target.value)} /><datalist id="desk-leads">{leads.slice(0, 600).map((l) => <option key={l.id} value={l.name} />)}</datalist>
        <select className={inputCls} value={prio} onChange={(e) => setPrio(e.target.value)} aria-label={tr("דחיפות")}><option value="blocker">{tr("🔴 דחוף — לקוח מחכה")}</option><option value="important">{tr("🟠 חשוב")}</option><option value="nice">{tr("🟢 כשאפשר")}</option></select>
        <select className={inputCls} dir="ltr" value={who} onChange={(e) => setWho(e.target.value)} aria-label={tr("למי השאלה")}><option value="Federica">{tr("עבור:")} Federica</option><option value="Eleonora">{tr("עבור:")} Eleonora</option><option value="Federica + Eleonora">{tr("עבור:")} Federica + Eleonora</option></select>
      </div>
      {q.length > 1500 && <div className={"text-xs " + (q.length > Q_MAX ? "text-red-700 font-bold" : "text-slate-500")} dir="ltr">{q.length.toLocaleString("en")} / {Q_MAX.toLocaleString("en")}</div>}
      <LinkEditor links={links} setLinks={setLinks} />
      <FileEditor id={box} files={files} setFiles={setFiles} onBusy={setUpl} />
      <div className="flex flex-wrap items-center gap-3"><button type="button" className={btnPrimary + " !px-6 !py-3 !text-base"} disabled={!!busy || upl || q.trim().length < 8} onClick={check}>{busy === "check" ? tr("בודק במאגר…") : tr("🔎 בדוק במאגר לפני ששולחים")}</button><button type="button" className={btnGhost + " !py-3"} disabled={!!busy || upl || q.trim().length < 8 || q.trim().length > Q_MAX || /[\u0590-\u05FF]/.test(q)} title={tr("לטקסט באנגלית בלבד — נשלח בדיוק כפי שנכתב, בלי בדיקה במאגר")} onClick={() => send(true)}>{busy === "send" ? tr("שולח…") : tr("📬 לשלוח כפי שנכתב (בלי בדיקה)")}</button>{sent && <span className="text-sm text-emerald-700">{tr("✓ נשלחה לדסק של פדריקה")}</span>}{err && <span className="text-sm text-red-700">⚠ {err}</span>}</div>
      {res && (
        <div className={"rounded-xl border-2 p-3 space-y-3 " + (res.found ? "border-emerald-400 bg-emerald-50" : "border-amber-400 bg-amber-50")}>
          {res.found ? (<>
            <div className="font-bold text-emerald-900">{tr("✓ כבר נענה — זו התשובה מהמאגר:")}</div>
            <div dir="auto" className="bg-white rounded-lg p-3 whitespace-pre-wrap text-start">{res.answer_he}</div>
            <ul className="text-xs text-slate-600 list-disc ps-5">{res.sources.map((s, i) => <li key={i}><b>{s.title}</b> — <span dir="auto">{s.text.slice(0, 160)}…</span></li>)}</ul>
            <div className="text-sm text-slate-600">{tr("לא מספיק? אפשר בכל זאת לשלוח לפדריקה:")}</div></>) : <div className="font-bold text-amber-900">{tr("אין תשובה במאגר — כך השאלה תגיע לפדריקה (אפשר לתקן):")}</div>}
          <textarea className={inputCls + " text-base"} dir="ltr" rows={3} value={en} onChange={(e) => setEn(e.target.value)} placeholder="English question for Federica" />
          <button type="button" className={btnPrimary + " !px-6 !py-3 !text-base"} disabled={!!busy || upl || en.trim().length < 8} onClick={() => send()}>{busy === "send" ? tr("שולח…") : tr("📬 שלח לפדריקה")}</button>
          <TokenMeter usage={res.usage} sessionTokens={tot.t} sessionCost={tot.c} busy={busy === "check"} />
          <ExportBar title="Silitex Desk" text={out} filename="silitex-desk" />
        </div>)}
    </Card>
  );
}
