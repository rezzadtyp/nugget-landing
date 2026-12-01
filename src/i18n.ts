import { useEffect, useSyncExternalStore } from 'react'

export type Lang = 'en' | 'id'

/** A piece of copy in every language. `V` is usually a string, but lists of tags etc. work too. */
export type Tr<V = string> = Record<Lang, V>

const KEY = 'nugget-lang'

/** Time zones that only exist in Indonesia. Reading the zone needs no permission, unlike geolocation. */
const ID_ZONES = ['Asia/Jakarta', 'Asia/Pontianak', 'Asia/Makassar', 'Asia/Jayapura']

function saved(): Lang | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'en' || v === 'id' ? v : null
  } catch {
    return null
  }
}

/**
 * Picks the starting language without asking the visitor anything:
 * 1. a language they chose here before,
 * 2. Indonesian if any of their browser/system languages is Indonesian,
 * 3. Indonesian if their clock is set to an Indonesian time zone,
 * 4. otherwise English.
 */
function detect(): Lang {
  // Prerendering (no browser): the static HTML is English; the client re-detects on load.
  if (typeof window === 'undefined') return 'en'
  const s = saved()
  if (s) return s
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language]
  if (langs.some((l) => /^(id|in)\b/i.test(l))) return 'id'
  try {
    if (ID_ZONES.includes(Intl.DateTimeFormat().resolvedOptions().timeZone)) return 'id'
  } catch {
    /* no Intl time zone support */
  }
  return 'en'
}

let current: Lang = detect()
const listeners = new Set<() => void>()

function apply() {
  if (typeof document !== 'undefined') document.documentElement.lang = current
}
apply()

export function setLang(lang: Lang) {
  if (lang === current) return
  current = lang
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    /* private mode: the choice just won't stick */
  }
  apply()
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, () => current, () => current)
}

/** Copy that is either the same in every language (names, brands) or translated. */
export type Text = string | Tr

export function pick(x: Text, lang: Lang): string
export function pick<V>(x: Tr<V>, lang: Lang): V
export function pick(x: unknown, lang: Lang) {
  return typeof x === 'string' ? x : (x as Tr<unknown>)[lang]
}

/** Returns a picker for the current language: `t({ en: 'Hello', id: 'Halo' })`, or `t('Nugget')` for shared copy. */
export function useT() {
  const lang = useLang()
  function t(x: Text): string
  function t<V>(x: Tr<V>): V
  function t(x: unknown) {
    return pick(x as Tr<unknown>, lang)
  }
  return t
}

/** Keeps the browser tab title in the current language. */
export function useDocumentTitle(title: Tr) {
  const text = pick(title, useLang())
  useEffect(() => {
    document.title = text
  }, [text])
}
