/* =========================================================
   Testimonials system — reads data/testimonials.json (or the
   inline copy in testimonials-data.js) and renders into:
     - [data-testimonials="list"]  → vertical list (default)

   Variants for future prospects (not built yet — add the
   renderer branch in init() and a CSS modifier class when a
   design direction calls for one):
     - [data-testimonials="cards"]    → 2-3 column grid w/ italic
                                        display serif
     - [data-testimonials="rotation"] → single quote w/ pagination

   Per-prospect configuration: SITE_CONFIG below carries the home
   phone for the error fallback string.
   ========================================================= */

(function () {
    'use strict';

    // ---------- Site config ----------
    const SITE_CONFIG = {
        phoneDisplay: '[FH_PHONE_DISPLAY]',
        phoneTel: '[FH_PHONE]',
    };

    const DATA_URL = 'data/testimonials.json';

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

    async function loadTestimonials() {
        if (window.__TESTIMONIALS__) {
            const data = window.__TESTIMONIALS__;
            const list = Array.isArray(data) ? data : data.testimonials;
            if (!Array.isArray(list)) throw new Error('testimonials-data.js is malformed - expected a "testimonials" array.');
            return list;
        }
        const res = await fetch(DATA_URL, { cache: 'no-cache' });
        if (!res.ok) throw new Error(`Could not load testimonials (HTTP ${res.status}). The inline mirror should be loaded via <script src="js/testimonials-data.js">.`);
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.testimonials;
        if (!Array.isArray(list)) throw new Error('testimonials.json is malformed - expected a "testimonials" array.');
        return list;
    }

    // ---------- Attribution formatting ----------

    // "Linda S., daughter, [town] · 2024"
    function formatAttribution(t) {
        const name = `${escapeHtml(t.attribution_first_name)} ${escapeHtml(t.attribution_last_initial)}.`;
        const parts = [name];
        if (t.attribution_relationship) parts.push(escapeHtml(t.attribution_relationship));
        if (t.attribution_town) parts.push(escapeHtml(t.attribution_town));
        const base = parts.join(', ');
        return t.attribution_year ? `${base} &middot; ${escapeHtml(t.attribution_year)}` : base;
    }

    // ---------- Item renderer ----------

    function itemHtml(t) {
        return `
            <li class="testimonials__item">
                <blockquote class="testimonials__quote">
                    <p>&ldquo;${escapeHtml(t.quote)}&rdquo;</p>
                </blockquote>
                <p class="testimonials__attribution">&mdash; ${formatAttribution(t)}</p>
            </li>
        `;
    }

    // ---------- Error state ----------

    function errorHtml() {
        return `
            <p class="testimonials__empty">
                If you would like to talk with us, please call
                <a href="tel:${SITE_CONFIG.phoneTel}">${SITE_CONFIG.phoneDisplay}</a>.
            </p>
        `;
    }

    // ---------- Container renderers ----------

    async function renderList(container) {
        try {
            const all = await loadTestimonials();
            if (all.length === 0) {
                container.innerHTML = errorHtml();
                return;
            }
            container.innerHTML = `<ul class="testimonials__list">${all.map(itemHtml).join('')}</ul>`;
        } catch (err) {
            console.error('[testimonials] render failed:', err);
            container.innerHTML = errorHtml();
        }
    }

    // ---------- Init ----------

    function init() {
        // Default variant is "list" — renders all testimonials as a vertical list.
        // Future variants ("cards", "rotation") branch here when added.
        document.querySelectorAll('[data-testimonials="list"]').forEach(renderList);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
