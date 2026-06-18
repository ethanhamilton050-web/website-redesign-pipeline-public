# Base Website Template

This folder is the starting point for every funeral home site in the pipeline. **Never edit these files for a specific client.** Always copy this folder to `prospects/[client-name]/03-prototype/` first, then customize the copy.

## What this is

The base scaffold is a genericized version of the operator-approved the reference funeral-home prototype prototype (2026-05). What ships here is the *structure* — every component, page, and behavior validated on a real prospect — with content reset to placeholder tokens (`[FH_NAME]`, `[FH_PHONE]`, etc.) and the palette + typography reset to safety-net defaults (visible magenta/cyan placeholder values, Source Serif 4 + Inter Tight neutral pair). The operator builds prospect prototypes by copying this folder and overriding the placeholders.

## File inventory

```
base-website/
├── index.html                 — homepage (scenic-hero + sections)
├── about.html                 — long-form prose page
├── services.html              — burial / cremation / memorial / veterans / when-a-death / pricing
├── pre-planning.html          — kitchen-table conversation framing
├── contact.html               — form + map + details
├── faq.html                   — common questions, with #etiquette anchor
├── all-faiths.html            — multi-tradition page (OPTIONAL — drop for single-tradition homes)
├── grief-support.html         — grief hub with topic cards
├── obituaries.html            — JSON-driven listing with search + year filter
├── obituary.html              — JSON-driven detail renderer
├── accessibility.html         — WCAG 2.1 AA statement
├── privacy.html               — plain-language privacy policy
├── 404.html                   — error page
│
├── css/styles.css             — full component vocabulary; palette = magenta/cyan placeholders
├── js/main.js                 — nav toggle, sticky overlay header, year, external link safety
├── js/obituaries.js           — recent / list / detail renderers
├── js/obituaries-data.js      — inline mirror of data/obituaries.json (for file:// previews)
├── js/services.js             — upcoming-services feed renderer (homepage + obituaries page)
├── js/services-data.js        — inline mirror of data/services.json
├── js/testimonials.js         — testimonials renderer (homepage)
├── js/testimonials-data.js    — inline mirror of data/testimonials.json
│
├── data/obituaries.json       — single source of truth for obituaries (empty array out of the box)
├── data/services.json         — upcoming public services (empty array out of the box)
├── data/testimonials.json     — family reflections (empty array out of the box)
├── data/SCHEMA.md             — operator-facing field reference (obituaries + services + testimonials)
├── data/IMPORT.md             — migration guide from Tribute Archive / FuneralOne / CFS / etc.
├── scripts/import-from-tribute-archive.mjs  — Node 20+ migration script
│
├── admin/                     — Sveltia CMS (form-based obituary editor; see `setup admin` in CLAUDE.md)
├── robots.txt                 — blocks all crawlers while in preview (replaced at launch)
├── PRELAUNCH-CHECKLIST.md     — preview-marker removal steps for go-live
│
└── images/
    ├── favicon.svg
    ├── hero-landscape-placeholder.svg
    ├── footer-landscape-placeholder.svg
    ├── founder-portrait-placeholder.svg
    ├── location-building-placeholder.svg
    ├── feature-1-placeholder.svg, feature-2-placeholder.svg, feature-3-placeholder.svg
    ├── credential-1-placeholder.svg, credential-2-placeholder.svg, credential-3-placeholder.svg
    ├── lede-about-placeholder.svg, lede-services-placeholder.svg,
    │   lede-pre-planning-placeholder.svg, lede-grief-placeholder.svg,
    │   lede-all-faiths-placeholder.svg
    ├── obituaries/README.md   — naming conventions for family-supplied portraits
    └── SOURCES.md              — image source/license manifest, replaced per prospect
```

## Placeholders to replace

When customizing for a client, search-and-replace these tokens across every HTML/JS/MD file:

### Identity
- `[FH_NAME]` — Full funeral home name (e.g., "Example Funeral Home")
- `[FH_INITIALS]` — 2–3 letter initials for logo mark (e.g., "MF")
- `[FH_DESCRIPTION]` — Meta description, ~150 chars
- `[FH_URL]` — Primary URL (e.g., "https://examplefuneralhome.com")
- `[FH_DOMAIN]` — Bare domain (e.g., "examplefuneralhome.com") — used by the import script
- `[FH_FAMILY_LASTNAME]` — Founding family surname
- `[FH_ADDRESS]`, `[FH_ADDRESS_LINE_1]`, `[FH_ADDRESS_LINE_2]` — Mailing address

### Contact
- `[FH_PHONE]` — 24/7 phone number for tel: link (e.g., "+19735551234")
- `[FH_PHONE_DISPLAY]` — Formatted phone (e.g., "(973) 555-1234")
- `[FH_EMAIL]` — Public-facing email
- `[FORM_ENDPOINT]` — Contact form action URL (operator wires up before launch)

### Compliance
- `[STATE]` — State name for state board reference
- `[ESTABLISHMENT_LICENSE]` — Funeral establishment license number
- `[DIRECTOR_NAME]` — Funeral director-in-charge name
- `[DIRECTOR_FIRST_NAME]` — Just first name (used in "[DIRECTOR_FIRST_NAME] will answer")
- `[DIRECTOR_LICENSE]` — Director's individual license number

### Location(s)
- `[LOCATION_1_CITY_STATE]`, `[LOCATION_1_NAME]`, `[LOCATION_1_ADDRESS]`, `[LOCATION_1_ADDRESS_URL_ENCODED]`, `[LOCATION_1_PHONE]`, `[LOCATION_1_PHONE_DISPLAY]`, `[LOCATION_1_HOURS]`
- `[LOCATION_REGION]` — Used on grief-support page (e.g. "Morris County" or "the Champlain Valley")
- For multi-location homes: duplicate the `.scenic-hero__location-card` and `.location-card` blocks; use `[LOCATION_2_*]`, `[LOCATION_3_*]` tokens.

### Page-level copy
- `[FH_HERO_HEADLINE]` — Homepage scenic-hero title. AVOID "Celebrating life," "Honoring memories," "Your trusted partner." Use a fact, a place, or an honest statement of duration instead.
- `[FH_OBITUARIES_HEADING]`, `[FH_UPCOMING_HEADING]`, `[FH_TESTIMONIALS_HEADING]`, `[FH_SERVICES_HEADING]`, `[FH_FAMILY_HEADING]`, `[FH_LOCATIONS_HEADING]`, `[FH_RESOURCES_HEADING]`, `[FH_ALL_FAITHS_HEADING]` — Section headings on the homepage.
- `[FH_ABOUT_HEADLINE]`, `[FH_OBITUARIES_HEADLINE]`, `[FH_SERVICES_HEADLINE]`, `[FH_ALL_FAITHS_HEADLINE]` — Inner-page H1s.
- `[FH_FOUNDED_YEAR_OR_DURATION]` — e.g. "32-year" or "since 1957".
- `[FH_CIVIC_EYEBROW]`, `[FH_CIVIC_HEADING]`, `[FH_PARTNERS_HEADING]` — Section labels for the optional civic-affiliations and partners-served blocks.
- `[VETERANS_CEMETERY_1]`, `[VETERANS_CEMETERY_2]` — Closest national / state veterans cemeteries (services.html).
- `[LAST_UPDATED_DATE]` — On accessibility.html and privacy.html.

## Brand color customization

In `css/styles.css`, update these CSS variables to match the design direction §3 palette:

```css
--color-primary: #4A352A;       /* Main brand color */
--color-primary-dark: #2E1F18;  /* Darker shade */
--color-accent: #6B2E2A;        /* Accent / call-to-action */
--color-accent-dark: #471D1A;   /* Text-safe accent on light bg */
--color-accent-light: #8B5840;  /* Accent on dark bg */
```

The base CSS ships with magenta/cyan placeholder values that look obviously broken — that's the safety net so you can't forget to override. Eight commented baseline variants live below the `:root` block (Anglo-Protestant heritage, Catholic/liturgical, Reform Jewish, Black-church-anchored, modern minimalist, rural small-town, Greek Orthodox, Mexican / Latin Catholic). Use only as a Tier 4 last resort, and shift at least one shade — never ship an unmodified baseline.

**Always verify color contrast** (4.5:1 for body text, 3:1 for large text) using WebAIM contrast checker.

## Typography

Default fonts are:
- **Display:** Source Serif 4 (editorial, dignified, generic enough to be obviously a placeholder)
- **Body:** Inter Tight (modern, readable, equally placeholder-feeling)

Both loaded from Google Fonts. The defaults are anonymous on purpose — they're fine but carry no personality. Per design direction §4, swap to one of the recommended pairings (EB Garamond + Open Sans for old-line heritage; Cormorant Garamond + Public Sans for Catholic/classical; Fraunces + Source Sans 3 for Black-church-anchored; IBM Plex Serif + IBM Plex Sans for Reform Jewish; Bitter + Open Sans for rural; Newsreader + Manrope for cremation-focused minimalist; etc.). Update the `<link>` and `--font-display` / `--font-body` variables.

**Body size default is 17px (`--fs-base: 1.0625rem`)** — slightly larger than typical web defaults. The funeral home audience skews older.

## Page architecture

Every page follows one of two patterns:

### Pattern A — Homepage (`index.html`)
- `.scenic-hero` (full-bleed regional landscape) containing `.site-header--overlay` (transparent, fixed) + `.scenic-hero__locations` left-rail + `.scenic-hero__center` italic title
- `.credentials-strip` — optional membership badges
- `.obituaries-recent` — JSON-driven, last 3 by default
- `.upcoming-services` — JSON-driven feed of public services in the next 7 days
- `.services` — 4-card grid + GPL disclosure
- `.all-faiths` — optional multi-tradition block
- `.our-family` — primary-color band with portrait
- `.civic-affiliations` — optional civic involvement block
- `.parishes-served` — optional partners list (rename headings per tradition)
- `.feature-cards-section` — 3 image-on-top hub teasers
- `.testimonials` — JSON-driven family reflections (fabricated until post-signing consent)
- `.locations` — building photo + address card per location
- `.site-footer.site-footer--scenic` — soft dusk landscape behind 4-col site map

### Pattern B — Inner pages (about, services, pre-planning, contact, faq, all-faiths, grief-support, accessibility, privacy, 404)
- `.site-header` (solid, sticky)
- `.page-hero` — eyebrow + heading + lede
- `.page-lede-figure` — wide 16:6 atmospheric figure
- Either `.prose-section.prose-section__inner.prose` (long-form) OR specialized container (`.contact-section`, `.obituaries-archive`, `.obituary-detail-wrap`)
- `.site-footer.site-footer--scenic` — same as homepage

## Section vocabulary already styled

These class hooks live in `css/styles.css` and can be enabled, dropped, or rearranged per prospect:

- `.credentials-strip` — horizontal row of membership badges
- `.feature-cards` / `.feature-card` — image-on-top "Read more →" hub teasers
- `.topic-cards` — text-only article-paraphrase cards
- `.directory-grid` — two-column compact cards for hotels, restaurants, florists, partner cemeteries
- `.location-card` (with `__media`) — building-photo + address + hours card
- `.civic-affiliations` — list of fraternal / parish / civic involvement
- `.parishes-served` — two-column congregations / cemeteries list
- `.all-faiths` — multi-tradition homepage block + dedicated page
- `.obituary-card` — JSON-rendered, never hand-written
- `.upcoming-services` — JSON-rendered services feed, never hand-written
- `.testimonials` — JSON-rendered quote list, never hand-written
- `.contact-form` (with `.hp-field` honeypot) — functional form posting to `[FORM_ENDPOINT]`
- `.map-embed` — Google Maps iframe + caption (for contact + location pages)
- `.scenic-hero` / `.scenic-hero__locations` / `.scenic-hero__center` — full-bleed landscape pattern
- `.site-header--overlay` (with `.is-pinned` JS state) — transparent header on scenic-hero
- `.site-footer--scenic` — soft dusk landscape footer

Section invention is allowed and encouraged when the design direction calls for it — see CLAUDE.md `build prototype` step 6.

## Obituary system (self-hosted, JSON-driven)

Obituaries on every prospect built from this base scaffold are **self-hosted**, not linked out to Tribute Archive / FuneralOne / CFS / FrontRunner / any third-party platform. The pattern:

1. Single source of truth: `data/obituaries.json`
2. Inline mirror for file:// previews: `js/obituaries-data.js`
3. Three render modes via `data-obituaries="recent|list|detail"` attributes
4. Migration from third-party archives via `scripts/import-from-tribute-archive.mjs`

See `data/SCHEMA.md` for field reference and `data/IMPORT.md` for migration guides. The base scaffold ships with an empty array; the listing renders an empty state until obituaries are added (this is correct first-load behavior, not a bug).

## Dynamic sections (the four things that keep a prototype from feeling AI-made)

Per CLAUDE.md `build prototype` step 9, every prototype ships with all four functional even when seeded with fabricated content:

1. **Upcoming services feed** — `data/services.json` → `js/services.js` (+ inline mirror `js/services-data.js`). Past services drop off automatically.
2. **Testimonials** — `data/testimonials.json` → `js/testimonials.js` (+ inline mirror `js/testimonials-data.js`). Fabricated until post-signing written consent.
3. **Pre-planning Q&A** — `pre-planning.html` ships as a structured 9-question Q&A, not a marketing essay. Adapt the questions to the home's actual practice.
4. **Functional contact form** — `contact.html` with name/phone required, email optional, honeypot, and the "for an immediate need, please call" banner. Endpoint wired at `deploy prototype`.

**The inline-mirror rule applies to all three JSON files:** whenever `data/*.json` changes, regenerate the matching `js/*-data.js` file. A stale mirror is a silent bug on `file://` previews.

## Compliance items already built in

- ✅ FTC Funeral Rule GPL availability disclosure (footer + services page + FAQ)
- ✅ State license info placeholder structure (footer)
- ✅ Funeral director-in-charge placeholder (footer)
- ✅ 24/7 phone number prominent in scenic-hero left-rail dock + repeated in 24/7 reassurance block
- ✅ Skip link for keyboard users
- ✅ Semantic HTML5 throughout
- ✅ ARIA labels on every nav landmark
- ✅ Sufficient color contrast (verify after palette override)
- ✅ Mobile-responsive at 375px and up
- ✅ External links auto-rewritten with rel="noopener noreferrer"
- ✅ Body size 17px default for older audience
- ✅ No SSN, DOB, or sensitive-data fields anywhere
- ✅ `prefers-reduced-motion` respected
- ✅ Print stylesheet for obituary detail page

## Imagery & personality (read this before customizing)

The base scaffold ships with **placeholder SVGs in every image slot** so a freshly-copied prototype renders end-to-end on first preview. Each placeholder is visibly labeled — the same safety-net philosophy as the magenta palette. **Replace each one** before declaring the prototype ready.

Hard floor for any prospect prototype: at least 5 distinct images on the homepage (scenic hero, scenic footer, our-family, two feature cards, location card). The base scaffold's placeholders cover this minimum out of the box — no excuse for a bare prototype.

Before touching this scaffold for a specific client, the following must already exist:

1. `prospects/[name]/01-analysis.md` with §2 (Community Served & Family Heritage) filled in.
2. `prospects/[name]/02b-design-direction.md` — operator-approved.

The design direction document tells you *which* palette, *which* type pair, and *which* imagery to apply here. Do not freelance.

### Sourcing playbook

See [`docs/design-direction-playbook.md`](../docs/design-direction-playbook.md) for the full sourcing workflow:
- Tier hierarchy for palette sourcing (existing site → logo → heritage → tradition baseline)
- Royalty-free imagery sources (Unsplash, Pexels, Pixabay) with search query patterns
- **Anti-patterns** — full list of imagery to never use (caskets, urns, mourning families, hospital scenes, etc.).

### Image file conventions

- All client-specific images live in `prospects/[name]/03-prototype/images/`
- Filenames are role-based, not source-based: `hero-landscape.jpg` not `unsplash-a8f7g6.jpg`
- Always provide width/height attributes on `<img>` to prevent layout shift
- Always provide meaningful alt text; decorative-only images get `alt=""` and `aria-hidden="true"`
- Optimize before commit: JPG for photos, SVG for badges/icons, max 200KB per image
- Maintain `images/SOURCES.md` per prospect — every replacement gets a source URL + license note

## What's missing per client

- Real palette and typography per `02b-design-direction.md`
- Real photography for every image slot (hero, footer, founder, building, features, lede figures, credentials)
- Obituary / services / testimonials seeds — **entirely fabricated** at prototype time (fake names, AI-generated faces, invented quotes; real venues and institutions only), per the CLAUDE.md fake-everything hard rule. Real data migrates post-signing via `data/IMPORT.md`.
- Real privacy policy text (drafted by client's counsel)
- Real establishment / director license numbers
- Real form endpoint for contact form (operator wires up before launch)
- Real Google Maps embed URL for contact page
- Favicon (replace with monogram on brand-color background)
- Open Graph image (use the building photo at 1200×630 — this is what shows when relatives share an obituary URL on Facebook, so it matters)
- Privacy-first analytics tracking code (Plausible or similar — keep it light; obituary visitors don't want tracking)
