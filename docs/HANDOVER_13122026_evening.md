# Handover — 13/12/2026 18:55 · Silitex CRM: product name on every sheet, Friday checklist mail, publication audit, sample order ORD-S-0003, My Desk summary line

New chat: connect `C:\silitex-crm`, run `git pull` first. Live: CRM https://silitex.marble-art.co.il · website https://www.sapirim.com · Supabase project `vyexqydmczwujvxgrqni` · Vercel team `sapirim`.

## Done this session (pushed)

| Item | Version · commit |
|---|---|
| Product name on every TDS / SDS (Silitex code or file name, Italian spelling tolerated); label editable in Technical documents; product pages on www.sapirim.com show their own TDS / SDS download buttons; "Other documents" gone | v1.71.0 · 92716d8 |
| Friday mail to Federica + Eleonora carries the checklist numbers (TDS x / 205 · SDS y / 205 · new this week); sent when the week had an answer or a new sheet | v1.71.0 · 92716d8 |
| New table `doc_products` (product name set by hand), row security on | database, 13/12/2026 |
| A Desk question that names its project in the text ("#SPR-0002 …") is linked to that project | v1.71.1 · f0247e7 |
| My Desk summary line: waiting · read · answered today · last portal visit of Federica and Eleonora | v1.72.0 · c4150b9 |

## Found in the data

- Published sheets: 20 listed on www.sapirim.com/<lang>/documents (22 rows, DIMETHIBLEND TDS + SDS were published twice). 17 link to a product page. No page: OLIO DI SILICONE 20 (TDS + SDS, not in the 2026 catalogue) and ANTIFOAM 30 FG C2194.
- ANTIFOAM 30 FG C2194 = SILIFOOD 30 (Food & Agri). The sheet says "mainly used in the food industry". Still published.
- Visitor download of a sheet works (checked on EVERSIL 350 TDS, PDF returned).
- Publication audit of the 36 unprepared Desk answers: 2 solid (D4/D5/D6, KCC GB12 = DIMETIBLEND), 2 maybes (pack sizes, Dimethicone 10 cSt PO129), 21 not for the public. "Free lab samples" was refused by the tool and dropped.
- D4/D5/D6 answer `fq-003` is prepared as a draft in 4 languages. Its wording "its silicone products" is too wide: CYCLOPENTASILOXANE PO200 is D5 itself and BODY BLEND 150-6000 contains it. Fix not saved yet.
- Sample order ORD-S-0003 (draft) on #SPR-0002: 6 products x 500 g, built from 9 Silitex answers. Courier field holds the default "DHL / FedEx"; delivery address empty. Old draft ORD-S-0002 (23/11/2026, SILIBLEND DT 50 + 2 products at 1 kg) is out of date and still open.
- Sheets for the 6 sample products: BODYAMISIL 35 (E2120) has no TDS, SDS or CoA in the CRM; MICROAMODIMETISIL 200 has no CoA; AMODIMETHICONE PO551 SDS is the Italian revision only.
- My Desk today: 8 waiting, 0 read. Last portal visit: Federica 11/12/2026 15:21, Eleonora 11/12/2026 13:33.

## Not tested (behind the login)

Saving a product label by hand in Technical documents · checklist counter after the new matching (TDS may show 7 instead of 6) · the Friday mail with real data (text checked with sample numbers only; first real send Friday 18/12/2026 18:00).

## 🔴 AFTER THE BREAK — tasks

1. D4/D5/D6 draft: in CRM → Publish to website → Draft tab, change "its silicone products" to "its silicone fluids and emulsions" and add that it does not apply to CYCLOPENTASILOXANE grades (4 languages), then publish on www.sapirim.com.
2. D4/D5/D6 publication: after publishing, make the clip from the scene prompt, write the article (4 languages) and send it to the Hub calendar.
3. KCC GB12 = DIMETIBLEND: in CRM → Publish to website press Ctrl+F "KCC GB12", press Prepare the public version, read the draft and publish.
4. Try the two maybe-publications in CRM → Publish to website: Ctrl+F "smallest commercial pack" and Ctrl+F "exact Silitex product code", press Prepare on each and keep only what comes out useful.
5. Sample order ORD-S-0003 (silitex.marble-art.co.il/orders/ORD-S-0003): set the real forwarder instead of "DHL / FedEx", fill the delivery address and save.
6. Send Yitzhak S. the Hebrew mail from ORD-S-0003 step 1 with the PDF form, and upload his signed form when it comes back.
7. Send Eleonora the English sample order for #SPR-0002 (6 x 500 g, pickup from Friday 18/12/2026) and ask for: BODYAMISIL 35 TDS + SDS + CoA, MICROAMODIMETISIL 200 CoA, AMODIMETHICONE PO551 SDS in English.
8. Decide on the old sample order draft ORD-S-0002 in CRM → Orders and shipping: close it or delete it.
9. Test the product label in CRM → Technical documents: click the amber label on OLIO DI SILICONE 20, pick a product, save, then put the automatic name back.
10. Open silitex.marble-art.co.il/desk/docs and note the counter (TDS 6 or 7 / 205, SDS 10 / 205).
11. On Friday 18/12/2026 after 18:00 check that the weekly mail to Federica + Eleonora arrived with the checklist line (ask Federica, or check the Resend log).
12. Tell Yitzhak S. that MICROAMODIMETISIL 200 is the least proven of the six samples (Federica: offered to few clients, no approvals yet).

## Ferrari queue (ideas, not started)

1. "Request this sheet" button (medium): on a product page with no TDS / SDS the visitor asks for it; a lead for Avshi, and the checklist shows which missing sheets customers want first. Worth building.
2. Publish page: search box and the answer number on every card (quick). Benefit: no Ctrl+F in the next audit. Worth building.
3. Publish page: several answers into one publication (medium). Benefit: thin one-line answers on the same subject become one real article. Worth building after the first two publications are live.
4. Hub line "n sheets ready to publish" (quick): only worth it once Federica uploads sheets regularly.
