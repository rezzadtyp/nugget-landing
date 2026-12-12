import { ACCENT } from '../config'
import { useT } from '../i18n'
import type { GalleryItem } from './overlays'
import { OverlayPreview } from './OverlayPreview'

/** One overlay style: the preview plus its name and tags. Clicking opens the lightbox. */
export function GalleryCard({ item, index, onOpen }: { item: GalleryItem; index: number; onOpen: (id: string) => void }) {
  const t = useT()
  const Icon = item.icon
  const a = ACCENT[item.accent]
  return (
    <button type="button" onClick={() => onOpen(item.id)} className="block w-full cursor-pointer border border-b-0 bg-background text-left transition-colors hover:bg-foreground/[0.04]" aria-label={t(item.title)}>
      <OverlayPreview item={item} className="aspect-video border-b" />
      <div className="flex flex-col gap-2 p-3">
        <div className="flex items-center gap-2">
          <span className="label-mono text-[9px] text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
          <Icon className={`size-4 ${a.text}`} weight="light" />
        </div>
        <h3 className="font-display text-sm font-bold leading-tight tracking-tight">{t(item.title)}</h3>
        <div className="flex flex-wrap gap-1">
          {item.tags.map((tag) => (
            <span key={tag} className="tag px-1.5 py-0.5 text-[8.5px] text-muted-foreground">{tag}</span>
          ))}
        </div>
      </div>
    </button>
  )
}