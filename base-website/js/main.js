/* =========================================================
   [FH_NAME] — Main JavaScript
   Minimal, accessible, no dependencies
   ========================================================= */

(function() {
    'use strict';

    // ---------- Mobile Nav Toggle ----------
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            const isOpen = navMenu.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Close menu on Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
                navMenu.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.focus();
            }
        });
    }

    // ---------- Auto-update copyright year ----------
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // ---------- External link safety ----------
    // Add target="_blank" rel safety to any external links missing it.
    // Especially relevant for funeral home sites linking to florist partners
    // and third-party resources.
    document.querySelectorAll('a[href^="http"]').forEach(function(link) {
        if (link.hostname !== window.location.hostname) {
            if (link.target === '_blank' && !link.rel.includes('noopener')) {
                link.rel = (link.rel + ' noopener noreferrer').trim();
            }
        }
    });

    // ---------- Overlay-header sticky behavior ----------
    // The homepage overlay header (.site-header--overlay) is fixed to the
    // viewport. When the user scrolls past the threshold, add `is-pinned`
    // so the header swaps from transparent-white to solid-bg-with-dark-text.
    const overlayHeader = document.querySelector('.site-header--overlay');
    if (overlayHeader) {
        const PIN_THRESHOLD = 80;
        let pinned = false;
        function syncHeader() {
            const shouldPin = window.scrollY > PIN_THRESHOLD;
            if (shouldPin !== pinned) {
                pinned = shouldPin;
                overlayHeader.classList.toggle('is-pinned', shouldPin);
            }
        }
        syncHeader();
        window.addEventListener('scroll', syncHeader, { passive: true });
    }

})();
