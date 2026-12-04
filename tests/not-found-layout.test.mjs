// The 404 swaps its no-JS list (all seven) for a waiting poem and the other six. If that
// happens after the first paint, the list drops down the page. Serves this checkout as the
// live site, with a network delay on scripts, and sums the layout shifts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { chromium } from "playwright";

const root = new URL("../", import.meta.url).pathname;
const types = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml" };

for (const width of [1440, 390]) {
  test(`the 404 doesn't shift as it loads at ${width}px`, async () => {
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.route("https://linger.joekarlsson.com/**", async (route) => {
        const path = new URL(route.request().url()).pathname;
        const file = root + path.slice(1);
        if (!existsSync(file) || path === "/") {
          await route.fulfill({ status: 404, body: readFileSync(root + "404.html"), contentType: "text/html" });
          return;
        }
        if (file.endsWith(".js")) await new Promise((r) => setTimeout(r, 300));
        await route.fulfill({ body: readFileSync(file), contentType: types[file.split(".").pop()] });
      });
      await page.route(/fonts\.(googleapis|gstatic)\.com|\/api\/event/, (route) => route.abort());
      await page.goto("https://linger.joekarlsson.com/no-such-poem");
      await page.waitForTimeout(1000);
      const shift = await page.evaluate(() => new Promise((resolve) => {
        new PerformanceObserver((list) => resolve(
          list.getEntries().filter((e) => !e.hadRecentInput).reduce((sum, e) => sum + e.value, 0),
        )).observe({ type: "layout-shift", buffered: true });
        setTimeout(() => resolve(0), 500);
      }));
      assert.ok(shift < 0.05, `layout shift ${shift.toFixed(3)}`);
    } finally {
      await browser.close();
    }
  });
}
