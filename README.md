# LoopCase V2 — Circular packaging strategy
Independent, AI-assisted portfolio concept study inspired by the public historical Relooped 2026 Challenge 01. Not an official contest submission, company-sponsored study, deployed product or validated pilot.

## Run
Open `index.html` in a recent browser (or open the standalone `LoopCase_V2.html` delivered separately). No packages, credentials, server or internet are needed to calculate scenarios. The evidence links require internet. The five tabs cover decision, market evidence, assumptions/model, business model and pilot/governance. Edit inputs, review scenario outcomes, save/load JSON, export input CSV and download a Markdown decision brief. Budget actuals start empty; checklist entries are manual annotations, not proof.

## Central result (reproduce by opening default scenario)
For a hypothetical 120,000 eligible servings/year, 35% reuse adoption, three-year undiscounted horizon, default TCO: single-use DKK 295,200; staffed shared return DKK 674,468; automated shared return DKK 763,378. Automated concept's retailer fee ceiling is DKK 0.67 and operator floor is DKK 4.39 per adopted serving (no outside support); no fee corridor. Neither reusable concept clears the central financial screen. The stress and upside cases likewise fail in the selected ranges. Recommend evidence gathering and concept reconsideration before any investment or pilot commitment. These are mathematical scenario outputs, not real commercial forecasts.

## Files
- `index.html`, `styles.css`, `app.js` — offline interactive interface
- `model.js` — deterministic concept, stakeholder, budget, sensitivity and scenario calculations
- `docs/case-brief.md` — source register and proposed customer/pilot approach
- `docs/model-notes.md` — equations, scope and interpretation
- `docs/verification.md` — actual verification record and limitations
- `tests/model.test.js`, `tests/ui_logic.test.js` — Node model and mocked DOM controller checks
- `tests/browser_test.py` — optional Playwright real browser smoke test

Run the deterministic checks with Node 18+:
```sh
node --test tests/*.test.js
```
For optional real browser verification, install Python Playwright and its Chromium browser, then run `python tests/browser_test.py`. No browser was available for that check in the authoring environment; confirm locally.

The project has no affiliation with Relooped, TOMRA, Tetra Pak or any retailer. Sources are public benchmarks; the remaining inputs, proposed interfaces, risk assessment, budget, activities and gate criteria are conceptual. No competition participation, customer interviews, actual supplier quotations, measured cost, actual spending or quantified environmental improvement should be claimed. Review and understand the assumptions and calculations before representing the project in a CV.
