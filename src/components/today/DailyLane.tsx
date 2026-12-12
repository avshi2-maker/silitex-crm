"use client";
// DailyLane.tsx (src/components/today/DailyLane.tsx) · created 12.12.2026 07:40 (Asia/Jerusalem) — v1.59.0 🏁 MY DAILY LANE on top of the dashboard: four steps left to right with live numbers, each opens its screen — ① approve prospects ② ask Silitex (Desk) + answers to publish ③ offer (#SPR projects, offers) ④ deliver (orders).
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Lead } from "@/lib/types";
import { approvalOf } from "@/lib/approval";
import { useLang } from "@/i18n";
type Lane = { desk: { waiting: number; answered: number }; publish: { todo: number; live: number }; projects: { open: number }; offers: { draft: number; sent: number }; orders: { open: number } };
export default function DailyLane({ leads }: { leads: Lead[] }) {
  const { t: tr } = useLang();
  const [d, setD] = useState<Lane | null>(null);
  useEffect(() => { fetch("/api/lane", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((j) => setD(j && j.desk ? (j as Lane) : null)).catch(() => setD(null)); }, []);
  const pool = leads.filter((l) => !/food/i.test(l.industry) && l.stage !== "lost");
  const wait = pool.filter((l) => approvalOf(l) === "wait").length, yes = pool.filter((l) => approvalOf(l) === "yes").length;
  const n = (v: number | undefined) => (v === undefined ? "…" : String(v));
  const steps = [
    { href: "/approve", step: "1", title: tr("אישור לקוחות"), big: String(wait), line: tr("ממתינים להחלטה") + " · " + yes + " " + tr("מאושרים") },
    { href: "/mydesk", step: "2", title: tr("שאלות ל-Silitex"), big: n(d?.desk.waiting), line: tr("ממתינות לתשובה") + " · " + n(d?.publish.todo) + " " + tr("תשובות לפרסום באתר") },
    { href: "/projects", step: "3", title: tr("הצעה"), big: n(d?.projects.open), line: tr("פרויקטים פתוחים") + " · " + n(d?.offers.draft) + " " + tr("הצעות בטיוטה") },
    { href: "/orders", step: "4", title: tr("אספקה"), big: n(d?.orders.open), line: tr("הזמנות פתוחות") },
  ];
  const card = "flex flex-col gap-1 rounded-xl border-2 border-slate-300 bg-white p-4 hover:border-ink-900 min-h-[120px]";
  return (
    <section aria-label={tr("המסלול היומי שלי")} className="space-y-2 print:hidden">
      <h2 className="font-bold text-ink-900">🏁 {tr("המסלול היומי שלי")}</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {steps.map((s) => (
          <Link key={s.href} href={s.href} className={card}>
            <span className="text-xs font-bold text-slate-500">{s.step} · {s.title}</span>
            <span className="text-3xl font-bold text-brand-600" dir="ltr">{s.big}</span>
            <span className="text-sm text-slate-600">{s.line}</span>
          </Link>))}
      </div>
    </section>
  );
}
