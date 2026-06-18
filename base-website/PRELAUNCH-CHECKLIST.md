# Pre-Launch Checklist — Removing Preview Markers Before Going Live

This site ships with **preview markers** that make it safe to deploy
on a Cloudflare Pages `*.workers.dev` URL without "taking traffic"
from the funeral home's real website. Before the funeral home's real
domain (e.g. `[FH_DOMAIN]`) points at this site, the markers must be
removed.

You do not need to do this by hand. **Open Claude Code in this folder
and say: "Remove all preview markers — we're going live."** Claude
follows the steps in this file and runs the commands.

## What "preview mode" adds (and what going-live removes)

There are four markers in preview mode. All of them are intentionally
easy to find and remove.

### 1. A yellow "Preview site" banner at the top of every page

Lives in each `*.html` file. Marked with this HTML comment:

```html
<!-- PREVIEW BANNER — REMOVE BEFORE GOING LIVE. See PRELAUNCH-CHECKLIST.md -->
<div class="preview-banner" role="alert">
    <p class="preview-banner__text">
        <strong>Preview site — not the official [FH_NAME] website.</strong>
        For real services or to reach the funeral home, call <a href="tel:[FH_PHONE]" class="preview-banner__phone">[FH_PHONE_DISPLAY]</a>.
    </p>
</div>
```

**Removal:** Delete that block from every `.html` file in this folder.

### 2. A `noindex, nofollow` meta tag in every page's `<head>`

Lives in each `*.html` file, near the top:

```html
<meta name="robots" content="noindex, nofollow">
```

**Removal:** Delete this line from every page **except `404.html`**
(404 pages should stay `noindex` permanently — that's standard for
any site).

### 3. A `robots.txt` that blocks all crawlers

Lives at `/robots.txt`. Currently reads `Disallow: /` for `User-agent: *`.

**Removal:** Replace the contents with:

```
User-agent: *
Allow: /

Disallow: /admin/
Disallow: /data/
Disallow: /scripts/

Sitemap: [FH_URL]/sitemap.xml
```

(That's the production robots.txt — allow everything, but politely
ask crawlers not to bother indexing the admin CMS, the raw JSON data
files, or the import scripts. The sitemap line tells Google where to
find the page list.)

### 3b. The `/admin/` Sveltia CMS folder must be protected by Cloudflare Access

The /admin/ folder hosts the obituary editor (Sveltia CMS). On the
preview URL it's publicly reachable, which is fine during preview
because Sveltia without a valid GitHub token does nothing. On the
live site this should be locked behind Cloudflare Access:

1. Cloudflare dashboard → Zero Trust → Access → Applications.
2. Add an application of type "Self-hosted".
3. Subdomain: leave blank. Domain: `[FH_DOMAIN]`. Path: `/admin`.
4. Identity provider: One-time PIN (magic link via email).
5. Add a policy that allows the operator's email AND the funeral
   director's email. Block everyone else.
6. Save. Visit `[FH_DOMAIN]/admin/` to confirm the magic-link
   prompt appears.

Do NOT delete the /admin/ folder itself — it's how the funeral home
manages obituaries. Just protect access to it.

### 4. The `.preview-banner` CSS block at the bottom of `css/styles.css`

A clearly-marked block of CSS that starts with:

```css
/* ============================================================
   PREVIEW BANNER  --  REMOVE BEFORE GOING LIVE
```

**Removal:** Delete the entire block (from the opening comment
through the last `.preview-banner__phone:hover` rule, including the
`:root { --preview-banner-h: ... }` overrides and the `body`,
`.utility-bar`, `.site-header--overlay` overrides at the bottom).

### 5. Fabricated demo data in the JSON files

At prototype time, `data/obituaries.json`, `data/services.json`, and
`data/testimonials.json` are seeded with **entirely fabricated demo
entries** (invented people, AI-generated faces, invented quotes), each
marked with a top-level `_demoNotice` field.

**Removal:** Before launch, every fabricated entry must be replaced
with real data (obituaries migrate via `data/IMPORT.md`; testimonials
require explicit per-quote written family consent on file) or emptied
to `[]`. Remember the inline-mirror rule: when a `data/*.json` file
changes, regenerate the matching `js/*-data.js` file. A quick check:

```
grep -l "_demoNotice" data/*.json js/*-data.js
```

should return nothing on a launch-ready site.

## After removal — verify before pointing the real domain

Before flipping DNS to point the funeral home's real domain at
Cloudflare Pages, open the preview URL one last time and confirm:

1. The yellow banner is gone from every page (check index,
   obituaries, about, contact — the four most-visited).
2. View page source on any page and confirm there is no
   `<meta name="robots" content="noindex, nofollow">` line.
3. Visit `/robots.txt` on the preview URL and confirm it says
   `Allow: /` (not `Disallow: /`).
4. Confirm no fabricated demo data remains: search the homepage and
   obituaries page for any name you know is invented, and confirm
   `_demoNotice` appears nowhere in `data/` or `js/`.

Then in Cloudflare Pages → Custom domains, add `[FH_DOMAIN]` and
follow the DNS instructions.
