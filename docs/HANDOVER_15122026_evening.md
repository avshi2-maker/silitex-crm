# Handover — 15/12/2026 17:45 · Campaign 2027 agent, landing page + video, website logos, notice to Silitex

Repos touched: `avshi2-maker/silitex-crm` (C:\silitex-crm) and `avshi2-maker/sapirim-hub` (C:\sapirim-hub). Both push from the bridge (`.git/.creds`); git needs delete permission per folder per session. Earlier today: `HANDOVER_15122026.md` (morning) and `HANDOVER_15122026_noon.md` — their tasks are already in the Hub and are not repeated here.

## Done this session (pushed)

| Item | Version · commit |
|---|---|
| Desk: a web address in a question / reply / answer is a clickable link (new tab) · website AI never shows raw JSON in an answer (answer rescued by hand, reply room 600 → 900 tokens) | silitex-crm v1.83.0 · 994a264 |
| Website header: Sapirim logo + Silitex logo (files from the `sapirim-brand` skill, `public/assets/brand/`), sized so the Hebrew menu stays on one line | silitex-crm v1.84.0 · df5139d · v1.84.1 · ceb5180 |
| Articles published from the Hub show their video: full-width player + VideoObject schema | silitex-crm v1.85.0 · 8876652 |
| Top menu: + מאמרים tab (menu text 14.5 px so it still fits one line in Hebrew) | silitex-crm v1.86.0 · 1e01863 |
| Articles list: 🎬 mark on Hub articles that carry a video | silitex-crm v1.86.1 · d653b14 |
| 🧲 קמפיין 2027 (new Hub tab `/campaign`): the Silitex CRM customers by industry → ▶ AI forecasts the searches of their R&D and purchasing → 5–8 needs × Silitex products, checked against real Google data → ✓ / ✕ · ➕ words to WTA · ✍️ landing page · 📣 posts (drafts) · quarter of 2027 per industry · meter + export bar | sapirim-hub v0.60.0 · 34e17b2 · v0.60.1 · 530ec85 |
| 🎬 on every landing / article draft (🔎 חיפושים): Gemini (Veo) prompt builder — footage only, 2 alternatives, Hebrew frame title / subtitle / caption — and video upload on top of the page (draft and live page) | sapirim-hub v0.61.0 · 2d0fef7 |
| Campaign need → button "🎬 לדף שנכתב + סרטון ↗" straight to its draft | sapirim-hub v0.61.1 · cdf8a17 |
| 🎞 Video library per page: upload several at once, all are kept, "שים בדף" picks the one on the page, copy link for the Studio, download | sapirim-hub v0.62.0 · c2f9595 |
| Public articles list tells the website which article carries a video | sapirim-hub v0.62.1 · adff3f7 |
| `sapirim-brand` skill: + Silitex logo (`assets/silitex-logo.png`, `assets/silitex-logo-tagline-small.png`) + usage rules — sent as `sapirim-brand.skill` | skill file (not in a repo) |

## Found in the data

- Campaign pilot, Personal Care & Cosmetics (41 customers): 8 needs, cost $0.12 a run (Avshi re-ran it at 16:31). Avshi wrote the landing page and the posts for the need "מרקם משי וקל בסרומים וקרמים" and sent its words to WTA.
- The landing page is LIVE with its video: https://www.sapirim.com/he/articles/silicone-elastomer-serum-velvety-feel (published 15/12, video on top, 🎬 in the list).
- One need in the first cosmetics run was "D5 / D4 replacement" and listed CYCLOPENTASILOXANE (which is D5) among its products — product lists must be read before approving a need.
- 30 industries in the CRM; biggest: Rubber & Plastics Processing 74, Personal Care & Cosmetics 41, Sealants & Construction Chemicals 32, Glass processing 27, Heat transfer fluids 27. Analysing all would cost about $3–4.
- Notice to Federica and Eleonora: drafted (step-by-step version with clickable links), NOT sent. Priority list in it = 10 products with no sheet on the site that open projects need: BODYAMISIL 20 (E2241), BODYAMODIMETISIL 60, DIMETHICONE 10 cSt (PO129), H 380, SILICONE FLUID 350 / 1000 PHARMA GRADE, CHEROX 100, DYNAWEED 400, CPL 250 W, BRILAX 500 I. Real gap: about 170 of 205 products have no sheet (33 have).
- The website AI box is on the HOME page (`/it#finder`, button "Chiedi all'IA di Sapirim"), not on `/it/ai` (that page is the AI portfolio). Limit: 5 questions per visitor per day.
- New state: `sh_settings` keys `kwplan:<industry>`, `vbrief:<draft id>`, `vlib:<draft id>`; videos in Cloudinary folder `sapirim-hub/video`.

## Not tested yet

- Clickable links inside Federica's own portal view (cannot log in as her).
- Website header with the two logos in English and Russian (Hebrew: one line; Italian: logos on the first line, menu on the second).
- 🎞 uploading several videos at once (library) — no real files were available; Avshi's one upload on v0.61.0 worked.
- "🎬 לדף שנכתב + סרטון ↗" click on the campaign page; the quarter selector.
- Whether the `sapirim-brand.skill` file was saved as a skill (the skill list showed the new description, no confirmation).

## 🔴 AFTER THE BREAK — tasks

### Silitex CRM
1. Send the short step-by-step notice to Federica and Eleonora on the portal (My Desk → "↩ Reply to Silitex", recipient both); after sending, open the message and click one link to confirm it opens.
2. Look at www.sapirim.com in English and Russian and check the header with the two logos and the new מאמרים tab.
3. Confirm the `sapirim-brand` skill now holds the Silitex logo (save the `sapirim-brand.skill` file if it was not saved).

### Sapirim Hub
4. 🧲 קמפיין 2027 → Personal Care & Cosmetics: read the product list of every need, then ✓ approve or ✕ drop each, and choose its quarter of 2027.
5. 🔎 חיפושים → the draft "אלסטומר סיליקון לסרומים…" → upload the other Gemini videos into the page's library (select several at once) and check "שים בדף" switches the video on the live page.
6. 🔎 חיפושים → the 📣 posts draft written from the same need: review and publish each post with ✅ (Hebrew only).
7. 🧲 קמפיין 2027 → press ▶ on the next industry (Rubber & Plastics Processing, 74 customers) and review its needs.
8. Tick as done in ✅ משימות → 🛠 פיתוח the three tasks entered from the chat on 15/12: build the customer-keyword agent · English test of the website AI · draft the notice.

## Ferrari queue — ideas, ranked

- One-click package per approved need: landing page + video prompt + posts + a short mail / WhatsApp to that industry's customers, scheduled on the 📅 calendar. Effort: medium.
- Frame the Gemini video automatically (Sapirim bar + the Hebrew title / subtitle from the brief + phone) so the page video and the social cuts come out branded without the Studio step. Effort: medium.
- Translate a published landing page to EN / IT / RU from the Hub (translation chips exist) so the campaign pages also feed the other three site languages. Effort: quick.
- Campaign scoreboard: per industry — pages live, views, WhatsApp taps, leads — to decide each quarter where to move effort. Effort: medium.
