# Obituary portrait photos

Family-supplied portrait photos go in this directory.

## Naming

The filename **must match** the obituary's `id` in `data/obituaries.json`, with a `.jpg` extension.

- Obituary `id`: `2026-doe-mary` → filename: `2026-doe-mary.jpg`
- Obituary `id`: `2026-okeefe-thomas` → filename: `2026-okeefe-thomas.jpg`

In the obituary's `portrait` field in `data/obituaries.json`, write **just the filename** — `2026-doe-mary.jpg` — not the full path.

## Format

- **Square crop (1:1)** is best. The site renders portraits in a circle, so non-square images get cropped at the edges.
- **400×400 pixels** is plenty. The portrait renders at 80×80 on listing cards and 160×160 on the detail page; bigger files just slow the page.
- **JPG**, not PNG, not HEIC. Smaller, faster, universally supported.
- **Keep file size under 200KB.** Use a tool like [Squoosh](https://squoosh.app/) (free, web-based, no account needed) to compress.

## When there is no portrait

Leave the obituary's `portrait` field as `""` (empty string) in `data/obituaries.json`. The site will render a styled initial in a circle instead. This is intentional and looks fine — much better than a generic silhouette icon or a "no photo" placeholder.

## Sourcing portraits

The family supplies the photo. Common sources:
- A family member emails it after the arrangements meeting
- Scanned from a printed photo brought to the meeting
- Pulled from a previous funeral home's obituary (see `../data/IMPORT.md` for the migration script, which downloads photos automatically)

Always confirm with the family before publishing a photo. Some families prefer no photo, especially for very recent or sudden losses.
