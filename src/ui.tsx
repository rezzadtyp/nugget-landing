import type { ReactNode } from 'react'
import clsx from 'clsx'
import { ACCENT, type Accent } from './config'

/** The coloured "01" square the app puts on every card. */
export function NumBadge({ n, accent }: { n: string; accent: Accent }) {
  const dark = accent === 'amber' || accent === 'green'
  return (
    <span className={clsx('label-mono inline-flex h-7 min-w-9 items-center justify-center px-1.5 text-xs tracking-wider', ACCENT[accent].bg, dark ? 'text-black' : 'text-white')}>
      {n}
    </span>
  )
}

/** Section heading strip: "03 / FEATURES" on the left, a readout on the right — the app's page header. */
export function SectionStrip({ index, label, right }: { index: string; label: string; right?: ReactNode }) {
  return (
    <div className="label-mono flex h-12 items-center justify-between gap-4 border-y px-4 text-muted-foreground md:px-10">
      <span>
        {index} / {label}
      </span>
      {right && <span className="hidden truncate sm:inline">{right}</span>}
    </div>
  )
}
