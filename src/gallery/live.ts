import { createContext, useContext, useEffect, useState } from 'react'

/** True only while the preview is on screen and motion is allowed. */
export const LiveContext = createContext(false)

export const useLive = () => useContext(LiveContext)

/** Counts up every `ms` while `on`, so a preview can cycle through frames. */
export function useTick(ms: number, on: boolean) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!on) return
    const id = setInterval(() => setN((v) => v + 1), ms)
    return () => clearInterval(id)
  }, [ms, on])
  return n
}