// Atlas charts: small SVG chart builders, no libraries, no network.
// Every chart is drawn from the numbers in data.js and returns an SVG string.

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Horizontal bars, one per item: {label, value, color, note?}.
// maxValue defaults to the largest value; values are shown at the bar ends.
export function barChart(items, { width = 640, rowHeight = 44, format = (v) => String(v) } = {}) {
  const max = Math.max(...items.map((i) => i.value), 1);
  const labelW = 110;
  const valueW = 90;
  const barW = width - labelW - valueW;
  const height = items.length * rowHeight + 8;
  let rows = '';
  items.forEach((item, i) => {
    const y = 8 + i * rowHeight;
    const w = Math.max(2, (item.value / max) * barW);
    rows +=
      `<text x="0" y="${y + 22}" class="chart-label">${esc(item.label)}</text>` +
      `<rect x="${labelW}" y="${y + 6}" width="${w}" height="24" rx="4" fill="${item.color}"/>` +
      `<text x="${labelW + w + 10}" y="${y + 23}" class="chart-value">${esc(format(item.value))}</text>`;
  });
  return (
    `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" class="chart">` +
    rows +
    `</svg>`
  );
}

// Line chart for a ten-year series: values aligned with YEARS.
// Points are labelled; hovering a point shows its value in a native tooltip.
export function lineChart(values, years, { width = 640, height = 260, color = '#2f5d8a', format = (v) => String(v) } = {}) {
  const padL = 46;
  const padR = 14;
  const padT = 18;
  const padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.12;
  const hi = max + span * 0.12;
  const x = (i) => padL + (i / (values.length - 1)) * innerW;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * innerH;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  // Gridlines at four round levels.
  let grid = '';
  for (let g = 0; g <= 3; g++) {
    const gv = lo + ((hi - lo) * g) / 3;
    const gy = y(gv);
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" class="grid"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" class="chart-axis">${gv.toFixed(1)}</text>`;
  }
  let dots = '';
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="${color}" stroke="#fff" stroke-width="1.5"><title>${years[i]}: ${format(v)}</title></circle>`;
    if (i % 2 === 0 || i === values.length - 1) {
      dots += `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" class="chart-axis">${years[i]}</text>`;
    }
  });
  return (
    `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, ${years[0]} to ${years[years.length - 1]}" class="chart">` +
    grid +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    dots +
    `</svg>`
  );
}

// Grouped bars: one block per indicator, one bar per country inside it.
// groups: [{group, sub, bars: [{label, value, color}]}].
export function groupedBarChart(groups, { width = 640, format = (v) => String(v) } = {}) {
  const labelW = 130;
  const valueW = 84;
  const barW = width - labelW - valueW;
  const max = Math.max(...groups.flatMap((g) => g.bars.map((b) => b.value)), 1);
  const barH = 18;
  const gap = 6;
  let rows = '';
  let y = 8;
  groups.forEach((group) => {
    rows += `<text x="0" y="${y + 14}" class="chart-label">${esc(group.group)}</text>`;
    let by = y + 24;
    if (group.sub) {
      rows += `<text x="0" y="${y + 32}" class="chart-sub">${esc(group.sub)}</text>`;
      by = y + 44;
    }
    group.bars.forEach((bar) => {
      const bw = Math.max(2, (bar.value / max) * barW);
      rows += `<rect x="${labelW}" y="${by}" width="${bw}" height="${barH}" rx="3" fill="${bar.color}"/>` +
        `<text x="${labelW + bw + 8}" y="${by + 13}" class="chart-value">${esc(format(bar.value))}</text>` +
        `<text x="${labelW - 10}" y="${by + 13}" text-anchor="end" class="chart-bar-label">${esc(bar.label)}</text>`;
      by += barH + gap;
    });
    y = by + 14;
  });
  const height = y;
  return (
    `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Comparison chart" class="chart">` +
    rows +
    `</svg>`
  );
}

// A compact multi-series line chart for the compare page: one line per country.
export function multiLineChart(series, years, { width = 640, height = 280, format = (v) => String(v) } = {}) {
  const padL = 46;
  const padR = 14;
  const padT = 18;
  const padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const all = series.flatMap((s) => s.values);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;
  const lo = min - span * 0.12;
  const hi = max + span * 0.12;
  const x = (i) => padL + (i / (years.length - 1)) * innerW;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * innerH;
  let grid = '';
  for (let g = 0; g <= 3; g++) {
    const gv = lo + ((hi - lo) * g) / 3;
    const gy = y(gv);
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" class="grid"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" class="chart-axis">${gv.toFixed(1)}</text>`;
  }
  let lines = '';
  let legend = '';
  series.forEach((s, si) => {
    const points = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    lines += `<polyline points="${points}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round"><title>${esc(s.name)}: ${format(s.values[s.values.length - 1])} in ${years[years.length - 1]}</title></polyline>`;
    s.values.forEach((v, i) => {
      if (i === s.values.length - 1) {
        lines += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${s.color}" stroke="#fff" stroke-width="1.5"/>`;
      }
    });
    legend += `<span class="legend-item"><i style="background:${s.color}"></i>${esc(s.name)}</span>`;
  });
  let yearsRow = '';
  years.forEach((yr, i) => {
    if (i % 2 === 0 || i === years.length - 1) {
      yearsRow += `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" class="chart-axis">${yr}</text>`;
    }
  });
  return (
    `<div class="chart-wrap">` +
    `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="GDP trend comparison" class="chart">` +
    grid + lines + yearsRow +
    `</svg>` +
    `<div class="legend">${legend}</div>` +
    `</div>`
  );
}
