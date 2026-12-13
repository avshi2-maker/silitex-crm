// ArticleBody.tsx (src/portal/components/ArticleBody.tsx) · created 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 📰 renders an article body (plain text with "## " headings and "- " bullets) as real headings / paragraphs / lists. No HTML from the text is ever injected.
import { blocksOf } from "@/lib/site-articles-types";
export default function ArticleBody({ body }: { body: string }) {
  return (
    <div className="text-slate-800 leading-relaxed space-y-3">
      {blocksOf(body).map((b, i) => (b.k === "h2" ? <h2 key={i} className="text-2xl font-bold pt-4">{b.text}</h2> : b.k === "ul" ? <ul key={i} className="list-disc ps-6 space-y-1">{b.items.map((x, k) => <li key={k}>{x}</li>)}</ul> : <p key={i}>{b.text}</p>))}
    </div>
  );
}
