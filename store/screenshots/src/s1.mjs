import { open, dir } from "./lib.mjs";
const { ctx, p } = await open(614298, { theme: "dark", open: false });
await p.evaluate(() => {
  const kill = (el) => { let b = el; while (b && b.getBoundingClientRect().height < 40) b = b.parentElement; if (b) b.style.display = "none"; };
  for (const el of document.querySelectorAll("*")) if (el.children.length === 0 && /Christmas Sale|Official version created|Welcome Offer/.test(el.textContent)) kill(el);
  for (const f of document.querySelectorAll("img, picture, video, iframe, ins, [id*='google_ads'], [class*='ad-' i], [data-ad]")) f.style.visibility = "hidden";
});
await p.mouse.wheel(0, 560);
await p.waitForTimeout(600);
const st = await p.evaluate(() => { const sr = document.querySelector("#mk-overlay").shadowRoot; sr.getElementById("pill").click(); return new Promise((ok) => setTimeout(() => { const el = sr.getElementById("panel"); const r = el.getBoundingClientRect(); ok({ hidden: el.hidden, r: [r.left, r.top, r.width, r.height] }); }, 700)); });
console.log(JSON.stringify(st));
await p.screenshot({ path: dir + "/raw1.png" });
await ctx.close();
