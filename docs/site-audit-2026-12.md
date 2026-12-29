# TalentScout marketing site audit — 29 December 2026

Scope: `index.html`, `styles.css`, `app.js`, static assets, `robots.txt`, and Vercel headers. Baseline is `main` at `ba77692`. Live origin used for canonical URLs: `https://talentscout-website-alpha.vercel.app`.

No open pull requests existed when this pass started, so the whole marketing site was in scope.

## Method

- Manual review of markup, CSS tokens, keyboard behavior, and image bytes.
- Contrast ratios computed against WCAG 2.2 relative luminance (AA text 4.5:1, large text and UI components 3:1).
- Asset dimensions checked with file metadata (hero was declared `1600×900` but the file is `1600×854`).
- Unit tests cover waitlist behavior plus the SEO, sitemap, and keyboard hooks this pass added.
- CI runs lint, syntax check, tests, a static build, and Lighthouse-style budgets.
- Local Lighthouse (desktop, Chrome) after the fixes: Performance 100, Accessibility 100, Best Practices 100, SEO 100.

## Findings and fixes

### SEO

| Finding | Severity | Fix |
| --- | --- | --- |
| Open Graph and Twitter images were relative (`/assets/og-card.png`). Crawlers often drop relative social images. | High | Absolute `https://talentscout-website-alpha.vercel.app/assets/og-card.jpg` plus `og:url`, `og:site_name`, `og:locale`, `og:image:type`, `og:image:alt`, and `twitter:image:alt`. |
| No canonical URL. | High | `<link rel="canonical">` on the homepage and the 404. |
| No structured data. | High | JSON-LD `@graph` for `WebSite`, `Organization`, `VideoGame`, and `FAQPage`. The CSP allows that exact inline block by SHA-256 hash. |
| `robots.txt` did not advertise a sitemap. No `sitemap.xml`. | High | Sitemap with the homepage URL; robots now points at it. `/api/` stays disallowed. |
| Favicon was only a data-URI SVG, so crawlers and home-screen icons had no file. | Medium | `assets/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, and `site.webmanifest`. |
| No `theme-color`, robots directives, or 404. | Medium | Theme color, `index, follow` with large image preview, and an accessible `404.html`. The error page loads `/styles.css` so nested missing URLs stay styled. |

### Accessibility (WCAG 2.2 AA)

| Finding | Criterion | Fix |
| --- | --- | --- |
| Email labels reused `.skip-link`, so the visible “label” sat off-screen and could jump into the skip-link position on focus. | 1.3.1, 3.3.2 | Real `<label for>` elements using `.visually-hidden` on the hero and eye-test forms. The founding-offer label stays visible. Status text is wired with `aria-describedby`. Invalid emails set `aria-invalid`. |
| Career tabs were buttons with `role="tab"` but no arrow-key pattern, `aria-controls`, or roving tabindex. | 2.1.1 | Tablist arrows, Home, and End move selection. The panel is labelled by the active tab. |
| Age slider had no `aria-valuetext`. Dragging is not the only way to change age. | 2.5.7, 4.1.2 | Slider announces “Age 15/18/22/27/35”. The five age buttons remain. |
| Waitlist dialog restored focus and closed on Escape, but focus could leave the dialog. Background stayed in the tab order. | 2.4.3, 2.1.2 | Focus trap and `inert` on header, main, and footer while the dialog is open. |
| Mobile drawer did not close on Escape and did not move focus into the menu. | 2.1.1, 2.4.3 | Escape closes the drawer and returns focus to the menu button. Opening focuses the first link. |
| Sticky header could cover focused section targets. | 2.4.11 | `scroll-padding-top: 5.5rem` and existing `scroll-margin-top`. |
| Input borders (`#3d4d40`) were about 2.1:1 on the night background. Paper rules (`#9f9278` on `#efe8d8`) were about 2.5:1. | 1.4.11 | Stronger borders: night `#6b7d6e` (~4:1) and paper `#6f624c` (~4.9:1). |
| Keyboard focus was removed with `outline: none` on email fields. Paper focus rings used sage, about 1.3:1 on warm paper. | 2.4.7 | Visible focus rings restored. Paper fields use forest green. |
| Checkboxes were 16px. Footer text buttons had no padding. | 2.5.8 | Checkboxes are 20px inside a 32px label. Footer buttons have a 32px minimum height. Pitch markers stay 40px. |
| Hero dossier used an `h2` for a player name before the first section heading, which flattened the outline. | 1.3.1 | Player name is a paragraph. One `h1` remains. Section headings stay `h2`. |
| Pitch markers announced only the visible short name. | 4.1.2 | Accessible names include full player, number, and position. |
| A saved email was not reused on later forms. | 3.3.7 | After a successful signup, other email fields are prefilled from local storage. |
| Reduced motion only stopped the reveal animation. | 2.3.3 | Global reduced-motion rules, including scroll behavior. |
| Preference checkboxes hid their legend. | 1.3.1 | “Email update preferences” is visible. |

Text colors that already cleared AA were left in place: `--ink-muted` is about 8–9:1 on the night surfaces, sage and amber accents clear 10:1, and paper body text (`--paper-ink-muted`) is about 6.4:1.

### Performance and Core Web Vitals

| Finding | Metric | Fix |
| --- | --- | --- |
| Hero `width`/`height` did not match the file (`1600×900` vs `1600×854`). Scene plates were off by 4–6px. | CLS | Attributes match intrinsic size. `srcset` covers mobile and desktop. |
| Full hero was 106 KB for every viewport. OG PNG was 484 KB. | LCP / transfer | 800px (26 KB) and 1200px (56 KB) hero variants. Social card JPEG is 121 KB and is what crawlers fetch. PNG remains for archival. |
| Fonts and the hero image were not preloaded. | LCP | Preload Newsreader, Plus Jakarta Sans, and the responsive hero. |
| Below-fold photos had no `decoding="async"` and the dossier portrait was not lazy. | INP / bytes | Lazy + async decode on below-fold images. Hero stays eager with `fetchpriority="high"`. |
| CSS and JS had no cache policy. HTML inherited no explicit rule. | Repeat visits | Assets stay immutable for a year. CSS/JS, robots, sitemap, and the manifest revalidate hourly. API stays `no-store`. |
| Hash navigation and sticky-header offset needed a stable layout. | CLS / focus | `scroll-padding-top` keeps in-page targets clear of the sticky header. |

## What CI now checks

`.github/workflows/ci.yml` runs on pull requests and pushes to `main`:

1. `npm run lint` — JS syntax, CSS brace balance, required SEO hooks, image alt/dimensions, label pairing, robots, and the CSP hash of the JSON-LD block.
2. `npm run typecheck` — `node --check` on the site script, waitlist function, and CI scripts. The site is vanilla JavaScript, so there is no TypeScript project.
3. `npm test` — existing waitlist tests plus `tests/site-audit.test.mjs`.
4. `npm run build` — copies the static site into `dist/`.
5. `npm run lh` — byte budgets, then Lighthouse for performance, accessibility, best practices, and SEO when Chrome is available. Thresholds: performance 70, accessibility 90, best practices 90, SEO 90. In CI a missing Lighthouse run fails the job.

## Follow-ups not done in this pass

- Attach a custom domain and replace `talentscout-website-alpha.vercel.app` in the canonical, sitemap, robots, JSON-LD, and `scripts/lib/site.mjs`.
- Add a real Steam store URL, privacy policy, and cookie notice once those pages exist.
- Subset the self-hosted fonts further. Newsreader italic is still 144 KB and is not preloaded.
- Minify `styles.css` and `app.js` behind a content hash so they can be cached immutably.
- Add an automated axe scan in a real browser in addition to Lighthouse.
- Localize the page if a second language ships. `og:locale` is `en_GB`.
- Replace the decorative hero photograph’s empty alt only if the art direction changes to an informative image. The heading already describes the product.
