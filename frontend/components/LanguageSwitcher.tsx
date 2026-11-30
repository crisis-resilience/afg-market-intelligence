'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useLang } from '@/components/LangProvider'
import { HTML_LANG, LANGUAGE_NAME, LOCALES, localePath } from '@/lib/i18n'

// UNDP Design System language switcher (dropdown-language): a button with the
// current language, and a menu of the others. Each choice opens the same page
// in that language. A full page load, not a client-side move, so the page's
// direction (right to left for Dari) and font switch cleanly.

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { locale, dict } = useLang()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); button.current?.focus() }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    root.current?.querySelector<HTMLAnchorElement>('[role="menuitem"] a')?.focus()
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const others = LOCALES.filter((l) => l !== locale)

  return (
    <div ref={root} className={`dropdown-language relative ${className}`} data-undpds-component="language-switcher">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={dict.chrome.language(LANGUAGE_NAME[locale])}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex items-center gap-1.5 h-9 px-2.5 bg-transparent border-0 rounded cursor-pointer text-sm font-semibold text-ink hover:bg-soft"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
        </svg>
        {LANGUAGE_NAME[locale]}
        <svg
          width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"
          className={`transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul
        role="menu"
        hidden={!open}
        className="absolute end-0 top-full mt-1 z-30 min-w-[140px] list-none m-0 p-1 bg-white border border-line rounded shadow-[0_8px_24px_-12px_rgba(35,46,61,.45)]"
      >
        {others.map((l) => (
          <li key={l} role="menuitem">
            <a
              href={localePath(l, pathname)}
              // Keep the page's settings in the address (e.g. ?importance=...)
              onClick={(e) => {
                e.preventDefault()
                window.location.assign(`${localePath(l, pathname)}${window.location.search}`)
              }}
              lang={HTML_LANG[l]}
              hrefLang={HTML_LANG[l]}
              dir={l === 'fa' ? 'rtl' : 'ltr'}
              tabIndex={-1}
              className="block px-3 py-2 rounded text-sm text-ink no-underline hover:bg-blue-wash hover:text-undp focus:bg-blue-wash focus:text-undp focus:outline-0"
            >
              {LANGUAGE_NAME[l]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
