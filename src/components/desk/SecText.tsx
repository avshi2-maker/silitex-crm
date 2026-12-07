"use client";
// SecText.tsx (src/components/desk/SecText.tsx) · created 07.12.2026 10:30 (Asia/Jerusalem) — v1.33.0 📰 one article section as readable text: plain paragraphs and bullets, and a markdown table (lines starting with "|") drawn as a real table (tab-separated rows pasted from Word / a web page too).
type Block = { t: "p"; text: string } | { t: "table"; rows: string[][] };
const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
export default function SecText({ text, off }: { text: string; off?: boolean }) {
  const blocks: Block[] = []; let buf: string[] = []; let rows: string[][] = [];
  const flush = () => { if (buf.length) { blocks.push({ t: "p", text: buf.join("\n").trim() }); buf = []; } if (rows.length) { blocks.push({ t: "table", rows }); rows = []; } };
  for (const l of text.split("\n")) { if (/^\s*\|.*\|\s*$/.test(l)) { if (buf.length) flush(); if (!/^[\s|:-]+$/.test(l)) rows.push(cells(l)); } else if (l.split("\t").length >= 3) { if (buf.length) flush(); rows.push(l.split("\t").map((c) => c.trim())); } else { if (rows.length) flush(); buf.push(l); } }
  flush();
  return (
    <div className={"space-y-2 text-[15px] leading-relaxed " + (off ? "line-through text-slate-400" : "")}>
      {blocks.map((b, k) => b.t === "p" ? (b.text ? <div key={k} className="whitespace-pre-wrap break-words">{b.text}</div> : null) : (
        <div key={k} className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr>{b.rows[0].map((c, i) => <th key={i} scope="col" className="border bg-slate-50 px-2 py-1.5 text-left align-top font-semibold">{c}</th>)}</tr></thead><tbody>{b.rows.slice(1).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border px-2 py-1.5 align-top">{c}</td>)}</tr>)}</tbody></table></div>))}
    </div>
  );
}
