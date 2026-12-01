import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import clsx from 'clsx'
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { EASE_OUT } from './smooth'

/** Hairline under the header that fills with page progress. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 })
  return <motion.div aria-hidden className="absolute inset-x-0 -bottom-px h-px origin-left bg-acc-amber" style={{ scaleX }} />
}

const TICKS = Array.from({ length: 51 }, (_, i) => i * 2)

/** The app's ruler scrollbar, as a read-only page gauge on the right edge (desktop only). */
export function ScrollRuler() {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 300, damping: 45, restDelta: 0.0005 })
  // The marker layer is exactly as tall as the track, so translating it by its own height = the track length.
  const y = useTransform(smooth, (v) => `${v * 100}%`)
  const pct = useTransform(smooth, (v) => `${String(Math.round(v * 100)).padStart(3, '0')} %`)
  return (
    <div aria-hidden className="pointer-events-none fixed inset-y-0 right-0 z-30 hidden w-14 md:block">
      <div className="absolute inset-y-24 right-0 w-full">
        {TICKS.map((t) => (
          <span
            key={t}
            className={clsx('absolute right-0 h-px', t % 10 === 0 ? 'w-3 bg-foreground/40' : 'w-1.5 bg-foreground/20')}
            style={{ top: `${t}%` }}
          />
        ))}
        <motion.div className="absolute inset-0" style={{ y }}>
          <span className="absolute right-0 top-0 h-px w-8 bg-acc-blue" />
          <motion.span className="label-mono absolute right-1 top-1.5 text-[9px] tracking-wider tabular-nums text-acc-blue">{pct}</motion.span>
        </motion.div>
      </div>
    </div>
  )
}

/** One headline segment: the text and an optional class (e.g. an accent colour). */
export type Part = readonly [text: string, className?: string]

/**
 * Headline that rises word by word out of a mask. Runs on mount (`now`) or the first time it scrolls into view.
 * Screen readers get the plain sentence.
 */
export function Words({ parts, className, now, delay = 0, as: Tag = 'h2' }: { parts: Part[]; className?: string; now?: boolean; delay?: number; as?: 'h1' | 'h2' | 'h3' }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const go = now || inView
  // Each word's position across the whole headline sets its stagger delay.
  const offsets = parts.map((_, pi) => parts.slice(0, pi).reduce((sum, [t]) => sum + t.split(' ').length, 0))
  return (
    <Tag ref={ref} className={className} aria-label={parts.map((p) => p[0]).join(' ')}>
      {parts.map(([text, cls], pi) => (
        <span key={pi} className={cls} aria-hidden>
          {text.split(' ').map((w, wi) => (
            <span key={wi}>
              <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? { opacity: 0 } : { y: '105%' }}
                  animate={go ? (reduce ? { opacity: 1 } : { y: 0 }) : undefined}
                  transition={{ duration: reduce ? 0.3 : 0.9, ease: EASE_OUT, delay: delay + (offsets[pi] + wi) * 0.06 }}
                >
                  {w}
                </motion.span>
              </span>{' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}

/** A number that counts up from zero the first time it is seen. */
export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  // The HTML carries the real number (crawlers, no-JS); zero it before the first paint so it can count up.
  useLayoutEffect(() => {
    if (ref.current && !reduce) ref.current.textContent = '0'
  }, [reduce])
  useEffect(() => {
    const el = ref.current
    if (!el || !inView) return
    if (reduce) {
      el.textContent = String(to)
      return
    }
    const c = animate(0, to, { duration: 1.4, ease: EASE_OUT, onUpdate: (v) => (el.textContent = String(Math.round(v))) })
    return () => c.stop()
  }, [inView, to, reduce])
  return (
    <span ref={ref} className={className}>
      {to}
    </span>
  )
}

/** Fades and lifts children in once, the first time they enter the viewport. */
export function Appear({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  )
}
