# TalentScout — Marketing Website & Early Access Waitlist

Official pre-launch marketing website for **TalentScout** (*Youth Scout Early Access*, coming soon to Steam for PC, macOS, and Linux).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fabmccull%2Ftalentscout-website&project-name=talentscout-website&repository-name=talentscout-website)

## Highlights

- **Zero-dependency Vanilla HTML / CSS / JS + Vercel Serverless Function** (`api/waitlist.js`) — deploys in ~2 seconds with no build step required.
- **Playable Live Touchline Watch slice** (`#try-watch`) — 2 focus tokens, 4 evidence lenses, 3 passages, range tightening, cue flagging, and recruitment-room conviction feedback.
- **Decade Career-Aging Dossier** (`#follow-career`) — 15 documentary aged portraits (Age 15 → 18 → 22 → 27 → 35) across 3 contrasting scouting outcomes.
- **Scout's Week Trade-Off Strip** (`#the-week`) — 3 weekly postures showing discovery, fatigue, and rival pressure trade-offs.
- **5 synchronized Waitlist & "Coming Soon on Steam" callouts** — Sticky header modal, Hero inline form, Post-Watch playtest strip, Early Access launch alert banner, and segmented Bottom Dispatch card.

---

## Deploying to Vercel

### Option 1 — Import Directly in Vercel (Recommended)
1. Open [vercel.com/new](https://vercel.com/new) and import `abmccull/talentscout-website`.
2. Leave **Framework Preset** as `Other` and **Build Command** / **Output Directory** empty (Vercel automatically serves static root files and deploys `api/waitlist.js` at `/api/waitlist`).
3. Click **Deploy**.

### Option 2 — Connect Your Marketing List Provider (Zero Code Changes)
All 5 forms POST to `/api/waitlist`. Add **any one** of the following in **Vercel → Project Settings → Environment Variables** and redeploy:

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
```
