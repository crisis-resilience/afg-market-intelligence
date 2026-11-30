// The tool's English text. lib/dictionaries/fa.ts has the same keys in Dari;
// TypeScript flags any key the Dari file is missing. Pages are translated one
// at a time, so this holds only the parts translated so far.

/** The names the market profile's sentences are built around. English needs
 *  forms for mid-sentence ("the United Kingdom"), sentence start and the
 *  possessive; other languages may use only `market` and `product`. */
export type ProfileNames = {
  /** Mid-sentence: "the United Kingdom" */
  market: string
  /** Starting a sentence: "The United Kingdom" */
  Market: string
  /** Possessive: "the United Kingdom’s" */
  markets: string
  /** Possessive, starting a sentence */
  Markets: string
  /** The product, mid-sentence: "saffron" */
  product: string
}

export const en = {
  meta: {
    title: 'Find your market — MSME Support Centre',
    description:
      'Identify and rank the best new export markets for Afghan products — powered by UN Comtrade, World Bank, and WITS data.',
  },

  chrome: {
    backToWebsite: 'Back to the MSME Support Centre website',
    toolName: 'Market Intelligence Tool',
    howToUse: 'How to use this tool',
    steps: ['Choose a product', 'Compare markets', 'Market profile'],
    stepsLabel: 'Steps',
    stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    findYourMarket: 'Find your market',
    dataCredit: 'Data: UN Comtrade (mirror statistics) · World Bank WDI/WGI · WITS tariffs',
    backToTop: 'Back to top',
    language: (name: string) => `${name}, Select your language`,
  },

  error: {
    title: 'Market data is temporarily unavailable',
    text: 'The service could not load the latest data. Please try again in a moment.',
    retry: 'Try again',
  },

  products: {
    title: 'Find your market',
    lead:
      'Choose a product to discover and rank the best new export markets for it — scored on market size, growth, tariffs, logistics and more.',
    searchLabel: 'Search products',
    searchPlaceholder: 'Search by product name or HS code…',
    searchButton: 'Search',
    all: 'All',
    count: (n: number) => `${n} ${n === 1 ? 'product' : 'products'}`,
    preparingTitle: 'Market data is being prepared.',
    preparingText: 'Please check back later or contact the service administrator.',
    noMatch: 'No products match your search.',
    afghanExports: (year: number | null) => `Afghan exports${year ? ` (${year})` : ''}`,
    topMarket: 'Top market',
    discover: 'Discover markets',
    noData: 'No data available yet',
  },

  common: {
    moreInfo: 'More info',
    close: 'Close',
  },

  // "How to use this tool" page. `discover` and `veryImportant` are the
  // button and option names the steps refer to.
  howTo: {
    metaTitle: 'How to use this tool · Market Intelligence Tool',
    title: 'How to use this tool',
    lead: 'Find out where your products could sell abroad, in a few steps.',
    intro:
      'The market intelligence tool helps Afghan exporters find out where their products could sell abroad. For each product, it lists the countries that import it and ranks them from the best opportunity to the weakest, using trade data from the UN, the World Bank and WITS. Use it to get a first picture of a market, compare countries side by side, and identify new export markets to diversify your sales beyond your current buyers. For each country you also get the key market figures and, where available, the rules, duties and practical next steps for exporting there.',
    steps: (discover: string, veryImportant: string) => [
      `Type a product name or HS code in the search box. Then click “${discover}” on the product to open its page, which ranks the countries that import it.`,
      'You will see a list of countries that buy this product. The best markets for Afghan exporters are at the top.',
      'Each country has a score from 0 to 100. A higher score indicates a stronger export opportunity for Afghan producers.',
      'The score is based on 8 factors: market size, market growth, market quality, price, tariff, Afghan foothold, distance and language. By default, each factor carries equal weight, so no single one decides the score on its own.',
      `If one factor matters more to your business, for example the tariff, set it to “${veryImportant}”. The scores and the ranking update to match.`,
      'Click a country to see its profile and the recommended steps for exporting there.',
    ],
    start: 'Choose a product',
  },

  // Market profile. `c` holds the names the sentences need (see ProfileNames).
  profile: {
    photoAlt: 'Shipping containers stacked at a port',
    loading: 'Loading market profile',
    opportunityScore: 'Opportunity score',
    level: { high: 'high', moderate: 'moderate', low: 'low' },
    outOf100: 'out of 100',
    scoreOutOf: '/ 100',
    yearData: (year: number) => `${year} data`,
    yearDataTitle: (year: number, current: number) => `The most recent figure reported is from ${year}, not ${current}.`,

    howToRead: 'How to read this page',
    helpIntro: (c: ProfileNames, hasSteps: boolean) =>
      `This page has ${hasSteps ? 'six' : 'five'} sections that take you from how promising ${c.market} is for ${c.product}, through price, market conditions${hasSteps ? ' and what to do next' : ''}, to what drives the score and who you will compete with. Click a title to go straight to that section.`,
    helpAttractive: (c: ProfileNames) =>
      `This section shows the market size, Afghan export growth, Afghanistan’s market share and supplier rank, which tell you how big the demand for ${c.product} is, whether it is growing, and how well Afghan products already sell there.`,
    helpPrice: (c: ProfileNames) =>
      `Here you can compare the Afghan price with what ${c.market} pays its other suppliers, to see whether you can compete on price.`,
    helpAccess: (c: ProfileNames) =>
      `This part looks at the import tariff, logistics, regulatory quality, political stability and income level of ${c.market}, which tell you how easy and safe it is to sell and ship there.`,
    helpNextSteps:
      'Follow this step-by-step plan, from research and rules to documents and customs, to know what to do next to start exporting.',
    helpWhy: (c: ProfileNames) =>
      `Here you will see the eight factors behind the opportunity score and how each one scored for ${c.market}, which explains why this market ranks where it does.`,
    helpCompetitors: (c: ProfileNames) =>
      `Find out which countries sell the most of this product in ${c.market} and how big their share is, so you know who you will compete with.`,
    notes: 'Notes',
    noteTariff:
      'The tariff in the market overview is an average from older data (WITS). The duty you will actually pay is in card 2 of the next steps.',
    noteCompetitors:
      'Competitor details are only available for the 10 largest import markets of each product. For other countries, that section shows a short note instead.',

    attractiveTitle: (c: ProfileNames) => `How attractive is ${c.markets} market?`,
    attractiveLead: (c: ProfileNames) =>
      `How much ${c.market} buys, how fast its demand is growing, and how Afghanistan already performs there.`,
    asBuyer: (c: ProfileNames) => `${c.Market} as a buyer`,
    whereAfghanistanStands: 'Where Afghanistan stands',
    marketSize: 'Market size',
    marketSizeInfo: (c: ProfileNames) => `Total value of ${c.product} that ${c.market} imported from all countries (UN Comtrade).`,
    marketSizeText: (c: ProfileNames) => `${c.Markets} total imports of ${c.product} from all countries`,
    growth: 'Afghan export growth',
    growthInfo: (c: ProfileNames) =>
      `Average yearly growth (CAGR) of Afghanistan's exports of ${c.product} to ${c.market} over the period shown. Feeds the "Market growth" part of the score.`,
    growthNone: (c: ProfileNames) => `Not enough years of Afghan export data for ${c.market} to calculate growth`,
    growthText: (c: ProfileNames, period: string | null) =>
      `Average yearly growth of Afghanistan's exports to ${c.market}${period ? `, ${period}` : ''}`,
    yoy: 'Year-on-year',
    yoyInfo: (c: ProfileNames) => `Change in Afghanistan's exports of ${c.product} to ${c.market} compared with the year before.`,
    yoyNone: (c: ProfileNames) => `Not enough years of Afghan export data for ${c.market} to compare`,
    yoyText: (c: ProfileNames) => `Change in Afghanistan's exports to ${c.market} compared with the year before`,
    afghanExports: 'Afghan exports',
    afghanExportsInfo: (c: ProfileNames) =>
      `Value of ${c.product} Afghanistan sold to ${c.market}, as reported by ${c.market} (mirror statistics).`,
    afghanExportsText: (c: ProfileNames) => `Value of ${c.product} Afghanistan sold to ${c.market}`,
    marketShare: 'Market share',
    marketShareInfo: (c: ProfileNames) => `Afghanistan’s share of ${c.markets} total imports of ${c.product}.`,
    marketShareText: (c: ProfileNames) => `of ${c.markets} imports come from Afghanistan`,
    supplierRank: 'Supplier rank',
    supplierRankInfo: (c: ProfileNames) =>
      `Afghanistan’s position among all countries supplying ${c.product} to ${c.market}, ranked by export value.`,
    supplierRankText: (c: ProfileNames) => `Afghanistan’s position among all countries supplying ${c.market}`,
    noAfghanExports: (c: ProfileNames, year: number | null) =>
      year != null ? `No Afghan exports to ${c.market} recorded in ${year}` : `No Afghan exports to ${c.market} on record`,
    lastExported: (year: number, value: string) => ` · last exported ${year}: ${value}`,

    priceTitle: 'Is Afghanistan’s price competitive?',
    priceLead: (c: ProfileNames) =>
      `Afghanistan’s average unit price compared with what ${c.market} pays on average for the same product.`,
    priceGap: 'Price gap',
    priceGapInfo: (c: ProfileNames) =>
      `How far Afghanistan’s average unit price is from the average ${c.market} pays all its suppliers. Negative means cheaper.`,
    // The sentence around the coloured word: [before, word, after]
    priceGapSentence: (c: ProfileNames, side: 'below' | 'above' | 'same'): [string, string, string] => [
      'Afghanistan’s unit price is ',
      side === 'below' ? 'below' : side === 'above' ? 'above' : 'in line with',
      ` the average price ${c.market} pays its suppliers.`,
    ],
    priceNone:
      "Afghanistan or its competitors didn't report a comparable unit price for this market, so price competitiveness isn't factored into the opportunity score here (treated as neutral).",
    chartAfghanistan: 'Afghanistan',
    chartMarketAverage: 'Market average',
    chartLabel: (afghan: string, market: string, unit: string | null) =>
      `Afghanistan ${afghan}${unit ? ` per ${unit}` : ''}; market average ${market}`,
    // Display label per config.NATIVE_UNIT_PRICE_BASES value
    units: { kg: 'kg', 'm²': 'm²', u: 'piece' } as Record<string, string>,

    accessTitle: (c: ProfileNames) => `Market overview of ${c.market}`,
    accessLead: (c: ProfileNames) => `The costs and conditions an Afghan exporter faces when entering ${c.market}.`,
    tariff: 'Tariff',
    tariffInfo: (c: ProfileNames, indicator: string) =>
      `Import duty ${c.market} applies to ${c.product} (${indicator} rate, from WITS). Lower is better.`,
    tariffText: (c: ProfileNames, indicator: string) => `Import duty ${c.market} charges on this product (${indicator} rate)`,
    tariffNone: 'No tariff rate reported for this product',
    mainBarrier: 'Main barrier',
    logistics: 'Logistics',
    logisticsInfo:
      'World Bank Logistics Performance Index (1–5): quality of trade and transport infrastructure, customs and shipment reliability.',
    logisticsText: 'World Bank Logistics Performance Index',
    regulatory: 'Regulatory quality',
    regulatoryInfo:
      'World Bank Worldwide Governance Indicator, on a 0–100 scale: how well government policies and rules support private business.',
    regulatoryText: 'How well rules support private business',
    stability: 'Political stability',
    stabilityInfo:
      'World Bank Worldwide Governance Indicator, on a 0–100 scale: how unlikely political instability or violence is. Higher means more stable.',
    stabilityText: 'Stability, and the risk of disruption from unrest — higher is more stable',
    income: 'Income level',
    incomeInfo: 'GDP per person in US dollars (World Bank) — a rough guide to buying power.',
    incomeText: 'GDP per person — a guide to buying power',

    nextStepsTitle: 'Recommended next steps',
    nextStepsLead: (c: ProfileNames) =>
      `What to do to export ${c.product} to ${c.market}, step by step, with links to the details.`,

    whyTitle: 'Why this score?',
    whyLeadDefault:
      'The opportunity score combines eight factors, all counting equally. The share each one has in this score is shown on the right.',
    whyLeadCustom:
      'The opportunity score combines eight factors, weighted by the importance you chose on the Compare markets page. The share each one has in this score is shown on the right.',
    allFactors: 'All 8 factors',

    competitorsTitle: 'Top competitors in this market',
    competitorsOnlyTop: 'Competitor details are available for the 10 largest import markets for this product.',
    supplier: 'Supplier',
    exportValue: 'Export value',
  },

  // The eight factors of the opportunity score (lib/scoring.ts SCORE_DIMENSIONS):
  // `short` fits the market cards, `label` is used where there is room
  factors: {
    market_size: { short: 'Market size', label: 'Market size' },
    market_growth: { short: 'Market growth', label: 'Market growth' },
    market_quality: { short: 'Market quality', label: 'Market quality' },
    price_competitiveness: { short: 'Price', label: 'Price competitiveness' },
    tariff: { short: 'Tariff', label: 'Tariff rate' },
    afg_foothold: { short: 'Afghan foothold', label: 'Afghan foothold' },
    distance: { short: 'Proximity', label: 'Geographic proximity' },
    language: { short: 'Language', label: 'Language similarity' },
  },
  // How much a factor matters, from 0 (Ignore) to 3 (Very important)
  importance: ['Ignore', 'Less important', 'Important', 'Very important'],

  ranking: {
    summary: (hs: string, markets: number, year: number) => `HS ${hs} · ${markets} markets scored · ${year}`,
    show: 'Show',
    allMarkets: 'All markets',
    scoreAtLeast: (n: number) => `Score ≥ ${n}`,
    legendHigh: '70+ High',
    legendModerate: '40–70 Moderate',
    legendLow: 'Under 40 Low',
    noMatch: 'No markets match your filter. Try lowering the minimum score.',
    growth: 'Afghan export growth',
    growthHelp: "Average yearly growth of Afghanistan's exports of this product to this market, over recent years",
    share: 'Afghanistan’s share of imports',
    shareHelp: "Share of this market's imports of the product that come from Afghanistan",
    fullProfile: 'Full profile',
    fullProfileOf: (market: string) => `Full profile: ${market}`,
    loading: 'Loading markets',
  },

  weights: {
    title: 'Customise the ranking and set your priorities',
    defaultText: 'All eight factors count equally. Change how much each one matters and the ranking updates straight away.',
    customText: 'The ranking uses the importance you chose for each factor.',
    reset: 'Reset to equal',
    adjust: 'Adjust',
    hide: 'Hide',
    noneSelected: 'Set at least one factor above “Ignore” to rank the markets.',
    missingData: 'When a market has no data for a factor, that factor’s share is spread over the others for that market.',
  },

  // Product names and categories as the data has them (config.PRODUCTS); an
  // English name missing from the Dari lists is shown as it is.
  productNames: {} as Record<string, string>,
  categories: {} as Record<string, string>,
}
