"use client";
// OwnerFocus.tsx (src/components/desk/OwnerFocus.tsx) · updated 06.12.2026 19:20 (Asia/Jerusalem) — v1.32.2 all texts through tr() (English when the CRM is in English) · updated 06.12.2026 19:00 (Asia/Jerusalem) — v1.32.1 numbers now come from the Potential engine (website scans: matched, est. t/yr, top Silitex grades) · company names OFF by default (Silitex distributor rule) — Avshi switches them on · created 06.12.2026 18:40 — v1.32.0 🎯 מפת המיקוד — Avshi's side: Federica's ticks sort the whole prospect list into three lists (מיקוד עכשיו / אחר כך / מחכה לסימון, plus "לא בשבילנו"); each industry opens to its customers (her picks first, link to the customer card); share / stop-sharing button; her remark and date stamp on each line.
import { useLang } from "@/i18n";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, btnGhost, btnPrimary } from "@/components/ui";
import { stamp } from "@/lib/desk-types";
import { IND_HE, type FocusData, type FocusRow } from "@/lib/focus-types";
function Ind({ r }: { r: FocusRow }) {
  const { t: tr, lang } = useLang(); void lang;
  const [open, setOpen] = useState(false); const list = [...r.customers].sort((a, b) => Number(r.picks.includes(b.id)) - Number(r.picks.includes(a.id)));
  return (
    <div className="border rounded-xl p-3 bg-white">
      <button type="button" className="w-full text-start min-h-[44px]" onClick={() => setOpen(!open)} aria-expanded={open}><div className="font-extrabold">{lang === "he" ? IND_HE[r.industry] || r.industry : r.industry} · {r.n} {open ? "▲" : "▼"}</div>{lang === "he" && <div className="text-xs text-slate-500" dir="ltr">{r.industry}</div>}</button>
      <div className="text-sm text-slate-600">{r.matched} {tr("עם התאמה בסריקת אתר · ~")}{r.tonsMatched} {tr("ט׳/שנה")}{r.a > 0 && " · " + r.a + tr(" לקוחות A")}{r.picks.length > 0 && " · " + r.picks.length + tr(" שפדריקה סימנה להתחיל בהם")}</div>
      {r.remark && <div dir="ltr" className="text-left text-sm mt-1 p-2 rounded-lg bg-slate-50 border">🇮🇹 {r.remark}</div>}
      {r.fed_at && <div className="text-[11px] font-mono text-slate-400 mt-1" dir="ltr">🕓 {r.by || "Silitex"} · {stamp(r.fed_at)}</div>}
      {open && <ul className="mt-2 divide-y text-sm max-h-80 overflow-auto">{list.map((c) => <li key={c.id} className="py-1.5 flex items-center gap-2">{r.picks.includes(c.id) && <span title={tr("פדריקה: להתחיל כאן")}>⭐</span>}<Link href={"/leads/" + c.id} className="text-brand-700 hover:underline flex-1">{c.name}</Link><span className="text-xs text-slate-400">{c.city}</span></li>)}</ul>}
    </div>
  );
}
const LANES: { k: string; t: string; sub: string; cls: string }[] = [
  { k: "strong", t: "🟢 מיקוד עכשיו", sub: "פדריקה סימנה: חזק", cls: "bg-emerald-100" },
  { k: "possible", t: "🟡 אחר כך", sub: "פדריקה סימנה: אפשרי", cls: "bg-amber-100" },
  { k: "", t: "⚪ מחכה לסימון", sub: "עוד לא נענה. לא משקיעים זמן עד שיש תשובה", cls: "bg-slate-200" },
  { k: "no", t: "⛔ לא בשבילנו", sub: "פדריקה סימנה: לא להשקיע כאן", cls: "bg-red-100" },
];
export default function OwnerFocus() {
  const { t: tr, lang } = useLang(); void lang;
  const [d, setD] = useState<FocusData | null>(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  useEffect(() => { fetch("/api/desk/focus").then((r) => r.json()).then(setD).catch(() => setErr(tr("המפה לא נטענה — נסו לרענן"))); }, []);
  const post = async (body: { share?: boolean; names?: boolean }) => { setBusy(true); setErr(""); try { const r = await fetch("/api/desk/focus", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(); setD(j.data); } catch { setErr(tr("לא נשמר")); } finally { setBusy(false); } };
  if (!d) return <Card className="text-sm text-slate-500">{err || tr("טוען…")}</Card>;
  const items = d.items; const of = (k: string) => items.filter((r) => r.mark === k); const sum = (a: FocusRow[]) => a.reduce((x, r) => x + r.n, 0); const ticked = items.filter((r) => r.mark).length;
  const stat = (n: string | number, t: string, cls = "bg-white") => <div className={"flex-1 min-w-[180px] border rounded-2xl p-4 " + cls}><div className="text-3xl font-extrabold" dir="ltr">{n}</div><div className="text-sm text-slate-600">{t}</div></div>;
  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center gap-3 border-2 border-ink-900">
        <div className="flex-1 min-w-[280px] text-sm"><b className="text-base block">{tr("🎯 מפת המיקוד — איפה להשקיע את המאמץ")}</b>{tr("פדריקה מסמנת לכל תעשייה: חזק / אפשרי / לא בשבילנו, ומוסיפה הערה. המספרים מגיעים ממנוע")} <Link href="/potential" className="underline text-brand-700">{tr("פוטנציאל — מי קודם")}</Link> {tr("(סריקות האתרים).")} <b>{tr("מה היא רואה:")}</b> {tr("תעשייה, מספר יצרנים, כמה עם התאמת Silitex, נפח משוער והמוצרים המובילים.")} {d.names ? tr("שמות הלקוחות גלויים לה (שם, עיר, אתר, הסבר קצר).") : tr("בלי שמות חברות (כלל המפיץ).")} {tr("מחירים, אנשי קשר והערות פרטיות אף פעם לא.")}{d.shared && <span className="block text-emerald-700 font-bold mt-1">{tr("✓ משותף עם פדריקה מאז")} {stamp(d.shared_at)}</span>}</div>
        <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" className="w-5 h-5" checked={d.names} disabled={busy} onChange={(e) => post({ names: e.target.checked })} /> {tr("להראות לה שמות לקוחות")}</label>
        <Link href="/desk/focus" className={btnGhost}>{tr("👁️ מה פדריקה רואה")}</Link>
        {d.shared ? <button type="button" className={btnGhost} disabled={busy} onClick={() => post({ share: false })}>{tr("הפסק שיתוף")}</button> : <button type="button" className={btnPrimary + " !text-base !px-5 !py-3 font-extrabold"} disabled={busy} onClick={() => post({ share: true })}>{busy ? tr("שומר…") : tr("שתף את המפה עם פדריקה")}</button>}
        {err && <span className="text-sm text-red-700">⚠ {err}</span>}
      </Card>
      <div className="flex flex-wrap gap-3">{stat(d.total, tr("לקוחות ב-") + items.length + tr(" תעשיות"))}{stat(ticked + " / " + items.length, tr("תעשיות שפדריקה סימנה"))}{stat(sum(of("strong")), tr("לקוחות בתעשיות שסומנו חזק"), "bg-emerald-50")}{stat(items.length - ticked, tr("תעשיות מחכות לסימון שלה"))}</div>
      {d.missing && <Card className="text-sm"><b>{tr("תעשייה שחסרה ברשימה, לפי פדריקה:")}</b> <span dir="ltr">{d.missing}</span></Card>}
      <div className="grid gap-3 lg:grid-cols-3 items-start">{LANES.slice(0, 3).map((l) => { const rows = of(l.k); return (
        <div key={l.k} className="border rounded-2xl overflow-hidden bg-white"><div className={"px-4 py-3 " + l.cls}><div className="text-lg font-extrabold">{tr(l.t)} <span className="font-normal text-sm">({rows.length} {tr("תעשיות ·")} {sum(rows)} {tr("לקוחות)")}</span></div><div className="text-sm">{tr(l.sub)}</div></div>
          <div className="p-3 space-y-2">{rows.length ? rows.map((r) => <Ind key={r.industry} r={r} />) : <div className="text-sm text-slate-400 p-2">{tr("ריק בינתיים")}</div>}</div></div>); })}</div>
      {of("no").length > 0 && <div className="border rounded-2xl overflow-hidden bg-white"><div className={"px-4 py-3 " + LANES[3].cls}><div className="text-lg font-extrabold">{tr(LANES[3].t)} <span className="font-normal text-sm">({of("no").length} {tr("תעשיות ·")} {sum(of("no"))} {tr("לקוחות)")}</span></div><div className="text-sm">{tr(LANES[3].sub)}</div></div><div className="p-3 grid gap-2 lg:grid-cols-3">{of("no").map((r) => <Ind key={r.industry} r={r} />)}</div></div>}
    </div>
  );
}
