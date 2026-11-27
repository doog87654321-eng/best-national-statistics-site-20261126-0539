// Atlas views: each route renders to an HTML string. All numbers come from
// data.js (World Bank WDI); every link and control on the page works.

import { COUNTRIES, INDICATORS, YEARS, SOURCE_NOTE, countryByCode, indicatorByKey, rankOf, formatValue, formatCompact } from './data.js';
import { barChart, lineChart, groupedBarChart, multiLineChart } from './charts.js';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function codeChip(country, size = '') {
  return `<span class="code-chip ${size}" style="--c:${country.color}">${country.short.slice(0, 2).toUpperCase()}</span>`;
}

function kpi(country, key) {
  const ind = indicatorByKey(key);
  return `<div class="kpi"><span class="kpi-label">${ind.label} · ${ind.year}</span>` +
    `<span class="kpi-value">${formatValue(key, country[key])}</span>` +
    `<span class="kpi-rank">Rank ${rankOf(country, key)} of 5</span></div>`;
}

function countryCard(country) {
  return `<article class="card" data-name="${esc(country.name.toLowerCase())}">
    <a class="card-link" href="#/country/${country.code}">
      <header class="card-head">${codeChip(country)}<div>
        <h3>${country.name}</h3><p>${country.region} · Capital ${country.capital}</p>
      </div></header>
      <dl class="card-stats">
        <div><dt>Population</dt><dd>${formatCompact(country.population)}</dd></div>
        <div><dt>GDP</dt><dd>${formatValue('gdp', country.gdp)}</dd></div>
        <div><dt>GDP per head</dt><dd>${formatValue('gdpPerCapita', country.gdpPerCapita)}</dd></div>
        <div><dt>Life expectancy</dt><dd>${formatValue('lifeExpectancy', country.lifeExpectancy)}</dd></div>
      </dl>
      <span class="card-more">Open country page →</span>
    </a></article>`;
}

function rankList(key, n = 3) {
  const ind = indicatorByKey(key);
  const sorted = [...COUNTRIES].sort((a, b) =>
    ind.better === 'lower' ? a[key] - b[key] : b[key] - a[key],
  );
  return `<div class="mini-rank"><h4>${ind.label} <span>(${ind.year})</span></h4><ol>` +
    sorted.slice(0, n).map((c, i) =>
      `<li><a href="#/country/${c.code}"><b>${i + 1}</b> ${c.name} <span>${formatValue(key, c[key])}</span></a></li>`,
    ).join('') +
    `</ol><a class="mini-link" href="#/rankings">Full ranking →</a></div>`;
}

export function homeView(query = '', gdpMode = 'gdp') {
  const q = query.trim().toLowerCase();
  const shown = q ? COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q)) : COUNTRIES;
  const totalPop = COUNTRIES.reduce((s, c) => s + c.population, 0);
  const totalGdp = COUNTRIES.reduce((s, c) => s + c.gdp, 0);
  const mode = gdpMode === 'gdpPpp' ? 'gdpPpp' : 'gdp';
  const chart = barChart(
    [...COUNTRIES].sort((a, b) => b[mode] - a[mode]).map((c) => ({
      label: c.name, value: c[mode], color: c.color,
    })),
    { format: (v) => formatValue(mode, v) },
  );
  return `<section class="hero">
    <p class="eyebrow">Five countries · Eight indicators · One source</p>
    <h1>How five countries<br>actually measure up.</h1>
    <p class="lede">Population, output, jobs, prices and how long people live — for the United States, China, Japan, Germany and India, from the World Bank’s World Development Indicators. No estimates, no guesses: every figure carries its year and its source.</p>
    <div class="hero-stats">
      <div><strong>${formatCompact(totalPop)}</strong><span>people in the five countries</span></div>
      <div><strong>${formatValue('gdp', totalGdp)}</strong><span>combined GDP, 2024</span></div>
      <div><strong>5</strong><span>countries, 8 indicators each</span></div>
    </div>
    <div class="search-row">
      <label for="q">Find a country</label>
      <input id="q" type="search" placeholder="Try “Japan” or “Europe”…" value="${esc(query)}" autocomplete="off">
    </div>
  </section>

  <section class="panel">
    <div class="panel-head">
      <div><h2>Biggest economies, 2024</h2><p>Gross domestic product, current US dollars.</p></div>
      <div class="toggle" role="group" aria-label="GDP measure">
        <button data-gdp-mode="gdp" class="${mode === 'gdp' ? 'on' : ''}">Market prices</button>
        <button data-gdp-mode="gdpPpp" class="${mode === 'gdpPpp' ? 'on' : ''}">Purchasing power</button>
      </div>
    </div>
    ${chart}
    <p class="fine">China leads on purchasing power ($38.24T) while the United States leads at market prices ($29.30T). Switch the toggle to compare the two measures.</p>
  </section>

  <section>
    <div class="section-head"><h2>Countries</h2><p>${shown.length} of 5 shown${q ? ` for “${esc(query)}”` : ''} · <a href="#/compare">Compare them side by side →</a></p></div>
    ${shown.length ? `<div class="cards">${shown.map(countryCard).join('')}</div>` : `<p class="empty">No country matches “${esc(query)}”. Try a name or a region, or <a href="#/">clear the search</a>.</p>`}
  </section>

  <section>
    <div class="section-head"><h2>Rankings at a glance</h2><p>Who leads on each measure — <a href="#/rankings">see every ranking →</a></p></div>
    <div class="mini-ranks">${rankList('gdp')}${rankList('gdpPerCapita')}${rankList('lifeExpectancy')}${rankList('unemployment')}</div>
  </section>

  <p class="source-line">${SOURCE_NOTE} Figures are the latest available: 2024, except life expectancy (2023).</p>`;
}

export function countryView(code) {
  const c = countryByCode(code);
  if (!c) {
    return `<section class="panel"><h1>Country not found</h1>
      <p>Atlas covers five countries. Pick one below.</p>
      <p>${COUNTRIES.map((x) => `<a href="#/country/${x.code}">${x.name}</a>`).join(' · ')}</p></section>`;
  }
  const others = COUNTRIES.filter((x) => x.code !== c.code);
  const trend = lineChart(c.gdpSeries, YEARS, {
    color: c.color,
    format: (v) => '$' + v.toFixed(2) + 'T',
  });
  const rows = INDICATORS.map((ind) => {
    const rank = rankOf(c, ind.key);
    return `<tr><td>${ind.label}</td><td class="num">${formatValue(ind.key, c[ind.key])}</td>` +
      `<td class="num">${ind.year}</td><td>${rank === 1 ? '★ 1st of 5' : rank + ' of 5'}</td>` +
      `<td class="muted">${ind.blurb}</td></tr>`;
  }).join('');
  return `<section class="country-head">
    <p class="crumbs"><a href="#/">Atlas</a> / ${c.region}</p>
    <div class="country-title">${codeChip(c, 'big')}<div>
      <h1>${c.name}</h1>
      <p>Capital ${c.capital} · ${c.region}</p>
    </div></div>
    <p class="lede">${c.note}</p>
    <div class="kpi-grid">
      ${kpi(c, 'population')}${kpi(c, 'gdp')}${kpi(c, 'gdpPerCapita')}${kpi(c, 'gdpGrowth')}
      ${kpi(c, 'unemployment')}${kpi(c, 'inflation')}${kpi(c, 'lifeExpectancy')}${kpi(c, 'gdpPpp')}
    </div>
  </section>

  <section class="panel">
    <div class="panel-head"><div><h2>A decade of output</h2><p>Nominal GDP, current US dollars, 2015–2024. Hover a point for the value.</p></div></div>
    ${trend}
    <p class="fine">${c.name}’s economy grew from $${c.gdpSeries[0].toFixed(2)}T in 2015 to $${c.gdpSeries[9].toFixed(2)}T in 2024 — ${c.gdpSeries[9] >= c.gdpSeries[0] ? 'up' : 'down'} ${Math.abs(((c.gdpSeries[9] / c.gdpSeries[0] - 1) * 100)).toFixed(0)}% over the decade.</p>
  </section>

  <section class="panel">
    <h2>Every indicator, in one table</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Indicator</th><th class="num">Value</th><th class="num">Year</th><th>Rank of 5</th><th>What it means</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="fine">${SOURCE_NOTE}</p>
  </section>

  <section>
    <div class="section-head"><h2>Compare with the others</h2><p>Put ${c.name} next to any of the other four.</p></div>
    <div class="cards">${others.map(countryCard).join('')}</div>
    <p class="center"><a class="btn" href="#/compare">Open the comparison tool →</a></p>
  </section>`;
}

export function compareView(selected, indicatorKey) {
  const ind = indicatorByKey(indicatorKey);
  const chosen = COUNTRIES.filter((c) => selected.includes(c.code));
  const boxes = COUNTRIES.map((c) =>
    `<label class="pick"><input type="checkbox" data-compare="${c.code}" ${selected.includes(c.code) ? 'checked' : ''}> ${codeChip(c)} ${c.name}</label>`,
  ).join('');
  const buttons = INDICATORS.map((i) =>
    `<button data-indicator="${i.key}" class="${i.key === ind.key ? 'on' : ''}">${i.short}</button>`,
  ).join('');
  let body = '';
  if (chosen.length < 2) {
    body = `<p class="empty">Pick at least two countries above to compare. The chart and table appear as soon as two are ticked.</p>`;
  } else {
    const chart = groupedBarChart(
      [{ group: ind.label + ' · ' + ind.year, sub: ind.blurb, bars: chosen.map((c) => ({ label: c.short, value: c[ind.key], color: c.color })) }],
      { format: (v) => formatValue(ind.key, v) },
    );
    const trend = multiLineChart(
      chosen.map((c) => ({ name: c.name, color: c.color, values: c.gdpSeries })),
      YEARS,
      { format: (v) => '$' + v.toFixed(2) + 'T' },
    );
    const head = `<tr><th>Indicator</th>${chosen.map((c) => `<th class="num">${c.name}</th>`).join('')}<th>Leader</th></tr>`;
    const rows = INDICATORS.map((i) => {
      const best = [...chosen].sort((a, b) => (i.better === 'lower' ? a[i.key] - b[i.key] : b[i.key] - a[i.key]))[0];
      return `<tr><td>${i.label} <span class="muted">(${i.year})</span></td>` +
        chosen.map((c) => `<td class="num">${formatValue(i.key, c[i.key])}</td>`).join('') +
        `<td>${best.name}</td></tr>`;
    }).join('');
    body = `<section class="panel"><h2>${ind.label}, ${ind.year}</h2>${chart}
      <p class="fine">${ind.blurb} Source: ${ind.source}.</p></section>
    <section class="panel"><h2>GDP over ten years</h2>${trend}
      <p class="fine">Nominal GDP in current US dollars, 2015–2024.</p></section>
    <section class="panel"><h2>Side by side</h2>
      <div class="table-wrap"><table class="data-table"><thead>${head}</thead><tbody>${rows}</tbody></table></div></section>`;
  }
  return `<section class="page-head">
    <p class="crumbs"><a href="#/">Atlas</a> / Compare</p>
    <h1>Compare countries</h1>
    <p class="lede">Tick two or more countries, then switch the indicator. The chart, the ten-year trend and the table all follow your picks.</p>
  </section>
  <section class="panel"><h2>1 · Pick countries</h2><div class="picks">${boxes}</div></section>
  <section class="panel"><h2>2 · Pick an indicator</h2><div class="btn-row">${buttons}</div></section>
  ${body}
  <p class="source-line">${SOURCE_NOTE}</p>`;
}

export function rankingsView(sortKey = 'gdp', sortDir = 'desc') {
  const ind = indicatorByKey(sortKey);
  const dir = sortDir === 'asc' ? 1 : -1;
  const sorted = [...COUNTRIES].sort((a, b) => (a[ind.key] - b[ind.key]) * dir);
  const buttons = INDICATORS.map((i) =>
    `<button data-rank-indicator="${i.key}" class="${i.key === ind.key ? 'on' : ''}">${i.short}</button>`,
  ).join('');
  const rows = sorted.map((c, i) =>
    `<tr><td>${i + 1}</td><td><a href="#/country/${c.code}">${codeChip(c)} ${c.name}</a></td>` +
    `<td class="num"><strong>${formatValue(ind.key, c[ind.key])}</strong></td><td class="num">${ind.year}</td>` +
    `<td class="muted">${ind.blurb}</td></tr>`,
  ).join('');
  return `<section class="page-head">
    <p class="crumbs"><a href="#/">Atlas</a> / Rankings</p>
    <h1>Rankings</h1>
    <p class="lede">All five countries, ordered on the measure you choose. Click the measure to switch; click the column head to flip the order.</p>
  </section>
  <section class="panel"><h2>Measure</h2><div class="btn-row">${buttons}</div></section>
  <section class="panel">
    <div class="panel-head"><div><h2>${ind.label} · ${ind.year}</h2><p>${ind.blurb} Source: ${ind.source}.</p></div>
    <button class="btn small" data-sort-flip="${ind.key}">${sortDir === 'desc' ? '↓ Highest first' : '↑ Lowest first'}</button></div>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Rank</th><th>Country</th><th class="num">Value</th><th class="num">Year</th><th>Notes</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>
  <p class="source-line">${SOURCE_NOTE}</p>`;
}

export function aboutView() {
  return `<section class="page-head">
    <p class="crumbs"><a href="#/">Atlas</a> / About</p>
    <h1>About Atlas</h1>
    <p class="lede">Atlas is a small statistics explorer: five countries, eight headline indicators, one source. It exists so anyone can see how the world’s biggest economies compare without wading through a database.</p>
  </section>
  <section class="panel prose">
    <h2>Where the numbers come from</h2>
    <p>Every figure is from the World Bank’s <strong>World Development Indicators</strong> (WDI), the Bank’s core collection of development data, published under a CC BY 4.0 licence. The figures were fetched from the World Bank API in November 2026. Population, GDP, GDP per capita, GDP (PPP), unemployment, inflation and GDP growth are 2024 values; life expectancy is 2023, the latest year the Bank publishes for it.</p>
    <h2>How to read the site</h2>
    <p><strong>Home</strong> gives the shape of the five at a glance. <strong>Country pages</strong> carry every indicator for one country plus its ten-year GDP path. <strong>Compare</strong> puts two or more countries side by side on any indicator. <strong>Rankings</strong> orders all five on the measure you choose.</p>
    <h2>What “better” means</h2>
    <p>Rankings order by the indicator’s own direction: higher is better for population, output and life expectancy; lower is better for unemployment and inflation. A rank is only ever among these five countries, never the world.</p>
    <h2>What is not here</h2>
    <p>Atlas covers five countries and eight indicators — a starting point, not the whole database. Figures are rounded for display; the underlying values are the Bank’s published ones. Nothing on this site is estimated by Atlas itself, and nothing loads over the network: the whole site is static files that work offline.</p>
    <h2>Sources</h2>
    <ul>
      <li>World Bank, World Development Indicators — population (SP.POP.TOTL), GDP (NY.GDP.MKTP.CD), GDP PPP (NY.GDP.MKTP.PP.CD), GDP per capita (NY.GDP.PCAP.CD), GDP growth (NY.GDP.MKTP.KD.ZG), unemployment (SL.UEM.TOTL.ZS), inflation (FP.CPI.TOTL.ZG), life expectancy (SP.DYN.LE00.IN).</li>
    </ul>
  </section>`;
}
