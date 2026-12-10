import { useRef } from 'react'
import clsx from 'clsx'
import { motion, useScroll } from 'motion/react'
import { ArrowUpRight, Broadcast, DiscordLogo, DownloadSimple, EnvelopeSimple, SignIn, SquaresFour, TiktokLogo, type Icon } from '@phosphor-icons/react'
import icon from './assets/icon.png'
import { ACCENT, COMMUNITY, DASHBOARD_URL, DOWNLOAD_PAGE, DOWNLOADS, GALLERY_PAGE, RELEASED, type Accent } from './config'
import { NumBadge, SectionStrip } from './ui'
import { Appear, ScrollProgressBar, Words } from './motion'
import { setLang, useLang, useT, type Lang, type Text, type Tr } from './i18n'

const SOON: Tr = { en: 'Coming soon', id: 'Segera hadir' }

const LANGS: { id: Lang; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'id', name: 'Bahasa Indonesia' },
]

/** EN / ID toggle. The first visit picks a language on its own (see i18n.ts); this lets people change it. */
function LangSwitch() {
  const lang = useLang()
  return (
    <div className="label-mono flex h-9 border" role="group" aria-label="Language / Bahasa">
      {LANGS.map((l) => (
        <button
          key={l.id}
          type="button"
          lang={l.id}
          title={l.name}
          aria-label={l.name}
          aria-pressed={lang === l.id}
          onClick={() => setLang(l.id)}
          className={clsx(
            'px-2.5 transition-colors',
            lang === l.id ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {l.id.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

const NAV: { href: string; label: Tr }[] = [
  { href: '#features', label: { en: 'Features', id: 'Fitur' } },
  { href: '#tour', label: { en: 'Tour', id: 'Tur' } },
  { href: '#pricing', label: { en: 'Pricing', id: 'Harga' } },
  { href: '#setup', label: { en: 'Setup', id: 'Cara mulai' } },
  { href: GALLERY_PAGE, label: { en: 'Gallery', id: 'Galeri' } },
]

/** Section anchors (#...) need the landing page in front of them when we're on another page; real paths stay as-is. */
const navHref = (href: string, base: string) => (href.startsWith('#') ? base + href : href)

function Logo({ home }: { home?: boolean }) {
  const t = useT()
  return (
    <a href={home ? '#top' : '/'} className="flex items-center gap-2.5" aria-label={t({ en: 'Nugget home', id: 'Beranda Nugget' })}>
      <img src={icon} alt="" width={28} height={28} className="size-7" />
      <span className="font-display text-lg font-bold tracking-tight">NUGGET</span>
    </a>
  )
}

export function Header({ home }: { home?: boolean }) {
  const t = useT()
  // On the landing page the nav scrolls in place; elsewhere it goes back to the landing page first.
  const base = home ? '' : '/'
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-6 px-4 md:px-10">
        <Logo home={home} />
        <nav className="hidden items-center md:flex" aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.href} href={navHref(n.href, base)} className="label-mono px-4 py-2 text-muted-foreground transition-colors hover:text-foreground">
              {t(n.label)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
        <LangSwitch />
        <a
          href={DASHBOARD_URL}
          className="label-mono flex h-9 items-center gap-2 border px-4 text-foreground transition-colors hover:bg-foreground/[0.06]"
        >
          <SignIn className="size-4" weight="bold" />
          {t({ en: 'Sign in', id: 'Masuk' })}
        </a>
        {RELEASED ? (
          <a
            href={DOWNLOAD_PAGE}
            className="label-mono hidden h-9 sm:flex items-center gap-2 bg-foreground px-4 font-medium text-background transition-opacity hover:opacity-90"
          >
            <DownloadSimple className="size-4" weight="bold" />
            {t({ en: 'Download', id: 'Unduh' })}
          </a>
        ) : (
          <span className="label-mono hidden h-9 sm:flex items-center gap-2 border border-acc-amber/50 px-4 text-acc-amber">
            <span className="size-1.5 animate-pulse bg-acc-amber motion-reduce:animate-none" />
            {t(SOON)}
          </span>
        )}
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  )
}

const STEPS: { accent: Accent; icon: Icon; title: Tr; body: Tr }[] = [
  {
    accent: 'amber',
    icon: DownloadSimple,
    title: { en: 'Install Nugget', id: 'Pasang Nugget' },
    body: {
      en: 'Download the installer for Windows, or the AppImage for Linux. Updates arrive inside the app.',
      id: 'Unduh installer untuk Windows, atau AppImage untuk Linux. Update datang langsung di dalam aplikasi.',
    },
  },
  {
    accent: 'crimson',
    icon: Broadcast,
    title: { en: 'Connect your live', id: 'Hubungkan live kamu' },
    body: {
      en: 'Type your TikTok username and press Connect. Nugget starts listening as soon as you go live.',
      id: 'Ketik username TikTok kamu lalu tekan Connect. Nugget mulai mendengarkan begitu kamu live.',
    },
  },
  {
    accent: 'blue',
    icon: SquaresFour,
    title: { en: 'Add it to OBS/TTLS', id: 'Tambahkan ke OBS/TTLS' },
    body: {
      en: 'Copy an overlay link and paste it as a Browser Source. Backgrounds are transparent, sized 1920×1080.',
      id: 'Salin link overlay dan tempel sebagai Browser Source. Latarnya transparan, berukuran 1920×1080.',
    },
  },
]

export function Setup({ index = '05' }: { index?: string }) {
  const t = useT()
  const listRef = useRef<HTMLOListElement>(null)
  // A crimson line is drawn along the top of the steps as you scroll through them.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.85', 'end 0.55'] })
  return (
    <section id="setup" className="mx-auto max-w-[1440px] border-x pt-24 md:pt-36">
      <SectionStrip index={index} label={t({ en: 'Setup', id: 'Cara mulai' })} right={t({ en: 'About two minutes', id: 'Sekitar dua menit' })} />
      <div className="px-4 py-14 md:px-10 md:py-20">
        <Words
          parts={[[t({ en: 'Three steps to', id: 'Tiga langkah untuk' })], [t({ en: 'going live.', id: 'mulai live.' }), 'text-acc-crimson']]}
          className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-tight"
        />
      </div>
      <ol ref={listRef} className="relative grid border-t md:grid-cols-3">
        <motion.span aria-hidden className="absolute inset-x-0 -top-px h-0.5 origin-left bg-acc-crimson" style={{ scaleX: scrollYProgress }} />
        {STEPS.map((st, i) => {
          const Icon = st.icon
          return (
            <li key={st.title.en} className="border-b md:border-r md:last:border-r-0">
              <Appear delay={i * 0.12} className="flex h-full flex-col gap-6 p-6 md:p-10">
                <div className="flex items-center justify-between">
                  <NumBadge n={`0${i + 1}`} accent={st.accent} />
                  <Icon className={clsx('size-7', ACCENT[st.accent].text)} weight="light" />
                </div>
                <h3 className="font-display text-2xl font-bold leading-none tracking-tight">{t(st.title)}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{t(st.body)}</p>
              </Appear>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

const SOCIALS: { label: string; handle: Text; href: string; icon: Icon; accent: Accent }[] = [
  { label: 'Discord', handle: { en: 'Chat with other streamers', id: 'Ngobrol dengan streamer lain' }, href: COMMUNITY.discord, icon: DiscordLogo, accent: 'violet' },
  { label: 'TikTok', handle: { en: 'Tips, updates and clips', id: 'Tips, update, dan klip' }, href: COMMUNITY.tiktok, icon: TiktokLogo, accent: 'pink' },
  { label: 'Email', handle: COMMUNITY.email, href: `mailto:${COMMUNITY.email}`, icon: EnvelopeSimple, accent: 'amber' },
]

function Community() {
  const t = useT()
  return (
    <div className="grid gap-8 border-b px-4 py-12 md:px-10 md:py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
      <div className="flex flex-col gap-3">
        <span className="label-mono text-muted-foreground">{t({ en: 'Community', id: 'Komunitas' })}</span>
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.02] tracking-tight">
          {t({ en: 'Join the', id: 'Gabung ke' })} <span className="text-acc-amber">{t({ en: 'community.', id: 'komunitas.' })}</span>
        </h2>
        <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
          {t({
            en: 'Ask questions, share your setup and hear about new features first.',
            id: 'Tanya-tanya, pamerkan setup kamu, dan jadi yang pertama tahu fitur baru.',
          })}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        {SOCIALS.map((x) => {
          const Logo = x.icon
          const external = !x.href.startsWith('mailto:')
          return (
            <a
              key={x.label}
              href={x.href}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              className="group flex h-16 min-w-0 items-center gap-3 border px-4 transition-colors hover:bg-foreground/[0.06] sm:min-w-52"
            >
              <Logo className={clsx('size-6 shrink-0', ACCENT[x.accent].text)} weight="fill" />
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="label-mono font-semibold">{x.label}</span>
                <span className="truncate font-mono text-[11px] text-muted-foreground">{t(x.handle)}</span>
              </span>
              <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" weight="bold" />
            </a>
          )
        })}
      </div>
    </div>
  )
}

const SITE_LINKS: { href: string; label: Tr }[] = [
  ...NAV,
  { href: DOWNLOAD_PAGE, label: { en: 'Download', id: 'Unduh' } },
  { href: DASHBOARD_URL, label: { en: 'Account', id: 'Akun' } },
]

export function Footer({ home }: { home?: boolean }) {
  const t = useT()
  const base = home ? '' : '/'
  return (
    <footer className="mx-auto max-w-[1440px] border-x border-t">
      <Community />
      <nav aria-label={t({ en: 'Site', id: 'Situs' })} className="label-mono flex flex-wrap gap-x-8 gap-y-3 border-b px-4 py-6 md:px-10">
        <a href={home ? '#top' : '/'} className="text-muted-foreground transition-colors hover:text-foreground">
          {t({ en: 'Home', id: 'Beranda' })}
        </a>
        {SITE_LINKS.map((l) => (
          <a key={l.href} href={navHref(l.href, base)} className="text-muted-foreground transition-colors hover:text-foreground">
            {t(l.label)}
          </a>
        ))}
      </nav>
      <div className="label-mono flex flex-col gap-4 px-4 py-8 text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-10">
        <span className="flex items-center gap-2.5">
          <span className={clsx('size-2', RELEASED ? 'bg-acc-green' : 'bg-acc-amber')} />
          {RELEASED ? `Nugget v${DOWNLOADS.windows.version}` : `Nugget · ${t(SOON)}`}
        </span>
        <span className="normal-case tracking-normal text-[12px]">{t({ en: 'Not affiliated with TikTok or OBS Project.', id: 'Tidak berafiliasi dengan TikTok maupun OBS Project.' })}</span>
      </div>
    </footer>
  )
}
