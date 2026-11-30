# Shortages: discrepancies, claims and reimbursement

## Where a shortage shows

- `CLOSED` is not proof of full receipt, and a discrepancy can be researched only after `CLOSED`, not while final counts are pending or when the contents are fully received or already reconciled (I8).
- Received units per SKU per shipment are `QuantityReceived` beside `QuantityShipped` in the v0 item reads; otherwise receipts are in the Inventory Ledger (I3).
- The Inbound Performance report carries `expected-quantity` and `received-quantity` on its problem rows (I14).

## The claim line

- For US FBA, Amazon moderator Indy_Amazon's forum post *FBA Lost Your Inventory? Steps to File a Reimbursement Claim* (2026-08-13) gives the claim window's length for units missing from an inbound shipment, to be filed after the shipment is closed or finalized; it does not say what the window runs from (I21).
- That it runs from the verified delivery date is the sentence of the help page *FBA inventory reimbursement policy* (`GEYPWTSQRTXXXMVB`) as a seller quoted it on 2024-09-26; the page itself is one this research could not read, and Amazon's reply in that thread did not affirm the quote (I21).
- supplychain.amazon.com/support/reimbursements states a window for Multi-Channel Fulfillment, which the AWD service terms apply too; it is not FBA's (I21).
- A post of 2024-08-06 giving a different window was issued for the UAE, Saudi Arabia and Egypt (I21).
- Proactive reimbursement (US from 2024-11-01; UK from 2025-01-15, against a UK staff post of 2026-04-06 saying warehouse-lost units there need a claim) covers items lost in fulfilment centres; units missing from an inbound shipment go through reconciliation (I21).
- My Amazon Guy reports that a case opened during a receiving backlog returns a wait instruction (I26).

## Reimbursement

- What a reimbursement is worth: @comchatx/cx-amazon-claims-playbook, its claim-value skill (I22).
- Removal claims are filed manually within their own windows (I22).
- The outcome of a reimbursement is in `GET_FBA_REIMBURSEMENTS_DATA` (Amazon Fulfillment or Pricing), whose `case-id` names the case (I22).
- Amazon may refuse reimbursement where it determines units were not in the shipment, including when box or unit labels did not tie them to it, by a moderator's reply of 2025-12 (I23).
- The claim itself is outside this pack, which states the unit movements and the dated rule (I22).
