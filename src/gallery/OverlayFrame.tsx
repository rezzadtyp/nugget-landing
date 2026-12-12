import { useLayoutEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'

const W = 640
const H = 360

/**
 * Renders the real overlay page (the same HTML OBS loads) in a sandboxed iframe, drawn at 640×360 and scaled to
 * fill the card — so the preview is pixel-for-pixel the overlay style, playing the app's own demo activity.
 * Mounts once the card first scrolls near the viewport and stays mounted from then on.
 */
export function OverlayFrame({ html, title }: { html: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const mounted = useInView(ref, { margin: '300px', once: true })
  const [scale, setScale] = useState(0.4)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [mounted])

  return (
    <div
      ref={ref}
      className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_70%_30%,oklch(0.34_0.10_280),oklch(0.16_0.02_270)_70%)]"
    >
      <div ref={box} className="absolute inset-0 overflow-hidden">
        {mounted && (
          <iframe
            srcDoc={html}
            title={title}
            tabIndex={-1}
            scrolling="no"
            aria-hidden
            className="pointer-events-none border-0"
            style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left', colorScheme: 'dark' }}
          />
        )}
      </div>
    </div>
  )
}
