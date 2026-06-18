/* =========================================================
   Upcoming-services system — reads data/services.json (or the
   inline copy in services-data.js) and renders into containers:
     - [data-services="upcoming"]  → next N days, where N is `data-days`

   Past services are automatically filtered out (datetime < now),
   so the homepage stays current without manual cleanup as time
   passes.

   Per-prospect configuration: replace the [FH_PHONE_DISPLAY]
   placeholders in the SITE_CONFIG block below when the prototype
   is built. The phone appears in the empty-state and error
   fallback strings.
   ========================================================= */

(function () {
    'use strict';

    // ---------- Site config ----------
    const SITE_CONFIG = {
        phoneDisplay: '[FH_PHONE_DISPLAY]',
        phoneTel: '[FH_PHONE]',
    };

    const DATA_URL = 'data/services.json';

    // Map of service type → display label.
    // Add more types if a prospect uses them (e.g. "shiva", "viewing").
    const TYPE_LABEL = {
        visitation: 'Visitation',
        funeral: 'Funeral',
        memorial: 'Memorial Service',
        burial: 'Burial',
    };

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

    async function loadServices() {
        // Prefer the inline copy (loaded via <script src="js/services-data.js">).
        // Works in any context — file://, preview panel, production HTTP.
        if (window.__SERVICES__) {
            const data = window.__SERVICES__;
            const list = Array.isArray(data) ? data : data.services;
            if (!Array.isArray(list)) throw new Error('services-data.js is malformed - expected a "services" array.');
            return list;
        }
        const res = await fetch(DATA_URL, { cache: 'no-cache' });
        if (!res.ok) throw new Error(`Could not load services (HTTP ${res.status}). If you are previewing locally and the inline mirror is missing, the JSON fetch will fail on file://.`);
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.services;
        if (!Array.isArray(list)) throw new Error('services.json is malformed - expected a "services" array.');
        return list;
    }

    // ---------- Date formatting ----------

    // Returns { dayShort: "Sat", dateLine: "May 23", timeLine: "2:00–6:00 p.m." }
    // Uses the browser's locale; the prototype is built for US English audiences.
    function formatService(s) {
        const start = new Date(s.datetime);
        const end = s.datetime_end ? new Date(s.datetime_end) : null;

        const dayShort = start.toLocaleDateString('en-US', { weekday: 'short' });
        const dateLine = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        const startTime = formatTime(start);
        const timeLine = end
            ? `${startTime}–${formatTime(end)}`
            : startTime;

        return { dayShort, dateLine, timeLine };
    }

    function formatTime(date) {
        // "2:00 p.m." style (with the period), to match the obituary card register.
        let s = date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
        // Convert "2:00 PM" → "2:00 p.m."
        return s.replace(/\s?AM$/i, ' a.m.').replace(/\s?PM$/i, ' p.m.');
    }

    // ---------- Filtering ----------

    function filterUpcoming(services, days) {
        const now = Date.now();
        const cutoff = now + days * 86400000;
        return services
            .filter((s) => {
                const t = new Date(s.datetime).getTime();
                if (Number.isNaN(t)) return false;
                return t >= now && t <= cutoff;
            })
            .sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
    }

    // ---------- Row renderer ----------

    function rowHtml(s) {
        const { dayShort, dateLine, timeLine } = formatService(s);
        const typeLabel = TYPE_LABEL[s.type] || s.type;
        const nameHtml = escapeHtml(s.name || '');
        // Wrap the name in a link to the obituary detail page when linked.
        const nameLinked = s.obituary_id
            ? `<a href="obituary.html?id=${encodeURIComponent(s.obituary_id)}" class="upcoming-services__name-link">${nameHtml}</a>`
            : nameHtml;
        const notesHtml = s.notes
            ? `<p class="upcoming-services__notes">${escapeHtml(s.notes)}</p>`
            : '';

        return `
            <li class="upcoming-services__item">
                <div class="upcoming-services__when">
                    <p class="upcoming-services__day">${escapeHtml(dayShort)}</p>
                    <p class="upcoming-services__date">${escapeHtml(dateLine)}</p>
                    <p class="upcoming-services__time">${escapeHtml(timeLine)}</p>
                </div>
                <div class="upcoming-services__what">
                    <p class="upcoming-services__type">${escapeHtml(typeLabel)}</p>
                    <p class="upcoming-services__name">${nameLinked}</p>
                    <p class="upcoming-services__venue">${escapeHtml(s.location || '')}</p>
                    ${notesHtml}
                </div>
            </li>
        `;
    }

    // ---------- Empty state ----------

    function emptyHtml() {
        return `
            <p class="upcoming-services__empty">
                No public services are scheduled this week. We are still here —
                call <a href="tel:${SITE_CONFIG.phoneTel}">${SITE_CONFIG.phoneDisplay}</a>.
            </p>
        `;
    }

    // ---------- Error state ----------

    function errorHtml(err) {
        return `
            <p class="upcoming-services__empty">
                Service information is temporarily unavailable. Please call
                <a href="tel:${SITE_CONFIG.phoneTel}">${SITE_CONFIG.phoneDisplay}</a>
                for current arrangements.
            </p>
        `;
    }

    // ---------- Container renderers ----------

    async function renderUpcoming(container) {
        const days = parseInt(container.getAttribute('data-days'), 10) || 7;
        try {
            const all = await loadServices();
            const upcoming = filterUpcoming(all, days);
            if (upcoming.length === 0) {
                container.innerHTML = emptyHtml();
                return;
            }
            container.innerHTML = `<ul class="upcoming-services__list">${upcoming.map(rowHtml).join('')}</ul>`;
        } catch (err) {
            console.error('[services] render failed:', err);
            container.innerHTML = errorHtml(err);
        }
    }

    // ---------- Init ----------

    function init() {
        document.querySelectorAll('[data-services="upcoming"]').forEach(renderUpcoming);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
