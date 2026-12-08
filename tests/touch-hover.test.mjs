// An index row inverts on hover only where a pointer can hover: on a phone the tapped row
// would otherwise keep :hover and stay inverted. Keyboard focus inverts it everywhere.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const root = new URL("../", import.meta.url).pathname;
const types = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", woff2: "font/woff2" };
const inverted = "rgb(0, 0, 0)";

for (const phone of [false, true]) {
  test(`index row inversion on ${phone ? "a phone" : "a desktop"}`, async () => {
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ viewport: { width: phone ? 390 : 1440, height: 844 }, isMobile: phone, hasTouch: phone, colorScheme: "light" });
      await page.route("https://linger.joekarlsson.com/**", async (route) => {
        const url = new URL(route.request().url()).pathname;
        const file = root + (url === "/" ? "index.html" : url.slice(1));
        await route.fulfill({ body: readFileSync(file), contentType: types[file.split(".").pop()] });
      });
      await page.route(/^https:\/\/(?!linger\.joekarlsson\.com)/, (route) => route.abort());
      await page.goto("https://linger.joekarlsson.com/");
      const background = () => page.evaluate(() => getComputedStyle(document.querySelector(".row")).backgroundColor);

      await page.hover(".row");
      assert.equal(await background() === inverted, !phone, "hover inverts on desktop only");

      await page.mouse.move(0, 0);
      await page.focus(".row");
      await page.keyboard.press("Shift+Tab");
      await page.keyboard.press("Tab");
      assert.equal(await background(), inverted, "keyboard focus inverts");
    } finally {
      await browser.close();
    }
  });
}
