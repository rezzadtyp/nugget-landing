import clsx from 'clsx'
import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { useT } from '../i18n'
import { TAGS } from './overlays'

/** Search box and tag chips. `active` is a tag or null for "all". */
export function GalleryFilterBar({
  query,
  onQuery,
  tag,
  onTag,
  resultCount,
}: {
  query: string
  onQuery: (v: string) => void
  tag: string | null
  onTag: (t: string | null) => void
  resultCount: number
}) {
  const t = useT()
  return (
    <div className="flex flex-col gap-4 border-b px-4 py-5 md:px-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex h-10 flex-1 items-center gap-2 border bg-background px-3 focus-within:border-foreground/40">
          <MagnifyingGlass className="size-4 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={t({ en: 'Search overlays', id: 'Cari overlay' })}
            className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button type="button" onClick={() => onQuery('')} aria-label={t({ en: 'Clear search', id: 'Hapus pencarian' })} className="text-muted-foreground hover:text-foreground">
              <X className="size-3.5" />
            </button>
          )}
        </label>
        <span className="label-mono text-[10px] text-muted-foreground">
          {resultCount} {t({ en: 'overlays', id: 'overlay' })}
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <TagChip active={tag === null} onClick={() => onTag(null)} label={t({ en: 'All', id: 'Semua' })} />
        {TAGS.map((tg) => (
          <TagChip key={tg} active={tag === tg} onClick={() => onTag(tag === tg ? null : tg)} label={tg} />
        ))}
      </div>
    </div>
  )
}

function TagChip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={clsx(
        'tag px-2 py-1 text-[9px] transition-colors',
        active ? 'border-foreground bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
      )}
    >
      {label}
    </button>
  )
}