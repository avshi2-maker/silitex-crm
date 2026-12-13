// overlay-bake.ts (src/lib/overlay-bake.ts) · updated 13.12.2026 05:20 (Asia/Jerusalem) — v1.62.0 UNIFIED header: Sapirim logo card on the left, Silitex logo card on the right, NO words — one clip fits every language · created 12.12.2026 08:20 (Asia/Jerusalem) — v1.60.0 🎬 brand frame PNG for a short clip (browser only): thin top strip + thin contact bar, transparent in the middle so the footage shows through.
import { BRAND, formatOf } from "@/lib/video-brief";
const loadImage = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("logo " + src)); im.src = src; });
function fitFont(ctx: CanvasRenderingContext2D, text: string, weight: string, size: number, min: number, maxw: number) {
  let s = size; ctx.font = weight + " " + s + "px Heebo, sans-serif";
  while (ctx.measureText(text).width > maxw && s > min) { s -= 2; ctx.font = weight + " " + s + "px Heebo, sans-serif"; }
}
function rrect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
export async function bakeOverlay(format: string): Promise<Blob> {
  const f = formatOf(format); const { W, H, top: TOP, bottom: BOT } = f; const tall = f.id === "9:16";
  try { await document.fonts.load("700 32px Heebo"); await document.fonts.ready; } catch {}
  const c = document.createElement("canvas"); c.width = W; c.height = H; const ctx = c.getContext("2d"); if (!ctx) throw new Error("canvas");
  ctx.fillStyle = BRAND.bar; ctx.fillRect(0, 0, W, TOP); ctx.fillRect(0, H - BOT, W, BOT);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(0, TOP - 2, W, 2);
  // two white logo cards of the same height: Sapirim left, Silitex right
  const [left, right] = await Promise.all([loadImage(BRAND.logo), loadImage(BRAND.logoRight)]);
  const lh = tall ? 74 : 44, padX = 14, padY = 10, ch = lh + padY * 2, cy = Math.round((TOP - ch) / 2), edge = tall ? 36 : 32;
  const card = (im: HTMLImageElement, atRight: boolean) => {
    const lw = Math.round((im.width * lh) / im.height), cw = lw + padX * 2, cx = atRight ? W - edge - cw : edge;
    ctx.fillStyle = "#ffffff"; rrect(ctx, cx, cy, cw, ch, 12); ctx.fill(); ctx.drawImage(im, cx + padX, cy + padY, lw, lh);
  };
  card(left, false); card(right, true);
  // thin contact bar
  ctx.direction = "ltr"; ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  fitFont(ctx, BRAND.contact, "700", tall ? 32 : 22, 14, W - 60); ctx.fillText(BRAND.contact, W / 2, H - BOT / 2);
  return await new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("png"))), "image/png"));
}
