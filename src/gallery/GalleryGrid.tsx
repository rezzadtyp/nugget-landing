import type { GalleryItem } from './overlays'
import { GalleryCard } from './GalleryCard'

/** Responsive grid: 2 columns on mobile, 3 on tablet, 4 on desktop. */
export function GalleryGrid({ items, onOpen }: { items: GalleryItem[]; onOpen: (id: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((o, i) => (
        <GalleryCard key={o.id} item={o} index={i} onOpen={onOpen} />
      ))}
    </div>
  )
}