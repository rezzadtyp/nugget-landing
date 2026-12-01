import clsx from 'clsx'
import { MotionConfig } from 'motion/react'
import { AppleLogo, ArrowDown, LinuxLogo, WindowsLogo, type Icon } from '@phosphor-icons/react'
import { DOWNLOADS, downloadUrl } from './config'
import { SectionStrip } from './ui'
import { Appear, Words } from './motion'
import { Footer, Header, Setup } from './shared'
import { useDocumentTitle, useT, type Tr } from './i18n'
import { useSmoothScroll } from './smooth'

interface Platform {
  id: string
  name: string
  icon: Icon
  /** Missing while the platform isn't out yet. */
  os?: keyof typeof DOWNLOADS
  requires: Tr
}

const PLATFORMS: Platform[] = [
  { id: 'windows', name: 'Windows', icon: WindowsLogo, os: 'windows', requires: { en: 'Windows 10 or 11, 64-bit', id: 'Windows 10 atau 11, 64-bit' } },
  { id: 'linux', name: 'Linux', icon: LinuxLogo, os: 'linux', requires: { en: 'x86_64, most modern distros', id: 'x86_64, kebanyakan distro modern' } },
  { id: 'macos', name: 'macOS', icon: AppleLogo, requires: { en: 'Apple silicon and Intel', id: 'Apple silicon dan Intel' } },
]

export default function DownloadPage() {
  useSmoothScroll()
  useDocumentTitle({ en: 'Download Nugget for Windows & Linux — TikTok LIVE Toolkit', id: 'Unduh Nugget untuk Windows & Linux — Toolkit TikTok LIVE' })
  const t = useT()
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <section id="download" className="mx-auto max-w-[1440px] border-x">
          <SectionStrip index="01" label={t({ en: 'Download', id: 'Unduh' })} right={`${t({ en: 'Latest', id: 'Terbaru' })} v${DOWNLOADS.windows.version}`} />
          <div className="grid gap-8 px-4 pb-14 pt-16 md:px-10 md:pb-20 md:pt-24 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <Words
              as="h1"
              now
              parts={[[t({ en: 'Download', id: 'Unduh' })], ['Nugget.', 'text-acc-amber']]}
              className="font-display text-[clamp(2.75rem,8vw,6rem)] font-bold leading-[1] tracking-tight"
            />
            <p className="rise max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:200ms]">
              {t({
                en: 'Free to use, no account needed. Install it once and updates arrive inside the app.',
                id: 'Gratis dipakai, tanpa perlu akun. Pasang sekali, lalu update datang langsung di dalam aplikasi.',
              })}
            </p>
          </div>
          <div className="grid border-t lg:grid-cols-3">
            {PLATFORMS.map((p, i) => (
              <Appear key={p.id} delay={i * 0.1} className="border-b lg:border-r lg:last:border-r-0">
                <PlatformCard p={p} primary={i === 0} />
              </Appear>
            ))}
          </div>
        </section>
        <Setup index="02" />
      </main>
      <Footer />
    </MotionConfig>
  )
}

function PlatformCard({ p, primary }: { p: Platform; primary?: boolean }) {
  const t = useT()
  const Logo = p.icon
  const d = p.os ? DOWNLOADS[p.os] : undefined
  return (
    <div className={clsx('flex h-full flex-col gap-8 p-6 md:p-10', !d && 'text-muted-foreground')}>
      <div className="flex items-center justify-between">
        <Logo className="size-10" weight="fill" />
        {d ? (
          <span className="label-mono text-muted-foreground">v{d.version}</span>
        ) : (
          <span className="label-mono border border-acc-amber/50 bg-acc-amber/10 px-2 py-1 text-[10px] leading-none text-acc-amber">{t({ en: 'Coming soon', id: 'Segera hadir' })}</span>
        )}
      </div>
      <div className="flex flex-col gap-3">
        <h2 className={clsx('font-display text-4xl font-bold leading-none tracking-tight', d && 'text-foreground')}>{p.name}</h2>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{d ? t(d.note) : t({ en: 'We are working on it.', id: 'Sedang kami kerjakan.' })}</p>
      </div>
      <dl className="flex flex-col border-t font-mono text-[13px]">
        <div className="flex justify-between gap-4 border-b py-3">
          <dt className="text-muted-foreground">{t({ en: 'Needs', id: 'Butuh' })}</dt>
          <dd className="text-right">{t(p.requires)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-b py-3">
          <dt className="text-muted-foreground">File</dt>
          <dd className="min-w-0 truncate text-right">{d ? d.file : '—'}</dd>
        </div>
      </dl>
      {d && p.os ? (
        <a
          href={downloadUrl(p.os)}
          className={clsx(
            'group label-mono mt-auto flex h-12 items-center justify-center gap-2 font-semibold transition-[opacity,background-color]',
            primary ? 'bg-foreground text-background hover:opacity-90' : 'border hover:bg-foreground/[0.06]',
          )}
        >
          {t({ en: 'Download for', id: 'Unduh untuk' })} {p.name}
          <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" weight="bold" />
        </a>
      ) : (
        <span className="label-mono mt-auto flex h-12 items-center justify-center border border-dashed">{t({ en: 'Not available yet', id: 'Belum tersedia' })}</span>
      )}
    </div>
  )
}
