# Model notes — exact interpretation

All money DKK; annual steady-state approximation; undiscounted horizon of H years. Prices and costs assumed constant, no taxes, financing, price escalation, asset residual value, timing of returns, inventory shortages, capacity constraints or financing of deposit float. Fractional counts represent expected values. No lifecycle assessment and no CO2 or waste-mass savings claims.

Let V = annual eligible servings; a = reuse adoption share; q = V × a; r = share of issued reusable cups returned; d = retirement share of returned cups; c = replacement cost; w = washing cost per return; l = collection cost per return; f = annual fixed operator cost; K = initial equipment + integration + pool cost; b = disposable price + handling; h = retailer reuse handling; p = service fee; S = optional outside support per year.

- Disposable baseline: V × b × H.
- Reusable servings q; residual disposable V − q; returned q × r; non-returned q × (1 − r); retired q × r × d. Replacement units = non-returned + retired.
- Operator annual operating cost O = replacement units × c + q × r × (w + l) + f.
- Retailer annual cost = (V − q) × b + q × (p + h).
- Retailer net savings over horizon = (V × b − retailer annual cost) × H.
- Operator net over horizon = (q × p + S − O) × H − K.
- System annual resource cost = (V − q) × b + q × h + O.
- System TCO = system annual resource cost × H + K.
- System net savings = baseline − system TCO. Simple payback ignores financing and timing: K / (baseline annual cost − system annual cost), only for positive annual savings.
- Internal service fee cancels; external support is a transfer, not a reduction in system resource cost. Reconciliation: provider net + retailer net − S × H = system net savings.
- Operator break-even fee = max(0, (O + K/H − S)/q) for q > 0. Retailer maximum fee = b − h, holding sales volumes/other benefits unchanged. No fee corridor if floor exceeds ceiling. Actual willingness to pay is unknown.
- For positive return-rate cost benefit, required return share for system break-even = max(0, [f + K/H + q × (c + h − b)] / [q × (c × (1 − d) − w − l)]). If over 100%, infeasible with other inputs fixed; if denominator non-positive, threshold undefined in this formulation.
- Required adoption share = (f + K/H) / [V × (b − h − c × (1 − r + r × d) − r × (w + l))], only if marginal contribution is positive. Above 100% is infeasible.
- Gross issued deposits = q × deposit; model refunds = q × r × deposit; gross unrefunded = q × (1 − r) × deposit. These are cohort cash-flow proxies, not recognised revenue or measured liability.
- Sensitivity changes adoption only. Combined stress/upside cases change adoption, return, disposable unit price, wash, collection and capital together; values are illustrative tests, not estimated probability distributions. 6/9 and 17/9 price factors derive from the cited historical price range.
- Single-use displaced, expected replacements and washes count physical events only. No net environmental impact is established.

## Default assumptions
120,000 eligible servings annually, H=3, a=35%; disposable unit 0.67 (source-anchored historical estimate), disposable handling 0.15; 5 DKK deposit (case reference); retailer reuse handling 0.15; fee 1.60; no external support. Staffed/automated return rates 80% illustrative / 89% source-anchored; retirement 2% in both; replacement 8; wash 0.65; collection 0.55/0.32; annual fixed 30,000/45,000; equipment 15,000/120,000, integration 10,000/40,000, initial pool 10,000/20,000. All remaining numbers are illustrative. No quoted cost or adoption forecast.

## Reproducible central outputs (rounded)
| Metric | Baseline | Staffed | Automated |
|---|---:|---:|---:|
| Initial capital | 0 | 35,000 | 180,000 |
| Annual system cost | 98,400 | 213,156 | 194,459 |
| Three-year TCO | 295,200 | 674,468 | 763,378 |
| Net savings vs baseline | 0 | −379,268 | −468,178 |
| Retailer net savings | 0 | −117,180 | −117,180 |
| Operator net | — | −262,088 | −350,998 |
| Operator fee floor / reused serving | — | 3.68 | 4.39 |
| Retailer fee ceiling / reused serving | — | 0.67 | 0.67 |

Both options require impossible return-rate thresholds (~125.3% and ~143.1%, holding other inputs fixed) and show negative marginal contribution at their current return rates. No system cost break-even adoption threshold is attainable at the current assumptions. Even the combined upside case fails. This motivates revisiting cost structure, pricing/strategic value, scope, and quote-based operating design; it does not establish that real-world reusable systems are uneconomic.
