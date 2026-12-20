import { chromium } from "playwright";
const ext = new URL("../../../extension", import.meta.url).pathname;
const dir = import.meta.dirname;
const which = process.argv[2];
const ctx = await chromium.launchPersistentContext(dir + "/prof/" + which + Date.now(), {
  headless: true, channel: "chromium", viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2,
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`,
    // the tuner hears a recorded A string, a few cents sharp
    "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", `--use-file-for-fake-audio-capture=${dir}/tone-a2.wav`],
});
const p = await ctx.newPage();
const liked = ["The Water Is Wide|Traditional", "House of the Rising Sun|Traditional", "Scarborough Fair|Traditional", "Down to the River to Pray|Traditional",
  "Danny Boy|Frederic Weatherly", "Will the Circle Be Unbroken|Ada R. Habershon", "The Parting Glass|Traditional", "Shenandoah|Traditional",
  "Greensleeves|Traditional", "Wild Mountain Thyme|Traditional", "Amazing Grace|John Newton", "Auld Lang Syne|Robert Burns"]
  .map((s, i) => { const [song, artist] = s.split("|"); return { id: 900 + i, song, artist, type: i % 3 ? "Chords" : "Tab", version: 1, url: "https://tabs.ultimate-guitar.com/tab/x-" + i }; });
await p.addInitScript(([prefs, liked]) => {
  localStorage.setItem("mk-overlay", JSON.stringify(prefs));
  addEventListener("message", (e) => { if (e.data?.mk === "mk-liked") postMessage({ mk: "mk-liked-reply", id: e.data.id, ok: true, value: { items: liked, at: Date.now() } }, location.origin); });
}, [{ theme: process.env.THEME || (which === "light" ? "light" : which === "themes" ? "metal" : "dark"), bar: "left", barMin: !!process.env.BARMIN, liked: false, size: 22 }, liked]);
const id = which === "wrong" ? 66733 : Number(process.env.TAB || 614298);
await p.goto(`https://tabs.ultimate-guitar.com/tab/misc-praise-songs/amazing-grace-chords-${id}`, { waitUntil: "domcontentloaded", timeout: 45000 });
await p.waitForTimeout(4500);
await p.keyboard.press("r");
await p.waitForTimeout(1200);
// Start the view at the first section with words, so the screen shows lyrics and chords, not an intro tab.
if (process.env.SKIP) await p.evaluate(() => { const sr = document.querySelector("#mk-overlay").shadowRoot; const r = sr.getElementById("reader");
  const sec = [...sr.querySelectorAll("#sheet .sec, #sheet h3, #sheet [class*=sec]")][0]; if (sec) r.scrollTop = sec.getBoundingClientRect().top + r.scrollTop - 24; });
const S = "#mk-overlay ";
if (which === "light" || which === "reader") {
  // two line notes and a song note
  for (const [word, text] of [["wretch", "Let the D ring before the next line"], ["blind,", "Slow down here, last line of the verse"]]) {
    await p.locator(S + "#pickBtn").click();
    await p.locator(S + "#sheet").getByText(word, { exact: false }).first().click();
    await p.keyboard.type(text);
    await p.keyboard.press("Enter");
    await p.waitForTimeout(400);
  }
  await p.locator(S + "#snoteBtn").click();
  await p.locator(S + "#snoteText").fill("Fingerpick the verses, strum the last one. Capo 2 to sing it higher.");
  await p.locator(S + "#snoteText").blur();
  await p.waitForTimeout(600);
}
if (which === "liked") {
  await p.keyboard.press("l");
  await p.waitForTimeout(800);
  await p.keyboard.type("the");
  await p.waitForTimeout(500);
}
if (which === "dark" || which === "reader") {
  // a chord card: point at a chord
  const c = p.locator(S + "#sheet .c").filter({ hasText: /^A7?$/ }).first();
  await c.hover();
  await p.waitForTimeout(900);
}
if (which === "tuner") {
  // opening the tuner starts listening
  await ctx.grantPermissions(["microphone"], { origin: "https://tabs.ultimate-guitar.com" });
  await p.locator(S + "#tune").click();
  await p.waitForTimeout(3000);
  console.log(await p.evaluate(() => { const sr = document.querySelector("#mk-overlay").shadowRoot; return [sr.getElementById("tGo").textContent, sr.querySelector("#tpop .terr")?.textContent, sr.querySelector("#tpop .tnote")?.textContent]; }));
}
if (which === "theory") {
  // the Theory panel over Reader view
  await p.evaluate(() => document.querySelector("#mk-overlay").shadowRoot.getElementById("pill").click());
  await p.waitForTimeout(800);
}
if (which === "drums") {
  await p.locator(S + "#metroCfg").click();
  await p.locator(S + "[data-sound=drums]").click();
  await p.waitForTimeout(600);
}
if (which === "themes") {
  // the More themes menu open beside the Theme buttons
  await p.locator(S + "#themeMore").click();
  await p.waitForTimeout(500);
}
await p.screenshot({ path: `${dir}/raw-${which}.png` });
console.log(which, "ok");
await ctx.close();
