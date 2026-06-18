# Compliance Checklist for Funeral Home Websites

**This checklist must be run before showing any prototype to a prospect AND before launching any final site. Missing items can cause regulatory issues for the client — FTC Funeral Rule violations, state funeral commission complaints, or family privacy disputes.**

---

## FTC Funeral Rule (Federal — applies to all funeral homes nationwide)

The Funeral Rule does NOT require a funeral home to publish prices online. It DOES require disclosure of how families can obtain the General Price List (GPL).

### General Price List (GPL) Availability
- [ ] A clear disclosure on the site (footer or pricing page) stating that the GPL is available — by phone, email, or in person
- [ ] If GPL is downloadable from the site (some homes offer this), the file matches the printed/in-person version exactly
- [ ] If specific prices are shown anywhere on the site, those prices match the GPL exactly (mismatch is a Funeral Rule violation)
- [ ] No "starting at" or "prices from" claims without the qualifying details about what's included and excluded
- [ ] If a casket price list (CPL) or outer-burial-container price list (OBCPL) is shown, it follows the same accuracy requirements

### Required Funeral Rule Statements (when applicable)
- [ ] If embalming is mentioned: no language implying it is required by law (it generally is not, except in specific circumstances)
- [ ] If cremation is offered: language must allow that families can use an alternative container (cardboard, unfinished wood) rather than a casket
- [ ] If a "package" service is offered: must disclose that families can also purchase items individually
- [ ] No claims that a particular casket protects the body from decomposition (FTC has explicitly prohibited this)

---

## State Funeral Commission Requirements

**Varies by state — verify with the client and the state board's website.** Most states require some combination of the items below. The funeral home will know which apply, but the website must reflect them.

- [ ] State license number(s) displayed (most states require — usually footer or about page)
- [ ] Funeral director-in-charge name displayed (many states require)
- [ ] Funeral establishment license number displayed (separate from individual director license in many states)
- [ ] No "voted best" or "best in town" claims unless source can be cited (regulated in many states as deceptive advertising)
- [ ] No "lowest price guaranteed" claims (regulated in many states)
- [ ] If pre-need is mentioned: language complies with state pre-need rules (most states heavily regulate pre-need contract advertising)
- [ ] If veterans benefits are mentioned: claims are accurate and consistent with current VA burial benefit rules

### State-Specific Items (verify with client)
- [ ] [NJ-specific banking, advertising, and pre-need rules — verify with NJ State Board of Mortuary Science before launch]
- [ ] If the home operates in multiple states, confirm requirements for each
- [ ] **Always verify with client's compliance contact** — don't assume

---

## ADA / WCAG 2.1 AA Accessibility

The audience for funeral home sites skews older than almost any category — many obituary readers are using screen readers, browser zoom, or accessibility tools. Accessibility matters more here than on most sites.

### Perceivable
- [ ] All images have meaningful alt text (decorative images: empty alt="")
- [ ] Color contrast: 4.5:1 for normal text, 3:1 for large text
- [ ] Text resizable to 200% without breaking layout
- [ ] No information conveyed by color alone
- [ ] Obituary text especially: large default size (18px+ recommended), high contrast, generous line-height

### Operable
- [ ] All functionality available via keyboard
- [ ] Visible focus indicators on all interactive elements
- [ ] No keyboard traps
- [ ] Skip-to-content link at top of page
- [ ] Page titles are descriptive and unique
- [ ] 24/7 phone number is a tel: link, click-to-call on mobile

### Understandable
- [ ] Page language declared in HTML (`<html lang="en">`)
- [ ] Form labels associated with inputs
- [ ] Error messages are clear and helpful
- [ ] Consistent navigation across pages

### Robust
- [ ] Semantic HTML (proper headings, lists, landmarks)
- [ ] ARIA used correctly (or not at all if not needed)
- [ ] Valid HTML
- [ ] Works with screen readers (test with VoiceOver or NVDA)

---

## Sensitive-Data and Family Privacy

This is funeral-home-specific and matters deeply.

### Forms
- [ ] No SSN field on any form
- [ ] No full DOB field on any form (year is OK for obituary purposes; month/day is not)
- [ ] No medical information collected anywhere
- [ ] No payment / pre-need contract data on the marketing site (link out to the home's existing pre-need provider if applicable)
- [ ] Contact form scope is limited: name, contact preference (phone/email), short message
- [ ] All forms use POST, not GET, for submitted data
- [ ] All form submissions go to a real address that the home actually monitors (not /dev/null)

### Obituaries
- [ ] If an obituary archive is on this site (vs. linked out to a third-party platform), confirm with the home that all published obituaries have family permission
- [ ] No exact home addresses of deceased or their families published in obituaries
- [ ] Photos used in obituaries are family-supplied, not stock
- [ ] Comment / guestbook features (if any) have moderation in place — never auto-publish
- [ ] No "remove obituary" can happen without verification — make removal a phone-call workflow, not a web form

### Send Flowers / Partner Links
- [ ] If linking to a flower partner (FTD, Teleflora, local florist), disclosure that this is a third-party site
- [ ] Link opens in new window with rel="noopener"
- [ ] No commission disclosure required by law for funeral homes generally, but if the home has any referral arrangement, ask whether they want to disclose it

---

## Security Basics

- [ ] HTTPS only (no HTTP fallback)
- [ ] HSTS header set
- [ ] Content Security Policy configured
- [ ] No mixed content warnings
- [ ] Forms use POST method, not GET, for any submitted data
- [ ] No sensitive data stored on the marketing site
- [ ] External links open in new window with rel="noopener"

---

## Content Requirements

### Footer Must Include
- [ ] Physical address of funeral home
- [ ] 24/7 phone number (this is the most important footer item)
- [ ] State license number(s)
- [ ] Funeral director-in-charge name (where required by state)
- [ ] FTC Funeral Rule GPL availability disclosure (or link to a page with it)
- [ ] Privacy policy link
- [ ] Terms of use link (if used)
- [ ] Accessibility statement link
- [ ] Copyright notice with current year

### Header / Navigation Must Include
- [ ] 24/7 phone number prominently visible (consider a sticky utility bar — families calling at 3 a.m. should not have to scroll)
- [ ] Obituaries link (this is the most-clicked nav item by far)
- [ ] Locations / directions
- [ ] Contact information

---

## Performance

- [ ] Page weight under 1.5MB on home page (lower than the CU target — older audience on slower devices)
- [ ] LCP under 2.5 seconds on 4G
- [ ] No render-blocking resources
- [ ] Images optimized (WebP where supported, with fallbacks)
- [ ] Fonts subsetted or self-hosted
- [ ] Obituary detail pages especially must load fast — relatives load these on phones from across the country

---

## Pre-Launch Final Checks

- [ ] All forms tested and submissions go to correct destination
- [ ] All external links verified (especially flower partner, obituary platform if linked)
- [ ] All phone numbers click-to-call on mobile
- [ ] All addresses click-to-map on mobile
- [ ] Favicon set
- [ ] Open Graph tags for social sharing (especially important for obituary share-to-Facebook)
- [ ] Sitemap.xml generated and submitted
- [ ] robots.txt configured
- [ ] 404 page in place — should be respectful in tone, not jokey ("This page is no longer available. If you were looking for an obituary or service information, please call us at [phone].")
- [ ] Analytics installed (with privacy compliance — keep it light; obituary visitors don't want tracking)
- [ ] DNS configured correctly
- [ ] SSL certificate active
- [ ] Tested on iOS Safari, Android Chrome, desktop Chrome, Firefox, Safari, Edge

---

## Disclaimer / Standard Language

These standard phrases are useful — adapt as needed:

- "Our General Price List is available by phone, by email, or in person. Please call [phone] or stop by [address]."
- "[Funeral Home Name] is licensed by the [State] Board of Mortuary Science / Funeral Service. License #[XXXX]. Funeral Director in Charge: [Name], License #[XXXX]."
- "Embalming is not required by law in most cases. We will discuss your options with you."
- "By clicking this link, you will be leaving [Home Name]'s website and entering a third-party site. [Home Name] is not responsible for the content or security of the third-party site."
- "All obituaries published on this site are shared with the permission of the family. To request a correction or removal, please call us at [phone]."

---

## Final Sign-Off

Before declaring a site ready:

- [ ] Operator has personally reviewed compliance items
- [ ] Client has reviewed (not optional)
- [ ] Accessibility report generated and saved
- [ ] All checklist items above are checked or explicitly waived with reason
- [ ] If state funeral commission has specific advertising rules (some do — California, New York, and Florida are the strictest), Client's compliance contact has signed off
