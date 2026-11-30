import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getMarketProfile } from '@/lib/api'
import { formatUSD, formatPct, formatScore, scoreColor, scoreLevel } from '@/lib/utils'
import {
  SCORE_DIMENSIONS, factorWeights, isDefaultImportance, opportunityScore, parseImportance, withImportance,
} from '@/lib/scoring'
import ScoreBar from '@/components/ScoreBar'
import { countryName } from '@/lib/countries'
import { HTML_LANG, factorText, getDictionary, isLocale, type Dictionary } from '@/lib/i18n'
import type { ProfileNames } from '@/lib/dictionaries/en'
import NextSteps, { ExternalLink } from '@/components/NextSteps'
import InfoTooltip from '@/components/InfoTooltip'
import { HelpHeading, HelpPanel, HOW_TO_READ_ID } from '@/components/HelpBox'
import PriceComparison from '@/components/PriceComparison'
import { Breadcrumb, PortPhoto, ToolSteps } from '@/components/ToolChrome'
import {
  BarrierIcon, BarsIcon, DocumentIcon, ExportIcon, GlobeIcon, PodiumIcon, PriceTagIcon,
  ShareRing, ShieldIcon, TrendIcon, TruckIcon, WalletIcon,
} from '@/components/ProfileIcons'

// The tariff card is flagged "Main barrier" when the tariff factor scores
// this low on the 0–100 scale, i.e. it is pulling the opportunity score down.
const MAIN_BARRIER_BELOW = 40

// Border colour of the score box on the banner, by score level
const SCORE_ACCENT = { high: 'border-score-high', moderate: 'border-score-mid', low: 'border-score-low' } as const

const possessive = (name: string) => (name.endsWith('s') ? `${name}’` : `${name}’s`)
const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export default async function MarketProfilePage(
  props: PageProps<'/[lang]/discover/[hs_code]/markets/[market_code]'>,
) {
  const { lang, hs_code, market_code } = await props.params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const t = dict.profile
  const profile = await getMarketProfile(hs_code, market_code)
  if (!profile) notFound()

  // Same weights as the Compare-markets list (the `w` parameter its links
  // carry; equal by default), so the score here matches the list
  const importance = parseImportance((await props.searchParams)?.w)
  const score = opportunityScore(profile.score_breakdown, importance)
  const weights = factorWeights(profile.score_breakdown, importance)
  const compareHref = withImportance(`/discover/${hs_code}`, importance)

  // `name` is the bare country name for titles and the breadcrumb. In
  // English, `market` reads mid-sentence ("the United Kingdom"), `Market`
  // starts a sentence, `markets` is the possessive; Dari uses the plain name.
  const englishName = profile.market_name ?? market_code
  const name = countryName(HTML_LANG[lang], market_code, englishName)
  const englishProduct = profile.product_name
  const productName = englishProduct ? (dict.productNames[englishProduct] ?? englishProduct) : `HS ${hs_code}`
  let c: ProfileNames
  if (lang === 'en') {
    const market = profile.market_name_in_text ?? name
    c = {
      market,
      Market: capitalise(market),
      markets: possessive(market),
      Markets: capitalise(possessive(market)),
      product: englishProduct?.toLowerCase() ?? 'this product',
    }
  } else {
    const product = englishProduct ? (dict.productNames[englishProduct] ?? englishProduct) : `HS ${hs_code}`
    c = { market: name, Market: name, markets: name, Markets: name, product }
  }
  const year = profile.computed_for_year
  const trade = profile.trade
  const ctx = profile.context
  const level = scoreLevel(score)

  // Trade figures fall back to this market's own most recent reported year
  // when computed_for_year's data hasn't landed at Comtrade yet -- each card
  // flags that year, so a lower score doesn't get mistaken for a weak market
  // when it's really just a reporting lag.
  const tradeYear = trade?.trade_data_year ?? null

  // Afghanistan can genuinely have zero recorded exports here for the
  // current trade_data_year (a real signal, not a data gap) -- when that
  // happens, surface the last year it did have any, purely for context.
  const showAfgLastExport = trade != null && trade.afg_export_value_usd == null && trade.afg_last_export_year != null

  // Shown on the "Where Afghanistan stands" cards when Afghanistan has no
  // exports here in the year shown, instead of a bare dash.
  const noAfgExports =
    t.noAfghanExports(c, tradeYear) +
    (showAfgLastExport ? t.lastExported(trade.afg_last_export_year!, formatUSD(trade.afg_last_export_value_usd)) : '')

  const growthPeriod =
    trade?.growth.first_year != null && trade.growth.last_year != null
      ? `${trade.growth.first_year}–${trade.growth.last_year}`
      : null

  const price = trade?.price
  const unit = price?.price_basis ? (t.units[price.price_basis] ?? price.price_basis) : null
  const hasPriceComparison = price?.unit_price_usd != null && price.market_avg_price_usd != null
  const gap = price?.price_vs_market_pct ?? null

  const tariffScore = profile.score_breakdown.tariff
  const tariffIsBarrier = tariffScore != null && tariffScore < MAIN_BARRIER_BELOW

  // The year labels on the cards, in the reader's language
  const yearNote = (y: number | null | undefined) => <YearNote year={y} current={year} t={t} />
  const levelText = level ? ` · ${t.level[level]}` : ''
  const hasSteps = profile.next_steps.length > 0
  const [gapBefore, gapWord, gapAfter] = t.priceGapSentence(c, gap == null || gap === 0 ? 'same' : gap < 0 ? 'below' : 'above')

  return (
    <>
      <ToolSteps current={3} links={['/', compareHref]} />

      {/* ── Title on the photo ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink min-h-[600px] pb-[330px]">
        <PortPhoto alt={t.photoAlt} />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-16 pt-14 flex flex-col md:flex-row md:items-start justify-between gap-8 md:gap-12">
          <div className="flex flex-col gap-3 max-w-[760px]">
            <Breadcrumb
              trail={[
                { label: dict.chrome.findYourMarket, href: '/' },
                { label: productName, href: compareHref },
                { label: name },
              ]}
            />
            <h1 className="on-photo-strong text-[40px] sm:text-[56px] font-semibold tracking-[-0.028em] leading-[1.05] m-0 text-white">
              {name}
            </h1>
            <p className="on-photo text-lg leading-[1.5] text-white m-0">
              {productName} · <bdi className="font-mono text-base">HS {hs_code}</bdi>
            </p>
            {/* Opens as a side panel over the page; card 1 of the next steps opens it too */}
            <HelpPanel id={HOW_TO_READ_ID} title={t.howToRead}>
              <p className="m-0">{t.helpIntro(c, hasSteps)}</p>
              {/* One line per section; each heading jumps to its section */}
              {[
                { id: 'attractive', title: t.attractiveTitle(c), text: t.helpAttractive(c) },
                { id: 'price', title: t.priceTitle, text: t.helpPrice(c) },
                { id: 'access', title: t.accessTitle(c), text: t.helpAccess(c) },
                ...(hasSteps ? [{ id: 'next-steps', title: t.nextStepsTitle, text: t.helpNextSteps }] : []),
                { id: 'why', title: t.whyTitle, text: t.helpWhy(c) },
                { id: 'competitors', title: t.competitorsTitle, text: t.helpCompetitors(c) },
              ].map((s, i) => (
                <div key={s.id} className="flex flex-col gap-1">
                  <HelpHeading>
                    <a href={`#${s.id}`} className="text-undp no-underline hover:underline">
                      {i + 1}. {s.title}
                    </a>
                  </HelpHeading>
                  <p className="m-0">{s.text}</p>
                </div>
              ))}
              <details className="group/notes mt-1 border-t border-soft pt-2.5">
                <summary className="cursor-pointer text-[13px] font-medium text-undp">{t.notes}</summary>
                <ul className="list-disc m-0 mt-2 ps-5 flex flex-col gap-1.5 text-[13.5px] text-muted">
                  <li>{t.noteTariff}</li>
                  <li>{t.noteCompetitors}</li>
                </ul>
              </details>
            </HelpPanel>
          </div>
          <div className={`self-start shrink-0 flex flex-col gap-2 bg-[rgba(35,46,61,.7)] border-s-4 ${level ? SCORE_ACCENT[level] : 'border-grey'} px-[22px] pt-4 pb-[18px]`}>
            <span className="text-xs font-semibold tracking-[0.08em] uppercase text-white/80">{t.opportunityScore}</span>
            <span className="flex items-baseline gap-2">
              <span className="text-5xl font-semibold leading-none text-white">{formatScore(score)}</span>
              <span className="text-sm text-white/80">{t.scoreOutOf}{levelText}</span>
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-16">
        {/* ── How attractive (starts on the photo) ─────────────────────────── */}
        <section className="relative -mt-[290px] pt-2 pb-14" aria-labelledby="attractive">
          <div className="border-t-[3px] border-white/70 pt-[22px]">
            <h2 id="attractive" className="on-photo-strong text-[28px] font-semibold tracking-[-0.02em] m-0 text-white">
              {t.attractiveTitle(c)}
            </h2>
            <p className="on-photo text-base leading-[1.5] text-white mt-2 mb-0 max-w-[760px]">{t.attractiveLead(c)}</p>

            <GroupLabel onPhoto>{t.asBuyer(c)}</GroupLabel>
            <CardGrid cols={3}>
              <StatCard
                label={t.marketSize}
                info={t.marketSizeInfo(c)}
                icon={<GlobeIcon />}
                value={formatUSD(trade?.global_market_size_usd)}
                description={t.marketSizeText(c)}
                footer={yearNote(tradeYear)}
              />
              <StatCard
                // Growth here is of Afghanistan's own exports to this market,
                // not the market's total imports (docs/INDICATOR_INVENTORY.xlsx:
                // cagr_pct, score_market_growth). Empty when Afghanistan exported
                // here in fewer than two years.
                label={t.growth}
                info={t.growthInfo(c)}
                icon={<TrendIcon />}
                value={formatPct(trade?.growth.cagr_pct)}
                description={trade?.growth.cagr_pct == null ? t.growthNone(c) : t.growthText(c, growthPeriod)}
                footer={growthPeriod && <span className="text-xs text-muted">{growthPeriod}</span>}
              />
              <StatCard
                label={t.yoy}
                info={t.yoyInfo(c)}
                icon={<BarsIcon />}
                value={formatPct(trade?.growth.yoy_growth_pct)}
                description={trade?.growth.yoy_growth_pct == null ? t.yoyNone(c) : t.yoyText(c)}
                footer={yearNote(trade?.growth.last_year ?? null)}
              />
            </CardGrid>

            <GroupLabel>{t.whereAfghanistanStands}</GroupLabel>
            <CardGrid cols={3}>
              <StatCard
                label={t.afghanExports}
                info={t.afghanExportsInfo(c)}
                icon={<ExportIcon />}
                value={formatUSD(trade?.afg_export_value_usd)}
                description={trade?.afg_export_value_usd == null ? noAfgExports : t.afghanExportsText(c)}
                footer={yearNote(tradeYear)}
              />
              <StatCard
                label={t.marketShare}
                info={t.marketShareInfo(c)}
                icon={<ShareRing pct={trade?.market_share_pct ?? null} />}
                value={formatPct(trade?.market_share_pct, 2, false)}
                description={trade?.market_share_pct == null ? noAfgExports : t.marketShareText(c)}
                footer={yearNote(tradeYear)}
              />
              <StatCard
                label={t.supplierRank}
                info={t.supplierRankInfo(c)}
                icon={<PodiumIcon />}
                value={trade?.afg_supplier_rank != null ? `#${trade.afg_supplier_rank}` : '—'}
                description={trade?.afg_supplier_rank == null ? noAfgExports : t.supplierRankText(c)}
                footer={yearNote(tradeYear)}
              />
            </CardGrid>
          </div>
        </section>
      </div>

      <Band tone="white">
        {/* ── Price ─────────────────────────────────────────────────────────── */}
        <Section id="price" title={t.priceTitle} lead={t.priceLead(c)}>
          <div className={`mt-6 bg-white border border-line grid grid-cols-1 ${hasPriceComparison ? 'lg:grid-cols-[320px_1fr]' : ''}`}>
            <div className={`p-7 flex flex-col gap-2.5 ${hasPriceComparison ? 'border-b lg:border-b-0 lg:border-e border-line' : ''}`}>
              <CardHead label={t.priceGap} info={t.priceGapInfo(c)} icon={<PriceTagIcon />} />
              <div className={`text-4xl font-semibold tracking-[-0.02em] leading-none ${gap == null ? 'text-muted' : gap < 0 ? 'text-green' : gap > 0 ? 'text-danger' : 'text-ink'}`}>
                <bdi dir="ltr">{gap == null ? '—' : formatPct(gap).replace('-', '−')}</bdi>
              </div>
              {gap != null ? (
                <p className="text-sm leading-[1.45] text-muted m-0">
                  {gapBefore}
                  <strong className={`font-semibold ${gap < 0 ? 'text-green' : gap > 0 ? 'text-danger' : 'text-ink'}`}>{gapWord}</strong>
                  {gapAfter}
                </p>
              ) : (
                <p className="text-sm leading-[1.45] text-muted m-0">{t.priceNone}</p>
              )}
              <div className="mt-auto pt-1">{yearNote(tradeYear)}</div>
            </div>
            {hasPriceComparison && (
              <div className="px-6 sm:px-10 pt-6 pb-[18px] overflow-hidden">
                <PriceComparison
                  afghan={price.unit_price_usd!}
                  market={price.market_avg_price_usd!}
                  unit={unit}
                  labels={{ afghanistan: t.chartAfghanistan, marketAverage: t.chartMarketAverage }}
                  ariaLabel={t.chartLabel}
                />
              </div>
            )}
          </div>
        </Section>
      </Band>

      <Band tone="blue">
        {/* ── Access ────────────────────────────────────────────────────────── */}
        <Section id="access" title={t.accessTitle(c)} lead={t.accessLead(c)}>
          <div className="h-6" />
          <CardGrid cols={5}>
            <StatCard
              label={t.tariff}
              info={t.tariffInfo(c, ctx.tariff_indicator ?? 'MFN')}
              icon={<BarrierIcon />}
              value={ctx.tariff_rate_pct != null ? `${ctx.tariff_rate_pct.toFixed(1)}%` : '—'}
              valueClass={tariffIsBarrier ? 'text-danger' : undefined}
              description={ctx.tariff_rate_pct != null ? t.tariffText(c, ctx.tariff_indicator ?? 'MFN') : t.tariffNone}
              footer={
                <>
                  {tariffIsBarrier && (
                    <span className="self-start text-[11.5px] font-semibold tracking-[0.04em] uppercase text-white bg-danger px-2 py-[3px]">
                      {t.mainBarrier}
                    </span>
                  )}
                  {/* Rates of 30% and above fill the bar */}
                  {ctx.tariff_rate_pct != null && (
                    <Meter pct={(ctx.tariff_rate_pct / 30) * 100} className={tariffIsBarrier ? 'bg-danger' : 'bg-undp'} />
                  )}
                  {yearNote(ctx.tariff_year)}
                </>
              }
            />
            <StatCard
              label={t.logistics}
              info={t.logisticsInfo}
              icon={<TruckIcon />}
              value={ctx.lpi_score != null ? ctx.lpi_score.toFixed(2) : '—'}
              outOf={ctx.lpi_score != null ? '5' : undefined}
              description={t.logisticsText}
              footer={
                <>
                  {ctx.lpi_score != null && <SegmentMeter value={ctx.lpi_score} segments={5} />}
                  {yearNote(ctx.lpi_score_year)}
                </>
              }
            />
            <StatCard
              label={t.regulatory}
              info={t.regulatoryInfo}
              icon={<DocumentIcon />}
              value={ctx.regulatory_quality != null ? ctx.regulatory_quality.toFixed(0) : '—'}
              outOf={ctx.regulatory_quality != null ? '100' : undefined}
              description={t.regulatoryText}
              footer={
                <>
                  {ctx.regulatory_quality != null && <Meter pct={ctx.regulatory_quality} />}
                  {yearNote(ctx.regulatory_quality_year)}
                </>
              }
            />
            <StatCard
              label={t.stability}
              info={t.stabilityInfo}
              icon={<ShieldIcon />}
              value={ctx.political_stability != null ? ctx.political_stability.toFixed(0) : '—'}
              outOf={ctx.political_stability != null ? '100' : undefined}
              description={t.stabilityText}
              footer={
                <>
                  {ctx.political_stability != null && <Meter pct={ctx.political_stability} />}
                  {yearNote(ctx.political_stability_year)}
                </>
              }
            />
            <StatCard
              label={t.income}
              info={t.incomeInfo}
              icon={<WalletIcon />}
              value={
                ctx.gdp_per_capita_usd != null
                  ? `$${Math.round(ctx.gdp_per_capita_usd).toLocaleString('en-US')}`
                  : '—'
              }
              description={t.incomeText}
            />
          </CardGrid>
        </Section>
      </Band>

      {/* ── Recommended next steps (playbook: backend/playbook/next_steps.yaml) ──
          Full-width band on a UNDP frosted background, so the page's most
          practical part stands apart from the grey sections around it. The
          steps themselves are English only for now: in other languages they
          are marked as English and laid out left to right. */}
      {hasSteps && (
        <div className="frosted-background">
          <Image src="/images/frosted-kabul.jpg" alt="" aria-hidden fill sizes="100vw" />
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-16 pt-12 pb-6">
            <Section
              id="next-steps"
              title={t.nextStepsTitle}
              lead={t.nextStepsLead(c)}
              aside={
                (profile.next_steps_more || profile.next_steps_disclaimer) && (
                  <div className="flex flex-col gap-2" lang="en" dir="ltr">
                    {profile.next_steps_more && (
                      <p className="m-0">
                        <ExternalLink link={profile.next_steps_more} strong />
                      </p>
                    )}
                    {profile.next_steps_disclaimer && (
                      <p className="text-xs leading-[1.5] text-muted m-0">{profile.next_steps_disclaimer}</p>
                    )}
                  </div>
                )
              }
            >
              <div className="mt-6" lang="en" dir="ltr">
                <NextSteps steps={profile.next_steps} />
              </div>
            </Section>
          </div>
        </div>
      )}

      <Band tone="white">
        {/* ── Why this score ────────────────────────────────────────────────── */}
        <Section id="why" title={t.whyTitle} lead={isDefaultImportance(importance) ? t.whyLeadDefault : t.whyLeadCustom}>
          <div className="mt-5 bg-white border border-line px-5 sm:px-7 pt-1 pb-2">
            <div className="flex flex-wrap items-baseline gap-x-[18px] gap-y-1 py-[18px] border-b border-line">
              <span className="text-xs font-semibold tracking-[0.08em] uppercase text-muted">{t.opportunityScore}</span>
              <span className={`text-[30px] font-semibold ${scoreColor(score)}`}>{formatScore(score)}</span>
              <span className="text-sm text-muted">{t.outOf100}{levelText}</span>
            </div>
            <div className="pt-5 pb-4">
              <h3 className="text-xs font-semibold tracking-[0.08em] uppercase text-muted m-0">{t.allFactors}</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 pt-4">
                {SCORE_DIMENSIONS.map((dim) => (
                  <ScoreBar
                    key={dim.key}
                    label={factorText(dict, dim.key, dim).label}
                    labelWidth={170}
                    score={profile.score_breakdown[dim.key]}
                    // 0 for a factor that was ignored or has no data here
                    weight={weights[dim.key] ?? 0}
                    displayValue={
                      dim.key === 'tariff' && ctx.tariff_rate_pct != null ? `${ctx.tariff_rate_pct.toFixed(1)}%` : undefined
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </Section>
      </Band>

      <Band tone="grey">
        {/* ── Competitors ───────────────────────────────────────────────────── */}
        <div id="competitors" className="pt-2 pb-16">
        <Panel title={t.competitorsTitle}>
          {/* The ETL stores competitor lists only for each product's largest
              import markets (config.TOP_N_MARKETS); say so rather than hide
              the section, which read like missing data. */}
          {profile.competitors.length === 0 ? (
            <p className="text-sm text-muted m-0">{t.competitorsOnlyTop}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="text-start pe-4 pb-2.5 text-[12.5px] font-semibold text-muted border-b border-line">{t.supplier}</th>
                    <th className="text-end pe-4 pb-2.5 text-[12.5px] font-semibold text-muted border-b border-line">{t.exportValue}</th>
                    <th className="text-end pb-2.5 text-[12.5px] font-semibold text-muted border-b border-line">{t.marketShare}</th>
                  </tr>
                </thead>
                <tbody>
                  {profile.competitors.map((comp) => (
                    <tr key={comp.supplier_code}>
                      <td className="py-[11px] pe-4 border-b border-soft font-semibold">
                        {countryName(HTML_LANG[lang], comp.supplier_code, comp.supplier_name)}
                      </td>
                      <td className="py-[11px] pe-4 border-b border-soft text-end font-mono text-muted">
                        <bdi dir="ltr">{formatUSD(comp.trade_value_usd)}</bdi>
                      </td>
                      <td className="py-[11px] border-b border-soft">
                        {comp.market_share_pct != null ? (
                          <div className="flex items-center justify-end gap-2.5">
                            <div className="hidden sm:block w-[90px] h-1.5 bg-soft rounded-full overflow-hidden">
                              <div className="h-full bg-undp rounded-full" style={{ width: `${Math.min(100, comp.market_share_pct)}%` }} />
                            </div>
                            <span className="w-12 text-end font-mono text-muted"><bdi dir="ltr">{comp.market_share_pct.toFixed(1)}%</bdi></span>
                          </div>
                        ) : (
                          <span className="block text-end text-muted">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
        </div>
      </Band>
    </>
  )
}

// ── Building blocks ──────────────────────────────────────────────────────────

// Full-width background band around a section. The page alternates them
// (grey, white, light blue) so each section reads as its own block.
const BAND_TONES = { grey: 'bg-paper', white: 'bg-white', blue: 'bg-blue-wash' } as const

function Band({ tone, children }: { tone: keyof typeof BAND_TONES; children: React.ReactNode }) {
  return (
    <div className={BAND_TONES[tone]}>
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-16 pt-12">{children}</div>
    </div>
  )
}

function Section({ id, title, lead, aside, children }: {
  id: string
  title: string
  lead: string
  /** Shown to the right of the title and lead on wide screens, below them on narrow ones. */
  aside?: React.ReactNode
  children: React.ReactNode
}) {
  const heading = (
    <div>
      <h2 id={id} className="text-[28px] font-semibold tracking-[-0.02em] m-0">{title}</h2>
      <p className="text-base leading-[1.5] text-muted mt-2 mb-0 max-w-[760px]">{lead}</p>
    </div>
  )
  return (
    <section className="pt-2 pb-14" aria-labelledby={id}>
      <div className="border-t-[3px] border-undp pt-[22px]">
        {aside ? (
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-12">
            {heading}
            <div className="lg:shrink-0 lg:w-[400px]">{aside}</div>
          </div>
        ) : heading}
        {children}
      </div>
    </section>
  )
}

function GroupLabel({ onPhoto = false, children }: { onPhoto?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mt-[30px] mb-3.5">
      <h3 className={`text-[13px] font-semibold tracking-[0.08em] uppercase whitespace-nowrap m-0 ${onPhoto ? 'on-photo text-white' : 'text-ink'}`}>
        {children}
      </h3>
      <div className={`grow h-px ${onPhoto ? 'bg-white/40' : 'bg-line'}`} />
    </div>
  )
}

/** Cards separated by 1px lines, as in the design. */
function CardGrid({ cols, children }: { cols: 3 | 5; children: React.ReactNode }) {
  const grid = cols === 5 ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5' : 'md:grid-cols-3'
  return <div className={`grid grid-cols-1 ${grid} gap-px bg-line border border-line`}>{children}</div>
}

function CardHead({ label, info, icon }: { label: string; info: string; icon: React.ReactNode }) {
  return (
    <div className="flex justify-between items-start gap-3">
      <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase text-muted m-0">
        {label}
        <InfoTooltip text={info} />
      </h3>
      <div className="shrink-0 -mt-1">{icon}</div>
    </div>
  )
}

function StatCard({
  label, info, icon, value, outOf, valueClass, description, footer,
}: {
  label: string
  info: string
  icon: React.ReactNode
  value: string
  outOf?: string
  valueClass?: string
  description: string
  footer?: React.ReactNode
}) {
  return (
    <div className="bg-white px-7 pt-[26px] pb-6 flex flex-col gap-2.5 min-h-[176px]">
      <CardHead label={label} info={info} icon={icon} />
      {/* Numbers stay left to right ("+12.3%", "4.21 / 5") in Dari too */}
      <div className={`text-4xl font-semibold tracking-[-0.02em] leading-none ${value === '—' ? 'text-muted' : (valueClass ?? 'text-undp')}`}>
        <bdi dir="ltr">
          {value}
          {outOf && <span className="text-lg font-medium text-muted"> / {outOf}</span>}
        </bdi>
      </div>
      <p className="text-sm leading-[1.45] text-muted m-0">{description}</p>
      {footer && <div className="mt-auto flex flex-col gap-2.5">{footer}</div>}
    </div>
  )
}

/** The data year, or an amber warning when it is older than the year scored. */
function YearNote({ year, current, t }: { year: number | null | undefined; current: number | null; t: Dictionary['profile'] }) {
  if (year == null) return null
  if (current != null && year !== current) {
    return (
      <span className="text-xs text-amber" title={t.yearDataTitle(year, current)}>
        ⚠ {t.yearData(year)}
      </span>
    )
  }
  return <span className="text-xs text-muted">{year}</span>
}

function Meter({ pct, className = 'bg-undp' }: { pct: number; className?: string }) {
  return (
    <div className="h-2 bg-soft">
      <div className={`h-full ${className}`} style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
    </div>
  )
}

function SegmentMeter({ value, segments }: { value: number; segments: number }) {
  return (
    <div className="flex gap-[3px]">
      {Array.from({ length: segments }).map((_, i) => (
        <div key={i} className="flex-1 h-2 bg-soft relative overflow-hidden">
          <div className="absolute inset-y-0 start-0 bg-undp" style={{ width: `${Math.max(0, Math.min(1, value - i)) * 100}%` }} />
        </div>
      ))}
    </div>
  )
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-line rounded-md p-6">
      <h2 className="text-[12.5px] font-semibold tracking-[0.06em] uppercase text-muted m-0 mb-[18px]">{title}</h2>
      {children}
    </div>
  )
}
