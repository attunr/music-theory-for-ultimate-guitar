// attunr: your liked songs and playlists on Ultimate Guitar, for Reader view's songs menu.
// A tab page can't load another UG page itself, so store.js asks here. This loads your own pages, as your browser would
// when you open them, and reads the list UG puts in each: My tabs (/user/mytabs) for your liked songs, Playlists
// (/user/playlist) when you open the Playlists tab, and one playlist (/user/playlist/view) when you open it. It only
// reads: it never changes anything on UG. It keeps each list for 10 minutes so moving between songs doesn't load it
// again. It never loads the songs themselves: a song loads only when you open it. Nothing is sent anywhere else.

const MYTABS = "https://www.ultimate-guitar.com/user/mytabs";
const PLAYLISTS = "https://www.ultimate-guitar.com/user/playlist";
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

// The data in one of your own pages on UG.
async function pageData(url) {
  // Signed out, UG sends you on to its sign-in page: don't follow it.
  const res = await fetch(url, { credentials: "include", redirect: "manual", signal: AbortSignal.timeout(15000) });
  if (res.type === "opaqueredirect" || res.status === 401 || res.status === 403) throw new Error("signed-out");
  if (!res.ok) throw new Error(`Ultimate Guitar answered ${res.status}`);
  return storeFromHtml(await res.text())?.store?.page?.data;
}
const onTabs = (t) => t.url.startsWith("https://tabs.ultimate-guitar.com/tab/");

async function loadLiked() {
  const list = (await pageData(MYTABS))?.list?.list;
  if (!Array.isArray(list)) throw new Error("signed-out");
  return list.filter((t) => t.tab_type === "favorite").map(slim).filter(onTabs);
}

// Your UG playlists: their names and how many songs each has.
async function loadLists() {
  const lists = (await pageData(PLAYLISTS))?.songbooks;
  if (!Array.isArray(lists)) throw new Error("signed-out");
  return lists.map((l) => ({ id: String(l.id), name: String(l.name || "Untitled"), count: Number(l.tabsCount) || 0 }));
}

// The songs in one of them.
async function loadList(id) {
  const songs = (await pageData(`${PLAYLISTS}/view?id=${id}`))?.songbookTabs;
  if (!Array.isArray(songs)) throw new Error("Ultimate Guitar didn't send this playlist");
  return songs.map((t) => slim({ ...t, tab_id: t.id, band_name: t.artist_name, song_url: t.tab_url })).filter(onTabs);
}

async function keep(key, load, fresh) {
  const kept = (await chrome.storage.session.get(key))[key];
  if (!fresh && kept && Date.now() - kept.at < KEEP_MS) return kept;
  const value = { items: await load(), at: Date.now() };
  await chrome.storage.session.set({ [key]: value });
  return value;
}

async function songs({ what, list, fresh }) {
  if (what === "list") {
    if (!/^\d{1,15}$/.test(list)) throw new Error("bad-list");
    return keep(`ugList:${list}`, () => loadList(list), fresh);
  }
  if (what !== "lists") return keep("liked", loadLiked, fresh);
  // Loading the playlists again means their songs too, when you next open them.
  if (fresh) await chrome.storage.session.remove(Object.keys(await chrome.storage.session.get()).filter((k) => k.startsWith("ugList:")));
  return keep("ugLists", loadLists, fresh);
}

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg?.type !== "mk-liked" || sender.id !== chrome.runtime.id) return;
  songs(msg).then(
    (v) => reply({ ok: true, value: v }),
    (e) => reply({ ok: false, error: e?.name === "TypeError" || e?.name === "TimeoutError" ? "Couldn't reach Ultimate Guitar" : String(e?.message || e) }),
  );
  return true;
});
