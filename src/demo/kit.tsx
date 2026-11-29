import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react'
import clsx from 'clsx'
import { Check } from '@phosphor-icons/react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ACCENT, type Accent } from '../config'
import { NumBadge } from '../ui'

/** Every demo is drawn on a fixed 640×400 board, then scaled to fit, so cursor targets are plain pixel positions. */
export const W = 640
export const H = 400

export interface Step {
  /** How long this step lasts, ms. */
  d: number
  /** Where the cursor tip is. Omitted = where the previous step left it. */
  at?: readonly [number, number]
  /** A click happens at the start of this step. */
  click?: boolean
  /** The button is held (dragging). */
  down?: boolean
  /** Which caption under the board is lit. */
  phase: number
}

export type Resolved = Step & { at: readonly [number, number] }

/** Fills in each step's cursor position from the one before it. */
export function script(steps: Step[]): Resolved[] {
  let at: readonly [number, number] = [W - 40, H - 30]
  return steps.map((s) => {
    at = s.at ?? at
    return { ...s, at }
  })
}

/**
 * Plays a demo script on a loop while the board is on screen. `loop` counts restarts, for keying things that must
 * start over. With reduced motion it shows the finished state and stays there.
 */
export function useScript(steps: Resolved[]) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const [pos, setPos] = useState({ i: 0, loop: 0 })
  useEffect(() => {
    if (reduce || !inView) return
    const t = setTimeout(() => setPos((p) => (p.i + 1 >= steps.length ? { i: 0, loop: p.loop + 1 } : { i: p.i + 1, loop: p.loop })), steps[pos.i].d)
    return () => clearTimeout(t)
  }, [pos, inView, reduce, steps])
  const i = reduce ? steps.length - 1 : pos.i
  return { ref, i, step: steps[i], loop: pos.loop, reduce: !!reduce }
}

/** The board: a hairline frame with a caption, the scaled 640×400 scene, and the numbered "how to" captions. */
export function Stage({
  ref,
  caption,
  accent,
  phases,
  phase,
  children,
}: {
  ref: Ref<HTMLDivElement>
  caption: string
  accent: Accent
  phases: string[]
  phase: number
  children: ReactNode
}) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <figure ref={ref} className="border bg-sidebar text-foreground">
      <figcaption className="label-mono flex h-9 items-center justify-between border-b px-3 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-2 bg-acc-crimson" />
          <span className="size-2 bg-acc-amber" />
          <span className="size-2 bg-acc-green" />
        </span>
        <span>{caption}</span>
      </figcaption>
      <div ref={box} className="relative overflow-hidden" style={{ height: H * scale }}>
        <div className="hatch pointer-events-none absolute inset-0 opacity-50" />
        <div className="absolute left-0 top-0 origin-top-left select-none" style={{ width: W, height: H, transform: `scale(${scale})` }} aria-hidden>
          {children}
        </div>
      </div>
      <ol className="grid border-t sm:grid-flow-col sm:auto-cols-fr">
        {phases.map((p, k) => (
          <li
            key={p}
            className={clsx(
              'label-mono flex items-center gap-2.5 border-b px-3 py-2.5 text-[10px] transition-colors duration-300 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0',
              k === phase ? 'text-foreground' : 'text-muted-foreground',
            )}
          >
            <span
              className={clsx(
                'flex size-5 shrink-0 items-center justify-center border text-[10px] transition-colors duration-300',
                k === phase ? clsx(ACCENT[accent].bg, 'border-transparent', accent === 'amber' || accent === 'green' ? 'text-black' : 'text-white') : k < phase ? ACCENT[accent].text : '',
              )}
            >
              {k < phase ? <Check weight="bold" className="size-3" /> : k + 1}
            </span>
            {p}
          </li>
        ))}
      </ol>
    </figure>
  )
}

const MOVE = { duration: 0.75, ease: [0.65, 0, 0.35, 1] } as const

/** The pretend mouse pointer. Its tip sits on `at`; a click squeezes it and drops a ring. */
export function Cursor({ step, i, hidden }: { step: Resolved; i: number; hidden?: boolean }) {
  if (hidden) return null
  const [x, y] = step.at
  return (
    <motion.div className="pointer-events-none absolute left-0 top-0 z-50" initial={false} animate={{ x, y }} transition={MOVE}>
      {step.click && (
        <motion.span
          key={i}
          className="absolute -left-4 -top-4 size-8 rounded-full border-2 border-white/80"
          initial={{ scale: 0.2, opacity: 0.9 }}
          animate={{ scale: 1.3, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      )}
      <motion.svg
        key={step.click ? `c${i}` : 'idle'}
        width="22"
        height="26"
        viewBox="0 0 22 26"
        className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]"
        style={{ transformOrigin: '2px 2px' }}
        initial={false}
        animate={{ scale: step.click ? [1, 0.82, 1] : step.down ? 0.86 : 1 }}
        transition={{ duration: step.click ? 0.3 : 0.15 }}
      >
        <path d="M2 2 L2 20.5 L7 16 L10.5 24 L14 22.5 L10.6 14.7 L17.5 14.7 Z" fill="white" stroke="black" strokeWidth="1.4" strokeLinejoin="round" />
      </motion.svg>
    </motion.div>
  )
}

/** Text that types itself out once `go` turns on, with a caret while typing. Key it to start over. */
export function Typed({ text, go, speed = 110, reduce }: { text: string; go: boolean; speed?: number; reduce?: boolean }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!go || n >= text.length) return
    const t = setTimeout(() => setN(n + 1), speed)
    return () => clearTimeout(t)
  }, [go, n, text, speed])
  if (reduce) return <>{go ? text : ''}</>
  return (
    <>
      {go ? text.slice(0, n) : ''}
      {go && n < text.length && <span className="ml-px inline-block h-[1em] w-px animate-pulse bg-current align-middle" />}
    </>
  )
}

/** A panel placed on the board, with the app's numbered header. */
export function Panel({
  x,
  y,
  w,
  h,
  num,
  accent,
  title,
  right,
  className,
  children,
}: {
  x: number
  y: number
  w: number
  h?: number
  num?: string
  accent?: Accent
  title: string
  right?: ReactNode
  className?: string
  children?: ReactNode
}) {
  return (
    <div className={clsx('absolute border bg-background shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]', className)} style={{ left: x, top: y, width: w, height: h }}>
      <div className="flex h-10 items-center justify-between gap-2 border-b bg-muted px-3">
        <span className="flex min-w-0 items-center gap-2">
          {num && accent && <NumBadge n={num} accent={accent} />}
          <span className="truncate font-display text-[15px] font-bold tracking-tight">{title}</span>
        </span>
        {right}
      </div>
      {children}
    </div>
  )
}

/** Absolute box shorthand. */
export const at = (left: number, top: number, width?: number, height?: number): CSSProperties => ({ left, top, width, height })

export function Label({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <span className="label-mono absolute text-[9px] text-muted-foreground" style={{ left: x, top: y }}>
      {children}
    </span>
  )
}

export function Switch({ on, className, style }: { on: boolean; className?: string; style?: CSSProperties }) {
  return (
    <span className={clsx('relative inline-flex h-5 w-9 shrink-0 border transition-colors duration-300', on ? 'border-acc-green bg-acc-green/80' : 'bg-muted', className)} style={style}>
      <motion.span className="absolute top-0.5 size-3.5 bg-foreground" initial={false} animate={{ left: on ? 18 : 2 }} transition={{ type: 'spring', duration: 0.35, bounce: 0.2 }} />
    </span>
  )
}

export function Key({ children, pressed, big }: { children: ReactNode; pressed?: boolean; big?: boolean }) {
  return (
    <motion.span
      initial={false}
      animate={{ y: pressed ? 2 : 0, boxShadow: pressed ? '0 0px 0 0 var(--border)' : '0 2px 0 0 oklch(1 0 0 / 22%)' }}
      transition={{ duration: 0.12 }}
      className={clsx(
        'inline-flex items-center justify-center border bg-card font-mono leading-none',
        big ? 'h-9 min-w-9 px-2.5 text-[13px]' : 'h-[18px] min-w-[18px] px-1 text-[9px]',
        pressed && 'border-acc-coral text-acc-coral',
      )}
    >
      {children}
    </motion.span>
  )
}

/** Little equaliser bars, for "something is playing". */
export function Bars({ className, playing = true }: { className?: string; playing?: boolean }) {
  return (
    <span className={clsx('flex h-3.5 items-end gap-[2px]', className)}>
      {[0.6, 1, 0.45, 0.85].map((h, k) => (
        <motion.span
          key={k}
          className="w-[3px] bg-current"
          initial={{ height: '30%' }}
          animate={playing ? { height: ['30%', `${h * 100}%`, '40%', `${h * 80}%`, '30%'] } : { height: '30%' }}
          transition={playing ? { duration: 0.9, repeat: Infinity, delay: k * 0.12, ease: 'easeInOut' } : undefined}
        />
      ))}
    </span>
  )
}
