"use client";
// page.tsx (src/app/archive/page.tsx) · created 12.12.2026 06:00 (Asia/Jerusalem) — v1.56.0 🗄 ARCHIVE: pitch-period and finished pages taken off the menu on 12/12/2026. Nothing deleted — each opens with one click. List lives in config/nav-groups.ts (ARCHIVE_PAGES).
import Link from "next/link";
import { useLang } from "@/i18n";
import { ARCHIVE_PAGES } from "@/config/nav-groups";
export default function ArchivePage() {
  const { t: tr } = useLang();
  const card = "flex items-center gap-3 min-h-[56px] px-4 py-3 rounded-xl border border-slate-300 bg-white text-ink-900 font-semibold hover:border-ink-900";
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">🗄 {tr("ארכיון")}</h1>
      <p className="text-sm text-slate-600 max-w-3xl">{tr("דפים מתקופת ההצגה ודפים שסיימו את תפקידם. ירדו מהתפריט, לא נמחקו — כל דף נפתח בלחיצה.")}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ARCHIVE_PAGES.map((p) => (<Link key={p.href} href={p.href} className={card}><span aria-hidden="true">{p.icon}</span><span>{tr(p.he)}</span></Link>))}
      </div>
    </div>
  );
}
