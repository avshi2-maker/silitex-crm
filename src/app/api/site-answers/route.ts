// route.ts (src/app/api/site-answers/route.ts) · updated 13.12.2026 07:10 (Asia/Jerusalem) — v1.63.0 📰 + actions "article" {lang} (AI writes / translates), "article_save" | "article_publish" | "article_unpublish" {art}; GET rows carry their article; "hub" links the post to the live article · 12.12.2026 09:10 — v1.61.0 + action "hub" (send to the Sapirim Hub pending list) · 12.12.2026 08:20 — v1.60.0 + actions "scene" (AI video scene) and "clip" {url} (finished clip on / off) · created 12.12.2026 07:00 (Asia/Jerusalem) — v1.58.0 🌐 PUBLISH TO WEBSITE (owner only — behind the PIN gate; partners get 403 from the middleware).
// GET → {rows} every answered Desk question + its public version + its article · POST {action, id, text? | lang? | art?}
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { listPublish, prepare, saveText, liveAnswers, writeScene, setClip, sendToHub } from "@/lib/site-answers";
import { articleMap, writeArticle, saveArticle, liveArticles, articlePaths, pingIndexNow } from "@/lib/site-articles";
import { SITE_LANGS, type SiteLang } from "@/lib/site-answers-types";
import { PORTAL_LANGS, PORTAL_URL } from "@/portal/config";
export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;
const fresh = (paths: string[]) => { for (const p of paths) { try { revalidatePath(p); } catch {} } };
const faqPaths = () => PORTAL_LANGS.map((l) => "/" + l + "/faq");
export async function GET(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const [rows, arts] = await Promise.all([listPublish(), articleMap()]);
  return NextResponse.json({ rows: rows.map((r) => ({ ...r, article: arts.get(r.id) || null })) });
}
export async function POST(req: Request) {
  if (req.headers.get("x-partner")) return NextResponse.json({ error: "owner only" }, { status: 403 });
  const b = await req.json().catch(() => ({})); const id = String(b.id || "").slice(0, 80); const action = String(b.action || "");
  if (!id) return NextResponse.json({ error: "id" }, { status: 400 });
  if (action === "prepare") return NextResponse.json(await prepare(id));
  if (action === "scene") return NextResponse.json(await writeScene(id));
  if (action === "hub") {
    const art = (await articleMap()).get(id);
    const r = await sendToHub(id, art && art.status === "live" ? PORTAL_URL.replace(/^https?:\/\//, "") + "/he/articles/" + art.slug : "");
    return NextResponse.json(r, { status: r.site ? 200 : 400 });
  }
  if (action === "clip") {
    const r = await setClip(id, String(b.url || ""));
    if (r.site) { await liveAnswers(true); await liveArticles(true); const art = (await articleMap()).get(id); fresh([...faqPaths(), ...(art ? articlePaths(art.slug) : [])]); }
    return NextResponse.json(r, { status: r.site ? 200 : 400 });
  }
  if (action === "save" || action === "publish" || action === "unpublish") {
    const r = await saveText(id, b.text || {}, action === "save" ? null : action === "publish");
    if (r.site) { await liveAnswers(true); fresh(faqPaths()); }
    return NextResponse.json(r, { status: r.site ? 200 : 400 });
  }
  if (action === "article") {
    const lang = String(b.lang || "en") as SiteLang; if (!(SITE_LANGS as readonly string[]).includes(lang)) return NextResponse.json({ error: "lang" }, { status: 400 });
    const r = await writeArticle(id, lang);
    return NextResponse.json(r, { status: r.article ? 200 : 400 });
  }
  if (action === "article_save" || action === "article_publish" || action === "article_unpublish") {
    const r = await saveArticle(id, b.art || {}, action === "article_save" ? null : action === "article_publish");
    if (r.article) {
      await liveArticles(true);
      const pages = articlePaths(r.article.slug); const lists = PORTAL_LANGS.map((l) => "/" + l + "/articles");
      fresh([...pages, ...lists, ...faqPaths()]);
      if (action === "article_publish") await pingIndexNow([...pages, ...lists]);
    }
    return NextResponse.json(r, { status: r.article ? 200 : 400 });
  }
  return NextResponse.json({ error: "action" }, { status: 400 });
}
