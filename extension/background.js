// attunr: the list of your liked songs on Ultimate Guitar, for Reader view's Liked songs menu.
// A tab page can't load another UG page itself, so store.js asks here. This loads one page, your own My tabs
// (www.ultimate-guitar.com/user/mytabs), as your browser would when you open it, and reads the list UG puts in it:
// all your liked songs at once, with no paging. It keeps the list for 10 minutes so moving between songs doesn't load
// it again. It never loads the songs themselves: a song loads only when you open it. Nothing is sent anywhere else.
//
// Source: musickit scripts/ug-theory/background.js. `npm run ug-theory` copies it into the attunr extension.

const MYTABS = "https://www.ultimate-guitar.com/user/mytabs";
const KEEP_MS = 10 * 60 * 1000;

const decodeEntities = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

// UG's page keeps its data in <div class="js-store" data-content="{...json...}">. A service worker has no DOMParser.
function storeFromHtml(html) {
  const tag = html.match(/<div\b[^>]*\bclass="js-store"[^>]*>/)?.[0];
  const raw = tag?.match(/\bdata-content="([^"]*)"/)?.[1];
  return raw ? JSON.parse(decodeEntities(raw)) : null;
}

// Only what the menu shows, and only songs on UG's tab pages.
const slim = (t) => ({
  id: String(t.tab_id),
  song: String(t.song_name || ""),
  artist: String(t.band_name || ""),
  type: String(t.type || ""),
  version: Number(t.version) || 1,
  url: String(t.song_url || ""),
  added: Number(t.date) || 0,
});

async function load() {
  // Signed out, UG sends you on to its sign-in page: don't follow it.
  const res = await fetch(MYTABS, { credentials: "include", redirect: "manual", signal: AbortSignal.timeout(15000) });
  if (res.type === "opaqueredirect" || res.status === 401 || res.status === 403) throw new Error("signed-out");
  if (!res.ok) throw new Error(`Ultimate Guitar answered ${res.status}`);
  const list = storeFromHtml(await res.text())?.store?.page?.data?.list?.list;
  if (!Array.isArray(list)) throw new Error("signed-out");
  return list
    .filter((t) => t.tab_type === "favorite")
    .map(slim)
    .filter((t) => t.url.startsWith("https://tabs.ultimate-guitar.com/tab/"));
}

async function liked(fresh) {
  const { liked: kept } = await chrome.storage.session.get("liked");
  if (!fresh && kept && Date.now() - kept.at < KEEP_MS) return kept;
  const value = { items: await load(), at: Date.now() };
  await chrome.storage.session.set({ liked: value });
  return value;
}

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg?.type !== "mk-liked" || sender.id !== chrome.runtime.id) return;
  liked(!!msg.fresh).then(
    (v) => reply({ ok: true, value: v }),
    (e) => reply({ ok: false, error: e?.name === "TypeError" || e?.name === "TimeoutError" ? "Couldn't reach Ultimate Guitar" : String(e?.message || e) }),
  );
  return true;
});

// ---------------------------------------------------------------- Reader view's microphone
// Chrome keeps the microphone allowed on Ultimate Guitar once you allow it for Reader view's tuner. With the optional
// contentSettings permission, attunr keeps one rule for that one site: "ask". It covers your own Allow, so Chrome asks
// again every time the tuner starts, and the answer lasts for that start only. The rule stays in place all the time, so
// it doesn't matter how a tuner closes (a closed tab, a crash, a restart): there is nothing left to undo.
//
// The rule is for Ultimate Guitar inside Ultimate Guitar (the secondary pattern). Asking about that site inside any
// other one therefore gives your own choice, with the rule still in place. When your own choice is Block, the rule goes.
// Chrome takes no such rule for an extension's own pages, so the toolbar tuner's permission can't be changed here.

const UG = "https://tabs.ultimate-guitar.com";
const UG_PATTERN = `${UG}/*`;

const micCan = () => chrome.permissions.contains({ permissions: ["contentSettings"] });
const micKeep = async () => (await chrome.storage.local.get("micKeep")).micKeep === true;

async function applyMicRule() {
  const can = await micCan();
  const keep = await micKeep();
  let blocked = false; // your own choice is Block
  if (can) {
    const mic = chrome.contentSettings.microphone;
    const own = (await mic.get({ primaryUrl: `${UG}/`, secondaryUrl: "https://example.com/" })).setting;
    blocked = own === "block";
    if (keep || blocked) await mic.clear({}); // attunr has only this one rule
    else await mic.set({ primaryPattern: UG_PATTERN, secondaryPattern: UG_PATTERN, setting: "ask" });
  }
  return { can, keep, blocked };
}
// One at a time, so an older change can't finish after a newer one.
let micQueue = Promise.resolve();
const settleMic = () => (micQueue = micQueue.then(applyMicRule, applyMicRule));

// attunr's page about the microphone (tuner.html?mic): the only place that can keep the microphone allowed.
async function openMicPage() {
  const url = chrome.runtime.getURL("tuner.html?mic");
  const [open] = await chrome.runtime.getContexts({ contextTypes: ["TAB"], documentUrls: [url] });
  if (open) {
    await chrome.tabs.update(open.tabId, { active: true });
    await chrome.windows.update(open.windowId, { focused: true });
  } else await chrome.tabs.create({ url });
}

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg?.type !== "mk-mic" || sender.id !== chrome.runtime.id) return;
  const ours = sender.origin === location.origin; // attunr's own page, not a content script in UG's
  (async () => {
    if (msg.op === "ask") await chrome.storage.local.set({ micKeep: false });
    else if (msg.op === "keep" && ours) await chrome.storage.local.set({ micKeep: true });
    else if (msg.op === "options") await openMicPage();
    return settleMic();
  })().then((v) => reply({ ok: true, ...v }), (e) => reply({ ok: false, error: String(e?.message || e) }));
  return true;
});
chrome.permissions.onAdded.addListener(settleMic);
chrome.runtime.onStartup.addListener(settleMic);
chrome.runtime.onInstalled.addListener(settleMic);
