// The tool's text in Dari. A draft: it needs review by a native Dari speaker
// before it is published. Wording follows the website's Dari pages
// (site/fa/), e.g. "ابزار معلومات بازار", "تشبثات". Numbers stay in Western
// digits (12, 2026), as on the website.

import type { en, ProfileNames } from '@/lib/dictionaries/en'

export const fa: typeof en = {
  meta: {
    title: 'بازار خود را پیدا کنید — مرکز حمایت از تشبثات خُرد، کوچک و متوسط',
    description:
      'بهترین بازارهای صادراتی تازه برای محصولات افغان را پیدا و رتبه‌بندی کنید — بر اساس ارقام UN Comtrade، بانک جهانی و WITS.',
  },

  chrome: {
    backToWebsite: 'بازگشت به ویب‌سایت مرکز حمایت از تشبثات خُرد، کوچک و متوسط',
    toolName: 'ابزار معلومات بازار',
    howToUse: 'رهنمای استفاده از این ابزار',
    steps: ['انتخاب محصول', 'مقایسهٔ بازارها', 'معلومات بازار'],
    stepsLabel: 'قدم‌ها',
    stepOf: (n: number, total: number) => `قدم ${n} از ${total}`,
    breadcrumb: 'مسیر صفحه',
    home: 'صفحهٔ اصلی',
    findYourMarket: 'بازار خود را پیدا کنید',
    dataCredit: 'منابع ارقام: UN Comtrade (آمار آینه‌ای) · بانک جهانی WDI/WGI · تعرفه‌های WITS',
    backToTop: 'بازگشت به بالا',
    language: (name: string) => `${name}، زبان خود را انتخاب کنید`,
  },

  error: {
    title: 'معلومات بازار موقتاً در دسترس نیست',
    text: 'سرویس نتوانست تازه‌ترین معلومات را بارگذاری کند. لطفاً چند لحظه بعد دوباره کوشش کنید.',
    retry: 'دوباره کوشش کنید',
  },

  products: {
    title: 'بازار خود را پیدا کنید',
    lead:
      'یک محصول را انتخاب کنید تا بهترین بازارهای صادراتی تازه برای آن را ببینید و رتبه‌بندی کنید — بر اساس اندازهٔ بازار، رشد، تعرفه‌ها، لوجستیک و موارد دیگر.',
    searchLabel: 'جستجوی محصولات',
    searchPlaceholder: 'جستجو با نام محصول یا کد HS…',
    searchButton: 'جستجو',
    all: 'همه',
    count: (n: number) => `${n} محصول`,
    preparingTitle: 'معلومات بازار در حال آماده‌سازی است.',
    preparingText: 'لطفاً بعداً دوباره سر بزنید یا با مسئول خدمات تماس بگیرید.',
    noMatch: 'هیچ محصولی با جستجوی شما مطابقت ندارد.',
    afghanExports: (year: number | null) => `صادرات افغانستان${year ? ` (${year})` : ''}`,
    topMarket: 'بزرگ‌ترین بازار',
    discover: 'دیدن بازارها',
    noData: 'هنوز معلومات موجود نیست',
  },

  common: {
    moreInfo: 'معلومات بیشتر',
    close: 'بستن',
  },

  howTo: {
    metaTitle: 'رهنمای استفاده از این ابزار · ابزار معلومات بازار',
    title: 'رهنمای استفاده از این ابزار',
    lead: 'در چند قدم ساده ببینید محصولات شما در کجای جهان بازار فروش دارند.',
    intro:
      'ابزار معلومات بازار به صادرکنندگان افغان کمک می‌کند تا بدانند محصولات‌شان در کدام کشورها می‌تواند به فروش برسد. این ابزار برای هر محصول، کشورهایی را که آن را وارد می‌کنند فهرست می‌کند و آن‌ها را از بهترین فرصت تا ضعیف‌ترین رتبه‌بندی می‌کند، با استفاده از ارقام تجارتی سازمان ملل متحد، بانک جهانی و WITS. از آن استفاده کنید تا تصویر اولیه‌ای از یک بازار به دست آورید، کشورها را در کنار هم مقایسه کنید، و بازارهای صادراتی تازه‌ای پیدا کنید تا فروش خود را فراتر از خریداران فعلی‌تان متنوع سازید. برای هر کشور، ارقام کلیدی بازار و در صورت موجود بودن، مقررات، عوارض گمرکی و قدم‌های عملی برای صادرات به آن‌جا را نیز می‌بینید.',
    steps: (discover: string, veryImportant: string) => [
      `نام محصول یا کد HS را در خانهٔ جستجو بنویسید. سپس روی «${discover}» در کارت همان محصول کلیک کنید تا صفحهٔ آن باز شود؛ این صفحه کشورهای واردکنندهٔ آن را رتبه‌بندی می‌کند.`,
      'فهرستی از کشورهایی را می‌بینید که این محصول را می‌خرند. بهترین بازارها برای صادرکنندگان افغان در بالای فهرست قرار دارند.',
      'هر کشور امتیازی از 0 تا 100 دارد. امتیاز بالاتر نشان‌دهندهٔ فرصت صادراتی قوی‌تر برای تولیدکنندگان افغان است.',
      'امتیاز بر اساس 8 عامل ساخته می‌شود: اندازهٔ بازار، رشد بازار، کیفیت بازار، قیمت، تعرفه، حضور فعلی افغانستان، فاصله و زبان. به‌طور پیش‌فرض هر عامل وزن برابر دارد، بنابراین هیچ عاملی به‌تنهایی امتیاز را تعیین نمی‌کند.',
      `اگر یک عامل برای کسب‌وکار شما مهم‌تر است، مثلاً تعرفه، آن را روی «${veryImportant}» بگذارید. امتیازها و رتبه‌بندی بر همین اساس تازه می‌شوند.`,
      'روی یک کشور کلیک کنید تا معلومات آن و قدم‌های پیشنهادی برای صادرات به آن‌جا را ببینید.',
    ],
    start: 'انتخاب محصول',
  },

  // Dari needs only c.market and c.product (no capitals or possessive forms)
  profile: {
    photoAlt: 'کانتینرهای باربری که در یک بندر روی هم چیده شده‌اند',
    loading: 'در حال بارگذاری معلومات بازار',
    opportunityScore: 'امتیاز فرصت',
    level: { high: 'بالا', moderate: 'متوسط', low: 'پایین' },
    outOf100: 'از 100',
    scoreOutOf: 'از 100',
    yearData: (year: number) => `ارقام ${year}`,
    yearDataTitle: (year: number, current: number) => `تازه‌ترین رقم گزارش‌شده از سال ${year} است، نه ${current}.`,

    howToRead: 'رهنمای خواندن این صفحه',
    helpIntro: (c: ProfileNames, hasSteps: boolean) =>
      `این صفحه ${hasSteps ? 'شش' : 'پنج'} بخش دارد: از این‌که ${c.market} برای ${c.product} چقدر امیدوارکننده است، تا قیمت، شرایط بازار${hasSteps ? ' و قدم‌های بعدی' : ''}، و این‌که چه چیزی امتیاز را می‌سازد و رقیبان شما چه کسانی‌اند. روی هر عنوان کلیک کنید تا مستقیماً به همان بخش بروید.`,
    helpAttractive: (c: ProfileNames) =>
      `این بخش اندازهٔ بازار، رشد صادرات افغانستان، سهم بازار افغانستان و رتبهٔ آن در میان تأمین‌کنندگان را نشان می‌دهد؛ این ارقام می‌گویند تقاضا برای ${c.product} چقدر است، آیا رو به رشد است، و محصولات افغان تا حالا در آن‌جا چقدر فروش دارند.`,
    helpPrice: (c: ProfileNames) =>
      `در این‌جا قیمت افغانستان را با قیمتی که ${c.market} به دیگر تأمین‌کنندگانش می‌پردازد مقایسه کنید تا ببینید آیا از نظر قیمت می‌توانید رقابت کنید.`,
    helpAccess: (c: ProfileNames) =>
      `این بخش تعرفهٔ واردات، لوجستیک، کیفیت مقررات، ثبات سیاسی و سطح درآمد ${c.market} را بررسی می‌کند؛ این‌ها نشان می‌دهند فروش و ارسال کالا به آن‌جا چقدر آسان و مطمئن است.`,
    helpNextSteps:
      'این برنامهٔ قدم‌به‌قدم را دنبال کنید، از تحقیق و مقررات تا اسناد و گمرک، تا بدانید برای شروع صادرات چه باید بکنید.',
    helpWhy: (c: ProfileNames) =>
      `در این‌جا هشت عاملی را که امتیاز فرصت را می‌سازند و امتیاز هر کدام برای ${c.market} را می‌بینید؛ این توضیح می‌دهد که چرا این بازار در این رتبه قرار دارد.`,
    helpCompetitors: (c: ProfileNames) =>
      `ببینید کدام کشورها بیشترین مقدار این محصول را در ${c.market} می‌فروشند و سهم‌شان چقدر است، تا بدانید با چه کسانی رقابت خواهید کرد.`,
    notes: 'یادداشت‌ها',
    noteTariff:
      'تعرفه در بخش «نمای کلی بازار» یک اوسط از ارقام قدیمی‌تر (WITS) است. عوارض گمرکی که در واقع می‌پردازید در کارت 2 قدم‌های بعدی آمده است.',
    noteCompetitors:
      'معلومات رقیبان فقط برای 10 بازار بزرگ وارداتی هر محصول موجود است. برای کشورهای دیگر، آن بخش یک یادداشت کوتاه نشان می‌دهد.',

    attractiveTitle: (c: ProfileNames) => `بازار ${c.market} چقدر جذاب است؟`,
    attractiveLead: (c: ProfileNames) =>
      `${c.market} چقدر می‌خرد، تقاضای آن با چه سرعتی رشد می‌کند، و افغانستان تا حالا در آن‌جا چه کارکردی داشته است.`,
    asBuyer: (c: ProfileNames) => `${c.market} به‌عنوان خریدار`,
    whereAfghanistanStands: 'جایگاه افغانستان',
    marketSize: 'اندازهٔ بازار',
    marketSizeInfo: (c: ProfileNames) => `ارزش کل ${c.product} که ${c.market} از همهٔ کشورها وارد کرده است (UN Comtrade).`,
    marketSizeText: (c: ProfileNames) => `کل واردات ${c.product} توسط ${c.market} از همهٔ کشورها`,
    growth: 'رشد صادرات افغانستان',
    growthInfo: (c: ProfileNames) =>
      `میانگین رشد سالانه (CAGR) صادرات ${c.product} از افغانستان به ${c.market} در دورهٔ نشان‌داده‌شده. بخشی از عامل «رشد بازار» در امتیاز است.`,
    growthNone: (c: ProfileNames) => `برای محاسبهٔ رشد، ارقام صادرات افغانستان به ${c.market} به اندازهٔ کافی سال ندارد`,
    growthText: (c: ProfileNames, period: string | null) =>
      `میانگین رشد سالانهٔ صادرات افغانستان به ${c.market}${period ? `، ${period}` : ''}`,
    yoy: 'تغییر سالانه',
    yoyInfo: (c: ProfileNames) => `تغییر صادرات ${c.product} از افغانستان به ${c.market} نسبت به سال قبل.`,
    yoyNone: (c: ProfileNames) => `برای مقایسه، ارقام صادرات افغانستان به ${c.market} به اندازهٔ کافی سال ندارد`,
    yoyText: (c: ProfileNames) => `تغییر صادرات افغانستان به ${c.market} نسبت به سال قبل`,
    afghanExports: 'صادرات افغانستان',
    afghanExportsInfo: (c: ProfileNames) =>
      `ارزش ${c.product} که افغانستان به ${c.market} فروخته است، طبق گزارش خود ${c.market} (آمار آینه‌ای).`,
    afghanExportsText: (c: ProfileNames) => `ارزش ${c.product} که افغانستان به ${c.market} فروخته است`,
    marketShare: 'سهم بازار',
    marketShareInfo: (c: ProfileNames) => `سهم افغانستان از کل واردات ${c.product} توسط ${c.market}.`,
    marketShareText: (c: ProfileNames) => `از واردات ${c.market} از افغانستان می‌آید`,
    supplierRank: 'رتبه در میان تأمین‌کنندگان',
    supplierRankInfo: (c: ProfileNames) =>
      `جایگاه افغانستان در میان همهٔ کشورهایی که ${c.product} را به ${c.market} می‌فروشند، بر اساس ارزش صادرات.`,
    supplierRankText: (c: ProfileNames) => `جایگاه افغانستان در میان همهٔ تأمین‌کنندگان ${c.market}`,
    noAfghanExports: (c: ProfileNames, year: number | null) =>
      year != null ? `در سال ${year} هیچ صادراتی از افغانستان به ${c.market} ثبت نشده است` : `هیچ صادراتی از افغانستان به ${c.market} ثبت نشده است`,
    lastExported: (year: number, value: string) => ` · آخرین صادرات در ${year}: ⁦${value}⁩`,

    priceTitle: 'آیا قیمت افغانستان رقابتی است؟',
    priceLead: (c: ProfileNames) =>
      `میانگین قیمت واحد افغانستان در مقایسه با میانگین قیمتی که ${c.market} برای همین محصول می‌پردازد.`,
    priceGap: 'فاصلهٔ قیمت',
    priceGapInfo: (c: ProfileNames) =>
      `میانگین قیمت واحد افغانستان چقدر با میانگین قیمتی که ${c.market} به همهٔ تأمین‌کنندگانش می‌پردازد فاصله دارد. عدد منفی یعنی ارزان‌تر.`,
    priceGapSentence: (c: ProfileNames, side: 'below' | 'above' | 'same'): [string, string, string] =>
      side === 'same'
        ? [`قیمت واحد افغانستان با میانگین قیمتی که ${c.market} به تأمین‌کنندگانش می‌پردازد `, 'برابر', ' است.']
        : [`قیمت واحد افغانستان از میانگین قیمتی که ${c.market} به تأمین‌کنندگانش می‌پردازد `, side === 'below' ? 'پایین‌تر' : 'بالاتر', ' است.'],
    priceNone:
      'افغانستان یا رقیبانش برای این بازار قیمت واحد قابل مقایسه گزارش نکرده‌اند، بنابراین رقابت‌پذیری قیمت در امتیاز فرصت این‌جا حساب نشده است (خنثی در نظر گرفته شده).',
    chartAfghanistan: 'افغانستان',
    chartMarketAverage: 'میانگین بازار',
    chartLabel: (afghan: string, market: string, unit: string | null) =>
      `افغانستان ${afghan}${unit ? ` برای هر ${unit}` : ''}؛ میانگین بازار ${market}`,
    units: { kg: 'کیلوگرام', 'm²': 'متر مربع', u: 'دانه' },

    accessTitle: (c: ProfileNames) => `نمای کلی بازار ${c.market}`,
    accessLead: (c: ProfileNames) => `هزینه‌ها و شرایطی که یک صادرکنندهٔ افغان هنگام ورود به ${c.market} با آن روبه‌رو می‌شود.`,
    tariff: 'تعرفه',
    tariffInfo: (c: ProfileNames, indicator: string) =>
      `عوارض گمرکی که ${c.market} بر واردات ${c.product} وضع می‌کند (نرخ ${indicator}، از WITS). هرچه کمتر، بهتر.`,
    tariffText: (c: ProfileNames, indicator: string) => `عوارض گمرکی که ${c.market} بر واردات این محصول می‌گیرد (نرخ ${indicator})`,
    tariffNone: 'برای این محصول نرخ تعرفه‌ای گزارش نشده است',
    mainBarrier: 'مانع اصلی',
    logistics: 'لوجستیک',
    logisticsInfo:
      'شاخص کارکرد لوجستیک بانک جهانی (1 تا 5): کیفیت زیربنای تجارت و ترانسپورت، گمرک و اطمینان‌پذیری ارسال کالا.',
    logisticsText: 'شاخص کارکرد لوجستیک بانک جهانی',
    regulatory: 'کیفیت مقررات',
    regulatoryInfo:
      'شاخص حکومت‌داری جهانی بانک جهانی، در مقیاس 0 تا 100: پالیسی‌ها و مقررات دولت تا چه اندازه از کسب‌وکار خصوصی حمایت می‌کنند.',
    regulatoryText: 'مقررات تا چه اندازه از کسب‌وکار خصوصی حمایت می‌کند',
    stability: 'ثبات سیاسی',
    stabilityInfo:
      'شاخص حکومت‌داری جهانی بانک جهانی، در مقیاس 0 تا 100: احتمال بی‌ثباتی سیاسی یا خشونت چقدر کم است. عدد بالاتر یعنی ثبات بیشتر.',
    stabilityText: 'ثبات، و خطر اختلال از ناآرامی — عدد بالاتر یعنی ثبات بیشتر',
    income: 'سطح درآمد',
    incomeInfo: 'تولید ناخالص داخلی سرانه به دالر امریکایی (بانک جهانی) — رهنمای تقریبی برای قدرت خرید.',
    incomeText: 'تولید ناخالص داخلی سرانه — رهنمایی برای قدرت خرید',

    nextStepsTitle: 'قدم‌های بعدی پیشنهادی',
    nextStepsLead: (c: ProfileNames) =>
      `برای صادرات ${c.product} به ${c.market} چه باید بکنید، قدم‌به‌قدم، با لینک به جزئیات. (این بخش فعلاً به زبان انگلیسی است.)`,

    whyTitle: 'چرا این امتیاز؟',
    whyLeadDefault:
      'امتیاز فرصت از هشت عامل ساخته می‌شود که همه به یک اندازه حساب می‌شوند. سهم هر کدام در این امتیاز در کنار آن نشان داده شده است.',
    whyLeadCustom:
      'امتیاز فرصت از هشت عامل ساخته می‌شود که بر اساس اهمیتی که در صفحهٔ «مقایسهٔ بازارها» انتخاب کردید وزن‌دهی شده‌اند. سهم هر کدام در این امتیاز در کنار آن نشان داده شده است.',
    allFactors: 'هر 8 عامل',

    competitorsTitle: 'رقیبان اصلی در این بازار',
    competitorsOnlyTop: 'معلومات رقیبان برای 10 بازار بزرگ وارداتی این محصول موجود است.',
    supplier: 'تأمین‌کننده',
    exportValue: 'ارزش صادرات',
  },

  factors: {
    market_size: { short: 'اندازهٔ بازار', label: 'اندازهٔ بازار' },
    market_growth: { short: 'رشد بازار', label: 'رشد بازار' },
    market_quality: { short: 'کیفیت بازار', label: 'کیفیت بازار' },
    price_competitiveness: { short: 'قیمت', label: 'رقابت‌پذیری قیمت' },
    tariff: { short: 'تعرفه', label: 'نرخ تعرفه' },
    afg_foothold: { short: 'حضور افغانستان', label: 'حضور فعلی افغانستان' },
    distance: { short: 'نزدیکی', label: 'نزدیکی جغرافیایی' },
    language: { short: 'زبان', label: 'شباهت زبانی' },
  },
  importance: ['نادیده گرفتن', 'کم‌اهمیت', 'مهم', 'بسیار مهم'],

  ranking: {
    // ⁦…⁩ keeps "HS 091020" in one left-to-right piece, so the market count doesn't attach to it
    summary: (hs: string, markets: number, year: number) => `⁦HS ${hs}⁩ · ${markets} بازار امتیازدهی شده · ${year}`,
    show: 'نمایش',
    allMarkets: 'همهٔ بازارها',
    scoreAtLeast: (n: number) => `امتیاز ${n} یا بیشتر`,
    legendHigh: '70 و بیشتر: بالا',
    legendModerate: '40 تا 70: متوسط',
    legendLow: 'کمتر از 40: پایین',
    noMatch: 'هیچ بازاری با این فیلتر مطابقت ندارد. حد اقل امتیاز را پایین‌تر بیاورید.',
    growth: 'رشد صادرات افغانستان',
    growthHelp: 'میانگین رشد سالانهٔ صادرات این محصول از افغانستان به این بازار در سال‌های اخیر',
    share: 'سهم افغانستان از واردات',
    shareHelp: 'سهمی از واردات این محصول در این بازار که از افغانستان می‌آید',
    fullProfile: 'معلومات کامل',
    fullProfileOf: (market: string) => `معلومات کامل: ${market}`,
    loading: 'در حال بارگذاری بازارها',
  },

  weights: {
    title: 'رتبه‌بندی را تنظیم کنید و اولویت‌های خود را تعیین کنید',
    defaultText: 'هر هشت عامل به یک اندازه حساب می‌شوند. اهمیت هر کدام را تغییر دهید تا رتبه‌بندی فوراً تازه شود.',
    customText: 'رتبه‌بندی بر اساس اهمیتی است که شما برای هر عامل انتخاب کرده‌اید.',
    reset: 'برگشت به وزن برابر',
    adjust: 'تنظیم',
    hide: 'پنهان کردن',
    noneSelected: 'دست‌کم یک عامل را بالاتر از «نادیده گرفتن» قرار دهید تا بازارها رتبه‌بندی شوند.',
    missingData: 'اگر یک بازار برای عاملی معلومات نداشته باشد، سهم آن عامل برای همان بازار میان عوامل دیگر تقسیم می‌شود.',
  },

  productNames: {
    'Knotted Carpets': 'قالین گره‌ای (دست‌باف)',
    'Woven Carpets': 'قالین بافته‌شده و گلیم',
    'Dried Apricots': 'زردآلوی خشک',
    'Dried Figs': 'انجیر خشک',
    'Dried Grapes (Raisins)': 'کشمش',
    'Dried Pomegranate': 'انار خشک',
    Apricots: 'زردآلوی تازه',
    'Fresh Grapes': 'انگور تازه',
    'Fresh Pomegranate': 'انار تازه',
    Melons: 'خربوزه',
    'Mulberries (Fresh)': 'توت تازه',
    'Mulberries (Prepared/Frozen)': 'توت (آماده‌شده یا منجمد)',
    Watermelons: 'تربوز',
    'Cashmere Sweaters': 'جاکت‌های کشمیری',
    'Karakul Sheepskin': 'پوست قره‌قل',
    'Processed Cashmere': 'کشمیر پروسس‌شده',
    'Raw Cashmere': 'کشمیر خام',
    'Lapis Lazuli (Articles)': 'لاجورد (مصنوعات)',
    'Lapis Lazuli (Unworked)': 'لاجورد (خام)',
    'Lapis Lazuli (Worked)': 'لاجورد (کارشده)',
    'Marble & Travertine (Crude)': 'مرمر و تراورتن (خام)',
    'Marble & Travertine (Cut)': 'مرمر و تراورتن (برش‌خورده)',
    Talc: 'تالک',
    'Flaxseed / Linseed': 'زغر (تخم کتان)',
    'Sesame Seeds': 'کنجد',
    Asafoetida: 'انغوزه',
    'Cumin Seeds': 'زیره',
    Fenugreek: 'شنبلیله',
    'Liquorice Extract': 'عصارهٔ شیرین‌بویه',
    'Liquorice Root': 'ریشهٔ شیرین‌بویه',
    Saffron: 'زعفران',
    'Almonds In-Shell': 'بادام با پوست',
    'Almonds Shelled': 'مغز بادام',
    'Pine Nuts': 'جلغوزه',
    'Pistachios In-Shell': 'پسته با پوست',
    'Pistachios Shelled': 'مغز پسته',
    'Walnuts In-Shell': 'چارمغز با پوست',
    'Walnuts Shelled': 'مغز چارمغز',
  },

  categories: {
    'Carpets & Textiles': 'قالین و منسوجات',
    'Dried Fruits': 'میوه‌های خشک',
    'Fresh Fruits': 'میوه‌های تازه',
    'Luxury Fibres': 'الیاف گران‌بها',
    'Minerals & Stones': 'مواد معدنی و سنگ‌ها',
    Oilseeds: 'دانه‌های روغنی',
    'Spices & Herbs': 'ادویه و گیاهان',
    'Tree Nuts': 'مغزیجات',
  },
}
