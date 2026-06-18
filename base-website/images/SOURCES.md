# Image sources for [FH_NAME]

Every image on the site is logged here, including license, source URL, and what it should be replaced with at launch. The list below documents the **placeholder SVGs** that ship with the base scaffold; replace each one with a real photograph before declaring the prototype ready.

## The fill-every-slot rule

The placeholder SVGs that ship with this scaffold are a **safety net, not a stopping point**. The prototype is not "ready" while obvious placeholders remain in slots royalty-free imagery can fill. The working bar is:

- **Fill every slot you can at prototype time** with a Pexels / Unsplash / Pixabay photo. Hero, footer, all five inner-page lede figures, and all three feature cards — these are all reachable from royalty-free libraries.
- **Three slot types stay as placeholders until the operator supplies the real artifact:**
  1. **Named-individual portraits** (founder, family, staff). Faking a real person's portrait with a stock face is deceptive.
  2. **The home's specific building** (location card photo). Must be the actual building, not a generic colonial-style funeral home stock photo.
  3. **Credential badges for real associations** (state FDA, NFDA, county FDAs). Using fake or wrong logos creates compliance risk per the "never claim certifications you don't have" rule in `CLAUDE.md`.
- For each of those three exception slots, log the sourcing path in this file (e.g., "operator request to founder's family for archival photo," "operator drive-by of the building at golden hour").

## Imagery rules (per CLAUDE.md)

- **No people in hero or footer photos.** The hero / footer landscape is non-people only — mountains, lake, river valley, coastline, prairie horizon, autumn woods, sky.
- **No buildings in hero photos.** The funeral home's building lives in the location card lower on the page, never as the hero.
- **No caskets, urns, hearses, or any merchandise** prominent on any page.
- **No mourning families, crying, hospital scenes, or graphic imagery** of any kind.
- **No overlaid text baked into the image.** The HTML overlays the title; the photo stays clean.
- **No heavy filters or Instagram presets.** Restraint is the move.
- **No AI-generated imagery** at prototype time unless the design direction explicitly permits and the operator has approved. AI imagery in this category reads as fake to families who recognize stock styling.

Default safe choices: regional landscape (any season), the building's exterior (location cards only), the chapel interior with light, sky-and-horizon, a single flower or candle, stained glass detail, hands at rest, a quiet streetscape.

## Mood test — peaceful Sunday morning, NOT graveyard at dusk

Before saving any photo, run the mood test. The right register for a funeral-home site is **calm, dignified, gently lit** — soft daylight, morning fog burning off, golden-hour warmth, bright overcast, settled and peaceful. The wrong register is **moody / mysterious / dramatic** — predawn purple skies, silhouetted trees against a hazy sun, dark forest with god-rays slanting through, high-contrast black-and-orange.

A "beautiful" moody landscape on Pexels still fails the mood test for this category. Operators have flagged dark/moody imagery as the wrong mood: families coming to a funeral home page need "settled / peaceful / loved," not "spooky / heavy / mournful."

**Quick check:** is the dominant value of the candidate photo lighter than 50% gray? If not, look for a brighter alternative.

Specific anti-patterns to skip even if license-clean:
- Predawn / blue hour / purple sky — too melancholy
- Dramatic backlit silhouettes against a hazy sun — too gothic
- Dark forest with sharp god-rays cutting through — too moody
- Heavy overcast that reads as gloomy gray — too somber
- Stark winter scenes with bare branches and snow — too bleak

What to seek instead:
- Soft morning light over still water (not predawn fog)
- Bright autumn woods at midday or golden hour (not silhouetted)
- Open meadow or rolling hills under a soft daytime sky
- Sunlit chapel or interior with warm window light
- Calm pastoral landscapes — the kind that feel like a slow Sunday

## Sourcing path

**Royalty-free is the default for both prototypes and production.** Sources, in this order:

1. [Unsplash](https://unsplash.com/) — large, well-curated, license is generous (free for commercial use, no attribution required, but credit is appreciated)
2. [Pexels](https://www.pexels.com/) — similar license to Unsplash; sometimes better for regional / niche subjects
3. [Pixabay](https://pixabay.com/) — older platform, license is similar; useful for fallback

**Other sources are off-limits** even if the photo "looks free": random Google Image results, blog posts, news photos, the prospect's own current site, a competitor's site, screenshots of any kind.

**Verify the per-photo license before downloading.** Unsplash and Pexels usually grant a blanket license at the platform level, but individual photographers can opt into stricter terms. Read the license panel on each photo's page. The verification log goes in this file at the moment of saving — not as a follow-up.

For specific homes that have commissioned a photographer for the building exterior, the family portrait, or a chapel interior — keep those photos and credit the photographer here.

## Per-save checklist

Before saving any JPG into the prototype's `images/` folder:

1. ☐ Source is Pexels, Unsplash, or Pixabay (only)
2. ☐ Per-photo license panel verified — blanket-licensed, no stricter opt-in
3. ☐ Photo passes the mood test (peaceful Sunday morning, not graveyard at dusk)
4. ☐ Photo passes the anti-pattern list (no people in hero/footer, no buildings in hero, no caskets/urns/hearses, no overlaid text)
5. ☐ Filename is role-based (`hero-landscape.jpg`, not `pexels-12345.jpg`)
6. ☐ File size is reasonable (target ≤350 KB for hero, ≤200 KB for feature cards; re-export at 75% JPG quality if oversized)
7. ☐ Logged in this file: filename, photographer, source URL, verified license, file size, intended final at launch

## Placeholder SVG manifest

Each entry below describes a placeholder SVG that ships with this base scaffold. Replace the file with a real photograph (same filename, JPG or PNG) before launch.

### `hero-landscape-placeholder.svg`
- **Role:** Full-bleed scenic hero on `index.html`. Always-visible at the top of the homepage.
- **Replace with:** Calming non-people regional landscape photo, ~1920×900, JPG. The photo should anchor the home to its place — local mountains / water / horizon / woods / sky. **Royalty-free from Unsplash, Pexels, or Pixabay.**
- **Search queries that work:** "[REGION_NAME] autumn landscape", "[STATE] morning fog", "[LOCAL_LAKE] dawn", "[REGIONAL_MOUNTAINS] horizon".
- **Save as:** `hero-landscape.jpg` (drop the `-placeholder` suffix when replacing).
- **Source/license:** [TBD — fill in source URL + license at replacement time]

### `footer-landscape-placeholder.svg`
- **Role:** Soft dusk landscape behind the four-column site map at the bottom of every page.
- **Replace with:** Quieter, lower-contrast atmospheric photo, ~1920×600, JPG. Same regional anchor as the hero, but at dusk or under soft overcast.
- **Search queries that work:** "[REGION] dusk", "[STATE] sunset horizon", "soft overcast woods".
- **Save as:** `footer-landscape.jpg`.
- **Source/license:** [TBD]

### `founder-portrait-placeholder.svg`
- **Role:** Portrait on the homepage `.our-family` block.
- **Replace with:** Portrait of the current funeral director, OR a historical family portrait (B&W preferred for multi-generational homes). Square or near-square crop. ~400×500.
- **Save as:** `founder-portrait.jpg`.
- **Source/license:** [Family-supplied or commissioned — credit the photographer here]

### `location-building-placeholder.svg`
- **Role:** Building exterior in the location card on the homepage.
- **Replace with:** A clean photo of the funeral home's exterior. Daytime, no people, no vehicles in the foreground. ~640×400.
- **Save as:** `location-building.jpg`. (For multi-location homes, use `location-1-building.jpg`, `location-2-building.jpg`, etc.)
- **Source/license:** [Operator-supplied or Google Street View export with credit]

### `feature-1-placeholder.svg`, `feature-2-placeholder.svg`, `feature-3-placeholder.svg`
- **Role:** Image-on-top feature cards in the homepage `.feature-cards-section`. By default: grief support, plan ahead, when-a-death-has-occurred (or community resources).
- **Replace with:** Three different quiet atmospheric photos that match each card's topic. ~640×400 each.
- **Save as:** `feature-grief.jpg`, `feature-planning.jpg`, `feature-resources.jpg` (or similar role-based names — update the `<img src="…">` in `index.html` to match).
- **Source/license:** [TBD]

### `credential-1-placeholder.svg`, `credential-2-placeholder.svg`, `credential-3-placeholder.svg`
- **Role:** Membership badges in the credentials strip on the homepage.
- **Replace with:** Real association badge artwork from the home's actual memberships. Get permission to display each one; most state and national associations supply approved logos to member homes.
- **Save as:** `credential-state-fda.svg`, `credential-nfda.svg`, `credential-regional-fda.svg` (role-based names — update `index.html` to match).
- **License:** Each association controls its own logo. Use only the artwork the association has provided to its members.

### `lede-about-placeholder.svg`, `lede-services-placeholder.svg`, `lede-pre-planning-placeholder.svg`, `lede-grief-placeholder.svg`, `lede-all-faiths-placeholder.svg`
- **Role:** Wide 16:6 atmospheric figure between `.page-hero` and `.prose-section` on each inner page.
- **Replace with:** Different photos for each page. Each should be quiet, atmospheric, and topically relevant — chapel interior for services, table-and-notebook for plan-ahead, restful woods for grief, single restrained object for all-faiths, streetscape or historical exterior for about.
- **Save as:** `lede-about.jpg`, `lede-services.jpg`, etc.
- **Source/license:** [TBD]

### `favicon.svg`
- **Role:** Browser tab icon.
- **Replace with:** Simple monogram (1–2 letters) or logo mark on a brand-color background. SVG is preferred for sharpness at any size.
- **Source/license:** [Operator's branding or designer-supplied]

## Obituary portraits

Family-supplied portraits live in `images/obituaries/`. See `images/obituaries/README.md` for naming and format conventions. Each portrait is licensed for memorial display by the family who provided it.

---

**Before launch, every entry above should have its `[TBD]` source/license filled in.** A site that goes live with placeholder SVGs visible has skipped step 7 of `build prototype` (per CLAUDE.md). Stop and fix.
