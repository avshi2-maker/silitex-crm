// route.ts (src/app/api/portal/llms/route.ts) · updated 08.12.2026 17:25 (Asia/Jerusalem) — v1.46.0 one line per presentation page · 08.12.2026 13:25 — v1.43.1 + antifoams list and presentations in the key pages · 06.12.2026 12:35 (Asia/Jerusalem) — v1.29.1 + supply terms (any quantity · any pack · no minimum order), industry landing pages with links (cosmetics first), technologies page, free match report, competitor-code finder, Hebrew pointers · 18.10.2026 18:20 — llms.txt for the PUBLIC PORTAL: a short plain-text map of the site for AI assistants (who we are, what is where, contact)
import { PORTAL_URL, CONTACT } from "@/portal/config";
import { TALKS } from "@/portal/presentations";
import { P_FAMILIES, P_PRODUCTS, industriesFor } from "@/portal/data";
import { PITCH } from "@/portal/pitch";
import { SX_TECH } from "@/portal/silitexSite";
import { FACT_SLUGS } from "@/portal/tech-table";
export function GET() {
  const u = (p: string) => PORTAL_URL + "/en" + p; const he = (p: string) => PORTAL_URL + "/he" + p;
  const inds = industriesFor("en"); const p = PITCH.en;
  const body = [
    "# Sapirim — industrial silicones",
    "",
    "> Sapirim (Avshi Sapir) has worked in industrial silicones, in various applications, for about 35 years and supplies manufacturers with silicone emulsions, antifoams, softeners and water repellents of Silitex S.r.l. (Italy), shipping worldwide on request. Content is available in Hebrew (/he), English (/en), Russian (/ru) and Italian (/it). Product data comes from the Silitex 2026 catalogues.",
    "",
    "## Supply terms",
    "- " + p.title + ".",
    "- Pack sizes: " + p.packs.map(([size, name]) => name + " " + size).join(", ") + ".",
    ...p.points.map((x) => "- " + x + "."),
    "",
    "## Industries (one page per industry: what Silitex offers, matching products, contact)",
    ...inds.map((i) => "- [" + i.name.en + "](" + u("/industries/" + i.key) + ") · Hebrew: " + he("/industries/" + i.key)),
    "",
    "## Key pages",
    "- [Alternatives to known codes](" + u("/alternatives") + "): " + P_FAMILIES.length + " product families mapping Dow/DOWSIL/XIAMETER, Wacker, Momentive, Shin-Etsu, Evonik, Elkem codes to the Silitex equivalent",
    "- [Find an alternative by competitor code](" + u("/codes") + ")",
    "- [Products](" + u("/products") + "): " + P_PRODUCTS.length + " products with INCI, active matter, application and compliance",
    "- [Technical data](" + u("/tech-data") + "): " + FACT_SLUGS.length + " products in one table from the manufacturer's TDS / SDS: CAS numbers, viscosity, pH, density, hazard class, D4/D5/D6 status, transport class; searchable by CAS number",
    "- [Antifoams](" + u("/products?f=antifoam") + "): the largest family in the range (silicone, polyether-modified, silicone-free, powder, eco-friendly and special-use antifoams), filterable by type and sector",
    ...TALKS.map((t) => "- [" + t.title.en + "](" + u("/presentations/" + t.key) + "): " + t.points.map((p) => p.h.en).join("; ")),
    "- [Technologies](" + u("/technologies") + "): " + SX_TECH.map((t) => t.title.en).join(", "),
    "- [D4 / D5 / D6 regulation](" + u("/regulation") + "): EU limits on cyclic siloxanes and what they mean for formulators, with an INCI checker",
    "- [Free match report](" + u("/match") + "): a manufacturer leaves its website and gets a report of matching Silitex products, checked personally",
    "- [FAQ](" + u("/faq") + ")",
    "",
    "## Alternatives (examples)",
    ...P_FAMILIES.slice(0, 15).map((f) => "- [" + f.dow_corning.split("/")[0].trim() + " → " + f.silitex_product.split(" - ")[0] + "](" + u("/alternatives/" + f.slug) + ")"),
    "",
    "## Contact",
    "- " + CONTACT.name + " · " + CONTACT.phone + " (phone and WhatsApp) · " + CONTACT.email,
    "- Request form (technical question, sample or price): " + PORTAL_URL + "/request?lang=en",
    "",
    "Equivalents are partial matches from a comparison table; suitability must be verified against the technical data sheet and tested in the customer's process.",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
