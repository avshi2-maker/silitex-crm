// route.ts (src/app/api/desk/ask/route.ts) · updated 23.12.2026 12:00 (Asia/Jerusalem) — v1.94.0 a text over 2,000 characters is not cut: the owner is told to send it as written · created 06.12.2026 17:30 (Asia/Jerusalem) — v1.30.0 📬 owner only · POST {q, product} → answer-first check in the knowledge base (lib/desk-ai). Returns {found, answer_he, sources, q_en, usage} — the page shows the token meter + export bar.
import { NextResponse } from "next/server";
import { checkFirst } from "@/lib/desk-ai";
export const runtime = "nodejs"; export const maxDuration = 60;
export async function POST(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const b = await req.json().catch(() => ({})); const q = String(b.q || "").trim();
  if (q.length < 8) return NextResponse.json({ error: "question too short" }, { status: 400 });
  if (q.length > 2000) return NextResponse.json({ error: ({ he: "הטקסט ארוך מ-2,000 תווים — לבדיקה במאגר הוא ארוך מדי. שלחו באנגלית בכפתור \"לשלוח כפי שנכתב\".", it: "Il testo supera 2.000 caratteri: usa \"invia come scritto\".", ru: "Текст длиннее 2000 символов: отправьте как есть." } as Record<string, string>)[String(b.lang)] || "The text is longer than 2,000 characters, too long for the knowledge-base check. Use \"Send as written\"." }, { status: 400 });
  try { return NextResponse.json(await checkFirst(q, String(b.product || "").slice(0, 80), ["he", "en", "it", "ru"].includes(b.lang) ? b.lang : "he")); }
  catch (e: unknown) { return NextResponse.json({ error: e instanceof Error ? e.message : "ai error" }, { status: 500 }); }
}
