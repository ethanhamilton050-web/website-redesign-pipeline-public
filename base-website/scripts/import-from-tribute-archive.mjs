#!/usr/bin/env node
/**
 * Import obituaries from a third-party archive (Tribute Archive,
 * FuneralOne, CFS, FrontRunner Professional, Tukios, Batesville, etc.)
 * into the site's `data/obituaries.json` format.
 *
 * Usage (from the prototype folder):
 *   node scripts/import-from-tribute-archive.mjs
 *
 * Output:
 *   data/obituaries.import-draft.json   (review before merging into obituaries.json)
 *   images/obituaries/<id>.jpg          (downloaded portraits)
 *
 * Requires Node 20+ (uses built-in fetch and node:fs/promises).
 *
 * The script is intentionally dependency-free and uses regex-based extraction
 * rather than an HTML parser. If the source platform changes its markup, or
 * if the home's previous platform isn't Tribute Archive, the SELECTORS section
 * near the top is where to look.
 *
 * BEFORE RUNNING: replace LISTING_URL with the home's actual archive URL,
 * and update USER_AGENT with the home's contact info. If the source platform
 * isn't Tribute Archive, adjust the PATTERNS regex selectors to match its
 * HTML structure.
 */

import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// ---------- Config ----------

// Replace with the home's actual archive listing URL.
const LISTING_URL = 'https://[FH_DOMAIN]/[ARCHIVE_PATH]';

const REQUEST_DELAY_MS = 2000;     // be polite to the source platform's servers
const USER_AGENT = '[FH_NAME]Importer/1.0 (one-time migration; contact [FH_PHONE_DISPLAY])';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(__dirname, '..');
const OUTPUT_JSON = join(PROJECT_ROOT, 'data', 'obituaries.import-draft.json');
const IMAGES_DIR = join(PROJECT_ROOT, 'images', 'obituaries');

// ---------- SELECTORS ----------
// Regex patterns used to extract data from the source platform's HTML.
// These are best-effort and tuned for Tribute Archive (the most common
// migration source). For FuneralOne, CFS, Tukios, etc., adjust here.

const PATTERNS = {
    // Find each obituary's link on the listing page.
    // Tribute Archive uses anchor tags pointing to /tribute/details/<id>/<slug>/...
    // FuneralOne uses /obituaries/<id>-<slug>
    // CFS uses /obit/<id>
    // Adjust the regex below to match the source.
    obituaryLink: /<a[^>]+href="(\/tribute\/details\/[^"]+|\/obituaries\/[^"]+|\/obit\/[^"]+)"[^>]*>([^<]+)<\/a>/gi,

    // On a detail page: the headline name (h1 or h2 close to the top).
    name: /<h1[^>]*>\s*([^<]+?)\s*<\/h1>/i,

    // Birth–death years on the detail page, often shown as "1942 - 2026" or "1942 — 2026".
    yearRange: /(\d{4})\s*[-–—]\s*(\d{4})/,

    // The body text container — varies by platform. We try several class hooks.
    bodyContainer: /<div[^>]+class="[^"]*(?:obituary-text|tribute-details-content|memorial-text|obit-body|obituary-content)[^"]*"[^>]*>([\s\S]*?)<\/div>/i,

    // Lead photo — first image inside an obituary container, jpg or png.
    leadPhoto: /<img[^>]+src="([^"]+\.(?:jpg|jpeg|png))"[^>]*>/i,

    // Hometown — sometimes shown as "of [Town], [State]".
    hometown: /\bof\s+([A-Z][A-Za-z\s.\-]+?,\s*[A-Z]{2})\b/,
};

// ---------- Utilities ----------

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function slugify(input) {
    return input
        .toLowerCase()
        .replace(/['']/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function buildId(name, year) {
    const tokens = name.replace(/\([^)]*\)/g, '').trim().split(/\s+/);
    if (tokens.length < 2) return `${year}-${slugify(name)}`;
    const last = tokens[tokens.length - 1];
    const first = tokens[0];
    return `${year}-${slugify(last)}-${slugify(first)}`;
}

function htmlToText(html) {
    return html
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

async function fetchText(url) {
    const res = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, 'Accept': 'text/html' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return res.text();
}

async function downloadImage(url, destPath) {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (!res.ok) throw new Error(`HTTP ${res.status} for image ${url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(destPath, buf);
}

// ---------- Extraction ----------

function extractListingLinks(html) {
    const links = [];
    const seen = new Set();
    let match;
    while ((match = PATTERNS.obituaryLink.exec(html)) !== null) {
        const href = match[1];
        const linkText = match[2].trim();
        if (seen.has(href)) continue;
        seen.add(href);
        links.push({ href, linkText });
    }
    return links;
}

function extractDetail(html, id) {
    const name = (html.match(PATTERNS.name) || [])[1]?.trim() || '';
    const years = html.match(PATTERNS.yearRange);
    const birthYear = years ? Number(years[1]) : null;
    const deathYear = years ? Number(years[2]) : null;

    const bodyHtml = (html.match(PATTERNS.bodyContainer) || [])[1] || '';
    const body = htmlToText(bodyHtml);

    const photoUrl = (html.match(PATTERNS.leadPhoto) || [])[1] || '';
    const hometown = (body.match(PATTERNS.hometown) || [])[1] || '';

    return {
        id,
        name,
        birthYear,
        deathYear,
        deathDate: deathYear ? `${deathYear}-01-01` : '',  // operator to refine
        hometown,
        portrait: '',                                       // filled after image download
        summary: '',                                        // operator to write
        body,
        services: [],                                       // not reliably extractable from third-party HTML
        family: '',                                         // operator to fill if visible
        _importNotes: {
            sourceUrl: '',
            photoSource: photoUrl,
            needsReview: true,
        },
    };
}

// ---------- Main ----------

async function main() {
    if (LISTING_URL.includes('[FH_DOMAIN]')) {
        console.error('LISTING_URL is still set to the placeholder. Edit scripts/import-from-tribute-archive.mjs and replace [FH_DOMAIN] / [ARCHIVE_PATH] with the home\'s actual archive URL before running.');
        process.exit(1);
    }

    console.log(`Fetching listing: ${LISTING_URL}`);
    let listingHtml;
    try {
        listingHtml = await fetchText(LISTING_URL);
    } catch (err) {
        console.error(`Failed to fetch listing: ${err.message}`);
        console.error('If the old site is already offline, you cannot import via this script.');
        process.exit(1);
    }

    const links = extractListingLinks(listingHtml);
    console.log(`Found ${links.length} obituary links on listing page.`);

    if (links.length === 0) {
        console.log('No obituary links matched. The page structure may have changed, or the source platform is one this script does not yet recognize.');
        console.log('Inspect the HTML and adjust PATTERNS.obituaryLink at the top of this script.');
        process.exit(1);
    }

    if (!existsSync(IMAGES_DIR)) await mkdir(IMAGES_DIR, { recursive: true });

    const obituaries = [];

    for (let i = 0; i < links.length; i++) {
        const { href, linkText } = links[i];
        const url = href.startsWith('http') ? href : new URL(href, LISTING_URL).toString();
        console.log(`[${i + 1}/${links.length}] ${linkText} — ${url}`);

        try {
            const detailHtml = await fetchText(url);
            // Build a temporary id so we can name the photo file consistently.
            const tempId = buildId(linkText || `obituary-${i}`, new Date().getFullYear());
            const entry = extractDetail(detailHtml, tempId);

            entry._importNotes.sourceUrl = url;

            const finalId = buildId(entry.name || linkText || `obituary-${i}`, entry.deathYear || new Date().getFullYear());
            entry.id = finalId;

            // Photo
            if (entry._importNotes.photoSource) {
                try {
                    const photoUrl = entry._importNotes.photoSource.startsWith('http')
                        ? entry._importNotes.photoSource
                        : new URL(entry._importNotes.photoSource, url).toString();
                    const filename = `${finalId}.jpg`;
                    await downloadImage(photoUrl, join(IMAGES_DIR, filename));
                    entry.portrait = filename;
                } catch (photoErr) {
                    console.warn(`  photo download failed: ${photoErr.message}`);
                }
            }

            obituaries.push(entry);
        } catch (err) {
            console.warn(`  failed: ${err.message}`);
        }

        if (i < links.length - 1) await sleep(REQUEST_DELAY_MS);
    }

    obituaries.sort((a, b) => (b.deathDate || '').localeCompare(a.deathDate || ''));

    const draft = {
        _comment: `Draft import from ${LISTING_URL} on ${new Date().toISOString()}. Review each entry, refine, then move into data/obituaries.json. Delete this file when finished.`,
        obituaries,
    };

    await writeFile(OUTPUT_JSON, JSON.stringify(draft, null, 2), 'utf8');
    console.log(`\nWrote ${obituaries.length} draft entries to ${OUTPUT_JSON}`);
    console.log('Next steps:');
    console.log('  1. Review each entry, especially deathDate, summary, services, and family fields.');
    console.log('  2. Move entries you want to keep into data/obituaries.json.');
    console.log('  3. Regenerate js/obituaries-data.js by copying the JSON contents into the inline copy.');
    console.log('  4. Delete the draft file when finished.');
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
