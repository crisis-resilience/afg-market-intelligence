'use client'

import { createContext, useContext } from 'react'
import { DEFAULT_LOCALE, getDictionary, localePath, type Dictionary, type Locale } from '@/lib/i18n'

// The reader's language, and the website's address, for every component on
// the page; set once in app/[lang]/layout.tsx. The website address is read on
// the server (lib/site.ts) and handed down here, so the browser never needs
// the SITE_URL environment variable.

type LangValue = { locale: Locale; siteUrl: string }

const LangContext = createContext<LangValue>({ locale: DEFAULT_LOCALE, siteUrl: '' })

export function LangProvider({ locale, siteUrl, children }: LangValue & { children: React.ReactNode }) {
  return <LangContext.Provider value={{ locale, siteUrl }}>{children}</LangContext.Provider>
}

export function useLang(): {
  locale: Locale
  dict: Dictionary
  /** An address inside the tool, in the reader's language. */
  path: (p: string) => string
  /** A page of the website, in the reader's language. */
  site: (p?: string) => string
} {
  const { locale, siteUrl } = useContext(LangContext)
  return {
    locale,
    dict: getDictionary(locale),
    path: (p) => localePath(locale, p),
    site: (p = '/') => `${siteUrl}${locale === 'fa' ? `/fa${p}` : p}`,
  }
}
