// Atlas data: five countries, eight headline indicators each.
// Every figure is from the World Bank's World Development Indicators (WDI),
// fetched from the World Bank API in November 2026. Population, GDP, GDP per
// capita, GDP (PPP), unemployment, inflation and GDP growth are 2024 values;
// life expectancy is 2023, the latest year the Bank publishes for it.
// GDP series are nominal GDP in current US dollars, 2015-2024, in trillions.

export const SOURCE_NOTE =
  'World Bank, World Development Indicators (CC BY 4.0), accessed November 2026.';

export const INDICATORS = [
  {
    key: 'population',
    label: 'Population',
    short: 'Population',
    unit: 'people',
    year: 2024,
    source: 'World Bank WDI, SP.POP.TOTL',
    format: 'people',
    better: 'higher',
    blurb: 'People living in the country at mid-year, 2024.',
  },
  {
    key: 'gdp',
    label: 'GDP (nominal)',
    short: 'GDP',
    unit: 'US$ trillion',
    year: 2024,
    source: 'World Bank WDI, NY.GDP.MKTP.CD',
    format: 'trillion',
    better: 'higher',
    blurb: 'Gross domestic product at market prices, current US dollars, 2024.',
  },
  {
    key: 'gdpPpp',
    label: 'GDP (PPP)',
    short: 'GDP (PPP)',
    unit: 'US$ trillion',
    year: 2024,
    source: 'World Bank WDI, NY.GDP.MKTP.PP.CD',
    format: 'trillion',
    better: 'higher',
    blurb: 'GDP adjusted for what money buys in each country, 2024.',
  },
  {
    key: 'gdpPerCapita',
    label: 'GDP per capita',
    short: 'GDP per head',
    unit: 'US$',
    year: 2024,
    source: 'World Bank WDI, NY.GDP.PCAP.CD',
    format: 'dollars',
    better: 'higher',
    blurb: 'GDP divided by mid-year population, current US dollars, 2024.',
  },
  {
    key: 'gdpGrowth',
    label: 'GDP growth',
    short: 'Growth',
    unit: '% per year',
    year: 2024,
    source: 'World Bank WDI, NY.GDP.MKTP.KD.ZG',
    format: 'signedPercent',
    better: 'higher',
    blurb: 'Annual change in real GDP, 2024.',
  },
  {
    key: 'unemployment',
    label: 'Unemployment rate',
    short: 'Unemployment',
    unit: '% of labour force',
    year: 2024,
    source: 'World Bank WDI, SL.UEM.TOTL.ZS (modelled ILO estimate)',
    format: 'percent',
    better: 'lower',
    blurb: 'Share of the labour force without work but available for and seeking it, 2024.',
  },
  {
    key: 'inflation',
    label: 'Inflation (CPI)',
    short: 'Inflation',
    unit: '% per year',
    year: 2024,
    source: 'World Bank WDI, FP.CPI.TOTL.ZG',
    format: 'percent',
    better: 'lower',
    blurb: 'Annual change in consumer prices, 2024.',
  },
  {
    key: 'lifeExpectancy',
    label: 'Life expectancy',
    short: 'Life expectancy',
    unit: 'years',
    year: 2023,
    source: 'World Bank WDI, SP.DYN.LE00.IN',
    format: 'years',
    better: 'higher',
    blurb: 'Years a newborn would live at current mortality rates, 2023.',
  },
];

export const COUNTRIES = [
  {
    code: 'us',
    name: 'United States',
    short: 'USA',
    capital: 'Washington, D.C.',
    region: 'North America',
    color: '#2f5d8a',
    population: 340003797,
    gdp: 29.3,
    gdpPpp: 29.3,
    gdpPerCapita: 86170,
    gdpGrowth: 2.8,
    unemployment: 4.0,
    inflation: 2.9,
    lifeExpectancy: 78.4,
    gdpSeries: [18.3, 18.8, 19.61, 20.66, 21.54, 21.38, 23.73, 26.05, 27.81, 29.3],
    note: 'The world’s largest economy at market prices, and the third most populous country. Services are about four-fifths of output; California alone would rank among the world’s largest economies.',
  },
  {
    code: 'cn',
    name: 'China',
    short: 'China',
    capital: 'Beijing',
    region: 'East Asia',
    color: '#b3402e',
    population: 1408975000,
    gdp: 18.73,
    gdpPpp: 38.24,
    gdpPerCapita: 13293,
    gdpGrowth: 5.0,
    unemployment: 4.6,
    inflation: 0.2,
    lifeExpectancy: 78.0,
    gdpSeries: [11.28, 11.46, 12.54, 14.15, 14.56, 15.0, 18.2, 18.32, 18.27, 18.73],
    note: 'Second largest economy at market prices and first by purchasing power. Population edged down for a third year in 2024, while output grew 5.0% in real terms.',
  },
  {
    code: 'jp',
    name: 'Japan',
    short: 'Japan',
    capital: 'Tokyo',
    region: 'East Asia',
    color: '#7a4a8a',
    population: 123975371,
    gdp: 4.19,
    gdpPpp: 6.71,
    gdpPerCapita: 33797,
    gdpGrowth: -0.2,
    unemployment: 2.5,
    inflation: 2.7,
    lifeExpectancy: 84.0,
    gdpSeries: [4.53, 5.11, 5.04, 5.15, 5.25, 5.19, 5.23, 4.45, 4.38, 4.19],
    note: 'The longest-lived people on earth at 84.0 years, and the lowest unemployment of the five at 2.5%. Nominal GDP slipped in dollar terms as the yen weakened.',
  },
  {
    code: 'de',
    name: 'Germany',
    short: 'Germany',
    capital: 'Berlin',
    region: 'Western Europe',
    color: '#3d7a4a',
    population: 83516593,
    gdp: 4.69,
    gdpPpp: 6.18,
    gdpPerCapita: 56104,
    gdpGrowth: -0.5,
    unemployment: 3.4,
    inflation: 2.3,
    lifeExpectancy: 81.0,
    gdpSeries: [3.43, 3.54, 3.77, 4.06, 3.96, 3.94, 4.36, 4.2, 4.56, 4.69],
    note: 'Europe’s largest economy and the world’s third, built on engineering, cars and exports. Real output shrank 0.5% in 2024, a second year of contraction.',
  },
  {
    code: 'in',
    name: 'India',
    short: 'India',
    capital: 'New Delhi',
    region: 'South Asia',
    color: '#c07a1a',
    population: 1450935791,
    gdp: 3.76,
    gdpPpp: 15.55,
    gdpPerCapita: 2592,
    gdpGrowth: 7.1,
    unemployment: 4.2,
    inflation: 5.0,
    lifeExpectancy: 72.0,
    gdpSeries: [2.1, 2.29, 2.65, 2.7, 2.84, 2.67, 3.17, 3.25, 3.5, 3.76],
    note: 'The world’s most populous country since 2023 and its fastest-growing large economy at 7.1% in 2024. Third by purchasing power, fifth at market prices.',
  },
];

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

export function indicatorByKey(key) {
  return INDICATORS.find((i) => i.key === key) || INDICATORS[0];
}

// Rank of a country on an indicator among the five (1 = best by the
// indicator's own "better" direction).
export function rankOf(country, key) {
  const ind = indicatorByKey(key);
  const sorted = [...COUNTRIES].sort((a, b) =>
    ind.better === 'lower' ? a[key] - b[key] : b[key] - a[key],
  );
  return sorted.findIndex((c) => c.code === country.code) + 1;
}

export function formatValue(key, value) {
  const ind = indicatorByKey(key);
  if (ind.format === 'people') return value.toLocaleString('en-US');
  if (ind.format === 'trillion') return '$' + value.toFixed(2) + 'T';
  if (ind.format === 'dollars') return '$' + Math.round(value).toLocaleString('en-US');
  if (ind.format === 'percent') return value.toFixed(1) + '%';
  if (ind.format === 'signedPercent') return (value > 0 ? '+' : '') + value.toFixed(1) + '%';
  if (ind.format === 'years') return value.toFixed(1) + ' yrs';
  return String(value);
}

export function formatCompact(value) {
  if (value >= 1e9) return (value / 1e9).toFixed(2) + 'B';
  if (value >= 1e6) return (value / 1e6).toFixed(1) + 'M';
  return String(value);
}
