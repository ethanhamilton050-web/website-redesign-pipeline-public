# Design Direction: [Funeral Home Name]

**Prepared:** [date]
**Source analysis:** `prospects/[name]/01-analysis.md` (§2 Community Served & Family Heritage)
**Status:** draft / approved by operator / revised

This document is the bridge between research and code. It locks in *who* this site is for and *what it should feel like* before any HTML is written. It is the reason home #2 will not look like home #1.

> **Operator must approve this before `build prototype` runs.**

> **Convergence warning.** The funeral category converges on a single template harder than almost any other small-business vertical. Every default move — soft beige, script heading font, hands-holding-flowers stock photo, "celebrating the life" hero — has been used by hundreds of sites. This document's job is to refuse those defaults wherever a more specific anchor exists. If your draft includes any of those four moves without a stated reason, rework it.

---

## 1. Community-Served Summary

One paragraph. Pulled directly from §2 of the analysis. If you can't write this paragraph in plain English, the analysis isn't done yet — go back.

> [Who this home serves. What religious / ethnic / cultural community, if any. What the catchment looks like. How many generations of the family have run it. What the typical family looks like. What this community distrusts. One paragraph.]

---

## 2. Design Philosophy

**One sentence describing the feeling of this site.** Not "warm and dignified" — that's every funeral home site. Be specific to this home and this community.

> [e.g. "A 1923 Pennsylvania-Dutch carpenter's funeral home should feel like the original wood-paneled chapel — quiet, structurally honest, unpolished in a way that signals four generations of doing this without changing the formula."]
>
> [e.g. "A Black Baptist-anchored funeral home in north Tulsa should feel like the Sunday service it most often follows — dignified gospel, deep color, family portraits on the wall, no apology for joy in the middle of grief."]
>
> [e.g. "A Reform Jewish funeral home in suburban Westchester should feel like the chapel itself — pale wood, sun through high windows, ivory and walnut, restraint as a form of respect."]
>
> [e.g. "A small-town Methodist funeral home in rural Iowa should feel like the parlor in the original 1948 farmhouse — clapboard cream, plain hymnal type, no script, no flourish, the kind of place where people say 'thank you for being here' and mean it."]

---

## 3. Color Palette

| Role | Color | Hex | Reasoning |
|---|---|---|---|
| Primary | | `#XXXXXX` | Why this color fits the community served |
| Primary dark | | `#XXXXXX` | |
| Accent | | `#XXXXXX` | |
| Accent dark | | `#XXXXXX` | |
| Neutral / background | | `#XXXXXX` | |
| Surface | | `#XXXXXX` | |

**Constraints:**
- Body text contrast must hit 4.5:1 against background
- Large text contrast must hit 3:1
- Verify with WebAIM contrast checker before approval
- **Avoid the "default funeral beige" failure mode.** If the palette is mostly #F5F0E8-adjacent with a slate or sage accent, you've reached for the genre default. That's fine if it's *anchored* (e.g. ivory and walnut for a Reform Jewish home, where it's the actual chapel palette). It's not fine if it's "I couldn't think of anything specific so I went soft."

**Where the palette comes from** (priority order — pick the highest tier where usable color exists):

- [ ] **Tier 1: Sampled from the home's existing website.** Default to this *even if the colors look generic*. Families who used this site for an obituary in the last year recognize the palette; preserving it is a continuity win. Override only if the existing colors are objectively unusable (poor contrast, harsh saturation that fights the category) — and document the override reasoning here.
- [ ] **Tier 2: Sampled from the home's logo, signage, or printed materials.** When the website has no usable palette but a logo, sign, or printed program exists. Modernize subtly only if the logo is genuinely dated. A 1962 home with a slightly desaturated forest green is still the institution's green.
- [ ] **Tier 3: Heritage / community context.** Pull from the community served — religious tradition (Catholic liturgical purple-blue, Jewish ivory-and-walnut, Black-church burgundy-and-gold, Greek Orthodox gold-and-blue, Hindu saffron-and-cream), ethnic community (warm earth tones for a Mexican home, paper-and-ink restraint for a Japanese home), regional landscape (Appalachian slate, Gulf Coast tide, prairie wheat), or the actual building's material palette (red brick, white clapboard, mountain stone).
- [ ] **Tier 4: Tradition baseline (last resort).** Six commented baseline variants live in `base-website/css/styles.css` (heritage-classical, modern-minimalist, Catholic-liturgical, Jewish-tradition, Black-church-anchored, rural-small-town). Use as a starting point and shift at least one shade — never ship the unmodified baseline.

**Tier used + reasoning:**
> [State which tier you used and why. If you skipped a higher tier, justify it.]

**Rejected palettes (and why):**
-

---

## 4. Typography

| Role | Font | Weights | Reasoning |
|---|---|---|---|
| Display / headings | | | Why this serif/sans fits the community served |
| Body | | | |

**Pairing principle:** [e.g. "old-line transitional serif + plain sans for a 4th-generation home that has no need to look modern but still wants to be readable on a phone at 2 a.m."]

**Common pairings to pull from (feel free to swap):**
- Source Serif 4 + Inter Tight — editorial-trustworthy, default. Fine, anonymous.
- Cormorant Garamond + Public Sans — classical-civic, good for old-line homes with a colonial-era founding story
- Fraunces + Inter — heritage-warm, good for community-anchored homes with a multi-generational story
- Lora + Source Sans 3 — friendly, readable, good for rural and small-town homes
- IBM Plex Serif + IBM Plex Sans — institutional-restrained, good for modern minimalist or Reform Jewish homes
- Crimson Pro + Source Sans 3 — academic-quiet, good for university-town homes or homes with an unusually literary voice
- EB Garamond + Open Sans — traditional-warm, good for Catholic or Greek Orthodox homes
- Bitter + Open Sans — plainspoken-rural, good for small-town Methodist / Lutheran / Baptist homes

**Avoid by default in this category:**
- Script display fonts ("Great Vibes," "Tangerine," "Pinyon Script") — used by hundreds of generic funeral home sites; even the well-chosen ones now read as the genre default
- Decorative serifs with heavy contrast ("Playfair Display") — same convergence problem
- Geometric sans-only ("Poppins," "Montserrat") — reads as fintech, wrong category
- Anything that looks "luxury" — funeral homes are not luxury businesses, regardless of price point

**Rejected pairings (and why):**
-

---

## 5. Imagery Direction

The single biggest lever for differentiation. A typography demo with no images will always look generic. Be specific.

### Hero image

- **Subject:** [e.g. "Wide exterior of the 1923 Maple Street building at golden hour, no people in frame" / "Chapel interior with afternoon light through stained glass, no people" / "Single white candle in a wooden holder against a dark walnut surface" / "The original family signage, photographed in detail"]
- **Mood:** [quiet / reverent / dignified / warm / restrained / liturgical]
- **What we are NOT using:** [be specific — see anti-pattern list in `docs/design-direction-playbook.md`. At minimum: no caskets, no urns prominent, no mourning families, no crying, no hands holding flowers, no praying-hands silhouettes, no hospital scenes, no doves, no abstract stock with the word "remembrance" in serif overlay, no sunset-with-cross stock, no white roses on a black background.]
- **Source:** Unsplash search terms / Wikimedia article / local photographer / commission later / Google Street View (placeholder, replace at launch)

### Section imagery

- **Our Family / About page:** real staff portraits, real building, real founding-era photos if available. This is where the family story lives — no stock here.
- **Services section:** the chapel interior, the gathering room, the reception space. Architectural, not symbolic.
- **Obituaries section:** typically just text + a small placeholder portrait area; the families supply photos at intake.
- **Locations section:** the actual building. Even a Google Street View screenshot beats a stock photo of a generic funeral home exterior.
- **Pre-planning section:** [what visual signals "this is a thoughtful conversation, not a sales pitch"? Often: an empty chair in the gathering room, a notebook on a wood table, the building at dawn — quiet, unhurried.]

### Pattern / texture (use sparingly)

A subtle SVG pattern at 5–8% opacity (slightly lower than the credit union default) used as a section divider can carry meaningful identity. Examples:

- Liturgical / Catholic: subtle dentil molding, classical column flute, simple cross-and-laurel motif
- Reform Jewish: subtle Star-of-David tile pattern at very low opacity (be careful not to over-do — the chapel itself usually doesn't have heavy patterning)
- Black-church-anchored: subtle stained-glass geometry, gospel-program ornamental rule
- Heritage classical / Anglo-Protestant old-line: dentil molding, subtle laurel, classical egg-and-dart
- Modern minimalist: thin horizontal rules, no pattern (sometimes the right answer is no pattern at all)
- Rural small-town: simple woven texture, subtle wood grain at low opacity, hymnal-page corner

**Pattern decision for this home:** [or "no pattern — restraint is the move here"]

### Iconography

- Line icons (default) / filled icons / hand-drawn / none
- **Source:** Lucide / Heroicons / Phosphor / custom
- **Stroke weight:** match heading weight
- **Anti-pattern:** no dove icons. No praying-hands icons. No cross icons unless the home is explicitly liturgical and the cross is the established symbol.

### Anti-patterns (do not use)

- [ ] No stock photo of two hands holding a single rose
- [ ] No stock photo of an older woman's hand on a younger person's shoulder
- [ ] No silhouette of a praying figure
- [ ] No dove silhouette
- [ ] No sunset-with-cross composite
- [ ] No "celebrating the life" overlay text on an out-of-focus background
- [ ] No script-font tribute slogan as the hero
- [ ] No casket prominently in any image
- [ ] No urn prominently in any image (even tasteful ones — the urn is the merchandise, and you don't lead with merchandise)
- [ ] No mourning families in stock or otherwise
- [ ] No hospital scenes
- [ ] No "modern fintech-y" abstract gradient in any color
- [ ] [add anti-patterns specific to this home's community — e.g. for a Jewish home: no cross imagery anywhere; for a secular home: no liturgical imagery]

---

## 6. Microcopy Voice

Three to five example sentences in the chosen voice. These become the reference for every piece of copy in the prototype.

**In-voice (use):**
1. > [e.g. "The Martin family has been on Maple Street since 1923. Three generations of us have walked the same families through the worst weeks of their lives."]
2. > [e.g. "We are licensed by the Pennsylvania State Board of Funeral Directors. Our director-in-charge is John Martin Jr. (license #4823), the third generation of Martins to hold this license."]
3. > [e.g. "If you'd like to plan ahead, we don't sell pre-need over the phone. Come sit at the kitchen table with us and we'll walk through it. No paperwork the first time you visit."]
4. >
5. >

**Out-of-voice (don't use):**
1. > [e.g. "Celebrating a life well-lived." (Generic — used by hundreds of homes.)]
2. > [e.g. "We're here for you in your time of need." (Filler — every home says this.)]
3. > [e.g. "Tribute to your loved one." ("Loved one" is the default cliché. Specific names — "your father," "your mother," "your sister" — read as more personal in the right context. But often the right move is just "we" and "you" without the noun.)]
4. > [e.g. "Honoring memories with grace and dignity." (Stacked clichés.)]

**Hero headline candidate(s):**
- [Three options. Operator picks. Avoid: "Celebrating life," "Honoring memories," "Your trusted partner in [town]." Aim for: a fact, a place, or an honest statement of duration.]

---

## 7. Reference Sites

Two to three sites we are channeling for tone, layout, or treatment. Real URLs, with notes on what we're borrowing.

| URL | What we're borrowing | What we are not copying |
|---|---|---|
| | | |
| | | |
| | | |

---

## 8. Rejected Directions

Briefly: what other directions did we consider, and why didn't we go with them? Future operator-self will appreciate the paper trail.

1.
2.

---

## 9. Differentiation Check

Read every other `prospects/*/02b-design-direction.md` file before filling this in. For each prior home, name the meaningful difference between their direction and this one. If any row reads "minor / mostly the same," or you can't articulate the difference, rework before sign-off.

| Prior home | Their primary palette | Their typography pair | Their hero subject | Their voice register | This home's meaningful diff |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |

**The principle:** Two homes serving similar communities should still produce visibly distinct sites. Two old-line Anglo-Protestant homes should not both reach for cream + serif + "celebrating the life." Two Catholic homes should not both reach for liturgical purple + dentil + Latin tagline. The shared category is permission to use a *family* of moves, not the same exact moves.

**Anti-overlap checks:**
- [ ] Different primary color from every prior home (not just shifted hex — a perceptibly different hue or value)
- [ ] Different typography pair from every prior home
- [ ] Different hero subject *category* from at least most prior homes (not all building-exterior photos, not all chapel-interior photos, not all single-object symbolic photos)
- [ ] Microcopy voice has a distinct register (not all "warm community," not all "old-line liturgical," not all "plainspoken rural")
- [ ] Layout / section composition differs in at least one structural way (different section *types*, not just different copy in the same sections — e.g. one home has a partner-cemeteries map, another has a parishes-served list, another has a multi-generational family-tree timeline)

If any of the above fails, the direction is too close to a prior one. Rework before sign-off.

---

## 10. Operator Sign-Off

- [ ] Community-served summary feels accurate (not generic)
- [ ] Design philosophy sentence feels specific to this home (could not be pasted onto a different home's doc)
- [ ] Palette tier decided + reasoning documented
- [ ] Color palette decided
- [ ] Typography pair decided
- [ ] Hero imagery direction decided + sourcing path identified
- [ ] Microcopy voice decided
- [ ] At least two reference sites named
- [ ] §9 differentiation check completed against every prior `02b-design-direction.md`

**Approved by operator:** [date]
