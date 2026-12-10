/** Flip to true to show the real download buttons; while false the page says "Coming soon". */
export const RELEASED = true

/** The separate download page (download/index.html). */
export const DOWNLOAD_PAGE = '/download/'

/** The overlay gallery page (gallery/index.html). */
export const GALLERY_PAGE = '/gallery/'

/** Community links in the footer. TODO: fill in the real invite, profile and address before going live. */
export const COMMUNITY = {
  discord: 'https://discord.gg/pM7F6mWqk',
  tiktok: 'https://www.tiktok.com/@nuggetstream.my.id',
  email: 'support@nuggetstream.my.id',
}

/** The account dashboard (sign in, plan, payments). */
export const DASHBOARD_URL = 'https://dash.nuggetstream.my.id'

/** Where the installers live (same bucket the in-app updater reads). Bump the versions after each release. */
export const RELEASES = 'https://down.nuggetstream.my.id/nugget'
export const DOWNLOADS = {
  windows: { version: '1.0.2', file: 'Nugget-1.0.2-win-x64.exe', label: 'Windows', note: { en: '64-bit installer', id: 'Installer 64-bit' } },
  linux: { version: '1.0.2', file: 'Nugget-1.0.2-linux-x86_64.AppImage', label: 'Linux', note: { en: 'AppImage', id: 'AppImage' } },
} as const
/** Flip to true once the installers are uploaded; until then the download buttons go nowhere. */
export const DOWNLOAD_LINKS_READY = true
export const downloadUrl = (os: keyof typeof DOWNLOADS) => (DOWNLOAD_LINKS_READY ? `${RELEASES}/${DOWNLOADS[os].file}` : '#download')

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
