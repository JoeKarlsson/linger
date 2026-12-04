// Fonts use font-display: optional, so a font still loading at first paint is dropped for that
// page view. On a slow phone (150 ms, 1.6 Mbps) the 90 KB variable Archivo always missed it,
// and 38 KB of static cuts still landed about 30 ms after first paint. At 30 KB, Archivo drew on
// 14 of 16 slow loads (2026-12-04); keep the preloads at or under that.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";

const root = new URL("../", import.meta.url).pathname;
const budget = 32_000;

for (const page of ["index.html", "poem.html", "about.html", "404.html"]) {
  test(`${page} preloads at most ${budget / 1000} KB of fonts`, () => {
    const html = readFileSync(root + page, "utf8");
    const fonts = [...html.matchAll(/<link rel="preload" href="\/(fonts\/[^"]+)" as="font"/g)].map((m) => m[1]);
    assert.ok(fonts.length > 0, "no font preloads found");
    const bytes = fonts.reduce((sum, f) => sum + statSync(root + f).size, 0);
    assert.ok(bytes <= budget, `${bytes} bytes: ${fonts.join(", ")}`);
  });
}
