import type { Config } from "tailwindcss";
// tailwind.config.ts · updated 08.12.2026 11:30 (Asia/Jerusalem) — v1.38.0 brand / ink / amber shades read CSS variables (globals.css): the CRM keeps Silitex magenta + charcoal, the public portal (.portal) gets navy + blue without touching every page.
// Silitex brand: magenta (#E2007A) on white; charcoal sidebar.
const v = (n: string) => "rgb(var(--c-" + n + ") / <alpha-value>)";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: {
    brand: { 50: v("brand-50"), 100: v("brand-100"), 500: v("brand-500"), 600: v("brand-600"), 700: v("brand-700"), 900: v("brand-900") },
    ink: { 700: v("ink-700"), 800: v("ink-800"), 900: v("ink-900") },
    amber: { 50: v("amber-50"), 300: v("amber-300"), 400: v("amber-400"), 600: v("amber-600") },
  } } },
  plugins: [],
} satisfies Config;
