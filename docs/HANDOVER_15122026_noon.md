# Handover — 15/12/2026 12:15 · Price agent, Hub nudge for Silitex answers, website sheets, re-index agent

Repos touched: `avshi2-maker/silitex-crm` (C:\silitex-crm) and `avshi2-maker/sapirim-hub` (C:\sapirim-hub). Both push from the bridge (`.git/.creds`). Git needs delete permission per folder per session (lock files).

## Done this session (pushed)

| Item | Version · commit |
|---|---|
| 💶 Price agent: every priced Desk answer is read, the product name is corrected by the Silitex code, the lines wait on ONE card (Price list · My Desk · My day → Shared portal) for "✓ אשר ושמור במחירון" | silitex-crm v1.78.0 · b707a51 |
| 🇮🇹 Every new answer / sheet upload from Federica or Eleonora nudges the Hub; a reply or closing the thread ticks the reminder; sheet uploads = one reminder per person per day | silitex-crm v1.79.0 · cc6726f |
| 💶 Validity box per price (current stock / new batch + quote date); two prices for one pack are saved side by side as "pack · validity"; save is blocked while two ticked prices of one pack share a validity | silitex-crm v1.80.0 · 7ae46ff |
| 🌐 Product list cards on www.sapirim.com: real ⬇ TDS / ⬇ SDS buttons where sheets are published, "no data sheet on the site yet — request on WhatsApp" where not, the catalogue link names its sector | silitex-crm v1.81.0 · 9ac1401 |
| 🏷 A sheet label typed by hand finds the one website product that starts with it ("SILICONE FLUIDS" → SILICONE FLUIDS (PDMS)) | silitex-crm v1.81.1 · d2a2463 |
| 🔁 sitemap.xml carries real change dates (content day / newest published sheet of the product), no longer "today" on all 1,794 pages | silitex-crm v1.82.0 · c53b015 |
| 🇮🇹 Hub: phone push at once for a new Silitex answer, second push after 24 h if still open, the line sits under "🔴 עכשיו" in My day and opens My Desk | sapirim-hub v0.57.0 · 65c6ab6 |
| 🌙 Night Shift card: ✕ on a search phrase = "not our business" (never offered again, list with ↩); 🧪 Sapirim and 🏢 Sapirim Group count the EN / IT / RU pages too | sapirim-hub v0.58.0 · a0bf30c |
| Fix: GA4 AI-visits save failed ("ON CONFLICT … a second time") when one page came from www and non-www | sapirim-hub v0.58.1 · 16b168f |
| 🔁 Re-index agent, step 6 of the 02:00 Night Shift (no AI): new / changed pages of every site → Bing (IndexNow) + sitemap re-submitted to Google; result line on the Night Shift card | sapirim-hub v0.59.0 · 4b9f657 |

## Found in the data

- Price card (15/12 10:35): 6 Silitex answers wait with prices — AMODIMETHICONE PO551, DIMETIBLEND H2057, BODY BLEND 150-6000 H2019, MICROAMODIMETISIL 200 E2121, D5 (read as "1202", flagged ⚠, Federica wrote "if we are not wrong"), Fluid 20 cSt #SPR-0003 (4.35 current stock · 4.55 next arrival, no date). Nothing saved yet — Avshi ticked but waited for the validity box.
- Website documents: Avshi published the 47 new sheets 15/12 11:28 → 69 sheets on the site, 33 products show download buttons. All 47 were already in the knowledge base. The two OLIO DI SILICONE 20 sheets are attached to SILICONE FLUIDS (PDMS). One amber sheet left on purpose: ANTIFOAM 30 FG (food grade). One unread file is a ZIP (`R__SCHEDE_.zip`) — cannot be indexed.
- Website products: 205 products; all have name / type / description / sector catalogue PDF; active % 197, application 169, compliance 169, INCI 132, code 106, dosage 20. Descriptions are the English catalogue lines, also on the Hebrew pages.
- Hub search: 🧪 Sapirim was shown by Google for "צבע תעשייתי" (40 views, position ~6). The word "צבע" is now blocked for Sapirim. Next suggestions that are also not ours and NOT blocked yet: "מוצרי קוסמטיקה של חברת שפירא", "ציפוי יוקריט".
- Hub phone push: 2 devices registered. On 15/12 one desk answer was fresh enough to be pushed by the hourly check; 12 older open ones are listed in My day without a push.
- Re-index agent: sapirim.com has the Bing key file (`/c1fd09d4fc194588e39291364a6663dd.txt`, HTTP 200). The other four sites do not. The Hub's Google connection is read-only until Avshi reconnects once (scope now asks for `webmasters`).
- State kept by the new agents: `hub_tokens` rows `price:<question id>`; `sh_settings` keys `search_block`, `index:<host>`, `index_last`; `sh_alarms` keys `deskans:<task id>:new` / `:24`.

## Not tested yet

- Price agent "Confirm and save" (Avshi's click) — the saved rows "pack · validity" have not been produced yet.
- Hub push for a Silitex answer end to end (first real push expected from the hourly check on 15/12; the instant push needs a new answer).
- Re-index agent: first run is the night of 15→16/12. It will send every sapirim.com page to Bing once.
- GA4 fix and the EN / IT / RU counting: visible only after the next collection (02:00 or the collect button on 🔎 חיפושים).
- Recipient choice Federica / Eleonora / both on a reply (v1.77.0) — never click-tested, to avoid sending a test message.

## 🔴 AFTER THE BREAK — tasks

### Silitex CRM
1. Price list page (silitex.marble-art.co.il/pricelist): on the 💶 card check each line, fix the "1202" line to the right D5 product name, check the validity of the two Fluid 20 cSt prices (#SPR-0003), then press "✓ אשר ושמור במחירון".
2. After the first save: open the price list and confirm the two Fluid 20 cSt prices sit side by side as "25 kg canister · current stock…" and "25 kg canister · next arrival…", and that the 💶 reminders were ticked.
3. Ask Federica for the arrival date of the next Fluid 20 cSt batch (the 4.55 price has no date) and whether Momentive 1202 is really D5 (#SPR-0003 / the D5 answer).
4. ANTIFOAM 30 FG TDS: decide whether food-grade products stay off www.sapirim.com (today yes; the sheet stays amber on /techdocs).
5. Check on www.sapirim.com/he/products that a newly published product (e.g. AMINOQUAT 350) shows ⬇ TDS / ⬇ SDS and that a download opens.

### Sapirim Hub
6. Check that the phone got "🇮🇹 תשובה חדשה מ-Silitex" for the next new answer from Federica / Eleonora, and a second push 24 h later if left open.
7. Night Shift card: press ✕ on the suggestions that are not our business ("מוצרי קוסמטיקה של חברת שפירא", "ציפוי יוקריט").
8. Morning of 16/12: read the "🔁 אינדוקס מנועי חיפוש" line on the Night Shift card — sapirim.com should show its pages as sent with "Bing ✓".
9. Morning of 16/12: check the red GA4 line is gone from the Artfloor card on 🔎 חיפושים and that 🧪 Sapirim now counts searches landing on /en, /it, /ru pages.

## Parked in Hub 💡 רעיונות (already entered 15/12, not repeated as tasks)

- Reconnect Google once on the Night Shift card so the re-index agent may submit sitemaps to Google.
- Add the Bing key file to marble-art.co.il, artfloor.co.il, demo.marble-art.co.il, longevity.marble-art.co.il (connect each project folder to a chat).

## Still open from the earlier handovers (already in the Hub task list — see HANDOVER_15122026.md and HANDOVER_13122026_evening.md)

Reply button on all Silitex messages incl. closed threads; attach documents / pictures / video to a reply; remove discontinued products when Federica names them; lab login PIN; decide on the two test voice recordings; D4/D5/D6 publication wording; KCC GB12 publication; ORD-S-0003 forwarder + address + mails; old ORD-S-0002.

## Ferrari queue — ideas, ranked

- Landing pages for the 10–20 buyer searches (silicone terms from 🔎 חיפושים + the WTA word bank), one full Hebrew page per search — the real lever for ranking; the re-index agent only makes Google / Bing see them sooner. Effort: medium.
- Hebrew descriptions for the product pages that matter most (use, dosage, data sheet, typical customers) — today the Hebrew pages carry the English catalogue line. Effort: medium.
- Connect the price list's "TDS + MSDS" count to the document library (offered 15/12, not accepted yet). Effort: quick.
- Price agent: when a "current stock" price is older than N weeks, ask Federica whether the new-batch price is now the valid one. Effort: quick.
