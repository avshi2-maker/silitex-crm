"use client";
// DecidedList.tsx (src/components/approve/DecidedList.tsx) · created 12.12.2026 06:30 (Asia/Jerusalem) — v1.57.0 ✅ customers that already have a decision (approved / later / not for us): date, my stars, note, ↩ back to the queue.
import Link from "next/link";
import type { PRow } from "@/lib/potential";
import type { Lead } from "@/lib/types";
import { Card, Badge, btnGhost } from "@/components/ui";
import Stars from "@/components/desk/Stars";
import { fmtDate } from "@/lib/format";
import { useLang } from "@/i18n";
export default function DecidedList({ rows, onBack }: { rows: PRow[]; onBack: (l: Lead) => void }) {
  const { t: tr } = useLang();
  if (!rows.length) return <Card className="text-sm text-slate-500">—</Card>;
  const sorted = [...rows].sort((a, b) => String(b.lead.approval_at || "").localeCompare(String(a.lead.approval_at || "")));
  return (
    <Card className="divide-y">{sorted.map((r) => (
      <div key={r.lead.id} className="py-2 flex flex-wrap items-center gap-2 text-sm">
        <Badge tone="slate">{r.s.grade} {r.s.total}</Badge>
        <Link href={"/leads/" + r.lead.id} className="font-medium text-brand-700 hover:underline">{r.lead.name}</Link>
        <span className="text-xs text-slate-500">{r.lead.industry}</span>
        {!!r.lead.my_stars && <Stars value={r.lead.my_stars} />}
        {r.lead.approval_note && <span className="text-xs text-slate-600 basis-full md:basis-auto">“{r.lead.approval_note}”</span>}
        <span className="text-xs text-slate-500 ms-auto" dir="ltr">{fmtDate(r.lead.approval_at)}</span>
        <button type="button" className={btnGhost} onClick={() => onBack(r.lead)}>↩ {tr("חזרה לתור")}</button>
      </div>))}
    </Card>
  );
}
