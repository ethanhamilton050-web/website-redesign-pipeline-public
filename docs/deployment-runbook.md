# Deployment Runbook — Cloudflare Pages

This is the step-by-step process for deploying a funeral home site to Cloudflare Pages. Follow exactly.

---

## One-Time Setup (Do Once)

### 1. Create Cloudflare Account
1. Go to https://dash.cloudflare.com/sign-up
2. Sign up with your business email
3. Verify your email
4. **Enable two-factor authentication** (Settings → Authentication)

### 2. Install Wrangler CLI (Optional but Recommended)
Wrangler is Cloudflare's command-line tool. Makes deployments faster.

In your terminal:
```bash
npm install -g wrangler
wrangler login
```
(This opens a browser to authenticate.)

If you don't want to use the CLI, the dashboard works fine — just slower.

---

## Per-Client Deployment Process

### Phase 1: Prepare the Site Files

Claude Code will produce a folder like:
```
prospects/[client-name]/04-final-build/
├── index.html
├── about.html
├── obituaries.html
├── services.html
├── pre-planning.html
├── ...
├── css/
├── js/
└── images/
```

Verify before deployment:
- [ ] All HTML files validate (no broken tags)
- [ ] All images load
- [ ] No `localhost` URLs anywhere
- [ ] No placeholder text ("Lorem ipsum", "TODO", etc.)
- [ ] Compliance checklist passed
- [ ] Client has signed off on content
- [ ] Obituary archive is either built into the site OR clearly linked out to the home's third-party platform — never half-finished
- [ ] 24/7 phone number is correct (test the tel: link on a phone before launch)

### Phase 2: Create the Cloudflare Pages Project

**Via Dashboard (easier):**

1. Log into Cloudflare dashboard
2. Click **Workers & Pages** in left sidebar
3. Click **Create** → **Pages** tab → **Upload assets**
4. Project name: `[client-slug]` (e.g., `martin-family-funeral-home`)
5. Click **Create project**
6. Drag and drop the entire `04-final-build/` folder contents
7. Click **Deploy site**
8. Wait 30–60 seconds — you'll get a URL like `martin-family-funeral-home.pages.dev`

**Via Wrangler (faster for repeat deploys):**

```bash
cd prospects/[client-name]/04-final-build
wrangler pages deploy . --project-name=[client-slug]
```

### Phase 3: Custom Domain Setup

The client owns their domain (e.g., `martinfamilyfuneralhome.com`). To point it at the new site:

1. In Cloudflare Pages project → **Custom domains** tab
2. Click **Set up a custom domain**
3. Enter: `martinfamilyfuneralhome.com` (and `www.martinfamilyfuneralhome.com`)
4. Cloudflare shows DNS records that need to be added

**Two scenarios:**

**Scenario A: Client's domain is already on Cloudflare**
- Records add automatically
- SSL provisions in ~5 minutes
- Done

**Scenario B: Domain is at GoDaddy / Namecheap / elsewhere**
- Client needs to either:
  - **Option 1:** Move DNS to Cloudflare (recommended — better security and performance)
  - **Option 2:** Add the CNAME records Cloudflare provides at their current registrar
- For Option 1, walk client through:
  1. Add their domain to Cloudflare (Add Site)
  2. Cloudflare scans existing DNS records
  3. Update nameservers at registrar to Cloudflare's
  4. Wait 24–48 hours for propagation

### Phase 4: SSL/HTTPS Verification

- [ ] Visit the live site at the custom domain
- [ ] Verify the padlock icon shows in browser
- [ ] Click padlock → certificate is valid and current
- [ ] HTTP automatically redirects to HTTPS
- [ ] No mixed content warnings in browser console

### Phase 5: Email Configuration (If Applicable)

If the client has email at the same domain (e.g., `info@martinfamilyfuneralhome.com`), do NOT change MX records. Only the website-related DNS records (A, CNAME) should change. Verify email still works after DNS changes.

**Funeral-home-specific note:** Some homes route obituary intake or family-contact emails through their domain. Triple-check email continuity before launch — disrupting the flow of family contact emails for even an hour during a launch is a real problem.

### Phase 6: Obituary Archive Migration (If Applicable)

If the new site rebuilds the obituary archive in-house (vs. linking out to Tribute Archive / Tukios / FrontRunner / CFS):

- [ ] All historical obituaries migrated and reviewed
- [ ] Each obituary's existing URL preserved or 301-redirected (relatives bookmark and share these — broken links are bad)
- [ ] Photos migrated and optimized
- [ ] Family permissions confirmed (re-confirm if any obituary has been removed from public view at family request — those should NOT be in the new archive)
- [ ] Sitemap includes all obituary pages

If linking out to a third-party platform:

- [ ] All "Obituaries" links on the new site point to the correct platform URL
- [ ] Links open in same window or new window per the home's preference
- [ ] Footer / nav obituary link works

### Phase 7: Post-Launch Verification

Test on the live custom domain:
- [ ] Home page loads
- [ ] All navigation links work
- [ ] **24/7 phone number** click-to-call on mobile (test on a real phone, not just resized browser — call it once to verify it actually rings the right line)
- [ ] Mobile rendering correct (test on real phone)
- [ ] Forms submit correctly (contact form — verify the email lands in the home's inbox, not /dev/null)
- [ ] Obituary archive loads (or third-party link works)
- [ ] All addresses click-to-map on mobile
- [ ] No 404s in browser network tab
- [ ] Analytics is tracking (if installed)
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] Open Graph tags render correctly when sharing an obituary URL on Facebook (test with one URL — relatives share these constantly)

### Phase 8: Handoff Documentation

Create `prospects/[client-name]/launch-record.md` with:
- Launch date
- Cloudflare project name
- Custom domain
- DNS records added (for future reference)
- Login credentials location (in your password manager)
- Client's primary contact for ongoing maintenance
- Obituary archive method (built-in / third-party platform — and which one)
- Known TODOs deferred to post-launch (commissioned photography, etc.)

---

## Updating a Live Site

For monthly content updates (new obituaries if archive is in-house, family announcements, news posts, etc.):

1. Edit files in `prospects/[client-name]/04-final-build/`
2. Test locally (open in browser)
3. Deploy:

**Via Dashboard:**
- Go to Pages project → **Create deployment** → upload changed files

**Via Wrangler:**
```bash
cd prospects/[client-name]/04-final-build
wrangler pages deploy . --project-name=[client-slug]
```

Cloudflare keeps version history — you can roll back to any previous deployment if something breaks.

---

## Pricing Awareness

Cloudflare Pages is currently **free** for:
- Up to 500 builds per month
- Unlimited requests
- Unlimited bandwidth
- Up to 100 custom domains

For your use case (small funeral home sites with regular obituary updates), this means hosting cost is essentially zero, which is why $125–$300/month maintenance fees are pure margin minus your time.

If you exceed free tier, Pages Pro is $20/month per project.

---

## Troubleshooting

**Site shows "Cloudflare error" page:**
- Check DNS records are correct
- Verify domain is added to Pages project
- Wait — DNS can take up to 48 hours

**SSL certificate not issuing:**
- Confirm CAA records aren't blocking Cloudflare
- Try removing and re-adding the custom domain

**Site loads but looks broken:**
- Check browser console for errors
- Verify all assets uploaded (sometimes large folders fail silently)
- Check file paths are relative, not absolute

**Updates not appearing:**
- Cloudflare caches aggressively
- Purge cache: dashboard → Caching → Purge Everything
- Or hard refresh: Ctrl+Shift+R / Cmd+Shift+R

**Obituary share-to-Facebook shows wrong preview image:**
- Open Graph cache on Facebook — use Facebook's Sharing Debugger to force a re-scrape
- Verify each obituary page has correct og:image, og:title, og:description tags

---

## Security Settings to Enable

After site is live, in Cloudflare dashboard:

1. **SSL/TLS** → Set to "Full (strict)"
2. **SSL/TLS → Edge Certificates** → Enable "Always Use HTTPS"
3. **SSL/TLS → Edge Certificates** → Enable HSTS (start with 6 month max-age)
4. **Security → Settings** → Security Level: Medium
5. **Security → Bots** → Enable Bot Fight Mode
6. **Speed → Optimization** → Enable Auto Minify (HTML, CSS, JS)
7. **Caching → Configuration** → Browser Cache TTL: 4 hours

---

## Funeral-Home-Specific Launch Notes

- **Avoid Friday afternoon launches.** If something breaks on a Friday, Saturday-and-Sunday family contact volume will hit the broken site. Tuesday morning launches are best — the home staffs are full, you're available, and any issues can be fixed in-day.
- **Coordinate with the home before launch.** Have the home check that contact form emails arrive, that the 24/7 phone line works through the new tel: link, and that any third-party obituary platform link goes to the right place. They know their own ops better than you do.
- **Save the old site as an archive.** Before launching, make a complete static snapshot of the old site (use `wget` or HTTrack) and save it locally. If a relative emails the home a year later asking "where did the obituary for my grandmother go," you may need to look it up in the archive. Don't lose that history.
