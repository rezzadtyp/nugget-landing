import { useRef, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  ArrowRight,
  Check,
  Crown,
  DownloadSimple,
  HandCoins,
  Lightning,
  LinuxLogo,
  Microphone,
  MusicNotes,
  SpeakerHigh,
  SquaresFour,
  Stack,
  Flask,
  ChatCircleText,
  AppWindow,
  AppleLogo,
  Waveform,
  WindowsLogo,
  type Icon,
} from '@phosphor-icons/react'
import nuggetBg from './assets/nugget-bg.webp'
import overview from './assets/screens/overview.webp'
import { DEMOS } from './demo/demos'
import { ACCENT, DASHBOARD_URL, DOWNLOAD_PAGE, RELEASED, type Accent } from './config'
import { Footer, Header, Setup } from './shared'
import { NumBadge, SectionStrip } from './ui'
import { Appear, CountUp, ScrollRuler, Words } from './motion'
import { EASE_OUT, scrollToY, useMediaQuery, useSmoothScroll } from './smooth'

export default function App() {
  useSmoothScroll()
  return (
    <MotionConfig reducedMotion="user">
      <ScrollRuler />
      <Header home />
      <main>
        <Hero />
        <Facts />
        <Features />
        <Tour />
        <Plans />
        <Setup />
        <Closing />
      </main>
      <Footer />
    </MotionConfig>
  )
}

/** Shown instead of the download buttons until the first public release. */
function ComingSoon({ id }: { id?: string }) {
  return (
    <div id={id} className="flex h-14 max-w-md items-center gap-4 border border-acc-amber/50 bg-acc-amber/10 px-5">
      <span className="size-2 shrink-0 animate-pulse bg-acc-amber motion-reduce:animate-none" />
      <span className="flex flex-col leading-tight">
        <span className="label-mono font-semibold text-acc-amber">Coming soon</span>
        <span className="font-mono text-[11px] text-muted-foreground">Windows &amp; Linux · macOS soon</span>
      </span>
      <span className="ml-auto flex items-center gap-2 text-muted-foreground">
        <WindowsLogo className="size-5" weight="fill" aria-hidden />
        <LinuxLogo className="size-5" weight="fill" aria-hidden />
        <AppleLogo className="size-5 opacity-40" weight="fill" aria-hidden />
      </span>
    </div>
  )
}

/** The landing page's call to action: one button to the download page, or the "Coming soon" card before release. */
function DownloadCta({ id }: { id?: string }) {
  if (!RELEASED) return <ComingSoon id={id} />
  return (
    <a
      id={id}
      href={DOWNLOAD_PAGE}
      className="group label-mono inline-flex h-14 w-fit items-center gap-3 bg-foreground px-6 font-semibold text-background transition-opacity hover:opacity-90"
    >
      <DownloadSimple className="size-5" weight="bold" />
      Download now
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" weight="bold" />
    </a>
  )
}

/** A screenshot in a hairline frame with a mono caption, like a figure in a technical drawing. */
function Figure({ src, caption, className, eager }: { src: string; caption: string; className?: string; eager?: boolean }) {
  return (
    <figure className={clsx('border bg-sidebar', className)}>
      <figcaption className="label-mono flex h-9 items-center justify-between border-b px-3 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-2 bg-acc-crimson" />
          <span className="size-2 bg-acc-amber" />
          <span className="size-2 bg-acc-green" />
        </span>
        <span>{caption}</span>
      </figcaption>
      <img
        src={src}
        alt={`Nugget app — ${caption.toLowerCase()}`}
        width={2880}
        height={1800}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-auto w-full"
      />
    </figure>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  const textRef = useRef<HTMLDivElement>(null)
  const figRef = useRef<HTMLDivElement>(null)

  // The copy drifts up and dims as the screenshot takes over the viewport.
  const { scrollYProgress: leave } = useScroll({ target: textRef, offset: ['start start', 'end start'] })
  const textY = useTransform(leave, [0, 1], [0, reduce ? 0 : -120])
  const textOpacity = useTransform(leave, [0, 0.9], [1, reduce ? 1 : 0.15])

  // The screenshot starts tilted back like a monitor on a desk and flattens as it scrolls up.
  const { scrollYProgress: enter } = useScroll({ target: figRef, offset: ['start end', 'start 0.15'] })
  const rotateX = useTransform(enter, [0, 1], [reduce ? 0 : 28, 0])
  const scale = useTransform(enter, [0, 1], [reduce ? 1 : 0.88, 1])
  const figY = useTransform(enter, [0, 1], [reduce ? 0 : 60, 0])

  return (
    <section id="top" className="mx-auto max-w-[1440px] border-x">
      <div className="label-mono flex h-12 items-center justify-between gap-4 border-b px-4 text-muted-foreground md:px-10">
        <span>01 / Nugget</span>
        <span className="hidden sm:inline">Desktop app · Windows &amp; Linux · macOS soon</span>
      </div>

      <motion.div ref={textRef} style={{ y: textY, opacity: textOpacity }} className="grid gap-12 px-4 pb-16 pt-16 md:px-10 md:pb-20 md:pt-28 lg:gap-16 lg:grid-cols-[1.15fr_1fr] lg:items-end">
        <div>
          <div className="rise mb-8 flex flex-wrap gap-2">
            <span className="tag border-acc-amber/50 text-acc-amber">For TikTok LIVE</span>
            <span className="tag text-muted-foreground">OBS overlays</span>
            <span className="tag text-muted-foreground">Runs on your PC</span>
          </div>
          <Words
            as="h1"
            now
            delay={0.1}
            parts={[['Your live,'], ['on autopilot.', 'block text-acc-amber']]}
            className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[1] tracking-tight"
          />
        </div>
        <div className="rise flex flex-col gap-10 [animation-delay:350ms]">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Nugget connects to your TikTok LIVE and turns likes, gifts, follows and chat into on-stream moments: alerts,
            leaderboards, goals, song requests and a talking avatar, all as OBS browser sources.
          </p>
          <DownloadCta id="download" />
        </div>
      </motion.div>

      <div ref={figRef} className="px-4 pb-6 [perspective:1400px] md:px-10 md:pb-14">
        <motion.div
          style={{ rotateX, scale, y: figY, transformOrigin: '50% 0%' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.45 }}
          className="relative will-change-transform"
        >
          <Figure src={overview} caption="01 / Overview" eager />
          {/* One pass of a scan line over the screenshot, like a blueprint being plotted. */}
          {!reduce && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-9 bottom-0 overflow-hidden"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ delay: 2.4, duration: 0.4 }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ y: '-100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.6, ease: [0.77, 0, 0.175, 1], delay: 0.7 }}
              >
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-acc-blue/15" />
                <div className="absolute inset-x-0 bottom-0 h-px bg-acc-blue shadow-[0_0_12px_2px] shadow-acc-blue/60" />
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

const FACTS = [
  { value: 17, label: 'Pages of tools' },
  { value: 12, label: 'OBS overlays' },
  { value: 11, label: 'Chat overlay themes' },
  { value: 2, label: 'Platforms: Win + Linux' },
]

function Facts() {
  return (
    <section className="mx-auto grid max-w-[1440px] grid-cols-2 border-x border-t md:grid-cols-4" aria-label="At a glance">
      {FACTS.map((f, i) => (
        <Appear key={f.label} delay={i * 0.08} className={clsx('flex flex-col gap-3 border-b px-4 py-8 md:px-10 md:py-12', i % 2 === 0 && 'border-r', i === 1 && 'md:border-r', i === 2 && 'md:border-r')}>
          <CountUp to={f.value} className="font-display text-4xl font-bold leading-none tabular-nums md:text-5xl" />
          <span className="label-mono text-muted-foreground">{f.label}</span>
        </Appear>
      ))}
    </section>
  )
}

interface Feature {
  accent: Accent
  icon: Icon
  kind: string
  a: string
  b: string
  body: string
  tags: string[]
  pro?: boolean
}

const FEATURES: Feature[] = [
  {
    accent: 'crimson',
    icon: SquaresFour,
    kind: 'Stream',
    a: 'Live',
    b: 'Trackers',
    body: 'Likes, new followers and diamonds counted from the moment you connect, with goals you can set and reset mid-stream.',
    tags: ['Like goal', 'Follow goal', 'Gift total'],
  },
  {
    accent: 'blue',
    icon: Lightning,
    kind: 'Automation',
    a: 'Smart',
    b: 'Interactions',
    body: 'Pick a trigger (a gift, a follow, a donation, a likes goal or a chat command like !wow), then what happens: an alert, a sound, an OBS scene or a keystroke.',
    tags: ['Chat commands', 'OBS scenes', 'Keystrokes'],
  },
  {
    accent: 'crimson',
    icon: Stack,
    kind: 'Automation',
    a: 'Game',
    b: 'Presets',
    body: 'A set of interactions for each game. Switch presets when you switch games, and only the selected one fires.',
    tags: ['Per game', 'One-click switch'],
  },
  {
    accent: 'coral',
    icon: Waveform,
    kind: 'Automation',
    a: 'Sound',
    b: 'board',
    body: 'A library of short sounds with their own keyboard shortcuts. Upload your own or save them from MyInstants, and let interactions play them too.',
    tags: ['Shortcuts', 'MyInstants', 'Queue modes'],
  },
  {
    accent: 'violet',
    icon: MusicNotes,
    kind: 'Overlay',
    a: 'Song',
    b: 'Requests',
    body: 'Viewers request songs from chat. Nugget plays them from the app, shows what is on, and keeps your blacklist and playlists in check.',
    tags: ['YouTube Music', 'Spotify import', 'Lyrics'],
  },
  {
    accent: 'amber',
    icon: Crown,
    kind: 'Overlay',
    a: 'Top',
    b: 'Leaderboards',
    body: 'Top likers and top gifters ranked live, a like goal bar, and a scrolling gift ticker for the bottom of the stream.',
    tags: ['Likes', 'Diamonds', 'Gift ticker'],
  },
  {
    accent: 'pink',
    icon: ChatCircleText,
    kind: 'Overlay',
    a: 'Chat',
    b: 'Themes',
    body: 'Chat on your stream in eleven looks, from clean and square to HUD, comic, arcade and RPG, with names coloured by viewer role.',
    tags: ['11 themes', 'Role colours'],
  },
  {
    accent: 'pink',
    icon: SpeakerHigh,
    kind: 'Automation',
    a: 'Chat',
    b: 'TTS',
    body: 'Read chat comments aloud through OBS, so you can answer viewers without taking your eyes off the game.',
    tags: ['Voices', 'Filters'],
  },
  {
    accent: 'green',
    icon: Microphone,
    kind: 'Overlay',
    a: 'Mic',
    b: 'Avatar',
    body: 'A picture that reacts when you talk: bounce, shake, pulse or glow. Nothing is recorded; only your loudness drives it.',
    tags: ['PNG / GIF', 'No webcam'],
    pro: true,
  },
  {
    accent: 'coral',
    icon: HandCoins,
    kind: 'Integrations',
    a: 'Donation',
    b: 'Alerts',
    body: 'Hook up Saweria and Sociabuzz, and donations land in the same feed and trigger the same interactions as gifts.',
    tags: ['Saweria', 'Sociabuzz'],
  },
  {
    accent: 'blue',
    icon: AppWindow,
    kind: 'Stream',
    a: 'Live',
    b: 'Window',
    body: 'Pop the live numbers, chat and viewer list out into their own small window, and pin it on top of your game.',
    tags: ['Always on top', 'Chat + viewers'],
  },
  {
    accent: 'blue',
    icon: Flask,
    kind: 'Tools',
    a: 'Test',
    b: 'Offline',
    body: 'The Simulate panel sends mock chats, gifts, likes and follows through the real pipeline, so you can check every overlay before going live.',
    tags: ['Mock events', 'No stream needed'],
  },
]

/** Smaller things that don't need a card. */
const EXTRAS = ['Gift data browser', 'Encrypted backups', 'Bahasa Indonesia', 'In-app updates', 'Font & colour settings', 'Song lyrics overlay']

function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1440px] border-x pt-24 md:pt-36">
      <SectionStrip index="02" label="Features" right="Everything runs locally" />
      <div className="px-4 py-14 md:px-10 md:py-20">
        <Words
          parts={[['One app for the whole'], ['stream desk.', 'text-acc-blue']]}
          className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-tight"
        />
      </div>
      <motion.div
        className="grid border-t sm:grid-cols-2 xl:grid-cols-4"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ staggerChildren: 0.07 }}
      >
        {FEATURES.map((f, i) => (
          <FeatureCell key={f.a + f.b} f={f} n={i + 1} />
        ))}
      </motion.div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-7 md:px-10">
        <span className="label-mono mr-2 text-foreground">Also in the box</span>
        {EXTRAS.map((x) => (
          <span key={x} className="tag text-muted-foreground">
            {x}
          </span>
        ))}
      </div>
    </section>
  )
}

function FeatureCell({ f, n }: { f: Feature; n: number }) {
  const a = ACCENT[f.accent]
  const Icon = f.icon
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  // The big icon drifts and turns slightly as the card crosses the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const iconY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [36, -36])
  const iconRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-10, 8])
  return (
    <motion.article
      ref={ref}
      variants={{ hidden: { opacity: 0, y: reduce ? 0 : 32 }, shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } } }}
      className="group flex min-w-0 flex-col border-b sm:border-r sm:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(4n)]:border-r-0"
    >
      <div className="flex items-center justify-between px-6 py-5">
        <NumBadge n={String(n).padStart(2, '0')} accent={f.accent} />
        <span className="label-mono text-muted-foreground">{f.kind}</span>
      </div>
      <div className={clsx('relative flex h-32 items-end overflow-hidden border-y px-6 pb-3', a.soft)}>
        <div className="hatch pointer-events-none absolute inset-0 opacity-60" />
        <motion.div className="absolute -right-3 -top-3" style={{ y: iconY, rotate: iconRotate }}>
          <Icon
            className={clsx('size-32 opacity-40 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-110 [@media(hover:hover)]:group-hover:opacity-70', a.text)}
            weight="thin"
          />
        </motion.div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
        <h3 className="flex items-center gap-2 font-display text-2xl font-bold leading-none tracking-tight">
          <span>
            {f.a}
            <span className={a.text}>{f.b === 'board' ? f.b : ` ${f.b}`}</span>
          </span>
          {f.pro && <ProBadge />}
        </h3>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{f.body}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {f.tags.map((t) => (
            <span key={t} className={clsx('tag', a.border, a.text)}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

/** How much page scroll each demo gets while the tour is pinned, in viewport heights. */
const TOUR_STEP_VH = 90

/**
 * Short animated walk-throughs of single features, each a cropped piece of the app with a cursor using it. On desktop
 * the tour pins to the viewport and scrolling walks through them (tabs jump to that scroll position); on smaller
 * screens it's a plain tab strip.
 */
function Tour() {
  const [active, setActive] = useState(0)
  const pinned = useMediaQuery('(min-width: 1024px)')
  const outer = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!pinned) return
    const i = Math.min(DEMOS.length - 1, Math.max(0, Math.floor(p * DEMOS.length)))
    setActive((cur) => (cur === i ? cur : i))
  })

  function choose(i: number) {
    const el = outer.current
    if (!pinned || !el) return setActive(i)
    // Land in the middle of that demo's stretch of scroll.
    const top = el.getBoundingClientRect().top + window.scrollY
    const travel = el.offsetHeight - window.innerHeight
    scrollToY(top + ((i + 0.5) / DEMOS.length) * travel)
  }

  const s = DEMOS[active]
  const count = `${String(active + 1).padStart(2, '0')} of ${String(DEMOS.length).padStart(2, '0')}`

  return (
    <section id="tour" className="mx-auto max-w-[1440px] border-x pt-24 md:pt-36">
      <div ref={outer} style={pinned ? { height: `calc(${DEMOS.length * TOUR_STEP_VH}vh + 100vh)` } : undefined}>
        <div className={clsx(pinned && 'sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col')}>
          <SectionStrip index="03" label="Tour" right={count} />
          <div className="grid min-h-0 flex-1 lg:grid-cols-[320px_1fr]">
            <LayoutGroup id="tour-tabs">
              <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col lg:border-r" role="tablist" aria-label="Feature walk-throughs">
                {DEMOS.map((x, i) => (
                  <button
                    key={x.id}
                    role="tab"
                    aria-selected={i === active}
                    aria-controls="tour-panel"
                    onClick={() => choose(i)}
                    className={clsx(
                      'label-mono relative flex h-12 min-w-0 items-center gap-3 border-b px-4 text-left transition-colors duration-200 max-sm:odd:border-r sm:max-lg:[&:not(:nth-child(3n))]:border-r lg:h-14 lg:px-6',
                      i === active ? 'text-background' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {i === active && (
                      <motion.span layoutId="tour-active" className="absolute inset-0 bg-foreground" transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }} />
                    )}
                    <span className={clsx('relative size-2 shrink-0', ACCENT[x.accent].bg)} />
                    <span className="relative truncate">{x.label}</span>
                    <ArrowRight className={clsx('relative ml-auto hidden size-4 transition-opacity lg:block', i === active ? 'opacity-100' : 'opacity-0')} />
                  </button>
                ))}
                {/* Scroll gauge for the pinned tour, along the bottom of the tab column. */}
                {pinned && (
                  <div className="absolute inset-x-0 bottom-0 hidden h-12 flex-col justify-end gap-2 px-6 pb-5 lg:flex">
                    <span className="label-mono text-[10px] text-muted-foreground">Scroll to explore</span>
                    <div className="h-px w-full bg-foreground/15">
                      <motion.div className="h-px origin-left bg-acc-blue" style={{ scaleX: scrollYProgress }} />
                    </div>
                  </div>
                )}
              </div>
            </LayoutGroup>
            <div id="tour-panel" role="tabpanel" aria-label={s.title} className="relative grid min-h-0 min-w-0 p-4 md:p-10">
              <AnimatePresence initial={false}>
                <motion.div
                  key={s.id}
                  className="min-w-0 [grid-area:1/1]"
                  initial={{ opacity: 0, y: 28, clipPath: 'inset(0% 0% 100% 0%)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.7, ease: EASE_OUT } }}
                  exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE_OUT } }}
                >
                  <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
                    <h3 className={clsx('font-display text-3xl font-bold leading-none tracking-tight md:text-4xl', ACCENT[s.accent].text)}>{s.title}</h3>
                    <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
                  </div>
                  {/* Height left for the board once the strip, heading and step captions are counted, times its 16:10 shape. */}
                  <div className="mx-auto" style={pinned ? { maxWidth: 'calc((100vh - 21.5rem) * 1.6)' } : undefined}>
                    <s.Demo />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

interface Plan {
  id: string
  name: string
  term: string
  accent: Accent
  /** Price in rupiah; 0 for free. Coins are the in-app currency, 1 coin = Rp1.000. */
  idr: number
  coins?: number
  per?: string
  note: string
  items: string[]
  featured?: boolean
}

const PRO_ITEMS = ['Everything in Free', 'Unlimited presets', 'Unlimited interactions', 'Mic Avatar overlay', 'Hide “Powered by Nugget”']

const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    term: 'Forever',
    accent: 'green',
    idr: 0,
    note: 'Everything you need to start. No account needed.',
    items: ['Every tracker, leaderboard and integration', '2 interaction presets', '5 interactions per preset', 'Soundboard, song requests and chat TTS', '“Powered by Nugget” on overlays'],
  },
  {
    id: 'pro-month',
    name: 'Pro',
    term: '1 month',
    accent: 'amber',
    idr: 49_000,
    coins: 49,
    per: '/ month',
    note: 'Try every Pro feature for a month.',
    items: PRO_ITEMS,
  },
  {
    id: 'pro-year',
    name: 'Pro',
    term: '1 year',
    accent: 'amber',
    idr: 499_000,
    coins: 499,
    per: '/ year',
    note: `Rp${(49_000 * 12 - 499_000).toLocaleString('id-ID')} less than paying monthly.`,
    items: PRO_ITEMS,
    featured: true,
  },
]

const rupiah = (n: number) => `Rp${n.toLocaleString('id-ID')}`

function Plans() {
  return (
    <section id="pricing" className="mx-auto max-w-[1440px] border-x pt-8 md:pt-0">
      <SectionStrip index="04" label="Pricing" right="Pay in rupiah or coins" />
      <div className="px-4 py-14 md:px-10 md:py-20">
        <Words
          parts={[['Free to start.'], ['Pro when you grow.', 'text-acc-amber']]}
          className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-tight"
        />
      </div>
      <div className="grid border-t lg:grid-cols-3">
        {PLANS.map((p, i) => (
          <Appear
            key={p.id}
            delay={i * 0.1}
            className={clsx('relative flex flex-col gap-8 border-b p-6 md:p-10 lg:border-r lg:last:border-r-0', p.featured && 'bg-acc-amber/[0.06]')}
          >
            {p.featured && <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 bg-acc-amber" />}
            <div className="flex items-center justify-between gap-3">
              <NumBadge n={`0${i + 1}`} accent={p.accent} />
              {p.featured ? (
                <span className="label-mono border border-acc-amber/50 bg-acc-amber/10 px-2 py-1 text-[10px] leading-none text-acc-amber">Best value</span>
              ) : (
                p.idr > 0 && <ProBadge />
              )}
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="flex items-baseline gap-3 font-display text-4xl font-bold leading-none tracking-tight">
                <span className={ACCENT[p.accent].text}>{p.name}</span>
                <span className="label-mono text-muted-foreground">{p.term}</span>
              </h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{p.note}</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold leading-none tracking-tight tabular-nums">{p.idr ? rupiah(p.idr) : 'Rp0'}</span>
                {p.per && <span className="label-mono text-muted-foreground">{p.per}</span>}
              </p>
              <p className="label-mono text-muted-foreground">{p.coins ? `or ${p.coins} coins` : 'No card, no account'}</p>
            </div>
            <PlanAction plan={p} />
            <ul className="flex flex-col border-t">
              {p.items.map((x) => (
                <li key={x} className="flex items-center gap-3 border-b py-4 text-[15px]">
                  <Check className={clsx('size-4 shrink-0', ACCENT[p.accent].text)} weight="bold" />
                  {x}
                </li>
              ))}
            </ul>
          </Appear>
        ))}
      </div>
    </section>
  )
}

function PlanAction({ plan }: { plan: Plan }) {
  const base = 'label-mono flex h-12 items-center justify-center gap-2 font-semibold transition-[opacity,background-color]'
  if (plan.idr === 0) {
    return RELEASED ? (
      <a href={DOWNLOAD_PAGE} className={clsx(base, 'border hover:bg-foreground/[0.06]')}>
        <DownloadSimple className="size-4" weight="bold" />
        Download free
      </a>
    ) : (
      <span className={clsx(base, 'border border-dashed text-muted-foreground')}>Coming soon</span>
    )
  }
  return (
    <a
      href={DASHBOARD_URL}
      className={clsx(base, plan.featured ? 'bg-acc-amber text-black hover:opacity-90' : 'bg-foreground text-background hover:opacity-90')}
    >
      Get Pro · {plan.term}
      <ArrowRight className="size-4" weight="bold" />
    </a>
  )
}

function ProBadge() {
  return (
    <span className="label-mono inline-flex items-center gap-1 border border-acc-amber/50 bg-acc-amber/10 px-1.5 py-1 text-[9px] leading-none tracking-wider text-acc-amber">
      <Crown className="size-2.5" weight="fill" />
      Pro
    </span>
  )
}

function Closing() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  // The banner opens outward from a narrow slit while the image settles from a zoom.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const side = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 30, 0])
  const clipPath = useTransform(side, (v) => `inset(0% ${v}% 0% ${v}%)`)
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 1.25, 1])
  return (
    <section className="mx-auto max-w-[1440px] border-x pt-24 md:pt-36">
      <SectionStrip index="06" label={RELEASED ? 'Download' : 'Coming soon'} right="Made with a nugget" />
      <motion.div ref={ref} style={{ clipPath }} className="relative overflow-hidden border-b">
        <motion.img src={nuggetBg} alt="" loading="lazy" style={{ scale }} className="block h-56 w-full object-cover sm:h-72 md:h-96" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </motion.div>
      <div className="grid gap-10 px-4 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <Words
          parts={[['Start your stream'], ['today.', 'text-acc-amber']]}
          className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-tight"
        />
        <Appear delay={0.3}>
          <DownloadCta />
        </Appear>
      </div>
    </section>
  )
}

