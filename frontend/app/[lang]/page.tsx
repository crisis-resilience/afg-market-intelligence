import { notFound } from 'next/navigation'
import { getProducts } from '@/lib/api'
import ProductGrid from '@/components/ProductGrid'
import { Breadcrumb, ToolSteps } from '@/components/ToolChrome'
import { getDictionary, isLocale } from '@/lib/i18n'

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = getDictionary(lang).products
  const products = await getProducts()

  const intro = (
    <div className="flex flex-col gap-3 max-w-[760px]">
      <Breadcrumb trail={[{ label: t.title }]} />
      <h1 className="on-photo-strong text-[34px] sm:text-[44px] font-semibold tracking-[-0.028em] leading-[1.08] m-0 text-white">
        {t.title}
      </h1>
      <p className="on-photo text-[17.5px] leading-[1.5] text-white m-0">{t.lead}</p>
    </div>
  )

  return (
    <>
      <ToolSteps current={1} />
      <ProductGrid products={products} intro={intro} />
    </>
  )
}
