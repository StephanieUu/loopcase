# Verification — 21 December 2026

Executed in the authoring workspace:
- Node model suite: 13/13 passed; covers volume/adoption separation, cost reconciliation, service fees and external support, zero adoption, gross deposit cash flows, capital, break-even thresholds, input validation, uncertainty scenarios and unknown actuals.
- Node mocked-DOM controller suite: 4/4 passed; covers default render values, input editing and invalid inputs, actuals/reset/import, navigation, CSV/Markdown/JSON export, scenario round trip and invalid import. This validates controller logic against a deterministic DOM double, not browser behaviour.
- HTML parsing and static ID checks: passed; no duplicate static IDs, tab-control references and static controller element IDs resolved.
- Node JS syntax check: passed.
- Real-browser smoke test attempted with installed Python Playwright, blocked because the Chromium headless binary is unavailable. The test script is supplied for local use. Actual visual layout, mobile behaviour and browser interaction have not been verified.

The central values in the README and model-notes are rounded from the executed model. Arithmetic/logic checks do not validate the input assumptions, customer demand, costs, regulation applicability, operations, environmental performance or pilot outcomes. No real pilot, competition participation or external deployment has been completed.
