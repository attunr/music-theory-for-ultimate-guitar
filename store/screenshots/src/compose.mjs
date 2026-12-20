import { chromium } from "playwright";
import fs from "node:fs";
// node compose.mjs [outDir] [only]: lays the raw shots out at 1280×800. `only` makes just the shots whose file name contains it.
const dir = import.meta.dirname, out = new URL(process.argv[2] || "..", import.meta.url).pathname.replace(/\/$/, "");
const only = process.argv[3];
// The screenshot (1280×800 CSS px) sits in the frame at X0,Y0, W×H; `to` points and `spot` boxes are in screenshot CSS px,
// labels in canvas px. A label's `at` is its top left, or with `ra` its top and its right edge.
const X0 = 90, Y0 = 104, W = 1100, H = 680;
// crop: the part of the screenshot shown, [x, y, w] in its CSS px; its height follows the frame's W:H.
const c = ([x, y], cr) => { const K = W / cr[2]; return [X0 + (x - cr[0]) * K, Y0 + (y - cr[1]) * K]; };
// One fact per callout and no fact twice across the set: the headline says why, the callouts say what to press or look at.
// An arrow ends GAP px short of its `to`, so it points at the thing without covering it.
const GAP = 9;
// spot: [x, y, w, h] of the screenshot kept bright; the rest is dimmed, so the feature stands out and labels can sit on the dimmed part.
const SHOTS = [
  { file: "1-theory", img: "raw-theory.png", crop: [180, 44, 1100], title: "See the key, and <em>why</em> each chord works", labels: [
    { at: [600, 108], text: "I, IV, V above every chord", to: [606, 58], side: "left", bend: 0 },
    { at: [252], ra: 770, text: "The key, from the chords", to: [897, 205], side: "right", bend: 0 },
    { at: [411], ra: 770, text: "Red: a note outside the key", to: [993, 363], side: "right", bend: 0 },
    { at: [648], ra: 770, text: "Scales to solo over", to: [899, 608], side: "right", bend: 0 } ] },
  { file: "2-reader", img: "raw-reader.png", title: "Just the song, <em>big and clear</em>", labels: [
    { at: [1000, 318], text: "Point at a chord: its shape, its notes, its sound", to: [996, 296], side: "left", bend: 0 },
    { at: [975, 530], text: "A note on any line, or on the whole song", to: [680, 517], side: "left", bend: 0 },
    { at: [975, 640], text: "Space starts autoscroll", to: [842, 722], side: "left", bend: -30 },
    { at: [110, 650], text: "L opens your liked songs", to: [14, 154], side: "left", bend: -80 } ] },
  { file: "3-tuner", img: "raw-tuner.png", crop: [0, 140, 900], spot: [140, 257, 302, 354], title: "Tune up <em>without leaving</em> the song", labels: [
    { at: [700, 515], text: "How sharp or flat, to the cent", to: [380, 496], side: "left", bend: 0 },
    { at: [700, 580], text: "Click a string to hear it", to: [424, 533], side: "left", bend: 20 },
    { at: [700, 645], text: "Listens only while it's open. Nothing is recorded", to: [374, 577], side: "left", bend: 0 } ] },
  { file: "4-drums", img: "raw-drums.png", crop: [60, 180, 1000], spot: [202, 309, 543, 403], title: "Play along to a <em>drummer</em>, not a click", labels: [
    { at: [880, 312], text: "8 grooves, from Pop to Bossa nova", to: [730, 386], side: "left", bend: 0 },
    { at: [880, 412], text: "Swing, from straight to a triplet feel", to: [727, 457], side: "left", bend: 0 },
    { at: [880, 545], text: "Click the steps to make your own beat", to: [729, 581], side: "left", bend: 0 } ] },
  // Four themes one above the other: the same page in each, cut into bands. Metal's band has the menu open.
  { file: "5-themes", bands: [["raw-themes.png", 0, 300, "Metal"], ["raw-theme-funk.png", 300, 468, "Funk"], ["raw-theme-jazz.png", 468, 632, "Jazz"],
    ["raw-theme-sandstorm.png", 632, 800, "Sandstorm"]], title: "Make it look like <em>your music</em>", labels: [] },
];
const css = `*{box-sizing:border-box;margin:0}
body{width:1280px;height:800px;overflow:hidden;position:relative;font-family:system-ui,-apple-system,sans-serif;
  background:radial-gradient(900px 480px at 88% -12%,oklch(68.5% 0.169 237 / .32),transparent 70%),
    radial-gradient(800px 460px at -8% 112%,oklch(60.6% 0.25 292.7 / .22),transparent 70%),oklch(12.9% 0.042 264.695)}
h1{position:absolute;left:${X0}px;top:30px;font:800 40px/1.1 system-ui,sans-serif;color:#fff;letter-spacing:-.028em}
h1 em{font-style:normal;color:#facc15}
.brand{position:absolute;right:${X0}px;top:44px;font:650 18px system-ui,sans-serif;color:oklch(86.9% 0.022 252.894);display:flex;gap:7px;align-items:center}
.brand i{display:flex;gap:3px}.brand b{width:6px;height:6px;border-radius:50%}
.shot{position:absolute;left:${X0}px;top:${Y0}px;width:${W}px;height:${H}px;border-radius:16px;overflow:hidden;
  box-shadow:0 40px 90px -30px rgb(0 0 0 / .85),0 0 0 1px rgb(255 255 255 / .1)}
.shot img{display:block}
.band{position:absolute;left:0;right:0;overflow:hidden}.band img{position:absolute;left:0}
.band+.band{box-shadow:0 -1px 0 rgb(255 255 255 / .3)}
.chip{position:absolute;top:14px;right:70px;padding:6px 12px;border-radius:999px;background:rgb(0 0 0 / .72);color:#fff;
  font:650 15px/1 system-ui,sans-serif;box-shadow:0 0 0 1px rgb(255 255 255 / .2)}
.spot{position:absolute;border-radius:14px;box-shadow:0 0 0 2000px rgb(2 6 23 / .62),0 0 0 2px rgb(250 204 21 / .0)}
svg{position:absolute;inset:0;overflow:visible}
.lab{position:absolute;max-width:270px;background:#facc15;color:#1a1400;font:650 16px/1.3 system-ui,sans-serif;letter-spacing:-.005em;padding:9px 13px;border-radius:10px;
  box-shadow:0 12px 28px -8px rgb(0 0 0 / .7),0 0 0 1.5px #1a1400}`;
const dots = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#6366f1", "#a855f7"].map((x) => `<b style="background:${x}"></b>`).join("");
const data = (f) => "data:image/png;base64," + fs.readFileSync(`${dir}/${f}`).toString("base64");
const b = await chromium.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
for (const s of SHOTS.filter((s) => !only || s.file.includes(only))) {
  const cr = s.crop || [0, 0, 1280], K = W / cr[2];
  const imgCss = `width:${1280 * K}px;margin:${-cr[1] * K}px 0 0 ${-cr[0] * K}px`;
  const inner = s.bands
    ? s.bands.map(([f, y0, y1, name]) => `<div class="band" style="top:${y0 * K}px;height:${(y1 - y0) * K}px"><img src="${data(f)}" style="width:${1280 * K}px;top:${-y0 * K}px"><span class="chip">${name}</span></div>`).join("")
    : `<img src="${data(s.img)}" style="${imgCss}">`;
  const spot = s.spot ? `<div class="spot" style="left:${(s.spot[0] - cr[0]) * K}px;top:${(s.spot[1] - cr[1]) * K}px;width:${s.spot[2] * K}px;height:${s.spot[3] * K}px"></div>` : "";
  const labs = s.labels.map((l, i) => `<div class="lab" id="l${i}" style="top:${l.at[l.ra ? 0 : 1]}px;${l.ra ? `right:${1280 - l.ra}px` : `left:${l.at[0]}px`}">${l.text}</div>`).join("");
  await p.setContent(`<style>${css}</style><h1>${s.title}</h1><div class="brand">attunr<i>${dots}</i></div>
    <div class="shot">${inner}${spot}</div>${labs}<svg id="svg" width="1280" height="800"></svg>`);
  // Arrows: from the label's edge facing the target, a gentle curve, cut GAP px before the target, a head at the end; a dark under-stroke for contrast.
  await p.evaluate(([labels, pts, GAP]) => {
    const svg = document.getElementById("svg");
    let d = `<defs><marker id="h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#facc15" stroke="#1a1400" stroke-width="1.2"/></marker></defs>`;
    labels.forEach((l, i) => {
      if (!pts[i]) return;
      const r = document.getElementById("l" + i).getBoundingClientRect();
      const [tx, ty] = pts[i];
      const side = l.side || (tx < r.left ? "left" : tx > r.right ? "right" : ty < r.top ? "top" : "bottom");
      const [sx, sy] = side === "left" ? [r.left - 5, r.top + r.height / 2] : side === "right" ? [r.right + 5, r.top + r.height / 2]
        : side === "top" ? [r.left + r.width / 2, r.top - 5] : [r.left + r.width / 2, r.bottom + 5];
      const bend = l.bend ?? 40;
      const mx = (sx + tx) / 2, my = (sy + ty) / 2, len = Math.hypot(tx - sx, ty - sy) || 1;
      const cx = mx + (-(ty - sy) / len) * bend, cy = my + ((tx - sx) / len) * bend;
      // Cut the curve where it comes within GAP (+ the head's length) of the target: de Casteljau split at t.
      const at = (t) => [(1 - t) ** 2 * sx + 2 * (1 - t) * t * cx + t * t * tx, (1 - t) ** 2 * sy + 2 * (1 - t) * t * cy + t * t * ty];
      let t = 1;
      while (t > 0.05 && Math.hypot(at(t)[0] - tx, at(t)[1] - ty) < GAP + 6) t -= 0.002;
      const [ex, ey] = at(t), qx = sx + (cx - sx) * t, qy = sy + (cy - sy) * t;
      const path = `M${sx},${sy} Q${qx},${qy} ${ex},${ey}`;
      d += `<path d="${path}" fill="none" stroke="#1a1400" stroke-width="6.5" stroke-linecap="round" opacity=".8"/>
        <path d="${path}" fill="none" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" marker-end="url(#h)"/>`;
    });
    svg.innerHTML = d;
  }, [s.labels, s.labels.map((l) => l.to && c(l.to, cr)), GAP]);
  await p.waitForTimeout(100);
  await p.screenshot({ path: `${out}/${s.file}.png` });
  console.log("wrote", s.file);
}
await b.close();
