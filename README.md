# Atlas — National Statistics Explorer

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/doog87654321-eng/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/doog87654321-eng/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Atlas is a national statistics explorer for five countries — the United States, China, Japan, Germany and India — built as plain static files with no build step and no network request.

**What it does**

- **Home** — the five countries at a glance: combined population and GDP, a GDP bar chart with a market-prices / purchasing-power toggle, a live search over the country cards, and rankings at a glance.
- **Country pages** (`#/country/us`, `cn`, `jp`, `de`, `in`) — eight headline indicators each, a ten-year GDP line chart (2015–2024), a full indicator table with ranks, and a short read on each country.
- **Compare** (`#/compare`) — tick two or more countries, switch the indicator, and the chart, the ten-year trend and the side-by-side table all follow.
- **Rankings** (`#/rankings`) — all five ordered on any of the eight measures, with a flip for lowest-first.
- **About** (`#/about`) — sources and method.

**Data** — every figure is from the World Bank's World Development Indicators (CC BY 4.0), fetched from the World Bank API in November 2026: population, GDP, GDP (PPP), GDP per capita, GDP growth, unemployment, inflation (2024) and life expectancy (2023). Nothing is estimated by Atlas.

**Run it**

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

**Hand it in**

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, copied unchanged from the kit).

**Layout**

- `app/index.html` — page shell, navigation, footer
- `app/main.js` — hash router, page state, event wiring
- `app/views.js` — page renderers (home, country, compare, rankings, about)
- `app/charts.js` — hand-rolled SVG charts (bars, lines, grouped bars)
- `app/data.js` — the dataset: five countries, eight indicators, GDP 2015–2024
- `app/style.css` — all styling, system fonts only
- `screenshots/` — four real renders of the running site (three desktop, one phone)
