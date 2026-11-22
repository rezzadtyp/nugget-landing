import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  ArrowDown,
  ArrowRight,
  Broadcast,
  Crown,
  DownloadSimple,
  HandCoins,
  Lightning,
  LinuxLogo,
  Microphone,
  MusicNotes,
  SpeakerHigh,
  SquaresFour,
  Flask,
  WindowsLogo,
  type Icon,
} from '@phosphor-icons/react'
import icon from './assets/icon.png'
import nuggetBg from './assets/nugget-bg.webp'
import overview from './assets/screens/overview.webp'
import gifts from './assets/screens/gifts.webp'
import songs from './assets/screens/song-requests.webp'
import giftBoard from './assets/screens/gift-leaderboard.webp'
import likeBoard from './assets/screens/like-leaderboard.webp'
import chat from './assets/screens/chat.webp'
import mic from './assets/screens/mic-avatar.webp'
import { ACCENT, DOWNLOADS, RELEASED, downloadUrl, type Accent } from './config'
import { NumBadge, SectionStrip } from './ui'
import { Appear, CountUp, ScrollProgressBar, ScrollRuler, Words } from './motion'
import { EASE_OUT, scrollToY, useMediaQuery, useSmoothScroll } from './smooth'

const NAV = [
  { href: '#features', label: 'Features' },
  { href: '#tour', label: 'Tour' },
  { href: '#setup', label: 'Setup' },
]

export default function App() {
  useSmoothScroll()
  return (
    <MotionConfig reducedMotion="user">
      <ScrollRuler />
      <Header />
      <main>
        <Hero />
        <Facts />
        <Features />
        <Tour />
        <Setup />
        <Closing />
      </main>
      <Footer />
    </MotionConfig>
  )
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Nugget home">
      <img src={icon} alt="" width={28} height={28} className="size-7" />
      <span className="font-display text-lg font-bold tracking-tight">NUGGET</span>
    </a>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-6 px-4 md:px-10">
        <Logo />
        <nav className="hidden items-center md:flex" aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="label-mono px-4 py-2 text-muted-foreground transition-colors hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        {RELEASED ? (
          <a
            href="#download"
            className="label-mono flex h-9 items-center gap-2 bg-foreground px-4 font-medium text-background transition-opacity hover:opacity-90"
          >
            <DownloadSimple className="size-4" weight="bold" />
            Download
          </a>
        ) : (
          <span className="label-mono flex h-9 items-center gap-2 border border-acc-amber/50 px-4 text-acc-amber">
            <span className="size-1.5 animate-pulse bg-acc-amber motion-reduce:animate-none" />
            Coming soon
          </span>
        )}
      </div>
      <ScrollProgressBar />
    </header>
  )
}

/** Shown instead of the download buttons until the first public release. */
function ComingSoon({ id }: { id?: string }) {
  return (
    <div id={id} className="flex h-14 max-w-md items-center gap-4 border border-acc-amber/50 bg-acc-amber/10 px-5">
      <span className="size-2 shrink-0 animate-pulse bg-acc-amber motion-reduce:animate-none" />
      <span className="flex flex-col leading-tight">
        <span className="label-mono font-semibold text-acc-amber">Coming soon</span>
        <span className="font-mono text-[11px] text-muted-foreground">Windows &amp; Linux</span>
      </span>
      <span className="ml-auto flex items-center gap-2 text-muted-foreground">
        <WindowsLogo className="size-5" weight="fill" aria-hidden />
        <LinuxLogo className="size-5" weight="fill" aria-hidden />
      </span>
    </div>
  )
}

function DownloadButtons({ id }: { id?: string }) {
  if (!RELEASED) return <ComingSoon id={id} />
  return (
    <div id={id} className="flex flex-col gap-3 sm:flex-row">
      <a
        href={downloadUrl('windows')}
        className="group flex h-14 items-center gap-3 bg-foreground px-5 text-background transition-opacity hover:opacity-90"
      >
        <WindowsLogo className="size-6" weight="fill" />
        <span className="flex flex-col leading-tight">
          <span className="label-mono font-semibold">Download for Windows</span>
          <span className="font-mono text-[11px] opacity-60">
            v{DOWNLOADS.windows.version} · {DOWNLOADS.windows.note}
          </span>
        </span>
        <ArrowDown className="ml-auto size-4 transition-transform group-hover:translate-y-0.5 sm:ml-4" weight="bold" />
      </a>
      <a href={downloadUrl('linux')} className="group flex h-14 items-center gap-3 border px-5 transition-colors hover:bg-foreground/[0.06]">
        <LinuxLogo className="size-6" weight="fill" />
        <span className="flex flex-col leading-tight">
          <span className="label-mono font-semibold">Linux</span>
          <span className="font-mono text-[11px] text-muted-foreground">
            v{DOWNLOADS.linux.version} · {DOWNLOADS.linux.note}
          </span>
        </span>
        <ArrowDown className="ml-auto size-4 transition-transform group-hover:translate-y-0.5 sm:ml-4" weight="bold" />
      </a>
    </div>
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
        <span className="hidden sm:inline">Desktop app · Windows &amp; Linux</span>
      </div>

      <motion.div ref={textRef} style={{ y: textY, opacity: textOpacity }} className="grid gap-10 px-4 pb-12 pt-12 md:px-10 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:items-end">
        <div>
          <div className="rise mb-6 flex flex-wrap gap-1.5">
            <span className="tag border-acc-amber/50 text-acc-amber">For TikTok LIVE</span>
            <span className="tag text-muted-foreground">OBS overlays</span>
            <span className="tag text-muted-foreground">Runs on your PC</span>
          </div>
          <Words
            as="h1"
            now
            delay={0.1}
            parts={[['Your live,'], ['on autopilot.', 'block text-acc-amber']]}
            className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.92] tracking-tight"
          />
        </div>
        <div className="rise flex flex-col gap-8 [animation-delay:350ms]">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Nugget connects to your TikTok LIVE and turns likes, gifts, follows and chat into on-stream moments: alerts,
            leaderboards, goals, song requests and a talking avatar, all as OBS browser sources.
          </p>
          <DownloadButtons id="download" />
        </div>
      </motion.div>

      <div ref={figRef} className="px-4 pb-4 [perspective:1400px] md:px-10 md:pb-10">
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
  { value: 13, label: 'Pages of tools' },
  { value: 10, label: 'OBS overlays' },
  { value: 0, label: 'Cloud accounts needed' },
  { value: 2, label: 'Platforms: Win + Linux' },
]

function Facts() {
  return (
    <section className="mx-auto grid max-w-[1440px] grid-cols-2 border-x border-t md:grid-cols-4" aria-label="At a glance">
      {FACTS.map((f, i) => (
        <Appear key={f.label} delay={i * 0.08} className={clsx('flex flex-col gap-2 border-b px-4 py-6 md:px-10 md:py-8', i % 2 === 0 && 'border-r', i === 1 && 'md:border-r', i === 2 && 'md:border-r')}>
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
    body: 'Pick a trigger (a gift, a follow, a donation or a likes goal), then what happens: an alert, a sound, an OBS scene switch or a keystroke.',
    tags: ['Alerts', 'OBS scenes', 'Keystrokes'],
  },
  {
    accent: 'violet',
    icon: MusicNotes,
    kind: 'Overlay',
    a: 'Song',
    b: 'Requests',
    body: 'Viewers request songs from chat. Nugget plays them, shows what is on, and keeps your blacklist and playlists in check.',
    tags: ['YouTube Music', 'Spotify import', 'Lyrics'],
  },
  {
    accent: 'amber',
    icon: Crown,
    kind: 'Overlay',
    a: 'Top',
    b: 'Leaderboards',
    body: 'Top likers and top gifters ranked live on stream, with an auto-decay so the board rewards whoever is active right now.',
    tags: ['Likes', 'Diamonds', 'Like goal'],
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
    icon: Flask,
    kind: 'Tools',
    a: 'Test',
    b: 'Offline',
    body: 'The Simulate panel sends mock chats, gifts, likes and follows through the real pipeline, so you can check every overlay before going live.',
    tags: ['Mock events', 'No stream needed'],
  },
]

function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1440px] border-x pt-16 md:pt-24">
      <SectionStrip index="02" label="Features" right="Everything runs locally" />
      <div className="px-4 py-10 md:px-10 md:py-14">
        <Words
          parts={[['One app for the whole'], ['stream desk.', 'text-acc-blue']]}
          className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[0.95] tracking-tight"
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
          <FeatureCell key={f.b} f={f} n={i + 1} />
        ))}
      </motion.div>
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
      <div className="flex items-center justify-between px-5 py-4">
        <NumBadge n={String(n).padStart(2, '0')} accent={f.accent} />
        <span className="label-mono text-muted-foreground">{f.kind}</span>
      </div>
      <div className={clsx('relative flex h-28 items-end overflow-hidden border-y px-5 pb-3', a.soft)}>
        <div className="hatch pointer-events-none absolute inset-0 opacity-60" />
        <motion.div className="absolute -right-3 -top-3" style={{ y: iconY, rotate: iconRotate }}>
          <Icon
            className={clsx('size-32 opacity-40 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-110 [@media(hover:hover)]:group-hover:opacity-70', a.text)}
            weight="thin"
          />
        </motion.div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-2xl font-bold leading-none tracking-tight">
          {f.a}
          <span className={a.text}>{` ${f.b}`}</span>
        </h3>
        <p className="text-[15px] leading-snug text-muted-foreground">{f.body}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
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

const SCREENS: { id: string; label: string; src: string; accent: Accent; title: string; body: string }[] = [
  { id: 'gifts', label: 'Gift alerts', src: gifts, accent: 'pink', title: 'Gift alerts that match your stream', body: 'Combos count up in one alert instead of flooding the screen. Choose a style, font and colours, and see the result as you change it.' },
  { id: 'songs', label: 'Song requests', src: songs, accent: 'violet', title: 'Chat picks the music', body: 'Requests come in from chat and play inside Nugget or straight in OBS, with a now-playing card your viewers can see.' },
  { id: 'gifters', label: 'Gift leaderboard', src: giftBoard, accent: 'amber', title: 'Credit your top gifters', body: 'A ranked board of diamonds sent, with a bar showing the gap to first place. Reset it whenever a new round starts.' },
  { id: 'likes', label: 'Like leaderboard', src: likeBoard, accent: 'crimson', title: 'Make every tap count', body: 'Top likers on screen, with an optional auto-decay so the board favours whoever is tapping right now.' },
  { id: 'chat', label: 'Chat overlay', src: chat, accent: 'blue', title: 'Chat, on your stream', body: 'Messages appear at the bottom and fade out. Stacked or compact, square or rounded: whatever fits your layout.' },
  { id: 'mic', label: 'Mic avatar', src: mic, accent: 'green', title: 'An avatar that talks with you', body: 'Upload a quiet and a talking picture, choose the motion, and Nugget animates it from your mic level.' },
]

/** How much page scroll each screen gets while the tour is pinned, in viewport heights. */
const TOUR_STEP_VH = 70

/**
 * On desktop the tour pins to the viewport and scrolling walks through the screens (tabs jump to that
 * scroll position). On smaller screens it's a plain tab strip.
 */
function Tour() {
  const [active, setActive] = useState(0)
  const pinned = useMediaQuery('(min-width: 1024px)')
  const outer = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })

  // Warm the cache so each wipe shows a loaded screenshot, not an empty frame.
  useEffect(() => {
    for (const x of SCREENS) new Image().src = x.src
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!pinned) return
    const i = Math.min(SCREENS.length - 1, Math.max(0, Math.floor(p * SCREENS.length)))
    setActive((cur) => (cur === i ? cur : i))
  })

  function choose(i: number) {
    const el = outer.current
    if (!pinned || !el) return setActive(i)
    // Land in the middle of that screen's stretch of scroll.
    const top = el.getBoundingClientRect().top + window.scrollY
    const travel = el.offsetHeight - window.innerHeight
    scrollToY(top + ((i + 0.5) / SCREENS.length) * travel)
  }

  const s = SCREENS[active]
  const count = `${String(active + 1).padStart(2, '0')} of ${String(SCREENS.length).padStart(2, '0')}`

  return (
    <section id="tour" className="mx-auto max-w-[1440px] border-x pt-16 md:pt-24">
      <div ref={outer} style={pinned ? { height: `calc(${SCREENS.length * TOUR_STEP_VH}vh + 100vh)` } : undefined}>
        <div className={clsx(pinned && 'sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col')}>
          <SectionStrip index="03" label="Tour" right={count} />
          <div className="grid min-h-0 flex-1 lg:grid-cols-[320px_1fr]">
            <LayoutGroup id="tour-tabs">
              <div className="relative flex overflow-x-auto border-b [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:border-r lg:border-b-0" role="tablist" aria-label="App screens">
                {SCREENS.map((x, i) => (
                  <button
                    key={x.id}
                    role="tab"
                    aria-selected={i === active}
                    aria-controls="tour-panel"
                    onClick={() => choose(i)}
                    className={clsx(
                      'label-mono relative flex h-12 shrink-0 items-center gap-3 border-r px-4 text-left transition-colors duration-200 lg:h-14 lg:border-r-0 lg:border-b lg:px-6',
                      i === active ? 'text-background' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {i === active && (
                      <motion.span layoutId="tour-active" className="absolute inset-0 bg-foreground" transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }} />
                    )}
                    <span className={clsx('relative size-2 shrink-0', ACCENT[x.accent].bg)} />
                    <span className="relative whitespace-nowrap">{x.label}</span>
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
            <div id="tour-panel" role="tabpanel" className="relative grid min-h-0 min-w-0 p-4 md:p-10">
              <AnimatePresence initial={false}>
                <motion.div
                  key={s.id}
                  className={clsx('min-w-0 [grid-area:1/1]', ACCENT[s.accent].text)}
                  initial={{ opacity: 0, y: 28, clipPath: 'inset(0% 0% 100% 0%)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.7, ease: EASE_OUT } }}
                  exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE_OUT } }}
                >
                  <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
                    <h3 className="font-display text-3xl font-bold leading-none tracking-tight md:text-4xl">{s.title}</h3>
                    <p className="max-w-md text-[15px] leading-snug text-muted-foreground">{s.body}</p>
                  </div>
                  <div style={pinned ? { maxWidth: 'calc((100vh - 17rem) * 1.6)' } : undefined}>
                    <Figure src={s.src} caption={`${String(active + 1).padStart(2, '0')} / ${s.label}`} />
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

const STEPS: { accent: Accent; icon: Icon; title: string; body: string }[] = [
  { accent: 'amber', icon: DownloadSimple, title: 'Install Nugget', body: 'Download the installer for Windows, or the AppImage for Linux. Updates arrive inside the app.' },
  { accent: 'crimson', icon: Broadcast, title: 'Connect your live', body: 'Type your TikTok username and press Connect. Nugget starts listening as soon as you go live.' },
  { accent: 'blue', icon: SquaresFour, title: 'Add it to OBS', body: 'Copy an overlay link and paste it as a Browser Source. Backgrounds are transparent, sized 1920×1080.' },
]

function Setup() {
  const listRef = useRef<HTMLOListElement>(null)
  // A crimson line is drawn along the top of the steps as you scroll through them.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.85', 'end 0.55'] })
  return (
    <section id="setup" className="mx-auto max-w-[1440px] border-x pt-16 md:pt-24">
      <SectionStrip index="04" label="Setup" right="About two minutes" />
      <div className="px-4 py-10 md:px-10 md:py-14">
        <Words
          parts={[['Three steps to'], ['going live.', 'text-acc-crimson']]}
          className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[0.95] tracking-tight"
        />
      </div>
      <ol ref={listRef} className="relative grid border-t md:grid-cols-3">
        <motion.span aria-hidden className="absolute inset-x-0 -top-px h-0.5 origin-left bg-acc-crimson" style={{ scaleX: scrollYProgress }} />
        {STEPS.map((st, i) => {
          const Icon = st.icon
          return (
            <li key={st.title} className="border-b md:border-r md:last:border-r-0">
              <Appear delay={i * 0.12} className="flex h-full flex-col gap-5 p-5 md:p-8">
                <div className="flex items-center justify-between">
                  <NumBadge n={`0${i + 1}`} accent={st.accent} />
                  <Icon className={clsx('size-7', ACCENT[st.accent].text)} weight="light" />
                </div>
                <h3 className="font-display text-2xl font-bold leading-none tracking-tight">{st.title}</h3>
                <p className="text-[15px] leading-snug text-muted-foreground">{st.body}</p>
              </Appear>
            </li>
          )
        })}
      </ol>
      <div className="border-b px-4 py-5 md:px-10">
        <p className="label-mono flex flex-wrap items-center gap-2 text-muted-foreground">
          <span className="text-foreground">Example overlay link</span>
          <code className="border bg-sidebar px-2 py-1 font-mono text-[12px] normal-case tracking-normal text-foreground">http://127.0.0.1:3939/overlay/gifts</code>
        </p>
      </div>
    </section>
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
    <section className="mx-auto max-w-[1440px] border-x pt-16 md:pt-24">
      <SectionStrip index="05" label={RELEASED ? 'Download' : 'Coming soon'} right="Made with a nugget" />
      <motion.div ref={ref} style={{ clipPath }} className="relative overflow-hidden border-b">
        <motion.img src={nuggetBg} alt="" loading="lazy" style={{ scale }} className="block h-56 w-full object-cover sm:h-72 md:h-96" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </motion.div>
      <div className="grid gap-8 px-4 py-12 md:px-10 md:py-16 lg:grid-cols-[1fr_auto] lg:items-end">
        <Words
          parts={RELEASED ? [['Ready when'], ['you are.', 'text-acc-amber']] : [['Almost'], ['out of the oven.', 'text-acc-amber']]}
          className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight"
        />
        <Appear delay={0.3}>
          <DownloadButtons />
        </Appear>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mx-auto max-w-[1440px] border-x border-t">
      <div className="label-mono flex flex-col gap-4 px-4 py-6 text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-10">
        <span className="flex items-center gap-2.5">
          <span className={clsx('size-2', RELEASED ? 'bg-acc-green' : 'bg-acc-amber')} />
          {RELEASED ? `Nugget v${DOWNLOADS.windows.version}` : 'Nugget · Coming soon'}
        </span>
        <span className="normal-case tracking-normal text-[12px]">Not affiliated with TikTok or OBS Project.</span>
      </div>
    </footer>
  )
}
