// ISO 3166 alpha-3 -> alpha-2 for every market the ETL knows, copied from
// config.ISO3_TO_ISO2 (keep the two in step when a market is added). The
// browser's country names (Intl.DisplayNames) need the two-letter code.
const ISO3_TO_ISO2: Record<string, string> = {
  AFG: 'AF',
  ARE: 'AE', ARG: 'AR', ARM: 'AM', AUS: 'AU', AUT: 'AT', AZE: 'AZ', BEL: 'BE', BGD: 'BD',
  BGR: 'BG', BHR: 'BH', BIH: 'BA', BLR: 'BY', BRA: 'BR', BRN: 'BN', BTN: 'BT', CAN: 'CA',
  CHE: 'CH', CHN: 'CN', CIV: 'CI', CRI: 'CR', CYP: 'CY', CZE: 'CZ', DEU: 'DE', DNK: 'DK',
  DZA: 'DZ', EGY: 'EG', ESP: 'ES', EST: 'EE', ETH: 'ET', FIN: 'FI', FRA: 'FR', GAB: 'GA',
  GBR: 'GB', GEO: 'GE', GRC: 'GR', GTM: 'GT', HKG: 'HK', HRV: 'HR', HUN: 'HU', IDN: 'ID',
  IND: 'IN', IRL: 'IE', IRN: 'IR', IRQ: 'IQ', ISL: 'IS', ISR: 'IL', ITA: 'IT', JOR: 'JO',
  JPN: 'JP', KAZ: 'KZ', KEN: 'KE', KGZ: 'KG', KOR: 'KR', KWT: 'KW', LAO: 'LA', LBN: 'LB',
  LBR: 'LR', LKA: 'LK', LTU: 'LT', LUX: 'LU', LVA: 'LV', MAR: 'MA', MDA: 'MD', MDG: 'MG',
  MDV: 'MV', MEX: 'MX', MKD: 'MK', MLT: 'MT', MMR: 'MM', MNE: 'ME', MNG: 'MN', MOZ: 'MZ',
  MUS: 'MU', MYS: 'MY', NGA: 'NG', NLD: 'NL', NOR: 'NO', NPL: 'NP', NZL: 'NZ', OMN: 'OM',
  PAK: 'PK', PER: 'PE', PHL: 'PH', POL: 'PL', PRT: 'PT', PSE: 'PS', QAT: 'QA', ROU: 'RO',
  RUS: 'RU', RWA: 'RW', SAU: 'SA', SEN: 'SN', SGP: 'SG', SRB: 'RS', SVK: 'SK', SVN: 'SI',
  SWE: 'SE', THA: 'TH', TJK: 'TJ', TKM: 'TM', TUN: 'TN', TUR: 'TR', TZA: 'TZ', UGA: 'UG',
  UKR: 'UA', URY: 'UY', USA: 'US', UZB: 'UZ', VNM: 'VN', YEM: 'YE', ZAF: 'ZA', ZMB: 'ZM',
}

// UN numeric (M49) code -> alpha-2: the API identifies markets by their
// numeric code ("826" = United Kingdom), from config.NUMERIC_TO_ISO3 and
// config.ISO3_TO_ISO2.
const NUMERIC_TO_ISO2: Record<string, string> = {
  // Afghanistan isn't a market, but it appears among a market's suppliers
  '4': 'AF',
  '100': 'BG', '104': 'MM', '112': 'BY', '12': 'DZ', '124': 'CA', '144': 'LK', '156': 'CN', '188': 'CR',
  '191': 'HR', '196': 'CY', '203': 'CZ', '208': 'DK', '231': 'ET', '233': 'EE', '246': 'FI', '251': 'FR',
  '266': 'GA', '268': 'GE', '275': 'PS', '276': 'DE', '300': 'GR', '31': 'AZ', '32': 'AR', '320': 'GT',
  '344': 'HK', '348': 'HU', '352': 'IS', '36': 'AU', '360': 'ID', '364': 'IR', '368': 'IQ', '372': 'IE',
  '376': 'IL', '380': 'IT', '384': 'CI', '392': 'JP', '398': 'KZ', '40': 'AT', '400': 'JO', '404': 'KE',
  '410': 'KR', '414': 'KW', '417': 'KG', '418': 'LA', '422': 'LB', '428': 'LV', '430': 'LR', '440': 'LT',
  '442': 'LU', '450': 'MG', '458': 'MY', '462': 'MV', '470': 'MT', '48': 'BH', '480': 'MU', '484': 'MX',
  '496': 'MN', '498': 'MD', '499': 'ME', '50': 'BD', '504': 'MA', '508': 'MZ', '51': 'AM', '512': 'OM',
  '524': 'NP', '528': 'NL', '554': 'NZ', '56': 'BE', '566': 'NG', '579': 'NO', '586': 'PK', '604': 'PE',
  '608': 'PH', '616': 'PL', '620': 'PT', '634': 'QA', '64': 'BT', '642': 'RO', '643': 'RU', '646': 'RW',
  '682': 'SA', '686': 'SN', '688': 'RS', '699': 'IN', '70': 'BA', '702': 'SG', '703': 'SK', '704': 'VN',
  '705': 'SI', '710': 'ZA', '724': 'ES', '752': 'SE', '757': 'CH', '76': 'BR', '762': 'TJ', '764': 'TH',
  '784': 'AE', '788': 'TN', '792': 'TR', '795': 'TM', '800': 'UG', '804': 'UA', '807': 'MK', '818': 'EG',
  '826': 'GB', '834': 'TZ', '842': 'US', '858': 'UY', '860': 'UZ', '887': 'YE', '894': 'ZM', '96': 'BN',
}

const cache = new Map<string, Intl.DisplayNames | null>()

function displayNames(locale: string): Intl.DisplayNames | null {
  if (!cache.has(locale)) {
    try {
      cache.set(locale, new Intl.DisplayNames([locale], { type: 'region' }))
    } catch {
      cache.set(locale, null)
    }
  }
  return cache.get(locale) ?? null
}

/** A country's name in the reader's language, from its UN numeric code (as
 *  the API sends it) or its ISO3 code. English keeps the name the API sends;
 *  Dari uses the built-in Afghan Dari (fa-AF) names, falling back to the
 *  English name for a code it doesn't know. */
export function countryName(locale: string, code: string | null | undefined, fallback: string): string {
  if (locale.startsWith('en') || !code) return fallback
  const iso2 = /^\d+$/.test(code) ? NUMERIC_TO_ISO2[String(Number(code))] : ISO3_TO_ISO2[code.toUpperCase()]
  if (!iso2) return fallback
  const name = displayNames(locale)?.of(iso2)
  return name && name !== iso2 ? name : fallback
}
