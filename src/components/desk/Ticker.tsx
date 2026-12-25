"use client";
// Ticker.tsx (src/components/desk/Ticker.tsx) · updated 25.12.2026 17:50 (Asia/Jerusalem) — v1.95.0 long history lines wrap on a phone · updated 13.12.2026 12:10 (Asia/Jerusalem) — v1.64.0 days waiting count from the follow-up question when there is one · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 date-stamp ticker of one question: asked · every step of its log · answered (dd/mm/yyyy HH:MM, Israel time) + days waiting while it is open.
import { useLang } from "@/i18n";
import { stamp, daysSince, isPending, type DeskQ } from "@/lib/desk-types";
export default function Ticker({ q, he }: { q: DeskQ; he?: boolean }) {
  const { t: tr } = useLang();
  const steps = [{ at: q.asked_at, text: (he ? "נשאלה" : tr("Asked")) }, ...q.log.filter((l) => l.text !== "asked").map((l) => ({ at: l.at, text: l.by + ": " + l.text }))];
  const wait = daysSince(q.follow?.at || q.asked_at);
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-slate-500" dir="ltr">
      {steps.map((s, i) => <span key={i} className="min-w-0 break-words">🕓 {stamp(s.at)} · {s.text}</span>)}
      {isPending(q) && <span className={"whitespace-nowrap font-bold " + (wait > 7 ? "text-red-600" : "text-amber-700")}>{he ? "ממתינה " + wait + " ימים" : tr("waiting") + " " + wait + " " + tr(wait === 1 ? "day" : "days")}</span>}
    </div>
  );
}
