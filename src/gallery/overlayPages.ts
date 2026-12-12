/**
 * The real overlay pages (the exact HTML OBS loads), patched so they run standalone in the gallery
 * without a Nugget server:
 *   1. `preview` is forced on — each page's own `?preview` branch already plays made-up activity.
 *   2. `EventSource` is swapped for a fake that dispatches the settings message the server would send on connect.
 *
 * HTML and defaults are generated into overlayData.json by `node scripts/copy-overlays.mjs`.
 */
import data from './overlayData.json'

type Key = keyof typeof data.html

/** A drop-in for `new EventSource(url)`: dispatches the given messages to `onmessage` once handlers are attached. */
const fakeEs = (msgs: unknown) =>
  `<script>
function __FakeES(url) {
  var self = this;
  this.onmessage = null; this.onerror = null; this.onopen = null; this.close = function () {};
  var list = ${JSON.stringify(msgs)};
  setTimeout(function () {
    if (self.onopen) self.onopen();
    for (var i = 0; i < list.length; i++) if (self.onmessage) self.onmessage({ data: JSON.stringify(list[i]) });
  }, 0);
}
</script>`

const PREVIEW_EXPR: Record<Key, RegExp> = {
  likeboard: /new URLSearchParams\(location\.search\)\.has\('preview'\)/,
  giftboard: /new URLSearchParams\(location\.search\)\.has\('preview'\)/,
  likegoal: /new URLSearchParams\(location\.search\)\.has\('preview'\)/,
  alert: /params\.get\('preview'\) === 'alert'/,
  ticker: /new URLSearchParams\(location\.search\)\.has\('preview'\)/,
  donathon: /new URLSearchParams\(location\.search\)\.has\('preview'\)/,
  mic: /new URLSearchParams\(location\.search\)\.has\('preview'\)/,
  song: /new URLSearchParams\(location\.search\)\.has\('preview'\)/,
  lyrics: /q\.has\('preview'\)/,
  winlose: /new URLSearchParams\(location\.search\)\.has\('preview'\)/,
  interactionList: /new URLSearchParams\(location\.search\)\.has\('preview'\)/,
}

/** What each page's server would push on connect; the page's preview branch replaces the live numbers with its own. */
const d = data.defaults
const DEMO: Record<Key, unknown[]> = {
  likeboard: [{ settings: d.likeboard, entries: [] }],
  giftboard: [{ settings: d.giftboard, entries: [] }],
  likegoal: [{ settings: d.likegoal, likes: 0, target: 0 }],
  alert: [{ kind: 'alert-settings', settings: d.alert }],
  ticker: [{ settings: d.ticker, entries: [] }],
  donathon: [{ settings: d.donathon, status: 'idle', remainingMs: 0 }],
  mic: [{ kind: 'settings', settings: d.mic }],
  song: [],
  lyrics: [],
  winlose: [{ settings: d.winlose, score: { win: 0, lose: 0, draw: 0 } }],
  interactionList: [{ settings: d.interactionList, items: [] }],
}

const cache = new Map<Key, string>()

function overlay(key: Key): string {
  let html = cache.get(key)
  if (html) return html
  html = data.html[key]
    .replace(PREVIEW_EXPR[key], 'true')
    .replaceAll('new EventSource(', 'new __FakeES(')
  if (html.includes('new __FakeES(')) html = html.replace('<script>', `${fakeEs(DEMO[key])}\n<script>`)
  cache.set(key, html)
  return html
}

export const likeboardOverlay = () => overlay('likeboard')
export const giftboardOverlay = () => overlay('giftboard')
export const likegoalOverlay = () => overlay('likegoal')
export const alertOverlay = () => overlay('alert')
export const tickerOverlay = () => overlay('ticker')
export const donathonOverlay = () => overlay('donathon')
export const micOverlay = () => overlay('mic')
export const songOverlay = () => overlay('song')
export const lyricsOverlay = () => overlay('lyrics')
export const winloseOverlay = () => overlay('winlose')
export const interactionListOverlay = () => overlay('interactionList')
