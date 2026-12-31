"""Run with Python Playwright and Chromium. Set BASE_URL to test a local build."""
import os
from playwright.sync_api import sync_playwright, expect

url = os.environ.get("BASE_URL", "https://rushi-storefront.vercel.app").rstrip("/") + "/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.set_default_timeout(30000)
    page.route("**/api/orders", lambda route: route.fulfill(json=[]))
    page.goto(url, wait_until="domcontentloaded")
    page.locator(".js-add-to-cart").first.click()
    page.goto(url + "checkout.html")
    field = page.locator(".quantity-label").first
    field.fill("999")
    field.press("Tab")
    page.goto(url)
    expect(page.locator(".js-cart-quantity")).to_have_text("999")
    page.locator(".js-add-to-cart").first.click()
    assert page.inner_text(".js-cart-quantity") == "999"
    expect(page.get_by_role("status")).to_contain_text("999")
    browser.close()
