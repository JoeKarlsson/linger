// Pages must not shift as they load: the home page builds its list from poems.js, the 404
// swaps its no-JS list for a waiting poem, and a web font arriving after the first paint
// reflows every line. Serves this checkout as the
// live site on a first visit, with a network delay on scripts and fonts, and sums the
// layout shifts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { chromium } from "playwright";

const root = new URL("../", import.meta.url).pathname;
const types = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", woff2: "font/woff2" };
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const slow = /\.(js|woff2)$/;

for (const [name, path] of [["home page", "/"], ["404", "/no-such-poem"]]) {
  for (const width of [1440, 390]) {
    test(`the ${name} doesn't shift as it loads at ${width}px`, async () => {
      const browser = await chromium.launch();
      try {
        const page = await browser.newPage({ viewport: { width, height: 900 } });
        await page.route("https://linger.joekarlsson.com/**", async (route) => {
          const url = new URL(route.request().url()).pathname;
          const file = root + (url === "/" ? "index.html" : url.slice(1));
          if (!existsSync(file)) {
            await route.fulfill({ status: 404, body: readFileSync(root + "404.html"), contentType: "text/html" });
            return;
          }
          if (slow.test(file)) await delay(300);
          await route.fulfill({ body: readFileSync(file), contentType: types[file.split(".").pop()] });
        });
        // Anything the pages still load from elsewhere (fonts) gets the same delay
        await page.route(/^https:\/\/(?!linger\.joekarlsson\.com)/, async (route) => {
          if (/\/api\/event/.test(route.request().url())) return route.abort();
          await delay(300);
          await route.continue();
        });
        await page.goto(`https://linger.joekarlsson.com${path}`);
        await page.waitForTimeout(1500);
        const shift = await page.evaluate(() => new Promise((resolve) => {
          new PerformanceObserver((list) => resolve(
            list.getEntries().filter((e) => !e.hadRecentInput).reduce((sum, e) => sum + e.value, 0),
          )).observe({ type: "layout-shift", buffered: true });
          setTimeout(() => resolve(0), 500);
        }));
        assert.ok(shift < 0.02, `layout shift ${shift.toFixed(3)}`);
      } finally {
        await browser.close();
      }
    });
  }
}
