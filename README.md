# linger

![The linger poem "the lake" scrolling slowly: each line starts as a few scattered words, and the missing words fade in while the page holds still](.github/readme/2026-11-recording.gif)

Almost everything on the web wants to move you along. linger is seven poems that
only finish if you slow down. Each line starts as a few words between strips of
marker, and the rest fills in while you hold still. Paper has no idea how fast
you're reading, and a web page does, so I made speed the thing that decides
which words you get.

[Read them at linger.joekarlsson.com](https://linger.joekarlsson.com/) ·
[Read the full statement](https://www.joekarlsson.com/work/linger/)

## Quick start

```bash
git clone https://github.com/JoeKarlsson/linger.git
cd linger
python3 -m http.server 8000   # then open http://localhost:8000
```

## Writing a poem

Poems live in [`poems.js`](poems.js). A plain word is always there. A word
marked `^` comes when you pause, and a word marked `~` comes only if you stay.

```js
"~the call ^came ~at five-forty: no school.",
```

A new poem also needs its `poem.html?p=<slug>` line in `sitemap.xml` and its row in
`404.html`, which lists every poem so the list shows without JavaScript.

## Development

There is no build. `npm install && npm test` checks that the 404's poem list matches
`poems.js` and that the home page and 404 don't shift as they load, at desktop and phone width (Playwright, Chromium). CI runs the same tests on every push and pull request. GitHub Pages serves `main` at the custom domain in `CNAME`, so a
push to `main` is a deploy.

## License

Poems [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).
Code MIT. See [LICENSE](LICENSE).
Fonts [Archivo](https://github.com/Omnibus-Type/Archivo) and [IBM Plex Mono](https://github.com/IBM/plex), self-hosted in `fonts/` under the SIL Open Font License 1.1 (license files alongside).
