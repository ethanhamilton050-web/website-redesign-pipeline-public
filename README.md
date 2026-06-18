# Funeral Home Website Pipeline

A repeatable system for analyzing, redesigning, and deploying websites for small, family-owned funeral homes. Sibling system to `credit-union-pipeline/` — same philosophy, adapted for the funeral profession's compliance, voice, and visual constraints.

## How to Use This System

### Setup (One Time)

1. **Unzip this folder** to a permanent location on your computer (e.g., `~/Documents/funeral-home-pipeline/`)
2. **Install Claude Code** from https://docs.claude.com (free for Pro/Max users)
3. **Open a terminal** and navigate to this folder:
   ```
   cd ~/Documents/funeral-home-pipeline
   ```
4. **Start Claude Code:**
   ```
   claude
   ```
   Claude Code will automatically read `CLAUDE.md` and know how to operate.

5. **Get a contract reviewed.** Take `templates/contract-template.md` to a NJ business attorney for a one-time review (~$300–800). Funeral home contracts have a few wrinkles a generic web-design contract doesn't (FTC Funeral Rule pass-through liability, sensitive-data scope limits) — make sure the lawyer sees those sections.

6. **Get E&O insurance.** Required before working with funeral homes. Hiscox, Next Insurance, and Thimble all offer policies for solo web designers ($500–1500/year). Mention "funeral industry" specifically when getting quotes — some carriers exclude it, you want to know up front.

7. **Set up Cloudflare account** following `docs/deployment-runbook.md`.

### Daily Workflow

Inside Claude Code, you can give commands like:

- `new prospect: https://somefuneralhome.com`
  → Claude analyzes their site, fills out the analysis template, adds them to your pipeline. §2 (Community Served & Family Heritage) is the most important section — that's the input that makes each home's site different.

- `generate brief: martin-family-funeral-home`
  → Claude produces a polished proposal document you can send to the prospect.

These are workflow prompts for the assistant/operator, not shell commands. The assistant should follow the named steps in order, but must stop for explicit approval whenever the docs call for it, especially before `build prototype`.

- `direct design: martin-family-funeral-home`
  → Claude produces a design-direction document — palette, typography, imagery direction, microcopy voice — anchored to who this home actually serves. **Required before `build prototype`.** You review and approve before any HTML is written. This is the step that makes each home's site feel different.

- `build prototype: martin-family-funeral-home`
  → Claude builds a working demo of the redesigned site you can show in sales calls. Will refuse to start if no approved design direction exists.

- `prepare deployment: martin-family-funeral-home`
  → After contract is signed, Claude finalizes the build and walks you through deployment.

- `draft outreach: martin-family-funeral-home`
  → Claude writes a personalized cold email referencing specific issues. **You review and send.**

- `update pipeline`
  → Claude refreshes your prospect tracker.

## Folder Structure

```
funeral-home-pipeline/
├── CLAUDE.md                    ← Instructions Claude Code reads automatically
├── README.md                    ← This file
├── templates/                   ← Reusable templates (don't edit per-client)
│   ├── site-analysis-template.md      ← §2 (community served & heritage) is the most important section
│   ├── design-direction-template.md   ← The artifact that makes each home's site distinct
│   ├── redesign-brief-template.md
│   ├── outreach-email-template.md
│   └── contract-template.md
├── base-website/                ← Starter website code (don't edit per-client)
│   ├── index.html
│   ├── css/styles.css
│   ├── js/main.js
│   ├── images/
│   └── README.md                ← Read before customizing — explains image slots
├── docs/                        ← Reference documents
│   ├── compliance-checklist.md       ← Run before any launch (FTC Funeral Rule, state, ADA)
│   ├── deployment-runbook.md         ← Cloudflare Pages step-by-step
│   ├── design-direction-playbook.md  ← Imagery sourcing + palette/type anchors (anti-pattern list is critical)
│   └── pricing.md                    ← Pricing tiers and add-ons
└── prospects/                   ← One folder per prospect/client
    ├── _pipeline.csv            ← Master tracker
    └── [per-client folders]
```

## What Goes In Each Stage

**Stage 1: Prospect** — `prospects/[name]/01-analysis.md`
You're analyzing if this is worth pitching. §2 of the analysis (Community Served & Family Heritage) drives every design decision downstream — don't let Claude skim it.

**Stage 2: Pitching** — `prospects/[name]/02-redesign-brief.md`
The proposal document you send/present to the prospect.

**Stage 2.5: Design Direction** — `prospects/[name]/02b-design-direction.md`
A short doc that locks in palette, typography, imagery direction, and microcopy voice — anchored to who the home serves. This is the step that makes home #2 not look like home #1. **You must approve this before Claude builds the prototype.** The funeral category converges on a generic template harder than almost any other small-business vertical, so the differentiation discipline matters more here. See `docs/design-direction-playbook.md` for what good looks like.

**Stage 3: Demo** — `prospects/[name]/03-prototype/`
A working prototype site you can show during sales conversations. Built from the approved design direction. Lower fidelity than the final build, but never text-only.

**Stage 4: Production** — `prospects/[name]/04-final-build/`
The actual site that gets launched. Built only after contract signed.

**Stage 5: Live** — `prospects/[name]/launch-record.md`
Documentation of what was launched, when, where, and how.

## What This System Does NOT Do

- Send emails for you (you send all outreach)
- Negotiate with prospects (you handle conversations)
- Sign contracts (you handle, with lawyer-reviewed template)
- Take payment (set up Stripe/QuickBooks separately)
- Build pre-need contract signing flows (out of scope — links to home's existing provider)
- Build merchandise or flower e-commerce (out of scope)
- Replace E&O insurance, business registration, or tax obligations

## Why This System Exists (Beyond the CU Pipeline)

The credit union pipeline solved a clear problem: every small CU that comes out of a generic template looks like every other small CU. The funeral home category has the same problem, worse. Walk through any random sample of small funeral home websites and the convergence is striking — the same soft beige and gray, the same script-or-serif heading font, the same out-of-focus photo of hands holding flowers, the same "celebrating a life well-lived" hero. The template-y feel is so widespread that families actively distrust it; a site that looks like every other home's site signals that the home doesn't have its own story.

This pipeline's job is to refuse that convergence. The design-direction step is where it happens. The differentiation check (§9) is the audit that catches it when it doesn't.

## Recommended Reading Order

If you're new to all this, read in this order:
1. This README
2. `docs/pricing.md` — Understand the business model
3. `docs/compliance-checklist.md` — Understand the regulatory landscape (FTC Funeral Rule + state)
4. `docs/design-direction-playbook.md` — The anti-pattern list especially. Avoiding the wrong imagery is the single biggest visual lever in this category.
5. `docs/deployment-runbook.md` — Understand the deployment process
6. `templates/contract-template.md` — Take to lawyer
7. `CLAUDE.md` — Understand what Claude Code will do

## Realistic Timeline to First Revenue

- **Week 1–2:** Set up infrastructure (Cloudflare, contract review, insurance)
- **Week 3–4:** Build 3–5 prototype sites for target prospects (no contracts yet)
- **Week 5–8:** Outreach + sales conversations
- **Week 9–14:** Close first 1–2 deals (funeral homes are slower to commit than CUs — multi-generational owners want to think it over, sometimes for weeks)
- **Week 15–18:** Build and launch first sites
- **Month 5–7:** First $1K/month in recurring revenue

This is genuinely conservative. Cold outreach to family-owned businesses with multi-generational owners is slow. Plan accordingly.

## Support & Iteration

This system is a starting point. Expect to refine the templates as you learn what works. Common improvements:

- Customizing the outreach templates based on what gets replies
- Adding more page templates as you build them once (obituary detail, pre-need inquiry, etc.)
- Building a portfolio site once you have 2–3 clients
- Adding a referral tracking system once you start getting them (funeral home referrals are gold — owners talk to other owners at state association meetings constantly)

Good luck.
