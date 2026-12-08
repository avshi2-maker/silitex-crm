# Handover — 08/12/2026 18:30 · www.sapirim.com: presentations, indexing, firewall mark, Desk login mail

## Done this session (pushed)

| Item | Version · commit |
|---|---|
| Each Silitex presentation on its own page + Article data for search engines; "מצגות" page became an index of cards | v1.46.0 · cffbc77 |
| Fourth presentation: Silitex at H3i Italy 2026 (Andrea + Alice, emulsions, additives, water treatment), 4 languages | v1.47.0 · 4c4823f |
| Footer of every public page: green pill "🛡️ מוגן" (Protected / Защищено / Protetto) next to the version | v1.47.1 · c90f854 |
| Google Search Console: `sapirim.com` already verified; sitemap submitted; home page `/he` sent to the priority queue (done by Avshi, step by step) | 08/12/2026 |
| Bing Webmaster: `www.sapirim.com` already verified, sitemap healthy; IndexNow button pressed: 1,776 addresses sent, Bing answered 200 | 08/12/2026 |
| AI crawlers test from the cloud (ChatGPT, Claude, Perplexity, Bing, Google names): all got the page, none blocked | 08/12/2026 |
| Firewall proof on www.sapirim.com from the cloud: `/.env`, `/wp-login.php`, no user-agent, `<script>` all blocked (403); TRACE refused (405); home and Googlebot open (200) | 08/12/2026 |
| Hub idea parking: "check Google indexing from 15/12/2026" | sh_ideas |
| Desk login mail to Federica + Eleonora drafted in the chat (English; two empty PIN boxes, one empty podcast-link box) | not sent |

From the morning handover (`HANDOVER_08122026_website.md`) these are now DONE and can be ticked in the Hub: IndexNow button, Google Search Console sitemap, Bing, the Vercel "AI Bots" check.

## How the public site is built (www.sapirim.com)

- **One project, two faces.** www.sapirim.com and the Silitex CRM (silitex.marble-art.co.il) are the same code (repo `avshi2-maker/silitex-crm`, folder `C:\silitex-crm`) and the same Vercel project. A gatekeeper file (`src/middleware.ts`) looks at the address: on www.sapirim.com it lets through only the public pages; everything else (leads, Desk, prices) stays behind the PIN.
- **Four languages, same pages.** Every public page lives under `/he`, `/en`, `/ru`, `/it` (`src/app/(portal)/[lang]/…`). Texts sit in small data files in `src/portal/` (home.ts, faq-i18n.ts, presentations.ts, families.ts), so changing a sentence never touches the page code.
- **One shell for all pages.** `src/portal/components/PortalPage.tsx` draws the top bar (phone, mail, clock, languages), the menu, the contact band and the footer (version + 🛡️ pill). Change it once, every page follows.
- **The look is a colour switch, not a rebuild.** Colours are variables. The CRM keeps its magenta; the public site gets navy + blue + light-green page background through the `.portal` class in `src/app/globals.css`. Font Heebo.
- **Products come from the catalogue data.** 205 Silitex products, families, antifoam groups and industries are read from the CRM's own data, so the site and the CRM can never disagree. Three industries (leather, oil & gas, printing) exist on the public site only.
- **Presentations.** Each talk is one entry in `src/portal/presentations.ts` (title, intro, points, quote, contact line, source, 4 languages). Adding an entry creates its page `/presentations/<key>`, its card on the index, its sitemap lines and its llms.txt line automatically. Rules we kept: only what the speaker says; transcript name errors corrected to Silitex; speakers by first name until Silitex confirms; no "benefits for distributors" text invented by the tool; no forms addressed to Silitex.
- **Found by search engines and AI.** `robots.txt` (welcomes Google, Bing and the AI crawlers by name), `sitemap.xml` (all addresses, built from the data), `llms.txt` (a plain summary for AI models), structured data on pages, and the IndexNow button on the CRM `/promo` page that pushes all addresses to Bing.
- **Protection.** Four firewall rules in `vercel.json` (scanner paths, no user-agent, dangerous methods, injection strings). Tests of these rules run only from the cloud, never from Avshi's computer.
- **How a change goes live.** Claude edits and build-tests in the cloud, writes the files into `C:\silitex-crm`, bumps the version, commits and pushes; Vercel deploys in about 2.5 minutes; the footer shows the new version.

Standing rule from today: after every site change that is pushed, press the pink **Update Bing now (IndexNow)** button on `silitex.marble-art.co.il/promo`. Google needs nothing.

## 🔴 AFTER THE BREAK — tasks

1. Send the Desk login mail to Federica + Eleonora (draft is in the Claude chat of 08/12/2026 evening): paste the two PINs and the podcast link, send from Outlook to the shared Silitex Gmail. The PINs must be the same ones saved in Vercel as PARTNER_PIN_FEDERICA and PARTNER_PIN_ELEONORA; if they are added only now, tell Claude to redeploy first.
2. Podcast (from the Silitex LinkedIn talks): in Google Drive set sharing to "Anyone with the link: Viewer" before sending; tell Claude the podcast language so we decide if it also goes on the public "מצגות" page of www.sapirim.com.
3. Look at www.sapirim.com on desktop and phone: the new page /he/presentations/h3i-2026, the "מצגות" index (4 cards), and the green "🛡️ מוגן" pill at the bottom of the page (v1.47.1).
4. Ask Federica to confirm the names in the H3i Italy 2026 video (Andrea's surname, Alice) so the page can show full names; same question as for the Making Cosmetics speakers.

## Ferrari queue (ideas, not tasks)

- **Auto-IndexNow after every deploy** (quick): the site pushes its addresses to Bing by itself when a new version goes live, so the pink button is never forgotten. Worth building.
- **Audio on the presentation pages** (medium): a small player on each talk page for the podcast version. Worth it only if the podcast is in Hebrew or English; an Italian one is for Silitex, not for the site.
- **Live firewall status on the public site** (medium): not worth building. Visitors do not need it, the pill is enough, and the real check is the cloud test.
- Already parked in the Hub: translate the 205 product descriptions; check Google indexing from 15/12/2026.
