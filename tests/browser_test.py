"""Optional actual-browser smoke test; requires installed Playwright Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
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
    assert not errors, errors
    for width in [375, 1440]:
        page.set_viewport_size({"width": width, "height": 1000})
        for tab in ["decision", "market", "model", "business", "pilot"]:
            page.click(f'[data-tab="{tab}"]')
            assert page.locator(f"#{tab}").is_visible()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    browser.close()
    print("Real browser smoke check passed")
