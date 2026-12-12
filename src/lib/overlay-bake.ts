// overlay-bake.ts (src/lib/overlay-bake.ts) · created 12.12.2026 08:20 (Asia/Jerusalem) — v1.60.0 🎬 brand frame PNG for a short clip (browser only): THIN top strip (small logo card + Hebrew title + subtitle side by side) and a thin contact bar. Transparent in the middle — the footage shows through. Drawn in the browser so Hebrew RTL + Heebo render right.
import { BRAND, formatOf } from "@/lib/video-brief";
const loadImage = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("logo")); im.src = src; });
function fitFont(ctx: CanvasRenderingContext2D, text: string, weight: string, size: number, min: number, maxw: number) {
  let s = size; ctx.font = weight + " " + s + "px Heebo, sans-serif";
  while (ctx.measureText(text).width > maxw && s > min) { s -= 2; ctx.font = weight + " " + s + "px Heebo, sans-serif"; }
}
function rrect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
export async function bakeOverlay(title: string, subtitle: string, format: string): Promise<Blob> {
  const f = formatOf(format); const { W, H, top: TOP, bottom: BOT } = f; const tall = f.id === "9:16";
  try { await document.fonts.load("700 40px Heebo"); await document.fonts.load("400 24px Heebo"); await document.fonts.ready; } catch {}
  const c = document.createElement("canvas"); c.width = W; c.height = H; const ctx = c.getContext("2d"); if (!ctx) throw new Error("canvas");
  ctx.fillStyle = BRAND.bar; ctx.fillRect(0, 0, W, TOP); ctx.fillRect(0, H - BOT, W, BOT);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(0, TOP - 2, W, 2);
  // small logo card on the left
  let im: HTMLImageElement | null = null; try { im = await loadImage(BRAND.logo); } catch { im = null; }
  let lw = tall ? 300 : 180; let lh = im ? Math.round((im.height * lw) / im.width) : tall ? 64 : 44;
  const maxLh = TOP - (tall ? 70 : 40); if (lh > maxLh) { lw = Math.round((lw * maxLh) / lh); lh = maxLh; }
  const cw = lw + 28, ch = lh + 20, cx = tall ? 36 : 32, cy = Math.round((TOP - ch) / 2);
  ctx.fillStyle = "#ffffff"; rrect(ctx, cx, cy, cw, ch, 12); ctx.fill();
  if (im) ctx.drawImage(im, cx + 14, cy + 10, lw, lh);
  // title + subtitle (RTL) on the right
  ctx.direction = "rtl"; ctx.textAlign = "right"; ctx.textBaseline = "alphabetic";
  const tx = W - (tall ? 40 : 36), maxw = W - cx - cw - (tall ? 80 : 72), mid = TOP / 2;
  ctx.fillStyle = "#ffffff"; fitFont(ctx, title, "700", tall ? 46 : 32, 18, maxw); ctx.fillText(title, tx, mid - (tall ? 6 : 4));
  ctx.fillStyle = BRAND.sub; fitFont(ctx, subtitle, "400", tall ? 28 : 20, 14, maxw); ctx.fillText(subtitle, tx, mid + (tall ? 40 : 28));
  // thin contact bar
  ctx.direction = "ltr"; ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  fitFont(ctx, BRAND.contact, "700", tall ? 32 : 22, 14, W - 60); ctx.fillText(BRAND.contact, W / 2, H - BOT / 2);
  return await new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("png"))), "image/png"));
}
