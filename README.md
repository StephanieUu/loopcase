# LoopCase — Circular Packaging & Procurement Strategy

Independent, AI-assisted portfolio case study inspired by the public [Relooped Packaging Challenge 2026, Challenge 01](https://relooped.eu/open-contest/). This is an independent response to the challenge brief; it was not submitted to the contest or commissioned by a company.

## Decision brief

**Defer automated-return investment under the current assumptions.** The model estimates a three-year automated system TCO of DKK 763,378, compared with DKK 295,200 for single-use packaging. Even at zero replacement-cup purchase cost, the automated option remains DKK 339,356 above baseline. The next step is to validate the operating model, capital costs and supplier specifications before committing.

| Portfolio deliverable | What it contains |
| --- | --- |
| [Executive procurement recommendation](portfolio/LoopCase_Procurement_Recommendation.pdf) | Two-page decision brief with market evidence, simulated sourcing choices and RFQ gates |
| [Excel procurement analysis](portfolio/LoopCase_Procurement_Analysis.xlsx) | Editable assumptions, spend analysis, supplier qualification, sourcing scenarios and market sensitivity |
| [Interactive case model](index.html) | Open locally in a browser to explore the decision and procurement scenarios |
| [Public market evidence](docs/market-evidence.md) | Five public product listings, source links and screening limitations |

Public listings were independently researched on 23 December 2026. They are separate from the fictional supplier A/B/C assumptions and are not contest-provided data, qualified offers or supplier quotations.

## Run the case (V3.1)
Open `index.html` in a recent browser (or download the repository ZIP and open that file). No packages, credentials, server or internet are needed to calculate scenarios. The evidence links require internet. The six tabs cover decision, market evidence, assumptions/model, business model, procurement & sourcing and pilot/governance. Edit inputs, review scenario outcomes, save/load V3 scenario JSON (accepts V2), export financial input CSV and decision brief, and export a procurement CSV and sourcing brief. Budget actuals start empty; checklist entries are manual annotations, not proof.

## Central result (reproduce by opening default scenario)
For a hypothetical 120,000 eligible servings/year, 35% reuse adoption, three-year undiscounted horizon, default TCO: single-use DKK 295,200; staffed shared return DKK 674,468; automated shared return DKK 763,378. Automated concept's retailer fee ceiling is DKK 0.67 and operator floor is DKK 4.39 per adopted serving (no outside support); no fee corridor. Neither reusable concept clears the central financial screen. The stress and upside cases likewise fail in the selected ranges. Recommend evidence gathering and concept reconsideration before any investment or pilot commitment. These are mathematical scenario outputs, not real commercial forecasts.

## Procurement & sourcing (V3.1)
An independent synthetic procurement screen, not actual supplier data. It derives addressable spend and expected replacement demand from the selected staffed or automated concept; groups spending into illustrative supplier allocations; compares three editable fictional suppliers by delivered-price TCO, pass rate, delivery, lead time, risk and capacity; and ranks eligible single/dual-source strategies. Separate the cheapest eligible scenario from the highest weighted score. Procurement assumptions do not change the original financial model.

Default automated scenario: three-year addressable spend DKK 574,378.20, expected annual replacement demand 5,367.6 acceptable cups, synthetic top supplier share 27.3%. B-only fails capacity. A-only is the highest-scoring eligible strategy (82.3/100, DKK 139,667.14), whereas B70/A30 is the cheapest eligible option (DKK 138,364.76). This conditional sourcing recommendation does not change the default concept's failed system financial screen. See [procurement notes](docs/procurement-notes.md) for calculation boundaries.

## Files
- `index.html`, `styles.css`, `app.js` — offline interactive interface
- `model.js` — deterministic concept, stakeholder, budget, sensitivity and scenario calculations
- `procurement.js`, `procurement-ui.js` — procurement calculations, qualification gates, strategy ranking and UI/export
- `docs/market-evidence.md` — public supplier/product benchmarks, sensitivity and RFQ evidence gate
- `portfolio/` — Excel and PDF decision deliverables
- `docs/procurement-notes.md` — V3 data provenance, equations and limitations
- `docs/case-brief.md` — source register and proposed customer/pilot approach
- `docs/model-notes.md` — equations, scope and interpretation
- `docs/verification.md` — actual verification record and limitations
- `tests/model.test.js`, `tests/ui_logic.test.js`, `tests/procurement.test.js`, `tests/procurement_ui.test.js` — Node model and mocked DOM controller checks
- `tests/browser_test.py` — optional Playwright real browser smoke test

Run the deterministic checks with Node 18+ (36 automated tests):
```sh
node --test tests/*.test.js
```
For optional real browser verification, install Python Playwright and its Chromium browser, then run `python tests/browser_test.py`. If using a system Chromium, set CHROMIUM_PATH to its executable. The V3/V3.1 browser checks were blocked by the missing Chromium binary in the authoring environment; confirm locally.

The project has no affiliation with Relooped, TOMRA, Tetra Pak or any retailer. Sources are public benchmarks; the remaining inputs, proposed interfaces, risk assessment, budget, activities and gate criteria are conceptual. No competition participation, customer interviews, actual supplier quotations, measured cost, actual spending or quantified environmental improvement should be claimed. Review and understand the assumptions and calculations before representing the project in a CV.

