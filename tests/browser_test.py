"""Optional actual-browser smoke test; requires installed Playwright Chromium."""
from pathlib import Path
import os
import json
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=os.environ.get("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 1440, "height": 1000})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto((root / "index.html").as_uri())
    assert "Single-use baseline" in page.locator("#metrics").inner_text()
    assert "763,378 DKK" in page.locator("#comparison").inner_text()
    page.click('[data-tab="model"]')
    page.fill("#shared-adoption", "50")
    page.click('[data-tab="decision"]')
    assert "60,000" in page.locator("#metrics").inner_text()
    page.click('[data-tab="model"]')
    page.fill("#automated-returnRate", "101")
    assert page.locator("#error").is_visible()
    page.fill("#automated-returnRate", "89")
    assert not page.locator("#error").is_visible()
    page.click('[data-tab="pilot"]')
    page.locator('[data-index="0"][data-field="actual"]').fill("9000")
    assert "9,000 DKK" in page.locator("#budgetMetrics").inner_text()
    with page.expect_download() as d:
        page.click("#download")
    assert d.value.suggested_filename == "loopcase-v2-decision-brief.md"
    page.click('[data-tab="procurement"]')
    assert page.locator("#proc-metrics").is_visible()
    # Restore central assumptions for exact expected procurement values.
    page.click("#reset")
    assert "574,378 DKK" in page.locator("#proc-metrics").inner_text()
    assert "5,367.6" in page.locator("#proc-metrics").inner_text()
    assert "A 100%" in page.locator("#proc-recommend").inner_text()
    assert "B: Capacity" in page.locator("#proc-strategies").inner_text()
    assert "634,556 DKK" in page.locator("#proc-market-sensitivity").inner_text()
    assert "339,356 DKK" in page.locator("#proc-market-decision").inner_text()
    assert "does not pass" in page.locator("#proc-recommend").inner_text()
    page.fill("#proc-weights-cost", "20")
    assert page.locator("#proc-error").is_visible()
    assert page.locator("#proc-csv").is_disabled()
    assert not page.locator("#proc-analysis").is_visible()
    page.fill("#proc-weights-cost", "35")
    assert not page.locator("#proc-error").is_visible()
    page.select_option("#proc-concept", "manual")
    assert "Staffed shared return" in page.locator("#proc-spend-caption").inner_text()
    with page.expect_download() as out:
        page.click("#proc-csv")
    assert out.value.suggested_filename == "loopcase-v3.1-procurement.csv"
    with page.expect_download() as out:
        page.click("#proc-brief")
    assert out.value.suggested_filename == "loopcase-v3.1-procurement-brief.md"
    page.fill("#proc-share", "80")
    page.click('[data-tab="model"]')
    with page.expect_download() as out:
        page.click("#saveJson")
    saved = out.value.path()
    assert json.loads(Path(saved).read_text())["procurement"]["primaryShare"] == 80
    page.click("#reset")
    page.set_input_files("#loadJson", saved)
    page.click('[data-tab="procurement"]')
    expect(page.locator("#proc-share")).to_have_value("80")
    assert not errors, errors
    for width in [375, 1440]:
        page.set_viewport_size({"width": width, "height": 1000})
        for tab in ["decision", "market", "model", "business", "procurement", "pilot"]:
            page.click(f'[data-tab="{tab}"]')
            assert page.locator(f"#{tab}").is_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    browser.close()
    print("Real browser smoke check passed")

