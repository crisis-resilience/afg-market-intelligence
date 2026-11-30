import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumb, PortPhoto, ToolSteps } from '@/components/ToolChrome'
import { getDictionary, isLocale, localePath } from '@/lib/i18n'

export async function generateMetadata({ params }: PageProps<'/[lang]/how-to-use'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return { title: getDictionary(lang).howTo.metaTitle }
}

// A short guide to the tool, reached from the first tab of the step bar.

export default async function HowToUsePage({ params }: PageProps<'/[lang]/how-to-use'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const t = dict.howTo
  // The steps name the button and the option the reader will see, in their language
  const steps = t.steps(dict.products.discover, dict.importance[3])

  return (
    <>
      <ToolSteps current={0} />

      <section className="relative overflow-hidden bg-ink pb-[110px]">
        <PortPhoto />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-16 pt-12 pb-7">
          <div className="flex flex-col gap-3 max-w-[760px]">
            <Breadcrumb trail={[{ label: dict.chrome.findYourMarket, href: '/' }, { label: t.title }]} />
            <h1 className="on-photo-strong text-[34px] sm:text-[44px] font-semibold tracking-[-0.028em] leading-[1.08] m-0 text-white">
              {t.title}
            </h1>
            <p className="on-photo text-[17.5px] leading-[1.5] text-white m-0">{t.lead}</p>
          </div>
        </div>
      </section>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-16 pb-16 -mt-[90px]">
        <article className="bg-white border border-line rounded-md p-6 sm:p-8 max-w-[860px] flex flex-col gap-5 text-[15.5px] leading-[1.65] text-ink">
          <p className="m-0">{t.intro}</p>
          <ol className="list-decimal m-0 ps-5 flex flex-col gap-2.5 marker:text-undp marker:font-semibold">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="pt-2">
            <Link href={localePath(lang, '/')} className="button-primary button-arrow no-underline">
              {t.start}
            </Link>
          </div>
        </article>
      </div>
    </>
  )
}
