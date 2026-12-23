"use client";
// FileChips.tsx (src/components/desk/FileChips.tsx) · created 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 📎 files that Avshi attached to a Desk question: a picture shows as a thumbnail, a video plays in place, Excel / CSV / PDF / Word is a download button. Used on both sides (My Desk + the Silitex Desk).
import { fileHref } from "@/lib/desk-types";
import type { FqFile } from "@/lib/fq-types";
export const kindOfFile = (f: FqFile): "img" | "video" | "doc" => (/\.(png|jpe?g|webp|gif)$/i.test(f.name) ? "img" : /\.(mp4|mov|webm|m4v)$/i.test(f.name) ? "video" : "doc");
export const iconOf = (name: string) => (/\.(xlsx?|csv)$/i.test(name) ? "📊" : /\.pdf$/i.test(name) ? "📕" : /\.(png|jpe?g|webp|gif)$/i.test(name) ? "🖼" : /\.(mp4|mov|webm|m4v)$/i.test(name) ? "🎬" : "📄");
export default function FileChips({ files }: { files?: FqFile[] }) {
  if (!files?.length) return null;
  const img = files.filter((f) => kindOfFile(f) === "img"); const vid = files.filter((f) => kindOfFile(f) === "video"); const doc = files.filter((f) => kindOfFile(f) === "doc");
  return (
    <div className="space-y-2" dir="ltr">
      {doc.length > 0 && <div className="flex flex-wrap gap-2">{doc.map((f) => <a key={f.url} href={fileHref(f.url)} target="_blank" rel="noopener" className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-lg border-2 border-emerald-300 bg-emerald-50 text-emerald-900 text-sm font-bold hover:bg-emerald-100 break-all">{iconOf(f.name)} {f.name}</a>)}</div>}
      {img.length > 0 && <div className="flex flex-wrap gap-2">{img.map((f) => <a key={f.url} href={f.url} target="_blank" rel="noopener" title={f.name}><img src={f.url} alt={f.name} loading="lazy" className="h-28 max-w-[14rem] object-cover rounded-lg border bg-white" /></a>)}</div>}
      {vid.map((f) => <figure key={f.url}><video src={f.url} controls preload="metadata" playsInline className="w-full max-w-md rounded-lg border bg-black" /><figcaption className="text-xs text-slate-600 break-all">🎬 {f.name}</figcaption></figure>)}
    </div>
  );
}
