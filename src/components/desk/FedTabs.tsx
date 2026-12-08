"use client";
// FedTabs.tsx (src/components/desk/FedTabs.tsx) · updated 08.12.2026 09:20 (Asia/Jerusalem) — v1.35.0 partner side in EN / IT / RU, never Hebrew · created 07.12.2026 11:45 (Asia/Jerusalem) — v1.34.0 📬 Federica's side: the same four numbered tabs on top of every Desk page (Questions · Articles · Focus map · Prospects), so she always knows where she is. English only.
import Link from "next/link";
import { useLang } from "@/i18n";
import { DESK_AREAS } from "@/lib/desk-areas";
export default function FedTabs({ on }: { on: "q" | "a" | "f" | "p" }) {
  const { t: tr } = useLang();
  return (
    <nav dir="ltr" aria-label="Silitex Desk" className="flex flex-wrap gap-2 mb-4">
      {DESK_AREAS.map((a) => <Link key={a.k} href={a.her} aria-current={a.k === on ? "page" : undefined} className={"min-h-[48px] px-4 inline-flex items-center gap-2 rounded-xl border-2 text-[15px] font-bold " + (a.k === on ? "bg-ink-900 text-amber-300 border-ink-900" : "bg-white border-slate-300 hover:border-ink-900")}><span>{a.n} · {a.icon} {tr(a.t)}</span></Link>)}
    </nav>
  );
}
