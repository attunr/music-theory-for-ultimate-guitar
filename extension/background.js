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
