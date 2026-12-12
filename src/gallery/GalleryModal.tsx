import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowsOut, X } from '@phosphor-icons/react'
import { DASHBOARD_URL } from '../config'
import { useT } from '../i18n'
import type { GalleryItem } from './overlays'
import { OverlayPreview } from './OverlayPreview'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

/** Detail lightbox: big preview, metadata, and a CTA back into the app. */
export function GalleryModal({ item, onClose }: { item: GalleryItem | null; onClose: () => void }) {
  const t = useT()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!item) return

    // Remember what had focus so we can restore it on close.
    previouslyFocused.current = document.activeElement as HTMLElement | null

    // Move focus into the dialog.
    closeButtonRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null,
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement as HTMLElement | null

      // Contain Tab navigation within the dialog.
      if (e.shiftKey && active === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      } else if (!dialog.contains(active)) {
        // Focus somehow escaped — pull it back in.
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      // Restore focus to whatever opened the modal.
      previouslyFocused.current?.focus()
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={t(item.title)}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          <motion.div
            ref={dialogRef}
            className="relative w-full max-w-3xl border bg-background"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b px-4 py-3">
              <span className="label-mono text-[10px] text-muted-foreground">{t({ en: 'Overlay preview', id: 'Pratinjau overlay' })}</span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t({ en: 'Close', id: 'Tutup' })}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="size-4" weight="bold" />
              </button>
            </div>
            <OverlayPreview item={item} className="aspect-video border-b" />
            <div className="flex flex-col gap-4 p-5 md:flex-row md:items-end md:justify-between md:p-6">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag px-1.5 py-0.5 text-[9px] text-muted-foreground">{tag}</span>
                  ))}
                </div>
                <h2 className="font-display text-xl font-bold leading-tight tracking-tight">{t(item.title)}</h2>
                <p className="max-w-md text-[14px] leading-relaxed text-muted-foreground">{t(item.blurb)}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={DASHBOARD_URL}
                  className="label-mono flex h-10 items-center gap-2 bg-foreground px-4 font-semibold text-background transition-opacity hover:opacity-90"
                >
                  <ArrowsOut className="size-4" weight="bold" />
                  {t({ en: 'Open in Nugget', id: 'Buka di Nugget' })}
                </a>
                <button type="button" onClick={onClose} className="label-mono flex h-10 items-center gap-2 border px-4 text-foreground transition-colors hover:bg-foreground/[0.06]">
                  {t({ en: 'Close', id: 'Tutup' })} <ArrowRight className="size-4" weight="bold" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
