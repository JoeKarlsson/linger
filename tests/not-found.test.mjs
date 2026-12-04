// The 404 page lists every poem in its HTML, so the list shows without JavaScript.
// That list is written by hand; this checks it still matches poems.js.
// Run: node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const context = {};
runInNewContext(`${read("poems.js")}; this.POEMS = POEMS;`, context);
const { POEMS } = context;
const notFound = read("404.html");

test("the 404 lists every poem in reading order, with absolute links", () => {
  const rows = [...notFound.matchAll(
    /<a class="row wrap" href="([^"]+)">\s*<span class="mono">(\d\d)<\/span>\s*<span><span class="row-title">([^<]+)<\/span><\/span>\s*<span class="mono row-meta">(\d+) LINES<\/span>/g,
  )].map(([, href, number, title, lines]) => ({ href, number, title, lines: Number(lines) }));

  assert.deepEqual(rows, [...POEMS].map((poem, i) => ({
    href: `https://linger.joekarlsson.com/poem.html?p=${poem.slug}`,
    number: String(i + 1).padStart(2, "0"),
    title: poem.title,
    lines: poem.stanzas.flat().length,
  })));
});
