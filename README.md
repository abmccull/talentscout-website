# TalentScout — Marketing Website & Founding Scout Waitlist (V2)

Official pre-launch marketing website and **Wave 1 Founding Scout Cohort** funnel for **TalentScout** (*Coming Soon on Steam* — PC, macOS, and Linux).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fabmccull%2Ftalentscout-website&project-name=talentscout-website&repository-name=talentscout-website)

## Highlights

- **Zero-dependency Vanilla HTML / CSS / JS + Vercel Serverless Function** (`api/waitlist.js`) — deploys in ~2 seconds with self-hosted `.woff2` fonts (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`, `Caveat`), strict CSP, and a bespoke `1200×630` OpenGraph/Twitter social card (`assets/og-card.png`).
- **2-Column Game-First Hero + Interactive Live Dossier** — Toggle `1st Watch → 2nd Watch` above the fold to see fuzzy ranges sharpen in real time alongside the Wave 1 Founding Scout offer bar.
- **Spreadsheet Manager vs. Touchline Scout Contrast** (`#contrast`) — Side-by-side category positioning built specifically for football-sim veterans.
- **Viral 60-Second Scout's Eye Test** (`#try-watch`) — Interactive 3-passage touchline match with 2 focus tokens, 4 lenses, cue flagging, an instant **Scout Calibration Score & Archetype Stamp**, 10-year outcome reveal, and 1-click Wordle-style Discord/Reddit/X share card.
- **10-Year Reckoning Career Dossier** (`#follow-career`) — Opens on the Age 27 verdict (`Vindicated · £28M`, `Overclaimed · Flop`, `Missed Call · £38M`) with 15 documentary aged portraits (Age `15 → 35`).
- **Archival Warm-Paper Founding Scout Offer Dossier** (`#founding-offer`) — High-contrast 4-item value stack (Wave 1 Free Closed Playtest capped at 500 Founding Scouts, Surname in the 22-Country Living World, Founding Launch Discount Alert + All 3 Future Specializations Free, Private Scout Room & Touchline Promise).
- **Post-Signup Founding Scout Passport & Creator Preview Route** — Unlocks surname reservation (`action: "claim_surname"`), viral challenge sharing, Creator/Press key intake (`creatorChannel`), and automatic UTM / referrer attribution.

---

## Deploying to Vercel

### Option 1 — Import Directly in Vercel (Recommended)
1. Open [vercel.com/new](https://vercel.com/new) and import `abmccull/talentscout-website`.
2. Leave **Framework Preset** as `Other` and **Build Command** / **Output Directory** empty (Vercel automatically serves static root files and deploys `api/waitlist.js` at `/api/waitlist`).
3. Click **Deploy**.

### Option 2 — Connect Your Marketing List Provider (Zero Code Changes)
All forms and surname reservations POST to `/api/waitlist` (including `worldSurname`, `creatorChannel`, `scoutScore`, and `utm` attribution). Add **any one** of the following in **Vercel → Project Settings → Environment Variables** and redeploy:

| Provider | Required Vercel Environment Variables |
|---|---|
| **Resend Audiences** | `RESEND_API_KEY`, `RESEND_AUDIENCE_ID` |
| **Buttondown** | `BUTTONDOWN_API_KEY` |
| **Loops** | `LOOPS_API_KEY` |
| **Kit (ConvertKit)** | `KIT_API_KEY` (+ optional `KIT_FORM_ID`) |
| **Generic Webhook** *(Formspree, Zapier, Make, n8n, Google Apps Script, Slack)* | `WAITLIST_WEBHOOK_URL` |

> Until you configure a provider, `/api/waitlist` validates signups and writes structured JSON events (`talentscout_waitlist_signup`) to **Vercel → Logs** so the site works cleanly on Day 1.

---

## Running Tests Locally

```bash
npm test
npm run lint
npm run typecheck
npm run build
npm run lh
```

CI runs lint, typecheck, unit tests, a static `dist/` build, and Lighthouse-style SEO/accessibility/performance budgets. See `docs/site-audit-2026-12.md` for the December 2026 SEO, WCAG 2.2 AA, and Core Web Vitals pass.

If the production hostname changes, update the canonical origin in `index.html`, `robots.txt`, `sitemap.xml`, `404.html`, and `scripts/lib/site.mjs`.
