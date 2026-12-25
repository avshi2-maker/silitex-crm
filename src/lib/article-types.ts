// article-types.ts (src/lib/article-types.ts) · updated 08.12.2026 10:20 (Asia/Jerusalem) — v1.37.0 items "For Federica / Eleonora / both": own items on top, the rest folded; morning mail split by person + articles · updated 07.12.2026 11:25 (Asia/Jerusalem) — v1.33.4 a run-on block with no line breaks (copy lost them) is cut into sections too (splitFlat) · 07.12.2026 10:40 — v1.33.1 splitter also finds headings in PLAIN pasted text (Part N, short numbered titles, Title-Case lines), not only markdown # · created 07.12.2026 10:15 — v1.33.0 📰 VERIFIED ARTICLES — client-safe types + helpers. An English industry article is split into sections at its headings; Federica ticks each section (correct / needs a fix / remove), names the Silitex products that fit (price guide, dosage tip, data sheets) and approves.
import type { DeskShare, FqFile } from "./fq-types";
import { stamp } from "./desk-types";
export type ArtSection = { i: number; title: string; text: string };
export type SecMark = "ok" | "fix" | "remove" | "";
export type ArtProduct = { name: string; fit: "yes" | "source" | "no" | ""; price: string; dosage: string; files: FqFile[] };
export type ArtReview = { sections: Record<string, { mark: SecMark; remark: string }>; products: ArtProduct[]; note: string };
export type Article = { share: DeskShare | null; id: string; title: string; industry: string; sections: ArtSection[]; review: ArtReview; status: "draft" | "sent" | "approved"; who: string; by: string; sent_at: string | null; saved_at: string | null; approved_at: string | null; created_at: string | null };
export const emptyReview = (): ArtReview => ({ sections: {}, products: [], note: "" });
export const cleanMd = (s: string) => s.replace(/\*\*/g, "").replace(/^\s*---+\s*$/gm, "").replace(/^(\s*)\* /gm, "$1• ").replace(/\n{3,}/g, "\n\n").trim();
/** a heading line: markdown (#…), "Part 2: …", a short numbered title ("3. Dosages, Testing"), or a short Title-Case line with no end punctuation */
function heading(ln: string): { level: number; text: string } | null {
  const md = ln.match(/^(#{1,4})\s+(.*)$/); if (md) return { level: md[1].length, text: cleanMd(md[2]) };
  const t = cleanMd(ln); if (!t || t.length > 110 || /[\t|]/.test(ln) || /^[•\-–*]/.test(t) || /[.;,!?]$/.test(t)) return null;
  if (/^(part|chapter|section)\s+\d+\b/i.test(t)) return { level: 2, text: t };
  if (/^\d+[.)]\s+\S/.test(t)) return t.includes(": ") && t.length > 70 ? null : { level: 3, text: t };
  const w = t.split(/\s+/).filter((x) => /[A-Za-z]/.test(x)); if (w.length < 2 || w.length > 14) return null;
  const caps = w.filter((x) => /^[("“]?[A-Z0-9]/.test(x)).length; return caps / w.length >= 0.6 ? { level: 2, text: t } : null;
}
/** text that arrived as ONE run-on block (line breaks lost in the copy): put the breaks back where a sentence is glued to the next one ("agents).Detergent") and before numbered points (" 2. Synergy …"), then cut into readable sections — a new section at every numbered point, or after ~900 characters */
function splitFlat(raw: string): { title: string; sections: ArtSection[] } {
  const t = raw.replace(/\s+/g, " ").trim().replace(/([.:)”"])(?=[A-Z][a-z])/g, "$1\n").replace(/ (?=\d{1,2}\.\s+[A-Z][a-z])/g, "\n");
  const lines = t.split("\n").map((x) => x.trim()).filter(Boolean); if (!lines.length) return { title: "", sections: [] };
  let title = ""; const m = lines[0].match(/^(.{20,170}?[.:])\s+(.*)$/); if (m) { title = m[1].replace(/[.:]$/, ""); lines[0] = m[2]; } else { title = lines[0].slice(0, 140); lines.shift(); }
  const name = (l: string) => { const n = l.match(/^(\d{1,2}\.\s+[^:.]{4,90})[:.]/); if (n) return n[1]; const w = l.split(" "); return w.slice(0, 8).join(" ").replace(/[,;:.]$/, "") + (w.length > 8 ? "…" : ""); };
  const out: ArtSection[] = []; let buf: string[] = [];
  const push = () => { if (buf.length) { out.push({ i: out.length + 1, title: name(buf[0]), text: buf.join("\n") }); buf = []; } };
  for (const l of lines) { const len = buf.join("\n").length; if (buf.length && (/^\d{1,2}\.\s+[A-Z]/.test(l) || len + l.length > 1100 || len > 800)) push(); buf.push(l); }
  push(); return { title, sections: out };
}
/** split a pasted article (markdown or plain text) into title + sections at heading lines; a run-on block with (almost) no line breaks goes to splitFlat */
export function splitArticle(raw: string): { title: string; sections: ArtSection[] } {
  const body = raw.replace(/\r/g, "").trim(); const nl = (body.match(/\n/g) || []).length;
  if (body.length > 1500 && nl < body.length / 900) return splitFlat(body);
  const r = splitLines(body); if (r.sections.length < 3 && body.length > 2500) { const f = splitFlat(body); if (f.sections.length > r.sections.length) return f; }
  return r;
}
function splitLines(raw: string): { title: string; sections: ArtSection[] } {
  const lines = raw.replace(/\r/g, "").split("\n"); let title = ""; const out: ArtSection[] = []; let cur: { title: string; buf: string[] } | null = null; let part = ""; let seen = false;
  const push = () => { if (cur) { const text = cleanMd(cur.buf.join("\n")); if (text) out.push({ i: out.length + 1, title: cur.title, text }); } };
  for (let n = 0; n < lines.length; n++) { const ln = lines[n];
    const next = lines.slice(n + 1).find((x) => x.trim()) || ""; const h = heading(ln);
    if (h && next) {
      if (!title && !seen && (h.level === 1 || !/^#/.test(ln))) { title = h.text; seen = true; push(); cur = { title: "Introduction", buf: [] }; continue; }
      if (h.text === title) { push(); cur = { title: "Introduction", buf: [] }; continue; }
      push(); if (h.level <= 2) part = h.text; cur = { title: h.level > 2 && part ? part.replace(/:.*$/, "") + " · " + h.text : h.text, buf: [] }; continue; }
    if (ln.trim()) seen = true; if (!cur) cur = { title: "Introduction", buf: [] }; cur.buf.push(ln);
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
