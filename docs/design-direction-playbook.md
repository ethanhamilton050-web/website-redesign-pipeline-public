# Design Direction Playbook

**For the operator. Read once before approving your first design-direction document; refer back when sourcing imagery or evaluating a draft.**

This is the reference doc for the `direct design` step. It explains *why* the step exists and gives you concrete moves for sourcing, palette/type, and avoiding generic results.

---

## Why this step exists

Without this step, every funeral home site that comes out of the pipeline will look like every other funeral home site. **The funeral category converges on a generic template harder than almost any other small-business vertical.** Walk through any random sample of small funeral home websites and the convergence is striking:

- Soft beige or off-white background
- Script or high-contrast serif heading font
- "Celebrating the life" hero tagline
- Out-of-focus stock photo of hands holding a single rose
- Soft sage or slate accent color
- Generic "we're here for you in your time of need" boilerplate body copy

A small funeral home's actual differentiator is the same thing that makes small funeral homes worth choosing over chain homes: **they serve a specific community in a specific place, often with a multi-generational family at the helm.** A 4th-generation Pennsylvania-Dutch home and a Black-Baptist-anchored home in north Tulsa and a 1990s-founded urban cremation-focused home should produce three visibly different sites, even if all three are restrained, dignified, and mobile-first.

The design direction document is what guarantees that difference. The site analysis tells us *who* this home serves. The design direction translates that into *what the site should look like*. Then the prototype follows the direction instead of inventing.

---

## Structure isn't enough — copy matters too

Same lesson learned on the credit union side: structural divergence is necessary but not sufficient. Generic copy will make even a structurally-bespoke site feel interchangeable.

The fix is two-part:

1. **Structural divergence.** The design direction must demand specific section types that wouldn't appear on every funeral home site (a Catholic home's parish-Mass-times block, a Black-church-anchored home's repast-spaces section, a rural home's we-serve-these-cemeteries map, a 4th-generation home's family-tree timeline, a Reform Jewish home's seven-day-shiva resource block, etc.). The base-website is a scaffold, not a ceiling — `build prototype` is explicitly allowed to invent new sections and drop standard ones.
2. **Tight, specific copy outside the About / Our Family page.** Every line on every other page should be unmistakably *this* home. If a sentence could appear unchanged on any other home's site, rewrite it or cut it. The About / Our Family page is the one exception — depth and wordiness belong there, that's its job.

Soft word budgets the prototype builder works under (per CLAUDE.md `build prototype`):

| Element | Soft target |
|---|---|
| Hero subhead / lead | ≤ 30 words |
| Section ledes | ≤ 25 words |
| Service-card descriptions | ≤ 20 words |
| About / Our Family page | no cap |

These are *targets*, not hard limits. The principle is "tight, specific" not "ruthlessly short." Default to **one short paragraph per section** outside About — if a section reads as too tight, the operator will say so. Verbosity is the failure mode that gets caught more often.

If you're reviewing a draft and the copy reads like the genre default, that's the failure mode — even if the layout looks great. Send back with examples of which lines feel generic.

---

## What "personality" means for a funeral home site

Not loudness. Not novelty. Not animation. Not "modern" anything.

Personality, in this category, comes from four small, conservative-but-specific choices:

1. **A palette anchored to a real place, building, or community.** Generic "soft and dignified" is the default. A site that uses the actual brick-red-and-white of the 1923 building, or the burgundy-and-gold of the Black Baptist church the home most often serves, or the ivory-and-walnut of the Reform Jewish chapel, or the slate-and-cream of an Appalachian small-town home — that's personality, and it's still conservative.
2. **A typography pair that matches the community served.** A 4th-generation rural Methodist home wants different type than a 1990s-founded urban cremation-focused home. The pair should *feel* like the institution. Default to pairs that are dignified and readable; avoid script display fonts and "luxury" treatments.
3. **Imagery that says "this place" without text.** A photograph of the actual building, the actual chapel interior with light through the windows, the actual signage — these all carry more identity than any "comforting" stock photo ever will. The single biggest visual differentiator in this category is "real photo of the actual building" vs. "generic stock."
4. **Microcopy in a voice that sounds like the institution.** "We've been on Maple Street since 1923. Three generations of us." is not interchangeable with "Celebrating life. Honoring memory." Voice is mostly free and mostly underused.

Conservative bounds + specific anchors. That's the whole game.

---

## Approving a design direction draft

When Claude hands you a `02b-design-direction.md`, run these checks before approving:

- [ ] **The Design Philosophy sentence (§2) is specific to this home.** Mentally test: could you paste this exact sentence into another home's design-direction doc without changes? If yes, it's too generic. Send back.
- [ ] **The palette has a stated anchor.** "Sage because we like sage" is not an anchor. "Walnut and ivory because that's the actual chapel — pale wood and fabric" is.
- [ ] **The hero imagery direction names a real subject.** "A photo of someone reflecting" is not a direction. "Wide exterior of the 1923 Maple Street building at golden hour, no people in frame, photographed from across the street so the original signage is legible" is.
- [ ] **The microcopy examples sound different from the generic-funeral default.** If they read like "Celebrating a life well-lived" or "We're here for you in your time of need" — that's the genre cliché, push back.
- [ ] **Anti-patterns are listed.** The doc should explicitly name visual treatments we are *not* using, so the prototype builder can't accidentally drift toward them.
- [ ] **At least two reference sites are named with what we're borrowing.** Vague "warm, dignified" references don't count.

If two or more of these fail, the doc isn't ready. Send back with notes.

---

## Imagery sourcing playbook

The prototype must not be text-only. Imagery is part of the prototype, not a "polish later" item. **And imagery in this category is high-stakes** — wrong imagery is worse than no imagery.

### Standard scenic header / footer pattern (default for every prospect)

The base-website scaffold ships with two photo slots that every prototype gets by default, both wired in `base-website/index.html` and styled by `.scenic-hero` / `.site-footer--scenic` in `base-website/css/styles.css`:

1. **Scenic hero (top of homepage).** Full-bleed regional landscape photo. Logo + primary nav overlaid as a transparent white header in italic serif. Left-rail location dock with city/state in small caps, phone number in display serif, "Directions" link below. Centered italic display title with a thin rule beneath it. Modeled on Jenkins-Soffe (Salt Lake) — a Wasatch mountain-lake photo behind the homepage opening.
2. **Scenic footer (bottom of every page).** Soft dusk landscape behind a four-column site map (About Us / Services / Pre-Planning / Resources). Same regional anchor as the hero, but quieter and lower-contrast.

**Photo content rule** — the same for both:
- A calming, non-people regional landscape: local mountains, lake, river valley, coastline, prairie horizon, autumn woods, soft sky.
- **No people.** No staff, no families, no silhouettes.
- **No buildings in the hero photo.** The building goes in location cards lower on the page. A landscape with the building incidentally on the horizon is fine; the building as the subject is not.
- No caskets, urns, hearses, or merchandise of any kind.
- No overlaid text or watermarks baked into the image — the HTML overlays the title and nav.
- No heavy filters or Instagram presets. Plain documentary nature, lightly graded.
- The footer photo should be quieter than the hero photo — same region, lower contrast, often dusk.

**Sourcing path:** Unsplash, Pexels, or Pixabay. Royalty-free is the default for both prototypes and production — operators rarely have time to commission a regional-landscape shot. Verify each photo's license. Search queries that work: `[region] mountains dawn`, `[region] horizon`, `pine forest morning fog`, `lake mountain reflection`, `[region] sunset mountains`, `pastel dusk horizon`.

**When to override:** Only when the design direction §5 explicitly justifies it. The most common legitimate override is a home with a uniquely photogenic building (1880s Victorian, a 1920s neoclassical chapel) where the building genuinely is the hero subject — in which case the scenic hero photo can be a building exterior at golden hour, but the scenic footer should still be regional landscape. Document the override in the design direction so the operator approving it isn't surprised.

### Tier 1: The actual building (still essential, but now lives in location cards by default)

Every funeral home is *somewhere*, and that somewhere usually has a distinctive building — Victorian house, 1960s purpose-built funeral home, converted church, brick colonial, clapboard farmhouse. The building is almost always part of the brand.

**Where it goes:** the building photo lives in the `.location-card` slot lower on the homepage and on the `contact.html` / `about.html` pages, **not in the scenic hero**. (The scenic hero is regional landscape.) The "uniquely photogenic building" override above is the rare exception.

**How to source:**
- Google Street View screenshot — fine as a placeholder, document for replacement at launch
- Drive-by photo by the operator — best, since you control the framing and time of day
- Commissioned local photographer — for the launch version, ~$200–500 for a half-day shoot covering exterior + chapel interior + a few staff portraits

### Tier 2: The chapel interior

The chapel (or main viewing room) is the second-most-distinctive thing about a funeral home. Most homes have at least one decent interior photo on Google Reviews; ask the home for higher-quality versions.

**Right framing:** empty room, afternoon light, ideally light through windows or stained glass. No people.

### Tier 3: The family / staff portraits

Highest-impact, requires real photos. The "Our Family" page lives or dies on whether these are real or generic.

**Acceptable substitutes for prototype:**
- The home's existing About-page photos (often okay quality)
- Cropped Facebook profile photos (if the home has shared them publicly)
- Document as "placeholder, to be replaced with commissioned portraits at launch" if currently unavailable

### Tier 4: Local geography / context

Wide shots of the town, the cemetery the home most often serves, the parish church the home most often serves — these establish "this place" without putting any deceased or family in frame.

**Unsplash search queries that work** (filter to landscape orientation):
- `[town name] main street`
- `[cemetery name]` (often has CC photos)
- `[region] horizon dawn`
- `[region] church old`
- `stained glass [tradition]` (e.g. `stained glass methodist`)
- `chapel interior light`
- `wooden pew empty`
- `single white candle`
- `[denomination] sanctuary`

**Wikimedia Commons** — better for historical buildings, parish churches, courthouses, named cemeteries. License varies (usually CC-BY-SA, attribution required).

### Tier 5: Symbolic single-object imagery (use with care)

A single carefully-chosen object can carry a lot of meaning at low risk:

- A single white candle in a wooden holder
- A leaf in autumn light
- A wooden pew, empty
- A stained-glass detail (close crop, abstract enough to not be denomination-specific unless intended)
- A row of empty chairs in afternoon light
- A worn doorway, hands-free

**What to avoid (cliché):**
- Hands holding a single rose
- White roses on a dark background with overlay text
- Candle with smoke wisp
- Cross silhouette against sunset
- Praying hands
- Dove
- Silhouetted family figures

### Subtle SVG pattern (use sparingly — restraint is the move)

A 5-8% opacity SVG pattern can carry identity at zero cost, but use less than you would on a CU site. The funeral category rewards restraint.

| Community served | Pattern idea |
|---|---|
| Old-line Anglo-Protestant heritage | Dentil molding, simple laurel, classical egg-and-dart |
| Catholic / liturgical | Subtle classical column flute, simple cross-and-laurel motif at very low opacity |
| Reform Jewish | Subtle Star-of-David tile at very low opacity (or no pattern at all — the chapel itself usually doesn't have heavy patterning) |
| Black-church-anchored | Stained-glass geometry, gospel-program ornamental rule |
| Modern minimalist / cremation-focused | No pattern. Thin horizontal rules only. |
| Rural small-town | Simple woven texture, hymnal-page corner ornament, subtle wood grain |
| Greek Orthodox | Classical Greek-key border at low opacity |

Generate at [hero-patterns.com](https://heropatterns.com) (MIT license) or commission a one-off SVG for ~$50.

---

## Palette anchors that work

**Sourcing priority** — work top to bottom, use the highest tier where usable color exists:

1. **Existing website (Tier 1).** If the home has a current site with a coherent color identity, sample from it. Families who used the site for an obituary in the last year recognize those colors. Override only when the existing colors are objectively unusable.
2. **Logo / signage / printed materials (Tier 2).** When the website has no usable palette but a logo, sign, or printed program exists, sample from it. Modernize subtly only if genuinely dated.
3. **Heritage / community context (Tier 3).** This is the tier where most differentiation happens in this pipeline. Anchor to:
   - Religious tradition's actual chapel palette
   - Ethnic community's traditional color vocabulary (used respectfully, not as costume)
   - Regional landscape
   - The actual building's brick / clapboard / stone color
4. **Tradition baseline (Tier 4 — last resort).** Use the table below as a starting point. Eight matching variants are commented at the top of `base-website/css/styles.css` (the table here adds Mexican / Latin Catholic to the seven elsewhere). **Never ship the unmodified baseline** — always shift at least one shade so the result has fingerprints.

| Anchor | Palette direction |
|---|---|
| Old-line Anglo-Protestant heritage (multi-generational, established) | Walnut brown, paper cream, hunter green or burgundy accent, ink black |
| Catholic / liturgical | Liturgical purple-blue or wine-red, ivory, antique gold accent, near-black ink |
| Reform Jewish | Walnut, ivory, deep slate-blue accent, olive accent |
| Black-church-anchored | Burgundy or deep wine, gold, ivory cream, deep walnut |
| Modern minimalist / cremation-focused | Soft charcoal, true white, single warm accent (terracotta, ochre, or muted brick) |
| Rural small-town | Clapboard cream, hunter green, brick-red accent, ink black |
| Greek Orthodox | Deep gold, ivory, cobalt blue accent, walnut |
| Mexican / Latin American Catholic | Warm terracotta, marigold accent, ivory cream, deep brown |

These are starting points, not prescriptions. Always verify contrast ratios (4.5:1 body, 3:1 large text) before approval.

**Avoid as a default:**
- Generic "soft funeral beige" with sage accent — this is the genre default and signals "we couldn't think of anything specific"
- Anything that looks like a fintech app, luxury hotel, or wellness brand (purple-pink gradient, neon, "luxury" gold-on-black)
- Pure black backgrounds — funeral homes are not "dark mode" businesses; reads as edgy, wrong for the category

---

## Typography pairings that work

Default in the base template is Source Serif 4 + Inter Tight. They're fine for almost anything but carry no personality on their own — they read as "anonymous funeral home" if not paired with strong palette/imagery anchors.

Pairings to consider, by community-served feel:

| Feel | Display | Body |
|---|---|---|
| Editorial-trustworthy (default) | Source Serif 4 | Inter Tight |
| Old-line Anglo-Protestant heritage | EB Garamond | Open Sans |
| Multi-generational community | Fraunces | Inter |
| Catholic / liturgical / classical | Cormorant Garamond | Public Sans |
| Reform Jewish / institutional restraint | IBM Plex Serif | IBM Plex Sans |
| Modern minimalist / cremation-focused | Newsreader | Manrope |
| Rural small-town / plainspoken | Bitter | Open Sans |
| Black-church-anchored / dignified gospel | Fraunces or Cormorant Garamond | Source Sans 3 |
| Greek Orthodox | Cormorant Garamond | EB Garamond (light weight) |

All available on Google Fonts. All work for body at 16px+. Body size for funeral home sites should default to 17–18px (not 16px) — the audience skews older.

**Avoid by default in this category:**
- Script display fonts (Great Vibes, Tangerine, Pinyon Script, Allura) — used by the genre default; even well-chosen ones now read as generic
- Decorative serifs with heavy contrast (Playfair Display) — same problem
- Geometric sans-only (Poppins, Montserrat) — reads as fintech, wrong category
- Anything that looks "luxury"

---

## Anti-patterns (do not use — full list)

These mark a funeral home site as generic-template:

- Stock photo of two hands holding a single rose
- Stock photo of an older woman's hand on a younger person's shoulder
- Silhouette of a praying figure
- Dove silhouette (illustrated or photographed)
- Sunset-with-cross composite stock image
- "Celebrating the life" or "Celebrating life" overlay text on an out-of-focus background
- Script-font tribute slogan as the hero
- Casket prominently in any hero image
- Urn prominently in any hero image (urns are merchandise — you don't lead with merchandise)
- Mourning families in stock or otherwise
- Hospital scenes
- "Modern fintech-y" abstract gradient in any color
- Pure black backgrounds (reads as edgy, wrong category)
- Generic checkmark icons in 4 different colors as the entire visual system
- Animated gradient mesh / aurora / blob backgrounds
- Pop-up modal asking the user to chat / subscribe / accept cookies before they've seen the site
- Any image that includes the words "Celebrate," "Remember," or "Honor" baked into the image
- Three founder portraits where you can tell they're stock photos
- Generic candle-with-smoke-wisp imagery
- White roses on a dark background

---

## Voice anti-patterns

These mark the copy as generic-template:

- "Celebrating the life of [name]" used as a slogan or hero
- "Celebrating a life well-lived"
- "We're here for you in your time of need"
- "Honoring memories with grace and dignity"
- "Your trusted partner in [town]"
- "Tribute to your loved one" (the word "loved one" repeated unattributed reads as marketing department, not human)
- "In this difficult time" used as filler (sometimes appropriate, but not as a section header)
- "Saying goodbye"
- "[Family name] has been celebrating lives since [year]" (inverts what you actually do — you serve families, you don't "celebrate")
- Any sentence beginning "At [Funeral Home Name], we believe..."

What works instead: facts. Places. Durations. Specific names. Plainspoken responsibility statements. "We've been on Maple Street since 1923. Three generations of our family have walked the same families through the worst weeks of their lives." is unmistakably specific. "Celebrating life since 1923" is unmistakably anyone.

---

## Examples of funeral home sites that have done this well (as of 2026)

These are *reference points*, not templates to copy. Look at them for tone, palette anchoring, imagery choice, voice. Make notes on what's borrowable for your specific prospect.

(Operator: fill these in as you encounter them. As of initial pipeline setup, this section is intentionally blank — there is no canonical "great funeral home website" the way there is for credit unions. Build the reference list as you do site analyses; if you find one that nails the philosophy of this playbook, add it here for future use.)

For your specific prospect, look at 2–3 funeral homes that serve a *similar community* (similar tradition, similar size, similar geography) and note specifically what they're doing right. Cite them in §7 of the design-direction document. Even if they're imperfect, name what specifically is right.

---

## When to revisit this playbook

- You're approving your first design-direction document → re-read the "Approving a design direction draft" section
- You're sourcing imagery for a prototype → re-read the "Imagery sourcing playbook" section
- A prototype came out and feels generic → it's almost certainly because the design-direction step was skipped or thin. Don't fix the prototype; fix the direction first, then rebuild.
- You're building prototype #3 or beyond → check whether your prototypes are visually distinguishable from each other when seen side by side. If not, the direction step isn't doing its job and needs to push harder on anchors. **The funeral category's convergence pull is stronger than the credit union's, so this check should happen earlier and more often.**
