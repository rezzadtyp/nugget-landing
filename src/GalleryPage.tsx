import { useMemo, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Footer, Header } from './shared'
import { SectionStrip } from './ui'
import { Words } from './motion'
import { useDocumentTitle, useT } from './i18n'
import { useSmoothScroll } from './smooth'
import { ALL_ITEMS, CATEGORIES, type GalleryItem } from './gallery/overlays'
import { GalleryGrid } from './gallery/GalleryGrid'
import { GalleryFilterBar } from './gallery/GalleryFilterBar'
import { GalleryModal } from './gallery/GalleryModal'

const pad = (n: number) => String(n).padStart(2, '0')

export default function GalleryPage() {
  useSmoothScroll()
  useDocumentTitle({ en: 'Nugget Overlay Gallery', id: 'Galeri Overlay Nugget' })
  const t = useT()
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState<string | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)

  const filtered = query.trim() !== '' || tag !== null
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_ITEMS.filter(
      (o) =>
        (!tag || o.tags.includes(tag)) &&
        (!q || o.title.en.toLowerCase().includes(q) || o.title.id.toLowerCase().includes(q) || o.tags.some((x) => x.includes(q))),
    )
  }, [query, tag])

  const open: GalleryItem | null = openId ? (ALL_ITEMS.find((o) => o.id === openId) ?? null) : null

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <section id="gallery" className="mx-auto max-w-[1440px] border-x">
          {/*<SectionStrip index="01" label={t({ en: 'Gallery', id: 'Galeri' })} right={`${ALL_ITEMS.length} ${t({ en: 'overlays', id: 'overlay' })}`} />*/}
          <div className="grid gap-8 px-4 pb-10 pt-16 md:px-10 md:pb-14 md:pt-24 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <Words
              as="h1"
              now
              parts={[[t({ en: 'Overlay', id: 'Overlay' })], [t({ en: 'gallery.', id: 'galeri.' }), 'text-acc-amber']]}
              className="font-display text-[clamp(2.75rem,8vw,6rem)] font-bold leading-[1] tracking-tight"
            />
            <p className="rise max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:200ms]">
              {t({
                en: 'Every OBS overlay Nugget can render, grouped by kind. Pick a look, open the app, and it goes live in your stream.',
                id: 'Semua overlay OBS yang bisa dirender Nugget, dikelompokkan per jenis. Pilih tampilan, buka aplikasinya, dan langsung tampil di stream kamu.',
              })}
            </p>
          </div>
          <GalleryFilterBar query={query} onQuery={setQuery} tag={tag} onTag={setTag} resultCount={shown.length} />
        </section>

        {filtered ? (
          <section className="mx-auto max-w-[1440px] border-x">
            <SectionStrip index="02" label={t({ en: 'Results', id: 'Hasil' })} />
            <div className="px-4 py-10 md:px-10 md:py-14">
              {shown.length ? <GalleryGrid items={shown} onOpen={setOpenId} /> : <EmptyState onReset={() => { setQuery(''); setTag(null) }} />}
            </div>
          </section>
        ) : (
          CATEGORIES.map((cat, i) => (
            <section key={cat.id} className="mx-auto max-w-[1440px] border-x">
              <SectionStrip index={pad(i + 1)} label={t(cat.title)} right={t(cat.blurb)} />
              <div className="px-4 py-8 md:px-10 md:py-10">
                <GalleryGrid items={cat.items} onOpen={setOpenId} />
              </div>
            </section>
          ))
        )}
      </main>
      <Footer />
      <GalleryModal item={open} onClose={() => setOpenId(null)} />
    </MotionConfig>
  )
}

function EmptyState({ onReset }: { onReset: () => void }) {
  const t = useT()
  return (
    <div className="flex flex-col items-center gap-4 border border-dashed px-6 py-16 text-center">
      <p className="text-[15px] text-muted-foreground">{t({ en: 'No overlays match that.', id: 'Tidak ada overlay yang cocok.' })}</p>
      <button type="button" onClick={onReset} className="label-mono flex h-10 items-center border px-4 text-foreground transition-colors hover:bg-foreground/[0.06]">
        {t({ en: 'Clear filters', id: 'Hapus filter' })}
      </button>
    </div>
  )
}
