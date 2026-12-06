"use client";
// page.tsx (src/app/pipeline/page.tsx) · updated 06.12.2026 19:20 (Asia/Jerusalem) — v1.32.2 all texts through tr() (English when the CRM is in English) · updated 06.12.2026 18:25 (Asia/Jerusalem) — v1.31.0 REBUILT: the pipeline now shows only the OPEN #SPR projects (one card per project, by project stage, days in stage, ⏰ stall mark, arrows / drag to move a stage). The old board listed every customer in the database under "prospect". No customer was deleted — they stay under לקוחות פוטנציאליים. · 15.10.2026 14:45 — kanban by customer stage
import { useLang } from "@/i18n";
import Link from "next/link";
import { H1, Card } from "@/components/ui";
import { useProjects } from "@/lib/use-projects";
import { stallInfo } from "@/lib/projects";
import { PROJECT_STAGES, ENDED } from "@/config/projects";
import { fmtDate } from "@/lib/format";
const COLS = PROJECT_STAGES.filter((s) => !ENDED.includes(s.id));
export default function PipelinePage() {
  const { t: tr, lang } = useLang(); void lang;
  const { list, err, patch } = useProjects({ lite: true });
  const open = (list || []).filter((p) => !ENDED.includes(p.stage)); const ended = (list || []).length - open.length;
  const move = (id: string, stage: string) => { patch(id, { stage }).catch(() => {}); };
  return (
    <div className="space-y-4">
      <H1 sub={tr("רק פרויקטים פתוחים (#SPR). גררו כרטיס בין שלבים או השתמשו בחצים. כל הלקוחות נשארים תחת ״לקוחות פוטנציאליים״.")}>{tr("🧭 צנרת מכירות — ") + (list ? open.length : "…") + tr(" פרויקטים פתוחים")}</H1>
      {err && <Card className="text-sm text-red-700">⚠ {err}</Card>}
      {list && !open.length && <Card className="text-sm text-slate-500">{tr("אין פרויקטים פתוחים כרגע.")}</Card>}
      <div className="overflow-x-auto pb-2">
        <div className="grid gap-2 min-w-[1250px]" style={{ gridTemplateColumns: "repeat(" + COLS.length + ", minmax(0, 1fr))" }}>
          {COLS.map((s, si) => { const items = open.filter((p) => p.stage === s.id); return (
            <div key={s.id} className="bg-slate-50 border rounded-xl p-2 min-h-[260px]" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { const id = e.dataTransfer.getData("id"); if (id) move(id, s.id); }}>
              <div className="font-bold text-sm">{s.icon} {tr(s.he)} <span className="text-slate-400 font-normal">({items.length})</span></div>
              <div className="text-[11px] text-slate-400 mb-2">{tr(s.hint)}</div>
              {items.map((p) => { const st = stallInfo(p); return (
                <div key={p.id} draggable onDragStart={(e) => e.dataTransfer.setData("id", p.id)} className={"bg-white border-2 rounded-lg p-2 mb-2 text-xs cursor-grab " + (st.stalled ? "border-red-400" : "border-slate-200")}>
                  <Link href={"/projects/" + p.id} className="font-bold text-brand-700 hover:underline" dir="ltr">#{p.id}</Link>
                  <div className="font-medium mt-0.5">{p.lead_name}</div>
                  {p.description && <div className="text-slate-600 mt-0.5">{p.description.slice(0, 90)}</div>}
                  <div className="text-slate-400 mt-1">{tr("נפתח")} {fmtDate(p.opened_at)} · {st.days} {tr("ימים בשלב")}{st.stalled ? " ⏰" : ""}{st.held ? " ⏸" : ""}</div>
                  <div className="flex justify-between mt-1"><button type="button" className="px-2 py-1 border rounded disabled:opacity-30" disabled={si >= COLS.length - 1} onClick={() => move(p.id, COLS[si + 1].id)} title={tr("קדם שלב")}>{tr("← קדם")}</button><button type="button" className="px-2 py-1 border rounded disabled:opacity-30" disabled={si === 0} onClick={() => move(p.id, COLS[si - 1].id)} title={tr("החזר שלב")}>{tr("החזר →")}</button></div>
                </div>); })}
            </div>); })}
        </div>
      </div>
      <div className="text-sm text-slate-500 flex flex-wrap gap-4"><Link href="/projects" className="underline text-brand-700">{tr("📁 כל הפרויקטים (")}{(list || []).length}{tr(", מתוכם")} {ended} {tr("סגורים)")}</Link><Link href="/leads" className="underline text-brand-700">{tr("🏭 לקוחות פוטנציאליים")}</Link></div>
    </div>
  );
}
