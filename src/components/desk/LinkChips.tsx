"use client";
// LinkChips.tsx (src/components/desk/LinkChips.tsx) · created 09.12.2026 05:55 (Asia/Jerusalem) — v1.50.0 🔗 links attached to a Desk question, shown as clickable buttons (opens in a new tab). Only https addresses.
export type DeskLink = { label: string; url: string };
export default function LinkChips({ links }: { links?: DeskLink[] }) {
  if (!links?.length) return null;
  return <div className="flex flex-wrap gap-2" dir="ltr">{links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border-2 border-sky-300 bg-sky-50 text-sky-900 text-sm font-bold hover:bg-sky-100">🔗 {l.label || l.url.replace(/^https:\/\//, "")}</a>)}</div>;
}
