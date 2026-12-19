# Making the store screenshots

The screenshots are taken from the real extension on a public-domain song (*Amazing Grace*, UG tabs 614298 and
2368385), then laid out at 1280×800 with a headline, yellow labels and arrows.

Needs Node and Playwright's Chromium (`npm i playwright && npx playwright install chromium`, or run from a checkout
that has it). Build the extension first (`npm run ug-theory` in musickit).

1. Take the raw shots (2560×1600, into this folder):
   - `node s1.mjs`: the Theory panel on the chords page (`raw1.png`)
   - `TAB=2368385 SKIP=1 node reader.mjs dark`, then the same with `light`, `liked` and `drums` (`raw-<name>.png`).
     `liked` answers the liked-songs request with a list of traditional songs, so no Ultimate Guitar login is needed.
2. Lay them out: `node compose.mjs ..` writes `1-theory.png` to `5-drums.png` one folder up.

The labels' places and their arrows' targets are in `SHOTS` in `compose.mjs`: `at` is the label's top left on the
1280×800 canvas, `to` is the point in the raw screenshot (CSS px) the arrow ends on.
