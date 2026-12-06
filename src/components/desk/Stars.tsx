"use client";
// Stars.tsx (src/components/desk/Stars.tsx) · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 1–5 star grade; click to set (same star again clears), read-only when onChange is missing.
export default function Stars({ value, onChange, label }: { value: number; onChange?: (n: number) => void; label?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" dir="ltr" aria-label={(label || "stars") + ": " + value + " / 5"}>
      {[1, 2, 3, 4, 5].map((n) => onChange
        ? <button key={n} type="button" onClick={() => onChange(n === value ? 0 : n)} className={"text-2xl leading-none px-0.5 " + (n <= value ? "text-amber-500" : "text-slate-300 hover:text-amber-300")} aria-label={n + " stars"}>★</button>
        : <span key={n} className={"text-lg leading-none " + (n <= value ? "text-amber-500" : "text-slate-300")}>★</span>)}
    </span>
  );
}
