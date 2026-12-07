// article-types.ts (src/lib/article-types.ts) · created 07.12.2026 10:15 (Asia/Jerusalem) — v1.33.0 📰 VERIFIED ARTICLES — client-safe types + helpers. An English industry article is split into sections at its headings; Federica ticks each section (correct / needs a fix / remove), names the Silitex products that fit (price guide, dosage tip, data sheets) and approves.
import type { FqFile } from "./fq-types";
import { stamp } from "./desk-types";
export type ArtSection = { i: number; title: string; text: string };
export type SecMark = "ok" | "fix" | "remove" | "";
export type ArtProduct = { name: string; fit: "yes" | "source" | "no" | ""; price: string; dosage: string; files: FqFile[] };
export type ArtReview = { sections: Record<string, { mark: SecMark; remark: string }>; products: ArtProduct[]; note: string };
export type Article = { id: string; title: string; industry: string; sections: ArtSection[]; review: ArtReview; status: "draft" | "sent" | "approved"; by: string; sent_at: string | null; saved_at: string | null; approved_at: string | null; created_at: string | null };
export const emptyReview = (): ArtReview => ({ sections: {}, products: [], note: "" });
export const cleanMd = (s: string) => s.replace(/\*\*/g, "").replace(/^\s*---+\s*$/gm, "").replace(/^(\s*)\* /gm, "$1• ").replace(/\n{3,}/g, "\n\n").trim();
/** split a pasted article (markdown or plain text) into title + sections at heading lines */
export function splitArticle(raw: string): { title: string; sections: ArtSection[] } {
  const lines = raw.replace(/\r/g, "").split("\n"); let title = ""; const out: ArtSection[] = []; let cur: { title: string; buf: string[] } | null = null; let part = "";
  const push = () => { if (cur) { const text = cleanMd(cur.buf.join("\n")); if (text) out.push({ i: out.length + 1, title: cur.title, text }); } };
  for (const ln of lines) {
    const h = ln.match(/^(#{1,4})\s+(.*)$/);
    if (h) { const t = cleanMd(h[2]); if (h[1].length === 1 && !title) { title = t; push(); cur = { title: "Introduction", buf: [] }; continue; }
      push(); if (h[1].length <= 2) part = t; cur = { title: h[1].length > 2 && part ? part.replace(/:.*$/, "") + " · " + t : t, buf: [] }; continue; }
    if (!cur) cur = { title: "Introduction", buf: [] }; cur.buf.push(ln);
  }
  push();
  if (!title) { const first = lines.find((l) => l.trim()) || ""; title = cleanMd(first).slice(0, 140); }
  return { title, sections: out };
}
export const ticked = (a: Article) => a.sections.filter((s) => a.review.sections[String(s.i)]?.mark).length;
/** the verified article as plain text — NO prices (safe for the knowledge base and for export) */
export function verifiedText(a: Article): string {
  const out = [a.title, a.industry ? "Industry: " + a.industry : "", ""];
  for (const s of a.sections) { const m = a.review.sections[String(s.i)]; if (m?.mark === "remove") continue; out.push(s.title, s.text); if (m?.mark === "fix" && m.remark) out.push("Silitex correction: " + m.remark); else if (m?.remark) out.push("Silitex remark: " + m.remark); out.push(""); }
  const ps = a.review.products.filter((p) => p.fit !== "no");
  if (ps.length) { out.push("Silitex products for this application:"); for (const p of ps) out.push("• " + p.name + (p.fit === "source" ? " (sourced via Silitex)" : "") + (p.dosage ? " — " + p.dosage : "") + (p.files.length ? " · data sheets: " + p.files.map((f) => f.name).join(", ") : "")); out.push(""); }
  if (a.review.note) out.push("Silitex note: " + a.review.note, "");
  if (a.status === "approved") out.push("Technically reviewed by Silitex S.r.l. — " + (a.by || "Silitex") + ", " + stamp((a.approved_at || "").slice(0, 10)));
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
