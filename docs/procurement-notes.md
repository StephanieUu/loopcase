# LoopCase V3 — Procurement and sourcing analysis

## Scope and evidence status
This is an independent, simulated strategic-procurement decision exercise within the LoopCase concept study. It uses no actual procurement transactions, supplier quotations, supplier qualification results or realised savings. There is no affiliation with Inverto or any supplier. The original financial model remains unchanged.

### Addressable spend
Choose staffed or automated shared return. For the selected concept, use the existing financial model's annual residual single-use purchase cost, reusable replacement purchases, washing, collection, and one-time equipment, integration and pool costs. Internal retail handling, single-use handling/disposal and fixed operator cost are excluded because they are not assigned to a supplier. The addressable total equals annual addressable cost multiplied by the horizon plus one-time costs. Supplier grouping is a hypothetical incumbent allocation, not observed transactions. The top share and HHI (sum of squared percentage shares) describe this synthetic allocation only, not market concentration.

### Replacement-cup comparison
Three fictional suppliers A, B and C have editable delivered-price components, quality pass rate, on-time delivery, lead time, risk, gross annual capacity and one-time qualification costs. The acceptable replacement demand is taken from the selected concept's steady-state expected replacement volume. Expected quantities can be fractional; actual orders would need lot sizing and inventory planning.

- Gross annual order = expected acceptable annual units / assumed acceptance rate.
- Annual delivered cost = gross annual order × (unit price + freight).
- Horizon TCO = annual delivered cost × horizon + one-time qualification cost for each used supplier.
- A supplier qualifies only if pass rate, on-time delivery, lead time, risk and gross capacity for its allocation meet every gate. Capacity is evaluated for the allocation, not just full-volume indicative quotes.
- Compare three single-source strategies and each ordered dual-source pair at the selected primary allocation, 50–90%. A 50/50 allocation yields three unique pairs.
- Criteria are weighted by user-entered values totalling 100%. TCO and lead score are inverse min–max across the alternatives being compared (equal values receive 100); quality and on-time delivery are percentage scores; risk 1–5 maps linearly from 100 to 0. Strategy quality and on-time are allocation-weighted; worst supplier lead/risk is used. Full-volume supplier score and strategy score are calculated separately.
- Rank eligible strategies by weighted score, breaking ties by lower TCO and name. Report lowest-TCO eligible strategy separately. The A-only case is a synthetic incumbent reference; its cost is indicative even if it is ineligible. A negative cost difference is a scenario difference, not recorded savings.

The RFQ TCO includes freight, assumed rejects and qualification, whereas original replacement purchase cost does not. This screen therefore does not modify the financial model or claim savings against the original model. It does not model stock buffers, MOQ, freight tiers, taxes, financing, lead-time variability, defect disposal, overlap with existing costs, correlated risk or demand uncertainty. Verify comparable specifications, payment terms, lead times, operational readiness, food-contact compliance, actual capacity and risk with real suppliers before commitment. The highest-ranked hypothetical sourcing option cannot override a failed concept financial gate.

## Default reproducible output (automated concept)
- Horizon: 3 years; 42,000 reused servings per year; expected replacement need 5,367.6 acceptable cups/year.
- Addressable cost: DKK 574,378.20 (DKK 131,459.40 annual, DKK 180,000 upfront).
- Largest synthetic supplier group: 27.3%; allocation HHI: approximately 2,101.
- Nine tested strategies at 70/30; B-only fails gross capacity.
- Highest-scoring eligible strategy: A only, score 82.3/100; TCO DKK 139,667.14.
- Lowest-TCO eligible strategy: B 70% / A 30%, DKK 138,364.76; score 78.6/100. A-only carries DKK 1,302.38 higher indicative TCO.
- Original concept is not financially justified by the default central assumptions; supplier screening is conditional.

## Use and exports
Open index.html; change the shared demand inputs in Financial model, then select Procurement & sourcing. Edit simulated supplier inputs, gates and weights (sum 100) and the split. Results hide when inputs are invalid. Export the provenance-labelled CSV and Markdown procurement brief. The existing financial CSV/Markdown exports remain separate; full scenario JSON V3 now includes procurement settings and imports legacy V2 with procurement defaults.

## Suggested portfolio description
Extended an independent circular packaging concept study with a simulated procurement decision screen, comparing addressable spend, supplier qualification, total cost of ownership, and single- and dual-source scenarios. No actual procurement savings or supplier relationships are claimed.
