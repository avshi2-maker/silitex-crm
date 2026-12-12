"use client";
// ProspectCard.tsx (src/components/approve/ProspectCard.tsx) · created 12.12.2026 06:30 (Asia/Jerusalem) — v1.57.0 ✅ one potential customer, everything needed to decide on one card: score, industry, website, past Sapirim sales, Silitex matches from the scan, current supplier → my stars + note → Yes / Later / Not for us.
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { PRow } from "@/lib/potential";
import type { Grade } from "@/lib/priority";
import { Card, Badge, inputCls } from "@/components/ui";
import Stars from "@/components/desk/Stars";
import TrustChips from "@/components/leads/TrustChips";
import { purchasesOf } from "@/components/market/PurchaseHistory";
import { useLang } from "@/i18n";
import { siteHref, type Approval } from "@/lib/approval";
const TONE: Record<Grade, string> = { A: "green", B: "blue", C: "amber", D: "slate" };
const r1 = (n: number) => Math.round(n * 10) / 10;
export type Decision = { a: Approval; note: string; stars: number; task: boolean };
export default function ProspectCard({ row, onDecide }: { row: PRow; onDecide: (d: Decision) => void }) {
  const { t: tr } = useLang();
  const l = row.lead; const s = row.s;
  const [note, setNote] = useState(l.approval_note || ""); const [stars, setStars] = useState(l.my_stars || 0); const [task, setTask] = useState(false);
  const site = siteHref(l.website); const bought = purchasesOf(l.id);
  const go = (a: Approval) => onDecide({ a, note, stars, task: a === "yes" && task });
  const fact = (label: string, value: ReactNode) => (value ? <div className="text-sm"><span className="text-slate-500">{label}: </span><span className="text-ink-900">{value}</span></div> : null);
  const btn = "min-h-[52px] px-5 rounded-xl text-base font-bold border-2 ";
  const yesCls = btn + "bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700 flex-1 min-w-[180px]";
  const laterCls = btn + "bg-white border-amber-400 text-amber-800 hover:bg-amber-50";
  const noCls = btn + "bg-white border-slate-300 text-slate-700 hover:border-red-400 hover:text-red-700";
  const scanLine = row.scanned ? (row.grades.length ? row.grades.slice(0, 6).join(" · ") : tr("אין התאמה")) : tr("האתר עוד לא נסרק");
  return (
    <Card className="space-y-4 border-2 border-ink-900">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={TONE[s.grade]}>{s.grade} {s.total}</Badge>
        <Link href={"/leads/" + l.id} className="text-2xl font-bold text-ink-900 hover:underline" title={tr("פתח כרטיס לקוח")}>{l.name}</Link>
        <TrustChips lead={l} compact />
        {site && <a href={site} target="_blank" rel="noopener noreferrer" className="ms-auto px-3 py-2 rounded-lg border text-sm bg-white hover:bg-slate-50" dir="ltr">🌐 {(l.website || "").replace(/^https?:\/\//i, "").replace(/\/$/, "")}</a>}
      </div>
      <div className="text-sm text-slate-600">{[l.industry, l.sub_industry, l.city, l.tier].filter(Boolean).join(" · ")}</div>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-2">
        {fact(tr("נפח משוער"), <span dir="ltr">~{r1(s.tons)} {tr("טון/שנה")}</span>)}
        {fact(tr("התאמות Silitex מסריקת האתר"), <span dir="ltr">{scanLine}</span>)}
        {fact(tr("ספק / מוצר מתחרה"), l.competitor_offset)}
        {fact(tr("התאמת מוצר"), l.recommended_sku || l.product_match)}
        {fact(tr("שימוש"), l.use_case)}
        {fact(tr("איש קשר"), [l.contact_name, l.contact_role].filter(Boolean).join(" · "))}
      </div>
      {bought.length > 0 && <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm">
        <b>🕰️ {tr("קנה מספירים בעבר")}</b>
        <ul className="mt-1 space-y-0.5" dir="ltr">{bought.map((p, i) => (<li key={i}>{[p.product, p.qty_per_year, p.years].filter(Boolean).join(" · ")}</li>))}</ul>
      </div>}
      {l.notes && <div className="text-sm text-slate-600 whitespace-pre-line line-clamp-4"><span className="text-slate-500">{tr("הערות")}: </span>{l.notes}</div>}
      <div className="text-xs text-slate-500" dir="ltr">{tr("ניקוד")} {s.total} = {tr("נפח")} {r1(s.vol)} + {tr("התאמה")} {r1(s.fit)} + {tr("גישה")} {r1(s.access)} + {tr("מהירות")} {r1(s.speed)}</div>
      <div className="border-t pt-4 space-y-3">
        <div className="flex flex-wrap items-center gap-3"><span className="text-sm font-bold">{tr("הדירוג שלי")}</span><Stars value={stars} onChange={setStars} label={tr("הדירוג שלי")} /></div>
        <textarea className={inputCls} rows={2} placeholder={tr("הערה להחלטה (לא חובה)")} value={note} onChange={(e) => setNote(e.target.value)} />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={task} onChange={(e) => setTask(e.target.checked)} />{tr("הוסף משימת פנייה ראשונה להיום")}</label>
        <div className="flex flex-wrap gap-3">
          <button type="button" className={yesCls} onClick={() => go("yes")}>✅ {tr("כן — לאשר")}</button>
          <button type="button" className={laterCls} onClick={() => go("later")}>⏸ {tr("אחר כך")}</button>
          <button type="button" className={noCls} onClick={() => go("no")}>✖ {tr("לא מתאים")}</button>
        </div>
      </div>
    </Card>
  );
}
