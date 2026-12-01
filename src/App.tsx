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
import { useDocumentTitle, useT, type Text, type Tr } from './i18n'

export default function App() {
  useSmoothScroll()
  useDocumentTitle({ en: 'Nugget — TikTok LIVE Toolkit with OBS Overlays & Alerts', id: 'Nugget — Toolkit TikTok LIVE dengan Overlay OBS & Alert' })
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
      <Footer home />
    </MotionConfig>
  )
}

/** Shown instead of the download buttons until the first public release. */
function ComingSoon({ id }: { id?: string }) {
  const t = useT()
  return (
    <div id={id} className="flex h-14 max-w-md items-center gap-4 border border-acc-amber/50 bg-acc-amber/10 px-5">
      <span className="size-2 shrink-0 animate-pulse bg-acc-amber motion-reduce:animate-none" />
      <span className="flex flex-col leading-tight">
        <span className="label-mono font-semibold text-acc-amber">{t(SOON)}</span>
        <span className="font-mono text-[11px] text-muted-foreground">{t({ en: 'Windows & Linux · macOS soon', id: 'Windows & Linux · macOS menyusul' })}</span>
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
  const t = useT()
  if (!RELEASED) return <ComingSoon id={id} />
  return (
    <a
      id={id}
      href={DOWNLOAD_PAGE}
      className="group label-mono inline-flex h-14 w-fit items-center gap-3 bg-foreground px-6 font-semibold text-background transition-opacity hover:opacity-90"
    >
      <DownloadSimple className="size-5" weight="bold" />
      {t({ en: 'Download now', id: 'Unduh sekarang' })}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" weight="bold" />
    </a>
  )
}

/** A screenshot in a hairline frame with a mono caption, like a figure in a technical drawing. */
function Figure({ src, caption, className, eager }: { src: string; caption: string; className?: string; eager?: boolean }) {
  const t = useT()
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
        alt={`${t({ en: 'Nugget app', id: 'Aplikasi Nugget' })} — ${caption.toLowerCase()}`}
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
  const t = useT()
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
        <span className="hidden sm:inline">{t({ en: 'Desktop app · Windows & Linux · macOS soon', id: 'Aplikasi desktop · Windows & Linux · macOS menyusul' })}</span>
      </div>

      <motion.div ref={textRef} style={{ y: textY, opacity: textOpacity }} className="grid gap-12 px-4 pb-16 pt-16 md:px-10 md:pb-20 md:pt-28 lg:gap-16 lg:grid-cols-[1.15fr_1fr] lg:items-end">
        <div>
          <div className="rise mb-8 flex flex-wrap gap-2">
            <span className="tag border-acc-amber/50 text-acc-amber">{t({ en: 'For TikTok LIVE', id: 'Untuk TikTok LIVE' })}</span>
            <span className="tag text-muted-foreground">{t({ en: 'OBS overlays', id: 'Overlay OBS' })}</span>
            <span className="tag text-muted-foreground">{t({ en: 'Runs on your PC', id: 'Jalan di PC kamu' })}</span>
          </div>
          <Words
            as="h1"
            now
            delay={0.1}
            parts={[[t({ en: 'Your live,', id: 'Live kamu,' })], [t({ en: 'on autopilot.', id: 'jalan otomatis.' }), 'block text-acc-amber']]}
            className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[1] tracking-tight"
          />
        </div>
        <div className="rise flex flex-col gap-10 [animation-delay:350ms]">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {t({
              en: 'Nugget is a free desktop toolkit that connects to your TikTok LIVE and turns likes, gifts, follows and chat into on-stream moments: alerts, leaderboards, goals, song requests and a talking avatar, all as OBS browser sources.',
              id: 'Nugget adalah toolkit desktop gratis yang terhubung ke TikTok LIVE kamu dan mengubah like, gift, follow, dan chat jadi momen seru di stream: alert, leaderboard, target, request lagu, dan avatar yang ikut bicara, semuanya sebagai browser source OBS.',
            })}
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
          <Figure src={overview} caption={t({ en: '01 / Overview', id: '01 / Ringkasan' })} eager />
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

const SOON: Tr = { en: 'Coming soon', id: 'Segera hadir' }

const FACTS: { value: number; label: Tr }[] = [
  { value: 17, label: { en: 'Pages of tools', id: 'Halaman fitur' } },
  { value: 12, label: { en: 'OBS overlays', id: 'Overlay OBS' } },
  { value: 11, label: { en: 'Chat overlay themes', id: 'Tema overlay chat' } },
  { value: 2, label: { en: 'Platforms: Win + Linux', id: 'Platform: Win + Linux' } },
]

function Facts() {
  const t = useT()
  return (
    <section className="mx-auto grid max-w-[1440px] grid-cols-2 border-x border-t md:grid-cols-4" aria-label={t({ en: 'At a glance', id: 'Sekilas' })}>
      {FACTS.map((f, i) => (
        <Appear key={f.value + f.label.en} delay={i * 0.08} className={clsx('flex flex-col gap-3 border-b px-4 py-8 md:px-10 md:py-12', i % 2 === 0 && 'border-r', i === 1 && 'md:border-r', i === 2 && 'md:border-r')}>
          <CountUp to={f.value} className="font-display text-4xl font-bold leading-none tabular-nums md:text-5xl" />
          <span className="label-mono text-muted-foreground">{t(f.label)}</span>
        </Appear>
      ))}
    </section>
  )
}

interface Feature {
  accent: Accent
  icon: Icon
  kind: Text
  /** The title is `a` plus `b` in the accent colour; a `b` starting with a lowercase letter is joined without a space. */
  a: Text
  b: Text
  body: Tr
  tags: Tr<string[]>
  pro?: boolean
}

const AUTOMATION: Tr = { en: 'Automation', id: 'Otomasi' }

const FEATURES: Feature[] = [
  {
    accent: 'crimson',
    icon: SquaresFour,
    kind: 'Stream',
    a: { en: 'Live', id: 'Tracker' },
    b: { en: 'Trackers', id: 'Live' },
    body: {
      en: 'Likes, new followers and diamonds counted from the moment you connect, with goals you can set and reset mid-stream.',
      id: 'Like, follower baru, dan diamond dihitung sejak kamu terhubung, dengan target yang bisa diatur dan direset di tengah stream.',
    },
    tags: { en: ['Like goal', 'Follow goal', 'Gift total'], id: ['Target like', 'Target follow', 'Total gift'] },
  },
  {
    accent: 'blue',
    icon: Lightning,
    kind: AUTOMATION,
    a: { en: 'Smart', id: 'Interaksi' },
    b: { en: 'Interactions', id: 'Pintar' },
    body: {
      en: 'Pick a trigger (a gift, a follow, a donation, a likes goal or a chat command like !wow), then what happens: an alert, a sound, an OBS scene or a keystroke.',
      id: 'Pilih pemicunya (gift, follow, donasi, target like, atau perintah chat seperti !wow), lalu apa yang terjadi: alert, suara, scene OBS, atau tombol keyboard.',
    },
    tags: { en: ['Chat commands', 'OBS scenes', 'Keystrokes'], id: ['Perintah chat', 'Scene OBS', 'Tombol keyboard'] },
  },
  {
    accent: 'crimson',
    icon: Stack,
    kind: AUTOMATION,
    a: { en: 'Game', id: 'Preset' },
    b: { en: 'Presets', id: 'Game' },
    body: {
      en: 'A set of interactions for each game. Switch presets when you switch games, and only the selected one fires.',
      id: 'Satu set interaksi untuk tiap game. Ganti preset saat ganti game, dan hanya preset yang dipilih yang aktif.',
    },
    tags: { en: ['Per game', 'One-click switch'], id: ['Per game', 'Ganti sekali klik'] },
  },
  {
    accent: 'coral',
    icon: Waveform,
    kind: AUTOMATION,
    a: 'Sound',
    b: 'board',
    body: {
      en: 'A library of short sounds with their own keyboard shortcuts. Upload your own or save them from MyInstants, and let interactions play them too.',
      id: 'Koleksi suara pendek dengan shortcut keyboard masing-masing. Unggah suaramu sendiri atau simpan dari MyInstants, dan biarkan interaksi ikut memutarnya.',
    },
    tags: { en: ['Shortcuts', 'MyInstants', 'Queue modes'], id: ['Shortcut', 'MyInstants', 'Mode antrean'] },
  },
  {
    accent: 'violet',
    icon: MusicNotes,
    kind: 'Overlay',
    a: { en: 'Song', id: 'Request' },
    b: { en: 'Requests', id: 'Lagu' },
    body: {
      en: 'Viewers request songs from chat. Nugget plays them from the app, shows what is on, and keeps your blacklist and playlists in check.',
      id: 'Penonton request lagu lewat chat. Nugget memutarnya dari aplikasi, menampilkan lagu yang sedang diputar, dan menjaga blacklist serta playlist kamu.',
    },
    tags: { en: ['YouTube Music', 'Spotify import', 'Lyrics'], id: ['YouTube Music', 'Impor Spotify', 'Lirik'] },
  },
  {
    accent: 'amber',
    icon: Crown,
    kind: 'Overlay',
    a: 'Top',
    b: 'Leaderboards',
    body: {
      en: 'Top likers and top gifters ranked live, a like goal bar, and a scrolling gift ticker for the bottom of the stream.',
      id: 'Peringkat liker dan gifter teratas secara live, bar target like, dan ticker gift berjalan untuk bagian bawah stream.',
    },
    tags: { en: ['Likes', 'Diamonds', 'Gift ticker'], id: ['Like', 'Diamond', 'Ticker gift'] },
  },
  {
    accent: 'pink',
    icon: ChatCircleText,
    kind: 'Overlay',
    a: { en: 'Chat', id: 'Tema' },
    b: { en: 'Themes', id: 'Chat' },
    body: {
      en: 'Chat on your stream in eleven looks, from clean and square to HUD, comic, arcade and RPG, with names coloured by viewer role.',
      id: 'Chat tampil di stream dalam sebelas gaya, dari yang bersih dan kotak sampai HUD, komik, arcade, dan RPG, dengan warna nama sesuai peran penonton.',
    },
    tags: { en: ['11 themes', 'Role colours'], id: ['11 tema', 'Warna peran'] },
  },
  {
    accent: 'pink',
    icon: SpeakerHigh,
    kind: AUTOMATION,
    a: 'Chat',
    b: 'TTS',
    body: {
      en: 'Read chat comments aloud through OBS, so you can answer viewers without taking your eyes off the game.',
      id: 'Komentar chat dibacakan lewat OBS, jadi kamu bisa membalas penonton tanpa mengalihkan mata dari game.',
    },
    tags: { en: ['Voices', 'Filters'], id: ['Pilihan suara', 'Filter'] },
  },
  {
    accent: 'green',
    icon: Microphone,
    kind: 'Overlay',
    a: { en: 'Mic', id: 'Avatar' },
    b: { en: 'Avatar', id: 'Mic' },
    body: {
      en: 'A picture that reacts when you talk: bounce, shake, pulse or glow. Nothing is recorded; only your loudness drives it.',
      id: 'Gambar yang bereaksi saat kamu bicara: memantul, bergetar, berdenyut, atau bersinar. Tidak ada yang direkam; hanya keras suaramu yang menggerakkannya.',
    },
    tags: { en: ['PNG / GIF', 'No webcam'], id: ['PNG / GIF', 'Tanpa webcam'] },
    pro: true,
  },
  {
    accent: 'coral',
    icon: HandCoins,
    kind: { en: 'Integrations', id: 'Integrasi' },
    a: { en: 'Donation', id: 'Alert' },
    b: { en: 'Alerts', id: 'Donasi' },
    body: {
      en: 'Hook up Saweria and Sociabuzz, and donations land in the same feed and trigger the same interactions as gifts.',
      id: 'Hubungkan Saweria dan Sociabuzz, lalu donasi masuk ke feed yang sama dan memicu interaksi yang sama seperti gift.',
    },
    tags: { en: ['Saweria', 'Sociabuzz'], id: ['Saweria', 'Sociabuzz'] },
  },
  {
    accent: 'blue',
    icon: AppWindow,
    kind: 'Stream',
    a: { en: 'Live', id: 'Jendela' },
    b: { en: 'Window', id: 'Live' },
    body: {
      en: 'Pop the live numbers, chat and viewer list out into their own small window, and pin it on top of your game.',
      id: 'Pisahkan angka live, chat, dan daftar penonton ke jendela kecil sendiri, lalu sematkan di atas game kamu.',
    },
    tags: { en: ['Always on top', 'Chat + viewers'], id: ['Selalu di atas', 'Chat + penonton'] },
  },
  {
    accent: 'blue',
    icon: Flask,
    kind: { en: 'Tools', id: 'Alat' },
    a: { en: 'Test', id: 'Tes' },
    b: 'Offline',
    body: {
      en: 'The Simulate panel sends mock chats, gifts, likes and follows through the real pipeline, so you can check every overlay before going live.',
      id: 'Panel Simulasi mengirim chat, gift, like, dan follow tiruan lewat jalur yang sama dengan aslinya, jadi kamu bisa cek semua overlay sebelum live.',
    },
    tags: { en: ['Mock events', 'No stream needed'], id: ['Event tiruan', 'Tanpa perlu live'] },
  },
]

/** Smaller things that don't need a card. */
const EXTRAS: Tr<string[]> = {
  en: ['Gift data browser', 'Encrypted backups', 'Bahasa Indonesia', 'In-app updates', 'Font & colour settings', 'Song lyrics overlay'],
  id: ['Penjelajah data gift', 'Backup terenkripsi', 'Bahasa Inggris & Indonesia', 'Update di dalam aplikasi', 'Pengaturan font & warna', 'Overlay lirik lagu'],
}

function Features() {
  const t = useT()
  return (
    <section id="features" className="mx-auto max-w-[1440px] border-x pt-24 md:pt-36">
      <SectionStrip index="02" label={t({ en: 'Features', id: 'Fitur' })} right={t({ en: 'Everything runs locally', id: 'Semua berjalan lokal' })} />
      <div className="px-4 py-14 md:px-10 md:py-20">
        <Words
          parts={[[t({ en: 'One app for the whole', id: 'Satu aplikasi untuk semua' })], [t({ en: 'stream desk.', id: 'kebutuhan stream.' }), 'text-acc-blue']]}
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
          <FeatureCell key={i} f={f} n={i + 1} />
        ))}
      </motion.div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-7 md:px-10">
        <span className="label-mono mr-2 text-foreground">{t({ en: 'Also in the box', id: 'Juga tersedia' })}</span>
        {t(EXTRAS).map((x) => (
          <span key={x} className="tag text-muted-foreground">
            {x}
          </span>
        ))}
      </div>
    </section>
  )
}

function FeatureCell({ f, n }: { f: Feature; n: number }) {
  const t = useT()
  const a = ACCENT[f.accent]
  const [first, second] = [t(f.a), t(f.b)]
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
        <span className="label-mono text-muted-foreground">{t(f.kind)}</span>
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
            {first}
            <span className={a.text}>{/^[a-z]/.test(second) ? second : ` ${second}`}</span>
          </span>
          {f.pro && <ProBadge />}
        </h3>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{t(f.body)}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {t(f.tags).map((tag) => (
            <span key={tag} className={clsx('tag', a.border, a.text)}>
              {tag}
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
  const t = useT()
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
  const count = `${String(active + 1).padStart(2, '0')} ${t({ en: 'of', id: 'dari' })} ${String(DEMOS.length).padStart(2, '0')}`

  return (
    <section id="tour" className="mx-auto max-w-[1440px] border-x pt-24 md:pt-36">
      <div ref={outer} style={pinned ? { height: `calc(${DEMOS.length * TOUR_STEP_VH}vh + 100vh)` } : undefined}>
        <div className={clsx(pinned && 'sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col')}>
          <SectionStrip index="03" label={t({ en: 'Tour', id: 'Tur' })} right={count} />
          <div className="grid min-h-0 flex-1 lg:grid-cols-[320px_1fr]">
            <LayoutGroup id="tour-tabs">
              <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col lg:border-r" role="tablist" aria-label={t({ en: 'Feature walk-throughs', id: 'Panduan fitur' })}>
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
                    <span className="relative truncate">{t(x.label)}</span>
                    <ArrowRight className={clsx('relative ml-auto hidden size-4 transition-opacity lg:block', i === active ? 'opacity-100' : 'opacity-0')} />
                  </button>
                ))}
                {/* Scroll gauge for the pinned tour, along the bottom of the tab column. */}
                {pinned && (
                  <div className="absolute inset-x-0 bottom-0 hidden h-12 flex-col justify-end gap-2 px-6 pb-5 lg:flex">
                    <span className="label-mono text-[10px] text-muted-foreground">{t({ en: 'Scroll to explore', id: 'Scroll untuk menjelajah' })}</span>
                    <div className="h-px w-full bg-foreground/15">
                      <motion.div className="h-px origin-left bg-acc-blue" style={{ scaleX: scrollYProgress }} />
                    </div>
                  </div>
                )}
              </div>
            </LayoutGroup>
            <div id="tour-panel" role="tabpanel" aria-label={t(s.title)} className="relative grid min-h-0 min-w-0 p-4 md:p-10">
              <AnimatePresence initial={false}>
                <motion.div
                  key={s.id}
                  className="min-w-0 [grid-area:1/1]"
                  initial={{ opacity: 0, y: 28, clipPath: 'inset(0% 0% 100% 0%)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.7, ease: EASE_OUT } }}
                  exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE_OUT } }}
                >
                  <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
                    <h3 className={clsx('font-display text-3xl font-bold leading-none tracking-tight md:text-4xl', ACCENT[s.accent].text)}>{t(s.title)}</h3>
                    <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">{t(s.body)}</p>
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
  term: Tr
  accent: Accent
  /** Price in rupiah; 0 for free. Coins are the in-app currency, 1 coin = Rp1.000. */
  idr: number
  coins?: number
  per?: Tr
  note: Tr
  items: Tr<string[]>
  featured?: boolean
}

const PRO_ITEMS: Tr<string[]> = {
  en: ['Everything in Free', 'Unlimited presets', 'Unlimited interactions', 'Mic Avatar overlay', 'Hide “Powered by Nugget”'],
  id: ['Semua fitur Free', 'Preset tanpa batas', 'Interaksi tanpa batas', 'Overlay Mic Avatar', 'Sembunyikan “Powered by Nugget”'],
}

const rupiah = (n: number) => `Rp${n.toLocaleString('id-ID')}`
const YEARLY_SAVING = rupiah(49_000 * 12 - 499_000)

const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    term: { en: 'Forever', id: 'Selamanya' },
    accent: 'green',
    idr: 0,
    note: { en: 'Everything you need to start. No account needed.', id: 'Semua yang kamu butuhkan untuk mulai. Tanpa perlu akun.' },
    items: {
      en: ['Every tracker, leaderboard and integration', '2 interaction presets', '5 interactions per preset', 'Soundboard, song requests and chat TTS', '“Powered by Nugget” on overlays'],
      id: ['Semua tracker, leaderboard, dan integrasi', '2 preset interaksi', '5 interaksi per preset', 'Soundboard, request lagu, dan chat TTS', '“Powered by Nugget” di overlay'],
    },
  },
  {
    id: 'pro-month',
    name: 'Pro',
    term: { en: '1 month', id: '1 bulan' },
    accent: 'amber',
    idr: 49_000,
    coins: 49,
    per: { en: '/ month', id: '/ bulan' },
    note: { en: 'Try every Pro feature for a month.', id: 'Coba semua fitur Pro selama sebulan.' },
    items: PRO_ITEMS,
  },
  {
    id: 'pro-year',
    name: 'Pro',
    term: { en: '1 year', id: '1 tahun' },
    accent: 'amber',
    idr: 499_000,
    coins: 499,
    per: { en: '/ year', id: '/ tahun' },
    note: { en: `${YEARLY_SAVING} less than paying monthly.`, id: `Hemat ${YEARLY_SAVING} dibanding bayar bulanan.` },
    items: PRO_ITEMS,
    featured: true,
  },
]

function Plans() {
  const t = useT()
  return (
    <section id="pricing" className="mx-auto max-w-[1440px] border-x pt-8 md:pt-0">
      <SectionStrip index="04" label={t({ en: 'Pricing', id: 'Harga' })} right={t({ en: 'Pay in rupiah or coins', id: 'Bayar pakai rupiah atau koin' })} />
      <div className="px-4 py-14 md:px-10 md:py-20">
        <Words
          parts={[[t({ en: 'Free to start.', id: 'Gratis untuk mulai.' })], [t({ en: 'Pro when you grow.', id: 'Pro saat makin besar.' }), 'text-acc-amber']]}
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
                <span className="label-mono border border-acc-amber/50 bg-acc-amber/10 px-2 py-1 text-[10px] leading-none text-acc-amber">{t({ en: 'Best value', id: 'Paling hemat' })}</span>
              ) : (
                p.idr > 0 && <ProBadge />
              )}
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="flex items-baseline gap-3 font-display text-4xl font-bold leading-none tracking-tight">
                <span className={ACCENT[p.accent].text}>{p.name}</span>
                <span className="label-mono text-muted-foreground">{t(p.term)}</span>
              </h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{t(p.note)}</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold leading-none tracking-tight tabular-nums">{p.idr ? rupiah(p.idr) : 'Rp0'}</span>
                {p.per && <span className="label-mono text-muted-foreground">{t(p.per)}</span>}
              </p>
              <p className="label-mono text-muted-foreground">{p.coins ? t({ en: `or ${p.coins} coins`, id: `atau ${p.coins} koin` }) : t({ en: 'No card, no account', id: 'Tanpa kartu, tanpa akun' })}</p>
            </div>
            <PlanAction plan={p} />
            <ul className="flex flex-col border-t">
              {t(p.items).map((x) => (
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
  const t = useT()
  const base = 'label-mono flex h-12 items-center justify-center gap-2 font-semibold transition-[opacity,background-color]'
  if (plan.idr === 0) {
    return RELEASED ? (
      <a href={DOWNLOAD_PAGE} className={clsx(base, 'border hover:bg-foreground/[0.06]')}>
        <DownloadSimple className="size-4" weight="bold" />
        {t({ en: 'Download free', id: 'Unduh gratis' })}
      </a>
    ) : (
      <span className={clsx(base, 'border border-dashed text-muted-foreground')}>{t(SOON)}</span>
    )
  }
  return (
    <a
      href={DASHBOARD_URL}
      className={clsx(base, plan.featured ? 'bg-acc-amber text-black hover:opacity-90' : 'bg-foreground text-background hover:opacity-90')}
    >
      {t({ en: 'Get Pro', id: 'Ambil Pro' })} · {t(plan.term)}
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
  const t = useT()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  // The banner opens outward from a narrow slit while the image settles from a zoom.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const side = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 30, 0])
  const clipPath = useTransform(side, (v) => `inset(0% ${v}% 0% ${v}%)`)
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 1.25, 1])
  return (
    <section className="mx-auto max-w-[1440px] border-x pt-24 md:pt-36">
      <SectionStrip index="06" label={RELEASED ? t({ en: 'Download', id: 'Unduh' }) : t(SOON)} right={t({ en: 'Made with a nugget', id: 'Dibuat dengan sepotong nugget' })} />
      <motion.div ref={ref} style={{ clipPath }} className="relative overflow-hidden border-b">
        <motion.img src={nuggetBg} alt="" loading="lazy" style={{ scale }} className="block h-56 w-full object-cover sm:h-72 md:h-96" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </motion.div>
      <div className="grid gap-10 px-4 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <Words
          parts={[[t({ en: 'Start your stream', id: 'Mulai stream kamu' })], [t({ en: 'today.', id: 'hari ini.' }), 'text-acc-amber']]}
          className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-tight"
        />
        <Appear delay={0.3}>
          <DownloadCta />
        </Appear>
      </div>
    </section>
  )
}

