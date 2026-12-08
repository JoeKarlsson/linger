# linger design

How linger looks as built, for agents making visual changes. There is no build: every value below is read from `style.css` unless another file is named. `DECISIONS.md` outranks this file: where they disagree, follow `DECISIONS.md` and fix this one.

## 1. Overview

Black and white only, one raw column of type on a hard grid: huge condensed Archivo for titles, Archivo for the poems, IBM Plex Mono caps for the small instruments at the edges, and 2px rules between sections. Words a reader hasn't earned yet sit under grainy marker bars that boil at about 8 frames a second and wipe off in stop-motion steps; the marker is the identity (`DECISIONS.md`, 2026-11-19).

It is not a soft reading app: no color, no rounded corners, no shadows, no fades on the poem words, no highlighting (the marker covers, it never highlights).

## 2. Colors

| Name | Light | Dark | Role | Source |
| --- | --- | --- | --- | --- |
| `--bg` | `#fff` | `#000` | Page ground; visible words carry it as a background so marker bars stop at their edges | `style.css` `:root` and `prefers-color-scheme: dark` |
| `--fg` | `#000` | `#fff` | Text, rules, marker bars, focus ring, hover inversion | `style.css` |
| `--muted` | `#5c5c5c` | `#a3a3a3` | End-of-poem line, sample readings on About | `style.css` |
| `--grain` | white speckle at about 45% alpha | black speckle | SVG fractal noise worn through the marker | `style.css` |
| favicon and social card | `#fff`, `#000` | same | Two marker bars on white | `favicon.svg`, `og.png` |

The site follows the system color scheme (light by default, dark under `prefers-color-scheme: dark`). Accent rationing: there is no accent. Emphasis is inversion: a hovered or focused row or "next poem" block swaps `--fg` and `--bg`.

## 3. Typography

Fonts are self-hosted woff2 in `fonts/` (SIL OFL, licenses alongside), Latin-1 subsets, all `font-display: optional`, the three used on every page preloaded in each HTML `<head>`. Archivo is cut into three files: 900 at 62% width (condensed), 500 and 400 at normal width. Fallbacks: `"Helvetica Neue", Arial, sans-serif` and `ui-monospace, "SF Mono", Menlo, monospace`.

| Role | Font | Size | Weight | Line height | Where |
| --- | --- | --- | --- | --- | --- |
| Display (home, about) | Archivo condensed 62%, -0.02em | `clamp(6rem, 30vw, 22rem)` | 900 | 0.78 | `.display` |
| Poem title | Archivo condensed 62% | `clamp(3.5rem, 13vw, 11rem)` | 900 | 0.85 | `.title` |
| Index row title, next poem | Archivo condensed 62%, -0.01em | `clamp(2.4rem, 9vw, 6.5rem)` | 900 | 0.9 | `.row-title`, `.next-title` |
| 404 other poems | Archivo condensed 62% | `clamp(2rem, 6vw, 4.5rem)` | 900 | 0.9 | `.others .row-title` |
| Poem lines | Archivo, -0.01em, max 24em | `clamp(1.6rem, 4.4vw, 3.1rem)` | 500 | 1.22 | `.lines .line` |
| 404 stanza | Archivo | `clamp(1.4rem, 3.6vw, 2.6rem)` | 500 | 1.22 | `.waiting .lines` |
| Row first line | Archivo | `clamp(0.95rem, 1.6vw, 1.2rem)` | 500 | 1.35 | `.row-first` |
| Prose (About) | Archivo, max 62ch | 1.15rem | 400 | 1.6 | `.prose` |
| Instruments | IBM Plex Mono caps, 0.08em tracking | 12px | 500 | inherit | `.mono`: bar, footer, numerals, kicker, row meta |
| Lede | IBM Plex Mono caps, max 34ch | 13px | 500 | 1.6 | `.lede` |
| Speed meter | IBM Plex Mono, tabular numbers | 11px | 500 | inherit | `.meter` |
| Whisper | IBM Plex Mono, 0.2em tracking | 14px | 500 | inherit | `.whisper` |

## 4. Layout

- **Column:** full width with side padding only (`.wrap`): `max(16px, safe-area inset)` on phones, 40px from 720px. There is no max width; type scales with `vw` clamps instead.
- **Rules:** `--rule: 2px solid var(--fg)` under the top bar, the hero, each index row and each stanza, and above the footer and "next poem".
- **Index row:** grid `3rem minmax(0, 1fr) auto` (number, title with first line, line count), `padding-block: 1.4rem`. Under 520px it is `2.25rem minmax(0, 1fr)` with the count under the title.
- **Stanza:** at least 92vh tall, content centered, `padding-block: 18vh`, so one stanza fills the screen. From 720px a 6rem numeral column sits beside the lines.
- **About:** grid with a 12rem mono label column from 720px; readings are `6rem minmax(0, 1fr)` rows split by 1px rules.
- **Fixed instruments:** the speed meter bottom right and the "slower." whisper centered at 18vh from the bottom, both on poem pages (`poem.html`).
- **Screen sizes:** see Responsive behavior.

## 5. Responsive behavior

One column at every width; type scales with `vw` clamps between a phone floor and a desktop cap rather than jumping at breakpoints.

- **Breakpoints** (`style.css`):
  - **520px and under** (`:190`): index rows drop to `2.25rem minmax(0, 1fr)` and the line count moves under the title.
  - **720px and up**: side padding goes from `max(16px, safe-area inset)` to 40px (`:80`); stanzas gain the 6rem numeral column beside the lines (`:233`); About gets its 12rem label column (`:348`).
  - **Fluid type**: home word `clamp(6rem, 30vw, 22rem)` (`:110`), poem title `clamp(3.5rem, 13vw, 11rem)` (`:127`), row titles `clamp(2.4rem, 9vw, 6.5rem)` (`:165`), poem lines `clamp(1.6rem, 4.4vw, 3.1rem)` (`:241`).
  - Nothing is hidden or shown by width, and there is no menu: the top bar holds two links at every size.
- **Phone (390 px) and 320 px:** one column, stanza numerals above the lines, safe-area insets on every edge (`viewport-fit=cover` on all four pages). Checked headless (Playwright, 2026-12-08) on home, About, 404 and two poems (`the-lake`, the longest slug `four-hundred-miles`): no sideways scroll at 320, 390, 1440 or 2560 px.
- **Wide (2560 px):** no max width; the type caps (22rem home word, 6.5rem rows) stop growing, poem lines stop at 24em (`:245`) and About prose at 62ch (`:354`), so the right side stays empty paper.
- **Touch:** bar and footer links are 24px tall for a mouse and 44 by 44px under `(pointer: coarse)` (`:309`, `:312`); the 404's keep-reading link is held to 44px (`:199`). Index rows and "next poem" are full-width blocks well over 44px. Inline links in About prose are text height (20px), which WCAG 2.5.8 exempts. Row and "next poem" inversion on hover sits inside `(hover: hover)` (`:153`, `:183`, `:212`), so a tapped row never stays inverted on a phone; keyboard focus inverts them on every device (`tests/touch-hover.test.mjs`). Dwell reveal reads scroll speed, so it works the same with touch scrolling.

## 6. Shapes and depth

- **Corners:** none anywhere.
- **Borders:** 2px `--fg` rules between sections; 1px `--fg` between About readings and around the speed meter.
- **Shadows:** none.
- **Marker bars:** each hidden word's `::before` overhangs it by 0.2em on each side so neighbors join into one stroke, sits from 0.14em below the top with a random vertical offset up to ±0.04em (`--oy`, `marker.js`), and is filled with `--fg` plus the grain.

## 7. Components

### Links and nav

| Variant | Rest | Hover | Pressed | Keyboard focus | Disabled |
| --- | --- | --- | --- | --- | --- |
| Text link (bar, footer, prose) | inherits color, no underline; mono caps in bar and footer | underline, offset 0.2em | not styled | underline plus 2px `--fg` outline, 3px offset | n/a |
| Index row (`.row`) | ruled row, first line under marker | whole row inverts (only under `(hover: hover)`); first-line marker wipes off in 6 steps over 0.6s | not styled | same as hover, no outline | n/a |
| Next poem (`.next`) | ruled block, mono label, condensed title with " →" | whole block inverts (only under `(hover: hover)`) | not styled | same as hover, no outline | n/a |

### Marked words

| State | Look | Source |
| --- | --- | --- |
| Plain word | always visible, `--bg` background | `.w` |
| `^` word, waiting | text transparent under a grainy marker bar | `.w[data-l="1"]` |
| `~` word, waiting | same | `.w[data-l="2"]` |
| Revealed | marker wipes left to right in 6 steps over 0.6s after a random 0 to 1.4s delay, text appears at once | `.line[data-level]` rules, `--d` from `marker.js` |
| Covered again | marker wipes back in 4 steps over 0.3s; text hides after 0.3s | `.w[data-l]` transition |

Poem lines reveal by dwell time (`poem.html`): a line in view gathers time below 60 px/s, `^` words come at 1.2s, `~` words at 3.6s, and scrolling faster than 700 px/s drains it four times as fast. The home lede does the same on timers (1200ms and 3600ms) and covers up again on any scroll (`index.html`).

### Instruments

- **Top bar:** "LINGER" home link left, "ABOUT" right, mono caps, 2px rule below.
- **Kicker:** `01 / 07` above the poem title.
- **Speed meter:** `STILL`, `READING` or `SKIMMING` plus px/s, 1px box, updated every 100ms; `aria-hidden`.
- **Whisper:** "slower." fades in once (0.4s) when scrolling passes 2,100 px/s, out over 1.2s after 2.6s; `aria-hidden`.

There are no buttons or form inputs on the site.

## 8. Motion

- Marker reveal: `clip-path` in `steps(6, end)` over 0.6s, each word delayed by a random `--d` up to 1.4s. Cover: `steps(4, end)` over 0.3s. Stepped on purpose, like stop motion; never a smooth fade.
- Boil: every marker bar on screen shifts by up to 1px in x and y every 125ms (about 8 fps) while the tab is visible (`marker.js`).
- Whisper: opacity 0.4s in, 1.2s out (`ease`).
- Never animates: layout, the rules, titles and the hover inversion (instant).
- Reduced motion: the boil never starts (`marker.js`), and reveal, cover and whisper transitions drop to 0.01s with no delay (`style.css`). Words still reveal by dwell time.

## 9. Do's and don'ts

From `DECISIONS.md`:

- **Do** keep Archivo, hard rules and black and white, with waiting words under grainy marker that boils at about 8 fps and wipes off in steps (2026-11-19, option B).
- **Do** treat the marker as the identity: the home lede redacted down to "Stay a while," and uncovering as you wait, each index row previewing its first line under marker and lifting on hover, marker bars on the social card and favicon (2026-11-19, option D).
- **Don't** turn it into a highlighter notebook or correction tape at night, which drop the brand (2026-11-19, options A and E rejected).
- **Don't** highlight earned words instead of covering the rest (2026-11-19, option C rejected).
- **Do** make the 404 one random poem's first stanza under marker that uncovers while the reader holds still, a link to keep reading, then the other six poems as rows (2026-12-04, option C).
- **Don't** call any poem popular; there are too few visits to rank by (2026-12-04).

From the code:

- No color, no radius, no shadow; emphasis is inversion.
- Mono only for instruments at the edges (marked `design-ok` in `style.css`).
- Keep `font-display: optional` with preloads and the per-weight subsets; `tests/font-budget.test.mjs` and `tests/layout-shift.test.mjs` guard them.
- Build marked lines through `buildMarkedLine` in `marker.js` so every page shares the marker.

## 10. Example prompts

1. "Add a poem to `poems.js` with `^` for pause words and `~` for linger words, then add its `poem.html?p=<slug>` line to `sitemap.xml` and its `.row` to the static list in `404.html`. No style changes."
2. "Add a section to `about.html`: a `.about.wrap` grid with a `.label.mono` caps label in the 12rem column and `.prose` (Archivo 400, 1.15rem, line height 1.6, max 62ch) beside it, separated by the 2px `--fg` rule."
3. "Add a mono instrument to the poem page's top bar: IBM Plex Mono 500, 12px caps, 0.08em tracking, black on white (white on black in dark mode), 24px tall for a mouse and 44px under `(pointer: coarse)`."

## 11. Known gaps

- No pressed (`:active`) style on any link or row.
- The index rows and "next poem" block drop the focus outline and rely on inversion alone; that is visible, but it means focus and hover look the same.
- Words under marker are `color: transparent` but still in the DOM, so screen readers read the whole poem regardless of dwell; whether that is intended is not recorded in `DECISIONS.md`.
- The social card (`og.png`) and the 404's random-poem script are described only by their verdict, not their exact values.
- Mockups for the rebrand live in `.mockups/`; values here come from the shipped CSS, not the mockups.
