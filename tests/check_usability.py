"""Run with Python Playwright and Chromium. Set BASE_URL to test a local build."""
import os
from playwright.sync_api import sync_playwright, expect

url = os.environ.get("BASE_URL", "https://rushi-storefront.vercel.app").rstrip("/") + "/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.set_default_timeout(10000)
    page.goto(url, wait_until="domcontentloaded", timeout=90000)
    page.locator(".search-bar").fill("socks")
    order = page.get_by_label("Sort products")
    assert order.count() == 1
    order.select_option("low")
    prices = [float(x.strip().replace("$", "")) for x in page.locator(".product-container:visible .product-price").all_text_contents()]
    assert prices and prices == sorted(prices)
    page.locator(".search-bar").fill("no-such-product-abcdef")
    assert not page.locator(".product-container:visible").count()
    page.get_by_role("button", name="Clear search").click()
    assert page.locator(".product-container:visible").count() > len(prices)
    browser.close()
