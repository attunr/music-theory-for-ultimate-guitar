import { chromium } from "playwright";
const ext = new URL("../../../extension", import.meta.url).pathname;
export const dir = import.meta.dirname;
export async function open(id, prefs = {}) {
  const ctx = await chromium.launchPersistentContext(dir + "/profile", {
    headless: true, channel: "chromium", viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, colorScheme: "dark",
    args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`],
  });
  const p = await ctx.newPage();
  await p.addInitScript((prefs) => localStorage.setItem("mk-overlay", JSON.stringify({ ...JSON.parse(localStorage.getItem("mk-overlay") || "{}"), ...prefs })), prefs);
  await p.goto(`https://tabs.ultimate-guitar.com/tab/misc-praise-songs/amazing-grace-chords-${id}`, { waitUntil: "domcontentloaded", timeout: 45000 });
  await p.waitForTimeout(4500);
  // The seasonal sale banner and cookie/tooltips aren't part of what the extension shows.
  await p.addStyleTag({ content: `[class*="banner" i][class*="sale" i], .js-global-banner { display:none !important }` });
  return { ctx, p, sr: (fn, arg) => p.evaluate(([f, a]) => new Function("sr", "a", f)(document.querySelector("#mk-overlay").shadowRoot, a), [fn.toString().replace(/^[^{]*{|}$/g, ""), arg]) };
}
