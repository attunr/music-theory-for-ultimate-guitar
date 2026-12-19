import { chromium } from "playwright";
import fs from "node:fs";
const dir = import.meta.dirname, out = new URL(process.argv[2] || "..", import.meta.url).pathname.replace(/\/$/, "");
// The screenshot (1280×800 CSS px) sits at X0,Y0 scaled by K; `to` points are in screenshot CSS px, labels in canvas px.
const X0 = 90, Y0 = 100;
// crop: the part of the screenshot shown, in its CSS px, 1100:688 wide to tall
const c = ([x, y], cr = [0, 0, 1280, 800]) => { const K = 1100 / cr[2]; return [X0 + (x - cr[0]) * K, Y0 + (y - cr[1]) * K]; };
const SHOTS = [
  { file: "1-theory", img: "raw1.png", crop: [250, 110, 1020, 638], title: "The key and every chord's <em>number</em>, on the chords page", labels: [
    { at: [490, 150], w: 236, text: "Each chord's number in the key, right above it", to: [505, 146], side: "left", bend: -50 },
    { at: [490, 318], w: 236, text: "A note outside the key shows in red, with what it changes", to: [980, 345], side: "right" },
    { at: [490, 560], w: 236, text: "The scales that fit, so you know what to solo with", to: [918, 594], side: "right" } ] },
  { file: "2-reader", img: "raw-dark.png", title: "A clean, <em>high-contrast</em> Reader view", labels: [
    { at: [985, 140], w: 270, text: "Numbers above the chords: red when a chord has a note outside the key", to: [654, 141], bend: -50 },
    { at: [985, 330], w: 270, text: "Point at a chord to see its shape and its notes, and hear it", to: [996, 330] } ] },
  { file: "3-notes", img: "raw-light.png", title: "Your <em>notes</em> on any line and on the whole song", labels: [
    { at: [985, 185], w: 260, text: "A note for the whole song", to: [1150, 84], side: "top" },
    { at: [880, 372], w: 250, text: "A note under any line: click a word to add one", to: [650, 310] },
    { at: [104, 600], w: 240, text: "Light, dark or automatic theme, with the toolbar on the left, right or top", to: [242, 124], side: "top", bend: 110 } ] },
  { file: "4-liked", img: "raw-liked.png", title: "<em>Search</em> your liked songs from the keyboard", labels: [
    { at: [985, 180], w: 260, text: "Press L, type a few letters, press Enter", to: [950, 125] },
    { at: [985, 300], w: 260, text: "Your liked songs from Ultimate Guitar, newest first or A–Z", to: [950, 330] } ] },
  { file: "5-drums", img: "raw-drums.png", title: "A metronome, or a <em>drum groove</em> you can change", labels: [
    { at: [985, 380], w: 260, text: "Swing, from straight to a triplet feel", to: [725, 457] },
    { at: [985, 520], w: 260, text: "Pick a groove, or click the steps to make your own", to: [727, 560] },
    { at: [100, 620], w: 160, text: "Tempo: + and −, or double-click it to type", to: [160, 466], side: "top" } ] },
];
const css = `*{box-sizing:border-box;margin:0}body{width:1280px;height:800px;overflow:hidden;position:relative;font-family:"Inter",system-ui,-apple-system,sans-serif;
  background:radial-gradient(1200px 600px at 20% -10%,#312e81 0%,transparent 60%),radial-gradient(900px 500px at 110% 110%,#0e7490 0%,transparent 55%),#0b1020}
h1{position:absolute;left:${X0}px;top:30px;font:700 34px/1.1 system-ui,sans-serif;color:#fff;letter-spacing:-.02em}h1 em{font-style:normal;color:#facc15}
.brand{position:absolute;right:${X0}px;top:40px;font:600 18px system-ui,sans-serif;color:#cbd5e1;display:flex;gap:6px;align-items:center}.brand i{display:flex;gap:3px}.brand b{width:6px;height:6px;border-radius:50%}
.shot{position:absolute;left:${X0}px;top:${Y0}px;width:1100px;height:688px;border-radius:14px;box-shadow:0 30px 80px -20px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.08);overflow:hidden}
.shot img{width:100%;height:100%;display:block}
svg{position:absolute;inset:0;overflow:visible}
.lab{position:absolute;background:#facc15;color:#1c1300;font:650 17px/1.3 system-ui,sans-serif;padding:10px 14px;border-radius:12px;box-shadow:0 10px 28px -6px rgba(0,0,0,.6),0 0 0 2px #1c1300}`;
const dots = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#6366f1", "#a855f7"].map((x) => `<b style="background:${x}"></b>`).join("");
const b = await chromium.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
for (const s of SHOTS) {
  const img = "data:image/png;base64," + fs.readFileSync(`${dir}/${s.img}`).toString("base64");
  const labs = s.labels.map((l, i) => `<div class="lab" id="l${i}" style="left:${l.at[0]}px;top:${l.at[1]}px;width:${l.w}px">${l.text}</div>`).join("");
  await p.setContent(`<style>${css}</style><h1>${s.title}</h1><div class="brand">attunr<i>${dots}</i></div><div class="shot"><img src="${img}" style="${s.crop ? `width:${1280 * 1100 / s.crop[2]}px;height:auto;margin:${-s.crop[1] * 1100 / s.crop[2]}px 0 0 ${-s.crop[0] * 1100 / s.crop[2]}px` : ""}"></div>${labs}<svg id="svg" width="1280" height="800"></svg>`);
  // Arrows: from the label's edge facing the target, a gentle curve, a head at the end. Dark under-stroke for contrast.
  await p.evaluate(([labels, pts]) => {
    const svg = document.getElementById("svg");
    let d = `<defs><marker id="h" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#facc15" stroke="#1c1300" stroke-width="1"/></marker></defs>`;
    labels.forEach((l, i) => {
      const r = document.getElementById("l" + i).getBoundingClientRect();
      const [tx, ty] = pts[i];
      const side = l.side || (tx < r.left ? "left" : tx > r.right ? "right" : ty < r.top ? "top" : "bottom");
      const [sx, sy] = side === "left" ? [r.left - 4, r.top + r.height / 2] : side === "right" ? [r.right + 4, r.top + r.height / 2]
        : side === "top" ? [r.left + r.width / 2, r.top - 4] : [r.left + r.width / 2, r.bottom + 4];
      const bend = l.bend ?? 40;
      const mx = (sx + tx) / 2, my = (sy + ty) / 2, len = Math.hypot(tx - sx, ty - sy) || 1;
      const cx = mx + (-(ty - sy) / len) * bend, cy = my + ((tx - sx) / len) * bend;
      const path = `M${sx},${sy} Q${cx},${cy} ${tx},${ty}`;
      d += `<path d="${path}" fill="none" stroke="#1c1300" stroke-width="7" stroke-linecap="round" opacity=".85"/>
        <path d="${path}" fill="none" stroke="#facc15" stroke-width="3.5" stroke-linecap="round" marker-end="url(#h)"/>`;
    });
    svg.innerHTML = d;
  }, [s.labels, s.labels.map((l) => c(l.to, s.crop))]);
  await p.waitForTimeout(100);
  await p.screenshot({ path: `${out}/${s.file}.png` });
  console.log("wrote", s.file);
}
await b.close();
