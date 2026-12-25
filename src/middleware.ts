// 🛡 updated 05.12.2026 07:30 (Asia/Jerusalem) — v1.25.0 Guardian: unauth API logged; blocked IPs get 403 (login + pages stay open)
// middleware.ts (src/middleware.ts) · updated 25.12.2026 18:35 (Asia/Jerusalem) — v1.96.1 🌍 www.sapirim.com opens in English, except for visitors in Israel or with a Hebrew browser · updated 06.12.2026 11:00 (Asia/Jerusalem) — v1.27.0 portal host may call /api/portal/click · 28.10.2026 10:40 (Asia/Jerusalem) — partner login hint only for /expo itself (not /expo-ready, owner page) · 21.10.2026 11:00 — portal host serves the IndexNow key file (/<32 hex>.txt) · 20.10.2026 18:40 — portal host: /login + /api/login allowed (fixes the redirect loop while PORTAL_PUBLIC is not 1) · portal host may call /api/portal/ask · 18.10.2026 18:25 — public portal domain (PORTAL_HOST / PORTAL_PUBLIC) · 12:00 — partners on the field host → /expo (Silitex Expo); /expo login opens in partner mode · 10:30 — field host silitex-field.* → field mode only (UA phone-guessing removed) · 13.10.2026 06:40 — gate everything except PUBLIC_PREFIXES; partner cookie opens PARTNER_PREFIXES only (x-partner header forwarded to API routes); noindex header on all responses. Disabled when ACCESS_PIN is unset (local dev).
import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";
import { isBlocked, ipOf, logGuard } from "@/lib/guardian/edge";
import { PORTAL_PATH } from "@/portal/config";
import { GATE_COOKIE, PARTNER_COOKIE, PARTNER_NAME_COOKIE, isPublicPath, isPartnerPath, gateToken, partnerToken, partnerPins } from "@/lib/gate";
/** first page of the public site: Hebrew for a visitor in Israel or with a Hebrew browser, English for everyone else (Google included) */
function homeFor(req: NextRequest): "/he" | "/en" { const l = (req.headers.get("accept-language") || "").toLowerCase(); const he = /(^|,)\s*(he|iw)\b/.test(l); return he || (req.headers.get("x-vercel-ip-country") || "").toUpperCase() === "IL" ? "/he" : "/en"; }
export async function middleware(req: NextRequest, event: NextFetchEvent) {
  const res = NextResponse.next(); res.headers.set("X-Robots-Tag", "noindex, nofollow");
  const pin = process.env.ACCESS_PIN; const p = req.nextUrl.pathname;
  // PUBLIC PORTAL domain (PORTAL_HOST, e.g. www.sapirim.com): clean URLs → /he /en /ru pages; robots / sitemap / llms.txt; nothing of the CRM is reachable there. Public + indexable only when PORTAL_PUBLIC=1, otherwise it stays behind the PIN like everything else.
  const host = (req.headers.get("host") || "").toLowerCase(); const ph = (process.env.PORTAL_HOST || "").toLowerCase();
  if (ph && (host === ph || host === ph.replace(/^www\./, "") || "www." + host === ph)) {
    const live = process.env.PORTAL_PUBLIC === "1"; const u = req.nextUrl.clone();
    const special: Record<string, string> = { "/robots.txt": "/api/portal/robots", "/sitemap.xml": "/api/portal/sitemap", "/llms.txt": "/api/portal/llms" };
    if (special[p]) { u.pathname = special[p]; return NextResponse.rewrite(u); }
    if (p === "/") { u.pathname = homeFor(req); const r = NextResponse.redirect(u, 307); r.headers.set("Vary", "Accept-Language"); r.headers.set("Cache-Control", "private, no-store"); return r; } // 307, not 308: the answer depends on the visitor, so browsers must not remember it
    const ok = PORTAL_PATH.test(p) || p.startsWith("/_next") || p.startsWith("/catalogues/") || p.startsWith("/request") || p.startsWith("/api/forms") || p.startsWith("/api/portal/ask") || p.startsWith("/api/portal/click") || p.startsWith("/login") || p.startsWith("/api/login") || /^\/[a-f0-9]{32}\.txt$/.test(p) || p.startsWith("/assets/") || p === "/favicon.png" || p === "/silitex-logo.png";
    if (!ok) { u.pathname = /^\/he(\/|$)/.test(p) ? "/he" : /^\/(en|ru|it)\//.test(p) ? p.slice(0, 3) : homeFor(req); u.search = ""; return NextResponse.redirect(u); }
    if (live) { const r = NextResponse.next(); r.headers.set("X-Robots-Tag", PORTAL_PATH.test(p) ? "index, follow" : "noindex"); return r; }
  }
  if (!pin || isPublicPath(p) || p.startsWith("/_next") || p.startsWith("/api/cron")) return res;
  const ok = req.cookies.get(GATE_COOKIE)?.value === (await gateToken(pin));
  if (ok) {
    // FIELD HOST (KfarTenant method): silitex-field.marble-art.co.il is the phone address. The ADDRESS decides — no device guessing.
    // On that host only field mode (+ /today, APIs, files) is served; anything else → /field. silitex.marble-art.co.il stays the full CRM on every device.
    const host = (req.headers.get("host") || "").toLowerCase();
    if (host.startsWith("silitex-field.") && !p.startsWith("/api/") && !p.startsWith("/field") && !p.startsWith("/today") && !p.startsWith("/expo") && !/\.[a-z0-9]{2,5}$/i.test(p)) { const u = req.nextUrl.clone(); u.pathname = "/field"; u.search = ""; return NextResponse.redirect(u); }
    return res;
  }
  // partner (Silitex staff) — knowledge pages only
  const pname = (req.cookies.get(PARTNER_NAME_COOKIE)?.value || "").toLowerCase(); const ptok = req.cookies.get(PARTNER_COOKIE)?.value; const pins = partnerPins();
  if (pname && ptok && pins[pname] && ptok === (await partnerToken(pname, pins[pname]))) {
    // field host = Silitex Expo for partners: every page except /expo, APIs and files → /expo
    const fieldHost = (req.headers.get("host") || "").toLowerCase().startsWith("silitex-field.");
    if (fieldHost && !p.startsWith("/expo") && !p.startsWith("/api/") && !/\.[a-z0-9]{2,5}$/i.test(p)) { const u = req.nextUrl.clone(); u.pathname = "/expo"; u.search = ""; return NextResponse.redirect(u); }
    if (isPartnerPath(p) || p === "/") {
      if (p === "/") { const u = req.nextUrl.clone(); u.pathname = "/partner"; return NextResponse.redirect(u); }
      const h = new Headers(req.headers); h.set("x-partner", pname);
      const r2 = NextResponse.next({ request: { headers: h } }); r2.headers.set("X-Robots-Tag", "noindex, nofollow"); return r2;
    }
    if (p.startsWith("/api/")) return NextResponse.json({ error: "partner: not allowed" }, { status: 403 });
    const u = req.nextUrl.clone(); u.pathname = "/partner"; return NextResponse.redirect(u);
  }
  if (p.startsWith("/api/")) {
    const ip = ipOf(req.headers);
    if (await isBlocked(ip)) return NextResponse.json({ error: "blocked" }, { status: 403 }); // 🛡 auto-blocked 24h, not logged again
    event.waitUntil(logGuard({ app: "Silitex", kind: "api_unauth", path: p, ip, country: req.headers.get("x-vercel-ip-country"), ua: req.headers.get("user-agent") }));
    return NextResponse.json({ error: "locked" }, { status: 401 });
  }
  const url = req.nextUrl.clone(); url.pathname = "/login"; url.searchParams.set("next", p + req.nextUrl.search); if (/^\/expo(\/|$)/.test(p)) url.searchParams.set("partner", "1");
  return NextResponse.redirect(url);
}
export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
