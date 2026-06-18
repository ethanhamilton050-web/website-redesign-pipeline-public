/* =========================================================
   Obituary system — reads data/obituaries.json (or the inline
   copy in obituaries-data.js) and renders into one of three
   containers depending on the page:
     - [data-obituaries="recent"]  → home page (most recent N)
     - [data-obituaries="list"]    → obituaries.html (full list + search)
     - [data-obituaries="detail"]  → obituary.html (single, by ?id=)

   Per-prospect configuration: replace the [FH_PHONE_DISPLAY]
   token in the SITE_CONFIG block below with the home's phone
   number when the prototype is built. The token appears only in
   error/fallback strings; it does not drive layout.
   ========================================================= */

(function () {
    'use strict';

    // ---------- Site config ----------
    // Override per prospect. The phone number appears in error
    // messages so families can reach the home if the JSON fails to load.
    const SITE_CONFIG = {
        homeName: '[FH_NAME]',
        phoneDisplay: '[FH_PHONE_DISPLAY]',
        phoneTel: '[FH_PHONE]',
    };

    const DATA_URL = 'data/obituaries.json';
    const IMAGES_BASE = 'images/obituaries/';

    // ---------- Utilities ----------

    function escapeHtml(str) {
        if (str == null) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getInitial(name) {
        if (!name) return '·';
        const trimmed = name.trim().replace(/^\(.*?\)\s*/, '');
        return (trimmed[0] || '·').toUpperCase();
    }

    function paragraphs(body) {
        if (!body) return '';
        return body
            .split(/\n{2,}/)
            .map((p) => `<p>${escapeHtml(p.trim())}</p>`)
            .join('');
    }

    function sortByDeathDateDesc(list) {
        return [...list].sort((a, b) => {
            const da = a.deathDate || `${a.deathYear || 0}-12-31`;
            const db = b.deathDate || `${b.deathYear || 0}-12-31`;
            return db.localeCompare(da);
        });
    }

    async function loadObituaries() {
        // Prefer the inline copy (loaded via <script src="js/obituaries-data.js">).
        // The inline copy works in any context — file://, preview panel, production HTTP.
        // We only fall back to fetch() if the inline data is missing, e.g. in dev when
        // someone is editing data/obituaries.json directly without regenerating the JS.
        if (window.__OBITUARIES__) {
            const data = window.__OBITUARIES__;
            const list = Array.isArray(data) ? data : data.obituaries;
            if (!Array.isArray(list)) throw new Error('obituaries-data.js is malformed - expected an "obituaries" array.');
            return list;
        }
        const res = await fetch(DATA_URL, { cache: 'no-cache' });
        if (!res.ok) throw new Error(`Could not load obituaries (HTTP ${res.status}). If you are previewing locally, run a small local server (e.g. \`python -m http.server\`) - opening the file directly via file:// will not load JSON.`);
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.obituaries;
        if (!Array.isArray(list)) throw new Error('obituaries.json is malformed - expected an "obituaries" array.');
        return list;
    }

    // ---------- Card renderer (shared) ----------

    function cardHtml(o) {
        const portraitHtml = o.portrait
            ? `<div class="obituary-card__portrait"><img src="${IMAGES_BASE}${escapeHtml(o.portrait)}" alt="Portrait of ${escapeHtml(o.name)}" loading="lazy" width="80" height="80"></div>`
            : `<div class="obituary-card__portrait obituary-card__portrait--placeholder" aria-hidden="true"><span>${escapeHtml(getInitial(o.name))}</span></div>`;
        const dates = o.birthYear && o.deathYear ? `${o.birthYear} – ${o.deathYear}` : (o.deathYear || '');
        const hometown = o.hometown ? ` <span class="obituary-card__hometown">· ${escapeHtml(o.hometown)}</span>` : '';
        return `
            <article class="obituary-card">
                ${portraitHtml}
                <div class="obituary-card__body">
                    <h3><a href="obituary.html?id=${encodeURIComponent(o.id)}">${escapeHtml(o.name)}</a></h3>
                    <p class="obituary-card__dates">${escapeHtml(dates)}${hometown}</p>
                    <p class="obituary-card__lede">${escapeHtml(o.summary || '')}</p>
                    <a href="obituary.html?id=${encodeURIComponent(o.id)}" class="obituary-card__link" aria-label="Read full obituary for ${escapeHtml(o.name)}">Read full obituary →</a>
                </div>
            </article>
        `;
    }

    function showError(container, message) {
        container.innerHTML = `<div class="obituaries-error" role="alert"><p>${escapeHtml(message)}</p><p>If this keeps happening, please call ${escapeHtml(SITE_CONFIG.phoneDisplay)} and we will help you find the obituary you are looking for.</p></div>`;
    }

    // ---------- Recent (home page) ----------

    async function renderRecent(container) {
        const limit = Number(container.getAttribute('data-limit')) || 3;
        try {
            const all = sortByDeathDateDesc(await loadObituaries());
            const recent = all.slice(0, limit);
            if (recent.length === 0) {
                container.innerHTML = '<p class="obituaries-empty">No recent obituaries to display.</p>';
                return;
            }
            container.innerHTML = recent.map(cardHtml).join('');
        } catch (err) {
            showError(container, err.message);
        }
    }

    // ---------- List (obituaries.html) ----------

    async function renderList(container) {
        let all;
        try {
            all = sortByDeathDateDesc(await loadObituaries());
        } catch (err) {
            showError(container, err.message);
            return;
        }

        const grid = container.querySelector('[data-obituaries-grid]');
        const countEl = container.querySelector('[data-obituaries-count]');
        const searchInput = container.querySelector('[data-obituaries-search]');
        const yearSelect = container.querySelector('[data-obituaries-year]');
        const noResults = container.querySelector('[data-obituaries-empty]');

        // Populate year filter
        if (yearSelect) {
            const years = [...new Set(all.map((o) => o.deathYear).filter(Boolean))].sort((a, b) => b - a);
            for (const y of years) {
                const opt = document.createElement('option');
                opt.value = String(y);
                opt.textContent = String(y);
                yearSelect.appendChild(opt);
            }
        }

        function applyFilters() {
            const q = (searchInput?.value || '').trim().toLowerCase();
            const y = yearSelect?.value || '';
            const filtered = all.filter((o) => {
                if (y && String(o.deathYear) !== y) return false;
                if (q) {
                    const haystack = `${o.name} ${o.hometown || ''} ${o.summary || ''}`.toLowerCase();
                    if (!haystack.includes(q)) return false;
                }
                return true;
            });

            if (countEl) {
                const total = all.length;
                const shown = filtered.length;
                countEl.textContent = shown === total
                    ? `Showing all ${total} obituaries.`
                    : `Showing ${shown} of ${total} obituaries.`;
            }

            if (filtered.length === 0) {
                if (grid) grid.innerHTML = '';
                if (noResults) noResults.hidden = false;
            } else {
                if (noResults) noResults.hidden = true;
                if (grid) grid.innerHTML = filtered.map(cardHtml).join('');
            }
        }

        searchInput?.addEventListener('input', applyFilters);
        yearSelect?.addEventListener('change', applyFilters);
        applyFilters();
    }

    // ---------- Detail (obituary.html) ----------

    async function renderDetail(container) {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');

        if (!id) {
            container.innerHTML = `
                <div class="obituary-detail__missing">
                    <h1>No obituary selected.</h1>
                    <p>Please return to the <a href="obituaries.html">obituaries listing</a> and select a name.</p>
                </div>`;
            return;
        }

        let all;
        try {
            all = await loadObituaries();
        } catch (err) {
            showError(container, err.message);
            return;
        }

        const o = all.find((x) => x.id === id);
        if (!o) {
            container.innerHTML = `
                <div class="obituary-detail__missing">
                    <h1>We could not find that obituary.</h1>
                    <p>The link may have changed. Please return to the <a href="obituaries.html">obituaries listing</a>, or call us at <a href="tel:${escapeHtml(SITE_CONFIG.phoneTel)}">${escapeHtml(SITE_CONFIG.phoneDisplay)}</a> and we will help you find what you are looking for.</p>
                </div>`;
            document.title = `Obituary not found | ${SITE_CONFIG.homeName}`;
            return;
        }

        document.title = `${o.name} | ${SITE_CONFIG.homeName}`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', `Obituary and service details for ${o.name}.`);

        const portraitHtml = o.portrait
            ? `<div class="obituary-detail__portrait"><img src="${IMAGES_BASE}${escapeHtml(o.portrait)}" alt="Portrait of ${escapeHtml(o.name)}" width="200" height="200"></div>`
            : `<div class="obituary-detail__portrait obituary-detail__portrait--placeholder" aria-hidden="true"><span>${escapeHtml(getInitial(o.name))}</span></div>`;

        const dates = o.birthYear && o.deathYear ? `${o.birthYear} – ${o.deathYear}` : (o.deathYear ? String(o.deathYear) : '');
        const hometown = o.hometown ? `<p class="obituary-detail__hometown">of ${escapeHtml(o.hometown)}</p>` : '';

        const servicesHtml = (o.services && o.services.length > 0) ? `
            <section class="obituary-detail__services" aria-labelledby="services-heading">
                <h2 id="services-heading">Service details</h2>
                <ul class="obituary-services-list">
                    ${o.services.map((s) => `
                        <li>
                            <p class="obituary-services-list__label">${escapeHtml(s.label || 'Service')}</p>
                            <p class="obituary-services-list__datetime">${escapeHtml(s.datetime || '')}</p>
                            ${s.location ? `<p class="obituary-services-list__location">${escapeHtml(s.location)}</p>` : ''}
                        </li>
                    `).join('')}
                </ul>
            </section>` : '';

        const familyHtml = o.family ? `
            <section class="obituary-detail__family" aria-labelledby="family-heading">
                <h2 id="family-heading">Family</h2>
                <p>${escapeHtml(o.family)}</p>
            </section>` : '';

        container.innerHTML = `
            <article class="obituary-detail">
                <header class="obituary-detail__header">
                    ${portraitHtml}
                    <div class="obituary-detail__heading-block">
                        <p class="eyebrow">In loving memory</p>
                        <h1>${escapeHtml(o.name)}</h1>
                        ${dates ? `<p class="obituary-detail__dates">${escapeHtml(dates)}</p>` : ''}
                        ${hometown}
                    </div>
                </header>
                <div class="obituary-detail__body">
                    ${paragraphs(o.body)}
                </div>
                ${servicesHtml}
                ${familyHtml}
                <section class="obituary-detail__share" aria-labelledby="share-heading">
                    <h2 id="share-heading">Share or remember</h2>
                    <p>To share a memory, send flowers, or request a correction to this obituary, please call <a href="tel:${escapeHtml(SITE_CONFIG.phoneTel)}"><strong>${escapeHtml(SITE_CONFIG.phoneDisplay)}</strong></a>. We handle these requests by phone so we can confirm them with the family.</p>
                    <div class="obituary-detail__share-actions">
                        <button type="button" class="btn btn--ghost" data-share-link>Copy link to this obituary</button>
                        <button type="button" class="btn btn--ghost" onclick="window.print()">Print this page</button>
                    </div>
                    <p class="obituary-detail__back"><a href="obituaries.html">← Back to all obituaries</a></p>
                </section>
            </article>
        `;

        const shareBtn = container.querySelector('[data-share-link]');
        if (shareBtn) {
            shareBtn.addEventListener('click', async () => {
                const url = window.location.href;
                try {
                    if (navigator.share) {
                        await navigator.share({ title: o.name, url });
                    } else {
                        await navigator.clipboard.writeText(url);
                        shareBtn.textContent = 'Link copied';
                        setTimeout(() => { shareBtn.textContent = 'Copy link to this obituary'; }, 2200);
                    }
                } catch (_) {
                    // user cancelled or clipboard blocked — silent
                }
            });
        }
    }

    // ---------- Boot ----------

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('[data-obituaries]').forEach((el) => {
            const mode = el.getAttribute('data-obituaries');
            if (mode === 'recent') renderRecent(el);
            else if (mode === 'list') renderList(el);
            else if (mode === 'detail') renderDetail(el);
        });
    });
})();
