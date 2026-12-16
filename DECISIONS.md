# Decisions

Design verdicts Joe gave, newest first. Read before changing the look.

## 2026-12-16: the poems stay out of AI training

robots.txt keeps the AI training crawlers (GPTBot, ClaudeBot, Google-Extended,
Applebot-Extended, Amazonbot, meta-externalagent, Bytespider, CCBot) off the whole site, and
the pages carry `noai, noimageai` and a TDMRep reservation (meta and `/.well-known/tdmrep.json`).
Search crawlers still index the poems. Joe said yes to giving the poems the same opt-out as his
reviews on joekarlsson.com.

## 2026-12-04: the 404 page, C

The 404 shows one poem picked at random on each visit: its first stanza sits under marker
and uncovers while the reader holds still, with a link to keep reading, then the other six
poems as the home page's rows. Picked over A (the first three poems in reading order) and
B (all seven listed). No poem is called popular: linger has too few visits to rank by.

## 2026-11-19: marker rebrand, B + D

Five options built on Lera Lesyk's Stop-Motion Highlighter (brik.space): A highlighter
notebook, B blackout in the current brand, C highlight-as-earned, D identity as a
blackout poem, E correction tape at night. Joe picked **B and D**.

- B: keep Archivo, hard rules, black and white. Words that wait sit under grainy marker
  (black in light mode, white in dark) that boils at about 8 fps and wipes off in steps.
- D: the marker is the identity. The home lede is redacted down to "Stay a while," and
  uncovers as you wait; each poem row previews its first line under marker and lifts on
  hover; social card and favicon are marker bars.
- Rejected: A and E (they drop the brand), C (highlighting instead of covering).
