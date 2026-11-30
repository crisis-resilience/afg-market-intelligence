// Languages of the tool. English has no prefix in the address (/discover/...),
// so every existing link keeps working; Dari lives under /fa/... proxy.ts
// sends unprefixed addresses to the English pages under app/[lang].

import { en } from '@/lib/dictionaries/en'
import { fa } from '@/lib/dictionaries/fa'

export const LOCALES = ['en', 'fa'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'

export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value)

/** The `lang` attribute: Dari as written in Afghanistan, like the website. */
export const HTML_LANG: Record<Locale, string> = { en: 'en', fa: 'fa-AF' }
export const DIR: Record<Locale, 'ltr' | 'rtl'> = { en: 'ltr', fa: 'rtl' }
/** Each language's name, written in that language (for the switcher). */
export const LANGUAGE_NAME: Record<Locale, string> = { en: 'English', fa: 'دری' }

const DICTIONARIES = { en, fa }
export type Dictionary = typeof en
export const getDictionary = (locale: Locale): Dictionary => DICTIONARIES[locale]

/** A score factor's names in the reader's language (lib/scoring.ts SCORE_DIMENSIONS
 *  keys); `fallback` for a key the dictionary doesn't have. */
export function factorText(dict: Dictionary, key: string, fallback: { short: string; label: string }) {
  return (dict.factors as Record<string, { short: string; label: string }>)[key] ?? fallback
}

/** An address inside the tool, in the given language: "/discover/0910" ->
 *  "/fa/discover/0910" for Dari, unchanged for English. */
export function localePath(locale: Locale, path: string): string {
  const clean = stripLocale(path)
  if (locale === DEFAULT_LOCALE) return clean
  return clean === '/' ? `/${locale}` : `/${locale}${clean}`
}

/** The same address without its language prefix. */
export function stripLocale(path: string): string {
  for (const locale of LOCALES) {
    if (path === `/${locale}`) return '/'
    if (path.startsWith(`/${locale}/`)) return path.slice(locale.length + 1)
    if (path.startsWith(`/${locale}?`)) return `/${path.slice(locale.length + 1)}`
  }
  return path || '/'
}

/** The website's page in the reader's language (its Dari pages are under /fa/). */
export const sitePath = (locale: Locale, path = '/') => (locale === 'fa' ? `/fa${path}` : path)
