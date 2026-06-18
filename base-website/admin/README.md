# [FH_NAME] — Obituary Admin

A form-based editor for the obituary list. Lives at:

**[FH_PREVIEW_URL]/admin/**

When you save an edit, Sveltia commits it to the GitHub repo, which
triggers Cloudflare to rebuild the live site. Usually live within
30 seconds.

---

## One-time setup: generate a GitHub Personal Access Token

Sveltia needs permission to commit to the repo on your behalf. The
simplest path is a **fine-grained Personal Access Token (PAT)**
limited to just this one repo. ~5 minutes of clicks, done once.

1. Open **https://github.com/settings/personal-access-tokens/new**
2. **Token name:** `Sveltia CMS — [FH_NAME]`
3. **Resource owner:** `[FH_GITHUB_USERNAME]`
4. **Expiration:** 90 days (common default; up to 1 year if desired).
5. **Repository access:** **Only select repositories** → pick
   `[FH_REPO_SLUG]` ONLY.
6. **Permissions → Repository permissions:**
   - **Contents:** Read and write
   - **Metadata:** Read-only (auto-selected, can't change)
   - Everything else: leave as "No access".
7. Click **Generate token** at the bottom.
8. **Copy the token immediately** — starts with `github_pat_...`.
   GitHub only shows it once.

---

## Use the token in Sveltia (one time)

1. Visit **[FH_PREVIEW_URL]/admin/**
2. Sveltia prompts you to sign in.
3. Pick **Sign In Using Access Token**.
4. Paste the token. Sveltia stores it in your browser's localStorage
   for future visits — you enter it once per browser.
5. You land on the editor with **All Obituaries** in the left sidebar.

---

## Adding a new obituary

1. Click **All Obituaries** in the left sidebar.
2. Scroll to the bottom of the list and click **Add Obituary**.
3. Fill in the fields. The ID must follow the
   `YYYY-lastname-firstname` pattern.
4. **The Date of Death field controls display order** — set it to
   the actual death date and the obituary will appear in the right
   chronological position automatically.
5. Click **Save** in the top right.
6. ~30 sec later, the new obituary appears on the live site.

---

## Uploading a portrait photo

1. Top nav → **Media** → **Upload**.
2. Pick the photo (JPEG or PNG; ideally square, ~800×800 or larger).
3. Note the filename it saves under.
4. Back in the obituary form, paste that filename into the
   **Portrait Photo Filename** field.

---

## Removing or revoking the token

If the token leaks, is lost, or just needs rotating:

1. https://github.com/settings/personal-access-tokens
2. Find the "Sveltia CMS — [FH_NAME]" entry → **Revoke**.
3. Generate a new one (steps above) and re-enter it in Sveltia.

---

## Pre-launch security note

While the site is on the preview URL, /admin/ is publicly reachable
(but Sveltia without a valid GitHub token does nothing useful, the
whole site is `noindex`, and the URL is non-obvious).

When the site goes live on the funeral home's real domain, /admin/
should be protected by **Cloudflare Access** with magic-link email
auth so only the operator and the funeral director can reach it.
See PRELAUNCH-CHECKLIST.md in the prototype root.
