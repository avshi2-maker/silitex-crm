"use client";
// PortalClock.tsx (src/portal/components/PortalClock.tsx) · updated 08.12.2026 12:35 (Asia/Jerusalem) — v1.41.0 compact one-line clock for the slim top bar: dd/mm/yyyy · HH:MM:SS (Israel time) · created 20.10.2026 17:40 — PUBLIC PORTAL header clock.
import { useEffect, useState } from "react";
export default function PortalClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);
  if (!now) return <span className="inline-block w-[150px]" />;
  const tz = { timeZone: "Asia/Jerusalem" } as const;
  const time = now.toLocaleTimeString("en-GB", { ...tz, hour12: false });
  const date = now.toLocaleDateString("en-GB", { ...tz, day: "2-digit", month: "2-digit", year: "numeric" });
  return <span className="font-mono tabular-nums whitespace-nowrap inline-block w-[150px] text-center" dir="ltr" aria-label={date + " " + time}>{date} · <b>{time}</b></span>;
}
