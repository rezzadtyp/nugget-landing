import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useReducedMotion } from 'motion/react'

/** Strong ease-out: entrances start fast and settle. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const

/** The page's Lenis instance, so tabs can scroll to a position smoothly. Null with reduced motion. */
let lenis: Lenis | null = null
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.1 })
  else window.scrollTo({ top: y })
}

/** Inertial page scrolling. Off for reduced motion; anchors land below the sticky header. */
export function useSmoothScroll() {
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    lenis = new Lenis({ autoRaf: true, anchors: { offset: -56 }, lerp: 0.11 })
    return () => {
      lenis?.destroy()
      lenis = null
    }
  }, [reduce])
}

export function useMediaQuery(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}
