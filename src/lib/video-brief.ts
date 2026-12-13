// video-brief.ts (src/lib/video-brief.ts) · updated 13.12.2026 05:20 (Asia/Jerusalem) — v1.62.0 UNIFIED header for every clip: Sapirim logo left, Silitex logo right, no words (the same clip serves every language) · created 12.12.2026 08:20 (Asia/Jerusalem) — v1.60.0 🎬 short-video brief for a published answer — same method as the Content Studio (app/lib/videoBrief.js, 11/12/2026):
// the video model gets FOOTAGE ONLY (it invents phones, sites and logos), and the brand frame (logo + title + contact) is a PNG layer baked here. THIN frame (12/12/2026): header 110 px of 720 (was 200) and 210 px of 1920 (was 380), so the footage gets the screen. No music, no voice.
export const BRAND = { bar: "#1F4E79", logo: "/logos/sapirim.png", logoRight: "/logos/silitex-wordmark.png", contact: "avshi@sapirim.com  |  050-5231042  |  www.sapirim.com" };
export type VideoFormat = { id: "16:9" | "9:16"; label: string; W: number; H: number; top: number; bottom: number; keep: string };
export const FORMATS: VideoFormat[] = [
  { id: "16:9", label: "16:9 · YouTube / Facebook / site", W: 1280, H: 720, top: 110, bottom: 48, keep: "top sixth" },
  { id: "9:16", label: "9:16 · Reel / Story", W: 1080, H: 1920, top: 210, bottom: 100, keep: "top ninth" },
];
export const formatOf = (id: string) => FORMATS.find((f) => f.id === id) || FORMATS[0];
/** the full English prompt to paste into the video tool */
export function buildVideoPrompt(scene: string, format: string, seconds = 8): string {
  const f = formatOf(format);
  return [
    seconds + "-second cinematic video, " + f.id + " " + (f.id === "9:16" ? "vertical" : "horizontal") + ", 1080p.",
    scene.trim(),
    "Camera: slow, smooth and steady movement, one continuous shot, no cuts. Clean, realistic, professional look, no visual noise.",
    "Audio: completely silent — no music, no voice-over, no sound effects.",
    "IMPORTANT: no text, no letters, no logos, no numbers and no watermark anywhere in the frame. Keep the " + f.keep + " of the frame calm and uncluttered (a thin logo strip will be placed there).",
  ].filter(Boolean).join("\n");
}
export const HOW_TO = ["Copy the prompt into your video tool and generate the clip.", "Download the logo frame (PNG) for the same format.", "In Canva: the clip on the full screen, the logo frame on top of it, export MP4.", "Upload the finished clip here — on the site it plays above the answer."];
