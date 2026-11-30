import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { IBM_Plex_Mono, IBM_Plex_Sans, Noto_Sans_Arabic } from 'next/font/google'
import '../globals.css'
import BackToTop from '@/components/BackToTop'
import { LangProvider } from '@/components/LangProvider'
import { DIR, HTML_LANG, getDictionary, isLocale } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'

// Self-hosted by next/font, so the browser never calls Google (the Caddy CSP
// only allows fonts from this origin). Noto Sans Arabic is the website's font
// for Dari; IBM Plex Sans has no Arabic letters. Noto Sans Arabic is a
// variable font: one file covers every weight. Listing weights requests the
// same file once per weight, which breaks the build ("next/font/google
// queries have exactly one entry").
const plexSans = IBM_Plex_Sans({ subsets: ['latin'], variable: '--font-plex-sans' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono' })
const notoArabic = Noto_Sans_Arabic({ subsets: ['arabic'], variable: '--font-noto-arabic' })

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const dict = getDictionary(lang)
  return { title: dict.meta.title, description: dict.meta.description }
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)

  return (
    <html
      lang={HTML_LANG[lang]}
      dir={DIR[lang]}
      className={`${plexSans.variable} ${plexMono.variable} ${notoArabic.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <LangProvider locale={lang} siteUrl={siteUrl()}>
          <main className="flex-1">{children}</main>
          {/* The website has the full footer; the tool only credits its data sources */}
          <p className="m-0 mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-16 py-6 text-xs text-muted">
            {dict.chrome.dataCredit}
          </p>
          <BackToTop />
        </LangProvider>
      </body>
    </html>
  )
}
