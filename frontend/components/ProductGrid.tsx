'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { ProductSummary } from '@/lib/types'
import { formatUSD } from '@/lib/utils'
import { countryName } from '@/lib/countries'
import { HTML_LANG } from '@/lib/i18n'
import { useLang } from '@/components/LangProvider'
import { PortPhoto } from '@/components/ToolChrome'

const ALL = 'All'

// The photo banner holds the search and category filters, so it is drawn
// here with the grid; `intro` is the page's breadcrumb, title and lead.
// Product names and categories come from the data in English; the reader's
// language has its own names for them (lib/dictionaries), used for display,
// sorting and search.
export default function ProductGrid({ products, intro }: { products: ProductSummary[]; intro: React.ReactNode }) {
  const { locale, dict } = useLang()
  const t = dict.products
  const categoryLabel = (c: string) => dict.categories[c] ?? c
  const productLabel = (p: ProductSummary) => dict.productNames[p.name] ?? p.name

  const categories = [
    ALL,
    ...Array.from(new Set(products.map((p) => p.category))).sort((a, b) =>
      categoryLabel(a).localeCompare(categoryLabel(b), HTML_LANG[locale]),
    ),
  ]
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(ALL)

  const q = query.trim().toLowerCase()
  const filtered = products.filter((p) => {
    const matchesCategory = activeCategory === ALL || p.category === activeCategory
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      productLabel(p).toLowerCase().includes(q) ||
      p.hs_codes.some((c) => c.includes(q))
    return matchesCategory && matchesQuery
  })

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-[110px]">
        <PortPhoto />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-16">
          <div className="pt-12 pb-7">{intro}</div>

          {products.length > 0 && (
            <div className="pb-7 flex flex-col gap-[18px]">
              {/* Results filter as you type; the button is there for people who expect one */}
              <form role="search" className="flex items-stretch max-w-[760px]" onSubmit={(e) => e.preventDefault()}>
                <div className="relative grow">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#55606E" strokeWidth="2" strokeLinecap="square" aria-hidden="true" className="absolute start-4 top-[15px]">
                    <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
                  </svg>
                  <input
                    type="search"
                    aria-label={t.searchLabel}
                    placeholder={t.searchPlaceholder}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="block w-full h-12 ps-11 pe-3.5 bg-white text-ink text-base border-2 border-black border-e-0 rounded-none appearance-none placeholder:text-grey focus:outline-0 focus:shadow-[0_0_4px_#1F5A95]"
                  />
                </div>
                <button type="submit" className="button-primary button-arrow h-12">{t.searchButton}</button>
              </form>

              <div className="flex items-center gap-2.5 flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-sm px-4 py-2 rounded-full border cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-undp border-undp text-white font-medium'
                        : 'bg-white border-line text-muted hover:border-undp hover:text-undp'
                    }`}
                  >
                    {cat === ALL ? t.all : categoryLabel(cat)}
                  </button>
                ))}
                <span className="on-photo ms-auto font-mono text-[13px] text-white" aria-live="polite">
                  {t.count(filtered.length)}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-16 pb-16 -mt-[90px]">
        {products.length === 0 ? (
          <div className="bg-white border border-line rounded-md p-12 text-center">
            <p className="text-ink text-[15px] font-medium m-0 mb-2">{t.preparingTitle}</p>
            <p className="text-muted text-sm m-0">{t.preparingText}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-line rounded-md p-12 text-center text-muted text-[15px]">
            {t.noMatch}
          </div>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 list-none m-0 p-0">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} name={productLabel(product)} category={categoryLabel(product.category)} />
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

function ProductCard({ product, name, category }: { product: ProductSummary; name: string; category: string }) {
  const { locale, dict, path } = useLang()
  const t = dict.products
  const primaryHsCode = product.hs_codes[0]
  const topMarket = product.top_market_name
    ? countryName(HTML_LANG[locale], product.top_market_code, product.top_market_name)
    : null

  return (
    <li className="bg-white border border-line rounded-md p-[22px] flex flex-col gap-3.5 min-h-[262px]">
      <div className="flex justify-between items-start gap-2">
        <span className="text-[11.5px] font-semibold text-undp bg-blue-tint px-[9px] py-[3px] rounded-[3px]">{category}</span>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-[19px] font-semibold tracking-[-0.01em] leading-[1.25] min-h-[2.5em] m-0">{name}</h2>
        <p className="font-mono text-[12.5px] text-muted m-0">
          <bdi>HS {product.hs_codes.join(', ')}</bdi>
        </p>
      </div>

      {product.has_data && (product.total_export_value_usd != null || topMarket) && (
        <dl className="flex flex-col gap-[7px] text-[13.5px] border-t border-soft pt-3.5 m-0">
          {product.total_export_value_usd != null && (
            <div className="flex justify-between gap-2.5">
              <dt className="text-muted">{t.afghanExports(product.last_year)}</dt>
              {/* Kept left to right, so "$1.2M" doesn't turn into "M1.2$" in Dari */}
              <dd className="m-0 font-medium text-end font-mono" dir="ltr">{formatUSD(product.total_export_value_usd)}</dd>
            </div>
          )}
          {topMarket && (
            <div className="flex justify-between gap-2.5">
              <dt className="text-muted">{t.topMarket}</dt>
              <dd className="m-0 font-medium text-end">{topMarket}</dd>
            </div>
          )}
        </dl>
      )}

      <div className="mt-auto">
        {product.has_data ? (
          <Link
            href={path(`/discover/${primaryHsCode}`)}
            className="flex items-center justify-center gap-2 h-11 rounded bg-undp text-white text-[14.5px] font-medium no-underline hover:bg-undp-dark"
          >
            {t.discover} <span aria-hidden="true" className="flip-rtl inline-block">→</span>
          </Link>
        ) : (
          <span className="flex items-center justify-center h-11 rounded bg-soft text-muted text-sm cursor-not-allowed">
            {t.noData}
          </span>
        )}
      </div>
    </li>
  )
}
