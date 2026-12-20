# Making the store screenshots

The screenshots are taken from the real extension on a public-domain song (*Amazing Grace*, UG tabs 614298 and
2368385), then laid out at 1280×800 with a headline, yellow labels and arrows.

Needs Node and Playwright's Chromium (`npm i playwright && npx playwright install chromium`, or run from a checkout
that has it). Build the extension first (`npm run ug-theory` in musickit).

1. Take the raw shots (2560×1600, into this folder), all with `TAB=2368385 SKIP=1`:
   - `BARMIN=1 node reader.mjs theory`: the Theory panel over Reader view, toolbar folded (`raw-theory.png`)
   - `node reader.mjs reader`, `tuner`, `drums` and `themes` (`raw-<name>.png`). `tuner` feeds Chrome a recorded A string
     (`tone-a2.wav`, made by hand: 110 Hz +3 cents with a few harmonics) so the meter shows a reading.
   - `THEME=<id> node reader.mjs plain`, then rename to `raw-theme-<id>.png`, for `funk`, `jazz` and `sandstorm`.
   - `node s1.mjs` still takes the Theory panel on the plain chords page (`raw1.png`), not used now: the pictures show the overlay only.
2. Lay them out: `node compose.mjs ..` writes `1-theory.png` to `5-themes.png` one folder up (`node compose.mjs <dir> <name>` for one).

The labels' places and their arrows' targets are in `SHOTS` in `compose.mjs`: `at` is the label's top left (or its top, with `ra` its
right edge) on the 1280×800 canvas, `to` is the point in the raw screenshot (CSS px) the arrow points at; the arrow stops short of it.
`spot` keeps one box bright and dims the rest. Keep one fact per label and no fact twice across the five.
