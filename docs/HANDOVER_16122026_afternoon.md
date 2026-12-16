# Handover — 16/12/2026 13:50 · #SPR-0002 samples confirmed to Eleonora (FedEx)

Repos untouched in code: silitex-crm v1.86.1 · d653b14, sapirim-hub v0.63.0 · ff1b800. Earlier handover today: `HANDOVER_16122026.md` (its tasks are already in the Hub).

## Done this session (pushed)

| Item | Version · commit |
|---|---|
| Yitzhak S. (#SPR-0002) signed the sample order and paid the FedEx freight invoice | customer, 16/12 |
| ORD-S-0003: courier set to FedEx + history line "customer paid the FedEx invoice" | DB only |
| Step-by-step confirmation to Eleonora (6 × 500 g, labels, SDS/TDS/CoA, proforma "no commercial value", package data, ready date 18/12, warehouse contact, Sapirim details on all documents) posted on the Desk by Avshi as 🔴 Blocker | Desk card fq-dmxq23qhi |
| Desk card fixed: was linked to #SPR-0003 (Ari Levi) → now #SPR-0002 / Yitzhak, category Samples & lab, ref ORD-S-0003 | DB only |

## Found in the data

- The Desk card was posted at 13:38 but NOT e-mailed — Eleonora gets it in the morning Desk mail (cron 06:30 UTC) unless "✉️ Ask Eleonora by e-mail" is pressed.
- ORD-S-0004 is a duplicate draft of the same 6 samples, opened by the agent from Yitzhak's signed mail (14/12). Still open.
- ORD-S-0003 delivery: to Sapirim's Herzliya warehouse, then handed to Yitzhak at his workshop in Beit Shemesh.

## 🔴 AFTER THE BREAK — tasks

### Silitex CRM
1. Desk card "#SPR-0002 is confirmed" (Eleonora): press ✉️ Ask Eleonora by e-mail if she must see it today (silitex.marble-art.co.il/desk).
2. #SPR-0002: when Eleonora sends box count, weight, size and DG status, pass them to the FedEx forwarder to book the pickup from Silitex (from 18/12, before Silitex closes 24/12).
3. #SPR-0002: send Yitzhak S. the tax invoice for the freight (932 ₪ + VAT) and settle the final account after customs release + truck to Herzliya.
4. Decide: close the duplicate draft ORD-S-0004 (silitex.marble-art.co.il/orders/ORD-S-0004).
5. ORD-S-0003: move the stage to "sent to Silitex" and add the FedEx tracking number once FedEx books the pickup.
