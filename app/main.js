// Atlas boot: hash router, page state and event wiring. All rendering lives in
// views.js; this file only decides which page to show and keeps the controls
// (search, GDP toggle, compare picks, ranking sort) working.

import { homeView, countryView, compareView, rankingsView, aboutView } from './views.js';
import { COUNTRIES } from './data.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

// Page state, kept across route changes in this session.
const state = {
  query: '',
  gdpMode: 'gdp',
  compareSelected: ['us', 'cn', 'in'],
  compareIndicator: 'gdp',
  rankIndicator: 'gdp',
  rankDir: 'desc',
};

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/');
  const page = parts[0] || '';
  if (page === 'country' && parts[1]) return { name: 'country', code: parts[1] };
  if (page === 'compare') return { name: 'compare' };
  if (page === 'rankings') return { name: 'rankings' };
  if (page === 'about') return { name: 'about' };
  return { name: 'home' };
}

function render() {
  const r = route();
  let html = '';
  if (r.name === 'country') html = countryView(r.code);
  else if (r.name === 'compare') html = compareView(state.compareSelected, state.compareIndicator);
  else if (r.name === 'rankings') html = rankingsView(state.rankIndicator, state.rankDir);
  else if (r.name === 'about') html = aboutView();
  else html = homeView(state.query, state.gdpMode);
  app.innerHTML = html;
  markNav(r.name);
  wire(r);
  window.scrollTo(0, 0);
}

function markNav(name) {
  nav.querySelectorAll('a[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === name);
  });
}

function wire(r) {
  // Home search: filter the country cards in place, so typing never loses focus.
  const q = document.getElementById('q');
  if (q) {
    q.addEventListener('input', () => {
      state.query = q.value;
      const needle = q.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('.card').forEach((card) => {
        const hit = !needle || card.dataset.name.includes(needle) || card.textContent.toLowerCase().includes(needle);
        card.style.display = hit ? '' : 'none';
        if (hit) shown += 1;
      });
      const head = document.querySelector('.section-head p');
      if (head) {
        head.innerHTML = `${shown} of 5 shown${needle ? ` for “${escapeHtml(q.value)}”` : ''} · <a href="#/compare">Compare them side by side →</a>`;
      }
      const empty = document.querySelector('.empty');
      if (empty) empty.remove();
      if (shown === 0) {
        const section = document.querySelector('.cards');
        if (section) {
          const p = document.createElement('p');
          p.className = 'empty';
          p.innerHTML = `No country matches “${escapeHtml(q.value)}”. Try a name or a region.`;
          section.after(p);
        }
      }
    });
  }

  // Home GDP measure toggle.
  document.querySelectorAll('[data-gdp-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gdpMode = btn.dataset.gdpMode;
      render();
    });
  });

  // Compare: country checkboxes.
  document.querySelectorAll('[data-compare]').forEach((box) => {
    box.addEventListener('change', () => {
      const code = box.dataset.compare;
      if (box.checked && !state.compareSelected.includes(code)) state.compareSelected.push(code);
      if (!box.checked) state.compareSelected = state.compareSelected.filter((c) => c !== code);
      render();
    });
  });

  // Compare: indicator buttons.
  document.querySelectorAll('[data-indicator]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.compareIndicator = btn.dataset.indicator;
      render();
    });
  });

  // Rankings: indicator buttons and sort flip.
  document.querySelectorAll('[data-rank-indicator]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.rankIndicator = btn.dataset.rankIndicator;
      render();
    });
  });
  const flip = document.querySelector('[data-sort-flip]');
  if (flip) {
    flip.addEventListener('click', () => {
      state.rankDir = state.rankDir === 'desc' ? 'asc' : 'desc';
      render();
    });
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Expose the country list for the footer note.
document.getElementById('foot-countries').textContent = COUNTRIES.map((c) => c.name).join(' · ');

window.addEventListener('hashchange', render);
render();
