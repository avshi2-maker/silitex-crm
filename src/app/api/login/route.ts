// 🛡 updated 05.12.2026 07:30 (Asia/Jerusalem) — v1.25.0 Guardian: PIN lockout (8 fails / 15 min), failed logins logged, new-device alert
// route.ts (src/app/api/login/route.ts) · updated 15.10.2026 13:00 (Asia/Jerusalem) — POST {pin} → owner gate cookie (30 days) + clears any old partner cookies. POST {partner, pin} → partner cookies (90 days, knowledge pages only). DELETE → logout both.
import { NextResponse } from "next/server";
import { GATE_COOKIE, PARTNER_COOKIE, PARTNER_NAME_COOKIE, gateToken, partnerToken, partnerPins } from "@/lib/gate";
import { logPartner } from "@/lib/partner-usage";
import { serviceClient } from "@/lib/server-data";
import { ipOf, logGuard } from "@/lib/guardian/edge";
import { lockedOut } from "@/lib/guardian/blocklist";
import { noteLogin } from "@/lib/guardian/devices";
const LOCK_MSG = "יותר מדי ניסיונות — נסו שוב בעוד 15 דקות";
export const runtime = "nodejs";
const slow = () => new Promise((r) => setTimeout(r, 800));
export async function POST(req: Request) {
  const { pin, partner } = await req.json().catch(() => ({ pin: "", partner: "" }));
  const sb = serviceClient(); const ip = ipOf(req.headers);
  const fail = (who: string) => logGuard({ app: "Silitex", kind: "login_fail", path: "/api/login", ip, country: req.headers.get("x-vercel-ip-country"), ua: req.headers.get("user-agent"), detail: who });
  if (sb && (await lockedOut(sb, ip, 8, 15))) return NextResponse.json({ ok: false, error: LOCK_MSG }, { status: 429 }); // 🛡 PIN guessing stopped
  if (partner) {
    const name = String(partner).trim().toLowerCase(); const pins = partnerPins();
    if (!pins[name] || String(pin) !== pins[name]) { await fail("partner:" + name.slice(0, 40)); await slow(); return NextResponse.json({ ok: false }, { status: 401 }); }
    const res = NextResponse.json({ ok: true, partner: name });
    const opts = { secure: true, sameSite: "lax" as const, path: "/", maxAge: 60 * 60 * 24 * 90 };
    res.cookies.set(PARTNER_COOKIE, await partnerToken(name, pins[name]), { ...opts, httpOnly: true });
    res.cookies.set(PARTNER_NAME_COOKIE, name, { ...opts, httpOnly: false });
    logPartner({ partner: name, path: "/login", kind: "login" });
    if (sb) await noteLogin(sb, "partner:" + name, req.headers); // 🛡 new device → alert
    return res;
  }
  const real = process.env.ACCESS_PIN;
  if (!real) return NextResponse.json({ ok: true, note: "gate disabled" });
  if (String(pin) !== real) { await fail("owner"); await slow(); return NextResponse.json({ ok: false }, { status: 401 }); }
  const res = NextResponse.json({ ok: true });
  if (sb) await noteLogin(sb, "owner", req.headers); // 🛡 new device → alert
  res.cookies.set(GATE_COOKIE, await gateToken(real), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
  for (const c of [PARTNER_COOKIE, PARTNER_NAME_COOKIE]) res.cookies.set(c, "", { path: "/", maxAge: 0 });
  return res;
}
export async function DELETE() { const res = NextResponse.json({ ok: true }); for (const c of [GATE_COOKIE, PARTNER_COOKIE, PARTNER_NAME_COOKIE]) res.cookies.set(c, "", { path: "/", maxAge: 0 }); return res; }
