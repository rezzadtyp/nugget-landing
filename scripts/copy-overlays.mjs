/**
 * Copies the overlay page HTML strings and default settings from the Nugget app source into
 * `src/gallery/overlayData.json`, so the gallery's iframes show exactly what OBS shows.
 *
 * Run from the nugget-landing repo root:
 *   node scripts/copy-overlays.mjs
 *
 * Requires the Nugget app at ../nugget (or NUGGET_DIR env var).
 */
import { createJiti } from 'jiti'
import { writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const nuggetDir = resolve(here, '..', process.env.NUGGET_DIR ?? '../nugget')

const jiti = createJiti(import.meta.url, { interopDefault: true })
const load = (p) => jiti(resolve(nuggetDir, 'src', p))

const pages = load('server/overlays/pages.ts')
const tickerPage = load('server/overlays/tickerPage.ts')
const donathonPage = load('server/overlays/donathonPage.ts')
const micPage = load('server/overlays/micPage.ts')
const songPage = load('server/overlays/songPage.ts')
const lyricsPage = load('server/overlays/lyricsPage.ts')
const winlosePage = load('server/overlays/winlosePage.ts')
const interactionListPage = load('server/overlays/interactionListPage.ts')

const interactions = load('shared/interactions.ts')
const donathonShared = load('shared/donathon.ts')
const winloseShared = load('shared/winlose.ts')
const interactionListShared = load('shared/interactionList.ts')
const micShared = load('shared/mic.ts')
const tickerShared = load('shared/ticker.ts')

const out = {
  html: {
    likeboard: pages.likeBoardHtml,
    giftboard: pages.giftBoardHtml,
    likegoal: pages.likeGoalHtml,
    alert: pages.overlayHtml,
    ticker: tickerPage.giftTickerHtml,
    donathon: donathonPage.donathonHtml,
    mic: micPage.micPageHtml,
    song: songPage.songPageHtml,
    lyrics: lyricsPage.lyricsHtml,
    winlose: winlosePage.winLoseHtml,
    interactionList: interactionListPage.interactionListHtml,
  },
  defaults: {
    likeboard: interactions.DEFAULT_LIKEBOARD,
    giftboard: interactions.DEFAULT_GIFTBOARD,
    likegoal: interactions.DEFAULT_LIKEGOAL,
    alert: interactions.DEFAULT_ALERT,
    ticker: tickerShared.DEFAULT_GIFT_TICKER,
    donathon: donathonShared.DEFAULT_DONATHON,
    winlose: winloseShared.DEFAULT_WINLOSE,
    interactionList: interactionListShared.DEFAULT_INTERACTION_LIST,
    mic: micShared.DEFAULT_MIC,
  },
}

const target = resolve(here, '..', 'src', 'gallery', 'overlayData.json')
writeFileSync(target, JSON.stringify(out, null, 0))

const kb = Object.values(out.html).reduce((a, v) => a + v.length, 0) / 1024
console.log(`Wrote ${target} (${kb.toFixed(0)} KB of overlay HTML, ${Object.keys(out.defaults).length} defaults)`)
