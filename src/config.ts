/** Flip to true to show the real download buttons; while false the page says "Coming soon". */
export const RELEASED = false

/** Where the installers live (same bucket the in-app updater reads). Bump the versions after each release. */
export const RELEASES = '..'
export const DOWNLOADS = {
  windows: { version: '0.1.12', file: 'Nugget-0.1.12-win-x64.exe', label: 'Windows', note: '64-bit installer' },
  linux: { version: '0.1.10', file: 'Nugget-0.1.10-linux-x86_64.AppImage', label: 'Linux', note: 'AppImage' },
} as const
export const downloadUrl = (os: keyof typeof DOWNLOADS) => `${RELEASES}/${DOWNLOADS[os].file}`

export type Accent = 'blue' | 'coral' | 'violet' | 'amber' | 'crimson' | 'pink' | 'green'

/** Spelled out so Tailwind can see every class. */
export const ACCENT: Record<Accent, { bg: string; text: string; border: string; soft: string }> = {
  blue: { bg: 'bg-acc-blue', text: 'text-acc-blue', border: 'border-acc-blue/50', soft: 'bg-acc-blue/10' },
  coral: { bg: 'bg-acc-coral', text: 'text-acc-coral', border: 'border-acc-coral/50', soft: 'bg-acc-coral/10' },
  violet: { bg: 'bg-acc-violet', text: 'text-acc-violet', border: 'border-acc-violet/50', soft: 'bg-acc-violet/10' },
  amber: { bg: 'bg-acc-amber', text: 'text-acc-amber', border: 'border-acc-amber/50', soft: 'bg-acc-amber/10' },
  crimson: { bg: 'bg-acc-crimson', text: 'text-acc-crimson', border: 'border-acc-crimson/50', soft: 'bg-acc-crimson/10' },
  pink: { bg: 'bg-acc-pink', text: 'text-acc-pink', border: 'border-acc-pink/50', soft: 'bg-acc-pink/10' },
  green: { bg: 'bg-acc-green', text: 'text-acc-green', border: 'border-acc-green/50', soft: 'bg-acc-green/10' },
}
