// flood.ts (src/lib/guardian/flood.ts) · created 05.12.2026 07:00 (Asia/Jerusalem) — 🛡 Guardian Kit v1 · 05.12.2026 07:55 v1.1 events carry the app
// Public form flood guard: the same IP sending more than `max` submissions in `minutes` → refuse (429) and log it,
// so the hourly auto-block shuts it out for 24 h. Call BEFORE saving the submission.
import { GUARD } from "./config";
import { ipOf, logGuard } from "./edge";

export async function tooMany(sb: any, h: Headers, form: string, max = 3, minutes = 10): Promise<boolean> {
  const ip = ipOf(h); if (!ip) return false;
  const E = GUARD.events;
  const since = new Date(Date.now() - minutes * 60000).toISOString();
  const { count } = await sb.from(E.table).select("*", { count: "exact", head: true }).eq(E.ip, ip).eq(E.kind, "form_submit").gte(E.at, since);
  await logGuard({ app: GUARD.app, kind: (count || 0) >= max ? "form_flood" : "form_submit", path: form, ip, country: h.get("x-vercel-ip-country"), ua: h.get("user-agent") });
  return (count || 0) >= max;
}
