import { useRef } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import type { GalleryItem } from './overlays'
import { feedOverlay } from './feedOverlay'
import { OverlayFrame } from './OverlayFrame'
import {
  alertOverlay,
  donathonOverlay,
  giftboardOverlay,
  interactionListOverlay,
  likeboardOverlay,
  likegoalOverlay,
  lyricsOverlay,
  micOverlay,
  songOverlay,
  tickerOverlay,
  winloseOverlay,
} from './overlayPages'
import { LiveContext, useLive, useTick } from './live'
import { BG } from './pieces'

/** The gallery kind of each overlay that renders as the real page (same HTML OBS loads) in an iframe. */
const REAL_OVERLAY: Record<string, () => string> = {
  likeboard: likeboardOverlay,
  giftboard: giftboardOverlay,
  likegoal: likegoalOverlay,
  alert: alertOverlay,
  ticker: tickerOverlay,
  donathon: donathonOverlay,
  mic: micOverlay,
  song: songOverlay,
  lyrics: lyricsOverlay,
  winlose: winloseOverlay,
  interactions: interactionListOverlay,
}

/** TTS is audio-only: the real overlay page has no visible content, so a stand-in shows what a spoken message looks like. */
function Tts() {
  const live = useLive()
  const n = useTick(2600, live)
  const line = n % 2 === 0 ? ['@kevin:', 'first time here!'] : ['@sari:', 'hiii kak']
  return (
    <>
      <div className={BG} />
      <div className="absolute inset-x-3 bottom-3 border border-acc-violet/50 bg-black/70 px-1.5 py-1 text-[6px]">
        <AnimatePresence mode="wait">
          <motion.span key={`${live ? n : 's'}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <span className="text-acc-violet">{line[0]}</span> <span className="text-white/80">{line[1]}</span>
          </motion.span>
        </AnimatePresence>
      </div>
    </>
  )
}

/** Renders the overlay preview. Chat, gifts and the eleven other overlays use the real HTML OBS loads (in an iframe
 * at 640×360, scaled to fit); TTS is audio-only so a CSS stand-in stands in for its (invisible) page. */
export function OverlayPreview({ item, className }: { item: GalleryItem; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useReducedMotion()
  const kind = item.kind
  let body: React.ReactNode
  if (kind.startsWith('chat:')) body = <OverlayFrame html={feedOverlay('chat', kind.slice(5))} title={item.title.en} />
  else if (kind.startsWith('gift:')) body = <OverlayFrame html={feedOverlay('gifts', kind.slice(5))} title={item.title.en} />
  else if (kind === 'tts') body = <Tts />
  else {
    const getter = REAL_OVERLAY[kind]
    if (getter) body = <OverlayFrame html={getter()} title={item.title.en} />
  }
  return (
    <div ref={ref} className={clsx('relative overflow-hidden bg-sidebar', className)} aria-hidden>
      <LiveContext.Provider value={inView && !reduce}>{body}</LiveContext.Provider>
    </div>
  )
}
