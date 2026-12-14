# PLAN: tomasramirez.me redesign (`redesign/rentspree-style`)

> **Status: approved 2026‑12‑01. Build in progress on `redesign/rentspree-style` (Phases 0–7 complete; `origin` has up to Phase 2, Phases 3–7 are local commits; no PR yet).** Production (`master`) is unchanged. Research lives in [`/research`](research/). Decisions log: §11.

## Progress

_Last updated 2026‑12‑13, after Phase 7._

### ✅ Completed

| Phase                   | Commit               | What's done                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0 · Plan                | `e9d3414`, `671026c` | Research (`/research`), PLAN.md, decisions log (§11).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1 · Pipeline + tokens   | `17bad94`            | Tailwind v4 CLI build (no CDN), design tokens in `src/styles/tokens.css` (Ember accent), Nunjucks templates with shared header/footer, self-hosted Inter, inline SVG icons (no Font Awesome), `scripts/build.mjs` + `scripts/dev.mjs`, `netlify.toml` (publish `dist/`, Node 26, security headers, asset caching), GA moved to `js/analytics.js`. The 4 pages are ported 1:1 and verified at 375/768/1024/1440: CSS 23.6 KB, first-party JS 1.5 KB, only GA as a third party.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Extra · Résumé          | `10884f1`            | Résumé self-hosted at `/assets/Tomas-Ramirez-Resume.pdf`, and `/resume` → 302 to it. It replaces the Drive link that returns "Page Not Found" to signed-out visitors.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 2 · Shell + primitives  | `c600237`            | One layout (`src/layouts/base.html`) supplies the skip link, header, `<main id="main">`, contact band and footer for every page; pages fill `{% block content %}`. `<head>` gets canonical, Open Graph and Twitter tags (OG image waits for Phase 7) and the §5.1 titles. New header: TR monogram + name, Work · About · Résumé, "Get in touch" CTA; under 1024px a menu button opens a panel with a focus trap, Esc, click-outside, focus return, scroll lock and `inert` while closed. With JS off, `css/nojs.css` (loaded in `<noscript>`) shows the links inline. Dark 3-column footer (build-time year) and tinted contact band, copy in `site.json`. Components: `button` (primary / secondary / text / on-dark), `chip` (6 tones), `monogram`, `icon` (14 Lucide icons, 1.5px stroke). Global accent focus ring, smooth scroll only without reduced motion. QA (Chrome + axe-core, 375/768/1024/1440): 0 axe violations in the shell on all 4 pages, 25/25 menu, skip-link and no-JS checks pass.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 3 · Homepage            | `51007e4`            | Rebuilt `/` from `site.json` → `home` and the new `case-studies.json`: promo strip, hero (gradient, eyebrow, H1, lead, View work / Download résumé, trust line), 3-phone device collage, 4-up stat row with source note, Selected work 01–03 (alternating, whole-block click target, metric + tag chips, kiosk "Case study coming soon" with no link), skills tabs (APG, automatic activation), audience split, principles, FAQ accordion (APG) and scroll reveals. New components: `phone`, `statRow`, `caseFeature`, `tabs`, `accordion`; `container-site`, `section-y`, `bg-hero`, `fade-x` utilities. No-JS: all tab panels and FAQ answers render; reduced motion: no reveals or transitions. Design Systems tab and the FAQ tool list use the résumé (LifeLock Figma library, 5-product system at New American Funding). QA (Chrome + axe-core): 0 axe violations on the full page at 375 and 1440, 23/23 tab/accordion/reveal/no-JS/click-area checks, no horizontal overflow at 375/768/1024/1440, and the Phase 2 shell suite still 25/25.                                                                                                                                                                                                                                                                                                                                                                      |
| 4 · Case-study template | `d2bca02`            | `src/layouts/case-study.html`: a page sets `slug` and fills `{% block study %}`; the hero (All work link, kicker, H1, lead, tags, Role/Team/Timeline/Platform + Methods, stat row, 3-phone collage), the "On this page" list (`<details>` under 1280px, sticky sidebar at ≥1280px) and the next-case link all come from the study's new `page` entry in `case-studies.json` (real data from the current pages; §5.4 H1s; PI timeline now "Jan–Mar 2025"). Macros in `components/case-study.html`: `caseSection` (numbered H2, optional tint panel), `problemCards`, `processStep` (alternating), `figure` (phone / wide), `decision` (before → after, rationale, tradeoff), `insights` (quotes), `listCard`, `caseMeta`, `onThisPage`, `nextCase`, and `todo`: any `{ todo: "…" }` asset renders a dashed placeholder with a visible "TODO: replace" label and `<!-- TODO: replace -->`. Shared `deviceCollage` macro (homepage now uses it), `case-prose` utility, `bySlug` / `nextStudy` Nunjucks filters. Fixture `src/pages/_case-study-example.html` exercises every macro; pages starting with `_` build only with `DRAFTS=1`, never for Netlify. QA on the fixture: 0 axe violations at 375 and 1440, one H1 and no skipped heading levels, anchors resolve and clear the sticky header, 4/4 placeholders labeled, no overflow at 4 widths, works with JS off (15/15); homepage 23/23 and shell 25/25 still pass. |
| 5 · Case studies        | `dfe20d2`            | `aicma.html` and `propertyinsights.html` rebuilt on the template: Problem (problem cards), Users & research (audience chips, 3 finding themes, affinity map), Process (alternating steps with real screens), Key decisions (3 each, before → after), Outcome (stats + prose), Reflection. All facts, metrics and wording come from the previous pages and the résumé; official RPR name; descriptive alts; no typos. New macros `findings` and `affinityMap`. **No fabricated research:** there are no invented quotes, participants or test results. The affinity map is labeled as rebuilt from the project's problem framing. Decision rationale/tradeoff text, affinity grouping and both Reflections are drafts marked `DRAFT` in template comments for Tomas to review. The 6 "before" screens are labeled TODO placeholders (§8.3). QA: both pages 15/15 (0 axe violations at 375/1440, one H1, anchors, 3 TODOs each, no overflow, no-JS); homepage 23/23, shell 25/25. CSS 37.2 KB (old case-study styles gone).                                                                                                                                                                                                                                                                                                                                                                                                |
| 6 · About + 404         | `cbba78b`            | `about.html` rebuilt per §5.3 with all copy in `site.json` → `about`: hero ("Hola, I'm Tomas.", lead, bio, Get in touch + Download résumé, portrait from the previously unused `portrait.jpg`), experience timeline with résumé dates and résumé-only highlights (RPR Mar 2024–Present, NortonLifeLock Sep 2021–Feb 2024, New American Funding Aug 2019–Sep 2021) plus education, and Outside of work (quote, league paragraph, 3 photos with descriptive alts). Henry Ford quote and the "contract and freelance" line cut; official RPR name everywhere (no "Realtor's" left in `dist/`). `sanfrancisco.jpeg` is no longer used (kept on disk). New `404.html` (monogram, H1, See my work / Back to home, cards to both case studies and About; no contact band; `noindex`, no canonical via a new `noindex` layout flag); Netlify serves `dist/404.html` automatically. New `graduation-cap` icon. QA: About + 404 23/23 (0 axe violations at 375/1440, one H1 each, no overflow at 4 widths, About marked current, 404 status and styles on a nested unknown path, no-JS); homepage 23/23, shell 25/25, both case studies 15/15. CSS 35.8 KB.                                                                                                                                                                                                                                                                        |
| 7 · Images, SEO, QA     | `bdde371`            | `scripts/images.mjs` (sharp): phone renders trimmed to 554×1130, AVIF + WebP at 280/420/554w; photos 400/800/1200w; dithered palette PNGs get a 0.6px denoise; cached by content hash in `.cache/img` (18 s cold, instant after). `components/picture.html` (`<picture>`, srcset/sizes, intrinsic width/height, lazy) replaces every `<img>`; `.phone-crop` CSS removed; each page preloads its hero image. `scripts/og.mjs` (headless Chrome + sharp, output committed): 3 OG images, favicon.svg/.ico, apple-touch-icon, icon-192/512, site.webmanifest. Head: og:image per page, Twitter `summary_large_image`, icons, manifest. `sitemap.xml` generated (404 excluded), `robots.txt`, `/img/*` cache header. README rewritten. Results in `research/qa/`: Lighthouse mobile 98–99 / desktop 100 on all 4 categories for every page (the 404's SEO is 63 by design: `noindex`), CLS 0 everywhere, About 545 KB worst case (was ≈ 2.8 MB), first-party JS 6.3 KB, 31/31 contrast pairs pass, screenshots at 4 widths. All QA suites pass (home 23, shell 25, case studies 15 + 15, About/404 23).                                                                                                                                                                                                                                                                                                                      |

### 🔄 In progress

No phase is half-finished; Phases 0–7 are done and committed, and the working tree is clean. Phases 3–7 (`51007e4`…`bdde371`) are not pushed yet: Phase 8 pushes them. Every page is now on the new design system. The case studies' `DRAFT` copy (decision rationale, affinity maps, Reflection) needs Tomas's review before launch. On 2026‑12‑13 the branch history was rewritten to remove the phone number from the résumé PDF (PyMuPDF redaction, every commit from `10884f1` on) and force-pushed to `origin` at `c600237`; old hashes `e0b76ec` / `0136c50` / `1d49ae2` / `222963c` no longer exist on the branch. Local backup of the old history: branch `backup/pre-redaction` (local only, never push it). Phases 3–7 are committed locally (not pushed); no PR yet.

Open items carried forward:

- **Résumé phone number (resolved 2026‑12‑13):** not OK to publish, so it was redacted and the branch history rewritten (see above). GitHub may still serve the old commit by hash until its cache expires; only GitHub Support can purge that. Redaction left the email line slightly off-center: a fresh export from the Google Doc without the number would fix it. Delete `backup/pre-redaction` once you're happy.
- **GitHub CLI login (blocking Phase 8):** `gh auth login` was started on 2026‑12‑13, but `gh auth status` still reports not logged in. Finish the browser device-code step, then confirm with `gh auth status`.
- **Content source for Phase 6 (used in Phase 3 for the skills tab and tools FAQ):** the 2026 résumé supplies NortonLifeLock dates (Sep 2021 – Feb 2024), New American Funding dates (Aug 2019 – Sep 2021), design-system proof points (LifeLock Figma component library, a design system across 5 products at New American Funding) and a tool list. These will replace the `TODO` placeholders unless you object.
- **CSS size:** 35.6 KB minified (≈ 7 KB brotli). Above Phase 1's 30 KB check, but it's all design-system components and Lighthouse is unaffected, so it stays.
- **FAQ:** the plan's outline says 5 questions but lists 4; the page ships the 4 written ones.
- **Prettier:** Nunjucks templates (`src/**/*.html`) are now in `.prettierignore`, because Prettier's HTML parser breaks `{% %}` tags inside elements. JS, CSS, JSON and Markdown are still formatted.
- **Résumé PDF uses the wrong employer name** ("Realtor Property Resources"); the site now says Realtors Property Resource®. Fix it in the Google Doc on the next export.

### ⏭️ Next step

**Phase 8 · Ship to preview:** run `gh auth login` first. Then a final build and check of every page at 4 widths, push the branch, and open a PR into `master` with a summary and screenshots. Wait for the Netlify Deploy Preview to go green, then re-run Lighthouse on the preview URL and confirm `/aicma`, `/about` and `/propertyinsights` return 200. Not merged. Before merging, review the `DRAFT` case-study copy and decide whether to delete `backup/pre-redaction`.

---

## 1. Summary

The redesign repositions tomasramirez.me from a general "product designer" page into the site of a **Senior Product Designer who ships AI features people trust with real decisions**. The visual system borrows RentSpree's calm, trustworthy SaaS language: a soft gradient hero, a promo strip, a centered H1 with two CTAs and a trust line, flat tinted sections, floating product mockups and numbered alternating feature blocks. It's rebuilt from scratch with Tomas's own accent color, monogram and real RPR screens. The homepage reads like a product page for one designer. A hiring manager gets the scope and the numbers (83% faster, 10K+ reports, 58% MoM, 2×) in under 10 seconds, and a design lead can follow the 01–03 case studies into decisions, tradeoffs and outcomes. Technically the site stays static HTML + Tailwind v4 + vanilla JS, now with a real build (compiled CSS, shared partials, optimized images) and a `netlify.toml`, aiming at Lighthouse ≥ 95 and WCAG 2.2 AA.

---

## 2. Research findings

Full detail: [`research/repo-audit.md`](research/repo-audit.md) · [`research/content-audit.md`](research/content-audit.md) · [`research/design-tokens.md`](research/design-tokens.md) · screenshots in `research/rentspree/` and `research/current-site/`.

### 2.1 Top insights about Tomas

1. **The proof is strong but buried.** The site already has 8+ hard numbers: 83% faster, 5+ h saved per CMA, 10,000+ reports in month 1, ~7% mobile adoption, Top‑3 mobile report, 58% MoM active users, ~5.5% adoption, <10 s to insight, 2× faster responses, 10+ usability sessions with REALTORS®. They sit mid-sentence in bullets.
2. **His best story is a judgment story.** "AI handles the analysis. The user leads the decision." is a senior-level design principle (human-in-the-loop). RPR's own launch post uses the same framing ("Agent-First Control"), which is public corroboration.
3. **The products are publicly verifiable.** RPR's blog and NAR cover both AI CMA (beta Nov 2025) and AI Property Insights. Neither names Tomas, and no public profile (Dribbble, Medium, talks) was found. The Dribbble account `tramirezz` belongs to a different person.
4. **The employer name needs a decision.** The site has it wrong in two different ways. The brief says "Realtor Property Resources (RPR)", but RPR and NAR officially write **"Realtors Property Resource®" (RPR)** **Decision: use the official form.**
5. **The kiosk project is the only research-first, cross-cultural and accessibility story**, and it's a dead "Coming soon" today.
6. **The availability message conflicts.** The mailto body asks about "services… rates" and About says "contract and freelance", while the target is Senior roles. **Decision: leave the availability messaging as it is today.**

### 2.2 Top 10 problems with the current site (by severity)

| #   | Sev. | Problem                                                                                                                                                                    |
| --- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 🔴   | Employer name wrong in the hero ("Realtor's Resource Property") and on About ("Realtor's Property Resource").                                                              |
| 2   | 🔴   | Generic H1. "Senior", "AI" and the domain don't appear above the fold.                                                                                                     |
| 3   | 🔴   | Metrics are buried in bullet prose, so nothing is scannable.                                                                                                               |
| 4   | 🟠   | Case studies are an artifact gallery: no decisions, before/after, tradeoffs or reflection.                                                                                 |
| 5   | 🟠   | Screens are tiny. The 1920×1440 canvases are ~70% white, and captions overlap the images.                                                                                  |
| 6   | 🟠   | Accessibility: eyebrows at 2.6:1, footnotes at 3.8:1, colored employer names at 2.1–2.9:1; hidden-but-focusable menu, no focus trap, 2 H1s on About, unlabeled icon links. |
| 7   | 🟠   | Performance: in-browser Tailwind compiler, Font Awesome for 6 icons, 2 GA tags, 2.9 MB of photos on About, no image caching.                                               |
| 8   | 🟡   | The third project is a "Coming soon" dead end.                                                                                                                             |
| 9   | 🟡   | Mixed availability messages (freelance "rates" vs Senior roles).                                                                                                           |
| 10  | 🟡   | No SEO or sharing basics: generic titles, 3 pages with no description, no OG image, favicon, sitemap or canonical; `/aicma` and `/aicma.html` both return 200.             |

### 2.3 Repo audit summary

- **Build and deploy today:** **no build step and no `netlify.toml`.** Netlify publishes the **repo root** as-is (UI settings), with Pretty URLs on (`about.html` links are rewritten to `/about`). HTML _and images_ are served `max-age=0`. No security headers beyond HSTS. Default Netlify 404.
- **Tailwind:** **v4**, compiled **in the visitor's browser** by `@tailwindcss/browser@4` from jsDelivr. The repo used the Tailwind CLI until commit `fd35aad` ("Refactoring to CDN", Aug 2025). No config and no tokens: all utility defaults plus arbitrary values (`text-[14px]`, `min-h-[40vh]`).
- **Image weight:** 35 files, **6.5 MB** total, **14 unused**. 4 files over 300 KB, all in `about/`, the largest `kickball.jpeg` at 5120 px / 1.09 MB. Per page: About **2.86 MB**, AI CMA 0.91 MB, PI 0.60 MB, Home 0.49 MB. No srcset, dimensions, lazy loading or modern formats. All alt text is generic.
- **Technical debt:** header, footer and `<head>` copy-pasted 4× and already drifting (stale résumé link on `propertyinsights.html`; `css/style.css` missing on 2 pages, so the hamburger never animates there). Scripts are placed after `</body>` and between `</head>` and `<body>`. Duplicate `gtag()`. No Node pin. **Node, npm and `gh` aren't installed on this Mac** (**now installed**: Node 26.14.0 LTS + npm 11.21.3 and gh 2.106.0 in `~/.local`).

---

## 3. Design system spec

Principle: **same structure, rhythm and restraint as RentSpree, with a different hue, mark and surface tone.** Every value below becomes a token: CSS custom properties in `src/styles/tokens.css` exposed through Tailwind v4 `@theme`. The markup uses no raw hex values and no arbitrary pixel values.

### 3.1 Brand accent: **B · Ember #C23F12 (chosen)**

RentSpree's primary is #1F15E1 (HSL 243° / 83% / 48%, 9.3:1 on white): saturated, dark enough for white text, and paired with a pale tint for alternating sections. Both options keep that **role, saturation (~80–90%) and contrast**, but move the hue well away from violet-blue, which also contrasts better with the purple RPR app screens.

| Role                                        | A · "Pacific" teal (not chosen, kept for reference)                             | **B · "Ember" vermilion ✅ CHOSEN**                                                    |
| ------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `accent`                                    | **#0B6B63** (175° / 81% / 23%)                                                  | **#C23F12** (15° / 83% / 42%)                                                          |
| `accent-hover`                              | #095A53                                                                         | #A6360F                                                                                |
| `accent-pressed`                            | #074A44                                                                         | #8A2D0C                                                                                |
| `accent-strong` (text on tints, chips)      | #06433E                                                                         | #83290A                                                                                |
| `accent-tint` (alt section bg, badge)       | #E4F3F0                                                                         | #FCEDE6                                                                                |
| `accent-tint-2` (chip bg, borders on tint)  | #C8E8E2                                                                         | #F8D6C7                                                                                |
| Hero gradient                               | `accent @ 14% → transparent at 28%`                                             | `accent @ 10% → transparent at 28%`                                                    |
| **Contrast**: white on accent (button)      | **6.37:1** ✅                                                                   | **5.23:1** ✅                                                                          |
| accent text on white                        | 6.37:1 ✅                                                                       | 5.23:1 ✅                                                                              |
| accent text on tint                         | 5.57:1 ✅                                                                       | 4.58:1 ✅ (tight)                                                                      |
| accent text on hero gradient top            | 5.16:1 ✅                                                                       | 4.25:1 ❌, so eyebrows there use `accent-strong` (8.0:1) and the gradient drops to 10% |
| body #474C54 on tint                        | 7.56:1 ✅                                                                       | 7.57:1 ✅                                                                              |
| chip: strong on tint‑2                      | 8.56:1 ✅                                                                       | 6.75:1 ✅                                                                              |
| Focus ring vs white (non-text, needs ≥ 3:1) | 6.37:1 ✅                                                                       | 5.23:1 ✅                                                                              |
| Feel                                        | Calm, trustworthy, "fintech/proptech" credibility. Reads as data and decisions. | Warm, energetic, personal. More memorable, a little less "enterprise".                 |

### 3.2 Color tokens (adapted)

| Token                 | RentSpree source     | **Tomas (adapted)**                 | Contrast                    | Use                               |
| --------------------- | -------------------- | ----------------------------------- | --------------------------- | --------------------------------- |
| `--color-ink`         | #222222              | **#1C2024**                         | 16.4:1 on white             | Headings, nav                     |
| `--color-body`        | #434343              | **#474C54**                         | 8.6:1 white · 7.7:1 card    | Paragraphs                        |
| `--color-muted`       | #909094 (3.18:1 ❌)  | **#666B74**                         | 5.4:1 white · 4.8:1 card ✅ | Captions, meta, footnotes         |
| `--color-line`        | #EAEAEF / #EEEEF3    | **#E3E5E9**                         | (decorative)                | Dividers, card borders            |
| `--color-line-strong` | #C8C8CD              | **#8A8F98**                         | 3.3:1 ✅ non-text           | Inactive tab border, input border |
| `--color-page`        | #FFFFFF              | #FFFFFF                             |                             | Page                              |
| `--color-surface-alt` | #EEE6FD (brand tint) | **`accent-tint`**                   |                             | Alternating sections              |
| `--color-card`        | #F4F5F8              | **#F1F2F5**                         |                             | Principle cards                   |
| `--color-dark`        | #222222              | **#15171B**                         | white 17.9:1                | Active tab, footer band           |
| `--color-dark-muted`  | n/a                  | **#B9BEC6**                         | 9.6:1 on dark               | Footer text                       |
| `--color-focus`       | #2D62FF              | **`accent`** + 2px white inner ring | ≥ 3:1                       | `:focus-visible`                  |

**Status and metric chips** (RentSpree's Occupied/Vacant/Clear pills become the portfolio's tags):

| Chip        | Text              | Bg                 | Contrast            |
| ----------- | ----------------- | ------------------ | ------------------- |
| AI          | `accent-strong`   | `accent-tint-2`    | 8.56 (A) / 6.75 (B) |
| Mobile      | #1D3B87           | #E3EBFB            | 8.65                |
| Shipped     | #155231           | #DDF2E4            | 7.84                |
| Research    | #6E3F10           | #FBF1D7            | 7.84                |
| Beta        | #5B3A9E           | #EFE9FB            | 6.97                |
| Metric chip | `ink`, 600 weight | white + 1px `line` | 16.4                |

### 3.3 Typography

**Family:** RentSpree uses Inter (self-hosted TTF). Inter is **OFL‑1.1 and free**, so no substitute is needed. I'll self-host the **Inter variable WOFF2** (roman only, Latin subset, ~45–60 KB), preload it, and use `font-display: swap` with a metric-matched `size-adjust` fallback on Arial to avoid layout shift. _Brand differentiation comes from tighter display tracking and tabular numbers on metrics. RentSpree uses normal tracking._

| Style            | RentSpree (desktop / mobile, weight, lh) | **Tomas token** (desktop / mobile, weight, lh, tracking)                    |
| ---------------- | ---------------------------------------- | --------------------------------------------------------------------------- |
| Display / H1     | 64 / 40, 700, 1.1                        | `text-display`: **60 / 40**, 700, 1.08, **-0.025em**                        |
| H2               | 48 / 32, 600, 1.2                        | `text-h2`: **44 / 30**, 600, 1.15, -0.02em                                  |
| H3 feature       | 36 / 28, 600, 1.2                        | `text-h3`: **32 / 24**, 600, 1.2, -0.015em                                  |
| H4 card          | 24 / 20, 600, 1.3                        | `text-h4`: 22 / 20, 600, 1.3, -0.01em                                       |
| Eyebrow / kicker | 16, 600, brand, sentence case            | `text-eyebrow`: 15, 600, 1.4, +0.01em, accent, sentence case                |
| Lead (hero sub)  | 20 / 18, 400, 1.5                        | `text-lead`: 20 / 18, 400, 1.55                                             |
| Body             | 16, 400, 1.5                             | `text-body`: **17 / 16**, 400, 1.6 (easier long reading for case studies)   |
| Small / caption  | 12, 400 (#909094 ❌)                     | `text-small`: 14, 400, 1.5, `muted` ✅                                      |
| Stat number      | n/a                                      | `text-stat`: 48 / 36, 700, 1, -0.03em, `font-variant-numeric: tabular-nums` |
| Button           | 16, 600 / 500                            | `text-button`: 16, 600, 1.5                                                 |
| Nav              | 16, 400                                  | `text-nav`: 15, 500                                                         |

### 3.4 Spacing and layout

| Token                        | RentSpree       | **Tomas**                                                            |
| ---------------------------- | --------------- | -------------------------------------------------------------------- |
| Base unit                    | 8px             | 4px scale (Tailwind default `--spacing: 0.25rem`), used in 8px steps |
| `--container-max`            | 1232px          | **1200px**                                                           |
| `--measure` (centered intro) | 768px           | **720px** (prose 68ch)                                               |
| Gutter                       | 40 / 20px       | **40 (≥1024) / 32 (768) / 20 (375)**                                 |
| Section padding              | 96 / 64px       | `--section-y`: **96 / 72 / 64** (1440 / 768 / 375)                   |
| Feature grid                 | 2 × 568, gap 96 | 2 cols, gap **80** (1024+), stacked under 1024 with a gap of 40      |
| Card grid gap                | 16px            | **16 / 24**                                                          |
| Card padding                 | 32 / 24px       | `--card-pad`: **32 / 24**                                            |
| Nav height                   | 72px            | **72 / 64**                                                          |

### 3.5 Radius, shadow and border

| Token                                   | RentSpree                               | **Tomas**                                                                                                                                                         |
| --------------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--radius-sm` (chips, badge)            | 8px badge, 20px pill                    | **6px** badge · `--radius-pill` 999px                                                                                                                             |
| `--radius-btn`                          | 8px                                     | **10px** (slightly softer, a small identity difference)                                                                                                           |
| `--radius-card`                         | 12px                                    | **16px**                                                                                                                                                          |
| `--radius-mock` (device / mockup frame) | 20–40px                                 | **28px** frame, 20px inner                                                                                                                                        |
| `--shadow-mock`                         | `0 2 4 /.04, 0 8 16 /.05, 0 20 28 /.03` | **`0 1px 2px rgb(16 24 40/.04), 0 8px 20px rgb(16 24 40/.06), 0 24px 48px -12px rgb(16 24 40/.12)`**. Mockups only, never on text cards (same rule as RentSpree). |
| `--shadow-pop`                          | `0 20 32 -8 rgba(9,20,66,.25)`          | `0 16px 32px -8px rgb(16 24 40/.18)` (mobile menu panel)                                                                                                          |
| Card border                             | 1px #EEEEF3                             | 1px `line`                                                                                                                                                        |

### 3.6 Motion

| Token          | RentSpree                     | **Tomas**                                                                                                                 |
| -------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `--dur-fast`   | `background-color .2s`        | **150ms** (`ease-out`): button, link, chip hover                                                                          |
| `--dur-base`   | `.35s cubic-bezier(.2,0,0,1)` | **250ms**, `--ease-out: cubic-bezier(.2,0,0,1)`: tab swap, accordion, menu                                                |
| `--dur-reveal` | 0.4–0.5s fades                | **450ms** opacity 0→1 + translateY(12px→0), once per element, via IntersectionObserver                                    |
| Reduced motion | n/a                           | `@media (prefers-reduced-motion: reduce)`: no transforms, no smooth scroll, reveals disabled (content visible by default) |

---

## 4. Information architecture

### 4.1 Sitemap

```
/                       Home
├── /aicma              01 · AI Comparative Market Analysis (rebuilt, same URL)
├── /propertyinsights   02 · AI Property Insights (rebuilt, same URL)
├── /about              About (rebuilt, same URL)
├── /resume             → 302 to /assets/Tomas-Ramirez-Resume.pdf (self-hosted)
└── /404                Branded 404
(sitemap.xml, robots.txt, favicon set, og-image.png)
```

Nav: **Work** (→ `/#work`) · **About** · **Résumé** · [**Get in touch**] (filled CTA → mailto).
There are no dropdowns: only 3 case studies exist, so RentSpree's chevron menus would be decoration. Their spirit lives in the case-study switcher at the bottom of each case study.

### 4.2 Homepage outline (mapping table, with justified changes)

| #   | Section             | RentSpree pattern                                              | Portfolio version                                                                                                                                                                                                                                                                                                          | Change from brief and why                                                                                                |
| --- | ------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 0   | Skip link + nav     | Top nav                                                        | TR monogram + "Tomas Ramirez" · Work · About · Résumé · **Get in touch** (filled)                                                                                                                                                                                                                                          | Brief's secondary text CTA → "Résumé" link                                                                               |
| 1   | Promo strip         | "New" badge strip                                              | **[New]** AI CMA is live in RPR Mobile™. _See how it was designed →_                                                                                                                                                                                                                                                      | Decided: "New" variant (availability messaging left as is)                                                               |
| 2   | Hero                | Eyebrow, H1, sub, 2 CTAs, trust line, wide mockup              | Eyebrow "Senior Product Designer · Los Angeles", H1, sub, **View work** / **Download résumé**, trust line `Currently at RPR · Previously Gen Digital (NortonLifeLock) · New American Funding` as **text wordmarks** (no third-party logos), then a **device collage**: 3 trimmed RPR phone renders on a white mockup panel | As brief                                                                                                                 |
| 3   | Stat row            | (not on RentSpree's live page; their numbers live in the hero) | 4 stats: **83%** faster pricing analysis · **10K+** AI CMA reports in month one · **58%** MoM active-user growth · **2×** faster agent responses, plus a small source note                                                                                                                                                 | Kept per brief. It's the fastest scan path for hiring managers.                                                          |
| 4   | Selected work 01–03 | Numbered sections, alternating                                 | Case studies 01–03: kicker, H3, 2-line problem/outcome, meta row (role · timeline · platform), 3 metric chips, tag chips, "Read case study →", floating mockup on the opposite side                                                                                                                                        | **Moved up** above the tabs. The work is the product, so it shouldn't sit below the fold the way RentSpree's features do |
| 5   | Skills tab panel    | 6 pill tabs                                                    | 5 tabs: AI/ML UX · Mobile · Research · Design Systems · Accessibility. Each tab has a proof point, a mini mockup or quote, and a link into the case-study section                                                                                                                                                          | As brief                                                                                                                 |
| 6   | Audience split      | Two cards on tint                                              | "For hiring managers" (impact, résumé) / "For design leads" (process, craft)                                                                                                                                                                                                                                               | As brief                                                                                                                 |
| 7   | Principles          | Benefit cards with icon tiles                                  | 3 cards: Human-in-the-loop AI · Mobile-first by default · Research with real users                                                                                                                                                                                                                                         | **3 columns at ≥1024** (RentSpree stacks them). Short content reads better in columns.                                   |
| 8   | FAQ                 | Accordion                                                      | "Working with me": 5 questions                                                                                                                                                                                                                                                                                             | As brief                                                                                                                 |
| 9   | Contact CTA band    | CTA panel on tint                                              | "Hiring a senior product designer?" + Email · LinkedIn · Résumé                                                                                                                                                                                                                                                            | Replaces newsletter                                                                                                      |
| 10  | Footer              | 4 columns + legal                                              | Monogram + one-liner · Work links · Elsewhere (LinkedIn, Email, Résumé) · © + "Built with HTML, Tailwind and care. Source on GitHub."                                                                                                                                                                                     | 4 columns → 3. No social icons beyond LinkedIn (no others verified).                                                     |

**ASCII wireframe (1440):**

```
┌───────────────────────────────────────────────────────────────────────┐
│ [TR] Tomas Ramirez        Work   About   Résumé        [Get in touch] │
├───────────────────────────────────────────────────────────────────────┤ ░ gradient
│              ┌[New] AI CMA is live in RPR Mobile™. See how →┐        │
│                 Senior Product Designer · Los Angeles                  │
│        I turn complex business problems into intuitive,               │
│                     AI-powered products.                               │
│     I design mobile-first AI tools for real estate, fintech and ...   │
│               [ View work ]   Download résumé ↓                        │
│   Currently at RPR · Previously Gen Digital · New American Funding    │
│   ┌───────────────────────────────────────────────────────────────┐   │
│   │   ▯phone      ▯phone (front)      ▯phone   (white mock panel) │   │
│   └───────────────────────────────────────────────────────────────┘   │
├───────────────────────────────────────────────────────────────────────┤
│   83%            10K+             58%             2×                   │
│   faster pricing reports, mo. 1   MoM growth      faster responses     │
├───────────────────────────────────────────────────────────────────────┤ ░ tint
│                        Selected work                                   │
│ 01 · AI CMA                              ┌──────────────┐              │
│ Pricing analysis in an hour, not six     │  ▯ ▯ mockup   │              │
│ text… [83% faster][10K+][~7% mobile]     └──────────────┘              │
│ Read case study →                                                       │
│ ┌──────────────┐                    02 · AI Property Insights          │
│ │   ▯ mockup    │                    …                                  │
│ └──────────────┘                                                        │
│ 01/02/03 alternate …                                                    │
├───────────────────────────────────────────────────────────────────────┤
│   (AI/ML UX)(Mobile)(Research)(Design Systems)(Accessibility)          │
│   ┌ proof text + link ─────────────┐   ┌ mini mockup ┐                 │
├───────────────────────────────────────────────────────────────────────┤ ░ tint
│   [ For hiring managers ]   [ For design leads ]                       │
├───────────────────────────────────────────────────────────────────────┤
│   [icon] Human-in-the-loop  [icon] Mobile-first  [icon] Real users     │
├───────────────────────────────────────────────────────────────────────┤
│   Working with me (FAQ ＋ rows)                                        │
├───────────────────────────────────────────────────────────────────────┤ ░ tint
│   ┌  Hiring a senior product designer?  [Email me] LinkedIn  Résumé ┐ │
├───────────────────────────────────────────────────────────────────────┤ ▓ dark
│  [TR] footer …                                                          │
└───────────────────────────────────────────────────────────────────────┘
```

At **375px**: nav is the monogram plus a menu button. The promo strip wraps to 2 lines. The H1 is 40px. The primary CTA is full width with the secondary below it as a text link (RentSpree's mobile pattern). The trust line wraps to 3 short lines. The collage shows 1 front phone and 2 peeking at the edges. Stats are a 2×2 grid. Case studies stack text → mockup. Tabs become a horizontally scrollable pill row with scroll-snap and a visible overflow fade. Audience cards and principles go to 1 column.

---

## 5. Copy draft

Voice rules (from research): **outcome first** · **one idea per headline** · **numbers, not adjectives** · **"you" and short balanced sentences** · **calm verbs, AI as a helper**. `TODO` marks content that isn't in the source material (shipped as a labeled placeholder, never invented).

### 5.1 Global

- **Name usage:** "RPR" in running text. Full name on first mention per page: **"Realtors Property Resource® (RPR)"** (decided: official form).
- **Mailto:** kept exactly as today (decision: leave as is), stored once in `site.json`: `mailto:ramirez.tomas@yahoo.com?subject=Inquiry%3A%20Product%20Design%20Project&body=Hi%20Tomas%2C%20I'm%20interested%20in%20your%20UI%2FUX%20services%20for%20my%20%5BProject%20type%5D.%20Can%20you%20tell%20me%20about%20your%20availability%20and%20rates.`
- `<title>`s: Home **"Tomas Ramirez | Product Designer"** (as specified) · "AI CMA case study | Tomas Ramirez" · "AI Property Insights case study | Tomas Ramirez" · "About | Tomas Ramirez" · "Page not found | Tomas Ramirez".
- **Meta description (home):** "Tomas Ramirez is a Senior Product Designer in Los Angeles who designs mobile-first AI products. AI CMA at RPR cut pricing analysis from 6+ hours to about 1."

### 5.2 Home

**Promo strip:** `New` AI CMA is live in RPR Mobile™. **See how it was designed →**

**Eyebrow:** Senior Product Designer · Los Angeles

**H1:** I turn complex business problems into intuitive, AI‑powered products.

**Subhead:** I design mobile-first AI tools for real estate, fintech and security. At RPR, that meant taking agents' pricing analysis from 6+ hours to about one, with the agent in control at every step.

**CTAs:** `View work` (→ #work) · `Download résumé` (→ /resume)

**Trust line:** Currently at **RPR** · Previously **Gen Digital (NortonLifeLock)** · **New American Funding**

**Stat row:**
| Number | Label |
|---|---|
| 83% | faster pricing analysis (6+ hrs → ~1 hr) |
| 10K+ | AI CMA reports in the first month |
| 58% | month-over-month active-user growth |
| 2× | faster agent responses with clients |
Source note (small, muted): "AI CMA and AI Property Insights, RPR Mobile™, 2025. Product analytics." (verified)

**Selected work (H2):** Selected work · _Intro:_ Three products where the hard part wasn't the UI. It was deciding what the person should stay in charge of.

|              | 01                                                                                                                                                                   | 02                                                                                                                                                       | 03                                                                                                                                                                                    |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kicker       | 01 · AI Comparative Market Analysis                                                                                                                                  | 02 · AI Property Insights                                                                                                                                | 03 · Self-checkout kiosk                                                                                                                                                              |
| H3           | Pricing analysis in an hour, not six                                                                                                                                 | Clear answers when a client asks, "What should I know?"                                                                                                  | Self-checkout that doesn't intimidate                                                                                                                                                 |
| Body         | Pricing a home meant stitching comps together across screens. I designed a mobile-first AI CMA that does the heavy analysis and leaves the final price to the agent. | Listing data was dense and scattered. AI Property Insights turns it into a plain-language summary agents can use mid-conversation, right at the showing. | Spanish-speaking shoppers were avoiding self-checkout. I interviewed and observed them in store, found where trust and language broke down, and pitched a redesign to the POS vendor. |
| Meta         | Product Designer · Apr–Sep 2025 · Beta Nov 2025 · RPR Mobile™                                                                                                       | Product Designer · Jan–Mar 2025 · Shipped · RPR Mobile™                                                                                                 | User research · Kiosk redesign                                                                                                                                                        |
| Metric chips | 83% faster · 10K+ reports, month one · ~7% mobile adoption                                                                                                           | +58% MoM active users · 2× faster responses · <10s to insight                                                                                            | In-person research · Bilingual UX · Pitched to vendor                                                                                                                                 |
| Tags         | AI · Mobile · Beta                                                                                                                                                   | AI · Mobile · Shipped                                                                                                                                    | Research · Accessibility                                                                                                                                                              |
| Link         | Read case study →                                                                                                                                                    | Read case study →                                                                                                                                        | "Case study coming soon" (no link, decided)                                                                                                                                           |

**Skills tabs (H2):** The parts of product design I'm hired for

| Tab            | Proof headline                                                                                                   | Proof body                                                                                                                                                                            | Link                                    |
| -------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| AI/ML UX       | AI drafts. People decide.                                                                                        | In AI CMA, agents see why each comp was picked (similarity scores and a legend), can add or remove comps, and can edit the recommended price before anything reaches a client.        | AI CMA, key decisions →                 |
| Mobile         | A full workflow on a phone                                                                                       | I brought the whole CMA workflow to RPR Mobile™ for agents in the field. It became a **Top‑3 mobile report** and surpassed the legacy CMA on mobile.                                 | AI CMA, outcome →                       |
| Research       | Tested with the people who'll use it                                                                             | 10+ usability sessions with REALTORS® and industry professionals shaped AI CMA. For the kiosk, I ran in-person interviews and usability observations with Spanish-speaking shoppers. | Research →                              |
| Design Systems | `TODO: proof point` (none in the source material; ships as a labeled placeholder in `site.json` for you to fill) | n/a                                                                                                                                                                                   | n/a                                     |
| Accessibility  | Clear for first-time users                                                                                       | The kiosk redesign simplified flows, clarified Spanish copy and cut cognitive load for first-time users. This site meets WCAG 2.2 AA.                                                 | (no link; kiosk case study coming soon) |

**Audience split (H2):** Two ways to read this portfolio

- **For hiring managers.** _The short version._ Scope, outcomes and where I've shipped, on one page. → `Download résumé`
- **For design leads.** _The long version._ Research, tradeoffs and the decisions behind the screens. → `Read the AI CMA case study`

**Principles (H2):** How I work

1. **Human-in-the-loop AI.** AI should do the busywork, not make the call. I design AI outputs people can see into, edit and own.
2. **Mobile-first by default.** Agents work in driveways, not at desks. I design the hardest workflow for the smallest screen first.
3. **Research with real users.** From REALTORS® in usability sessions to shoppers at a grocery checkout, I test with the people who'll actually use it.

**FAQ (H2):** Working with me

1. **Are you available?** I'm open to contract and freelance opportunities (today's wording, kept). If you're working on something cool, let's chat.
2. **Where are you based?** Los Angeles, and I work remote too.
3. **What tools do you use?** `TODO: tool list` (not in the source material; placeholder in `site.json`). Research methods from the case studies: user research, competitive analysis, prototyping, user testing.
4. **How do you work with PMs and engineers?** From discovery on. We align AI capabilities, technical constraints and business priorities before pixels, then prototype, test and iterate together through launch.

**Contact band:** **Working on something cool?** Let's chat. `Email me` · `LinkedIn` · `Résumé`

**Footer:** "Tomas Ramirez, Senior Product Designer, Los Angeles." · © 2026 Tomas Ramirez.

### 5.3 About (rewrite)

- **H1:** Hola, I'm Tomas.
- **Lead:** I'm a Senior Product Designer at RPR, where I own mobile app design and the AI features agents use to price and talk about homes.
- **Body:** I started in graphic design, with a background in Visual Communication from San Jose State University (go Spartans!), and kept asking _why_ a design worked. That curiosity pulled me into UX: at New American Funding (from 2019), then as a Senior Product Designer at NortonLifeLock (Gen Digital), and now at RPR. I like owning the whole arc, from the first research interview to production-ready handoff, and I'm happiest when complex data turns into something that feels human.
- **Experience timeline:** RPR, Senior Product Designer (Mar 2024 – present) · NortonLifeLock (Gen Digital), Senior Product Designer · New American Funding, Product Designer (from 2019). Dates are shown only where the source material gives them.
- **H2: Outside of work.** "The Michael Jordan of recreational sports." Softball, dodgeball (we beat the Purple Cobras) and kickball leagues are where I recharge. _(cut the Henry Ford quote)_

### 5.4 Case-study H1s

- `/aicma` **AI CMA: pricing analysis in an hour, not six.** Sub: "AI handles the analysis. The agent leads the decision."
- `/propertyinsights` **AI Property Insights: clear answers, mid-conversation.**

---

## 6. Component inventory

Nunjucks macros live in `src/components/*.njk`. Props are macro arguments. Every interactive state has a visible `:focus-visible` ring (2px `accent` + 2px white offset).

| Component                  | Props                                                                       | Variants                                                                                                                                  | States                                                                                                                                           | Responsive                                                                                                    |
| -------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `skipLink`                 | target (`#main`)                                                            | n/a                                                                                                                                       | visually hidden → visible on focus                                                                                                               | n/a                                                                                                           |
| `siteHeader`               | current (nav key)                                                           | transparent-over-gradient / solid (on scroll, CSS only via `position: sticky` + bg)                                                       | link hover (bg tint 8%, 150ms), `aria-current="page"` underline                                                                                  | ≥1024 inline links; <1024 monogram + menu button                                                              |
| `mobileMenu`               | nav items                                                                   | n/a                                                                                                                                       | closed (`hidden`, `inert`) / open: `aria-expanded`, focus trap, Esc closes, returns focus to button, body scroll locked                          | <1024 only; **no-JS:** menu button stays hidden and the nav renders as a wrapped inline list under the header |
| `button`                   | label, href, icon?, size                                                    | `primary` (filled accent) · `secondary` (1px ink outline) · `text` (underlined) · `on-dark`                                               | default / hover (accent-hover, 150ms) / active (pressed) / focus-visible / `aria-disabled`                                                       | full width under 640 when `block`                                                                             |
| `promoStrip`               | badge, text, link                                                           | `new` / `status`                                                                                                                          | link hover underline thickness                                                                                                                   | wraps; centered                                                                                               |
| `hero`                     | eyebrow, h1, lead, ctas[], trust[], collage                                 | home / case-study (left-aligned with meta)                                                                                                | n/a                                                                                                                                              | 60→40px H1; CTAs stack under 640                                                                              |
| `deviceCollage`            | images[3] (trimmed phone renders), alts                                     | 3-up / single                                                                                                                             | reveal on load (fade, no transform under reduced motion)                                                                                         | 3 phones ≥768; 1 + 2 peeking under it                                                                         |
| `trustLine`                | items[]                                                                     | text wordmarks                                                                                                                            | n/a                                                                                                                                              | wraps on `·`                                                                                                  |
| `statRow`                  | stats[{value,label}], sourceNote                                            | 4-up / 3-up (case study)                                                                                                                  | n/a                                                                                                                                              | 4 cols ≥1024 · 2×2 under it                                                                                   |
| `caseStudyFeature` (01–03) | index, kicker, title, body, meta{}, metrics[], tags[], href, image, reverse | `left` / `right` media                                                                                                                    | card link hover: arrow nudges 2px; whole-card click area via `::after` on the title link (single tab stop)                                       | 2-col ≥1024 · stacked text → media                                                                            |
| `chip`                     | label, tone (ai/mobile/shipped/research/beta/metric)                        | 6 tones                                                                                                                                   | static                                                                                                                                           | n/a                                                                                                           |
| `tabs`                     | tabs[{id,label,icon,panel}]                                                 | n/a                                                                                                                                       | APG Tabs with **automatic activation**: ←/→ moves and activates, Home/End, roving `tabindex`, `aria-selected`, `aria-controls`; panel fade 250ms | pill row scroll-snaps on mobile; **no-JS:** all panels render stacked with their H3s                          |
| `audienceCard`             | kicker, title, body, cta                                                    | n/a                                                                                                                                       | CTA hover                                                                                                                                        | 2-col ≥768                                                                                                    |
| `principleCard`            | icon (inline SVG), title, body                                              | n/a                                                                                                                                       | static                                                                                                                                           | 3-col ≥1024 · 1-col                                                                                           |
| `accordion` (FAQ)          | items[{q,a}]                                                                | n/a                                                                                                                                       | APG Accordion: `<h3><button aria-expanded aria-controls>`, panel `role="region"`; ＋ rotates to ×; Enter/Space; **no-JS:** all answers expanded  | full width                                                                                                    |
| `ctaBand`                  | title, body, actions[]                                                      | tint / dark                                                                                                                               | n/a                                                                                                                                              | stacks                                                                                                        |
| `siteFooter`               | n/a                                                                         | n/a                                                                                                                                       | link hover underline                                                                                                                             | 3-col ≥768 · 1-col                                                                                            |
| `caseMeta`                 | role, team, timeline, platform, tools?                                      | n/a                                                                                                                                       | n/a                                                                                                                                              | 4-col ≥1024 · 2×2                                                                                             |
| `beforeAfter`              | before{img,alt,caption}, after{…}, rationale                                | side-by-side / stacked                                                                                                                    | n/a                                                                                                                                              | side-by-side ≥768                                                                                             |
| `figure`                   | src (base name), alt, caption, sizes, priority                              | phone / wide / photo                                                                                                                      | lazy unless priority                                                                                                                             | `<picture>` AVIF/WebP/PNG, srcset 320–1200                                                                    |
| `nextCase`                 | prev/next case                                                              | n/a                                                                                                                                       | hover                                                                                                                                            | 2-col ≥768                                                                                                    |
| `icon`                     | name                                                                        | ~10 inline SVG icons (arrow, external, mail, linkedin, download, plus, sparkle, phone, users, shield) drawn on a 24px / 1.5px-stroke grid | `currentColor`                                                                                                                                   | n/a                                                                                                           |
| `monogram`                 | size                                                                        | "TR" in a 10px-radius square, accent bg, white 700                                                                                        | n/a                                                                                                                                              | used as favicon too                                                                                           |

JS budget: one `js/main.js` (`defer`) ≈ 5–7 KB minified total (menu + tabs + accordion + reveal + year). Analytics in `js/analytics.js` (`defer`). Target **< 15 KB** of first-party JS.

---

## 7. Case study page template

```
┌─ siteHeader ─────────────────────────────────────────────────────────┐
├─ HERO (gradient) ────────────────────────────────────────────────────┤
│  ← All work                                                           │
│  01 · AI Comparative Market Analysis          (eyebrow, accent)       │
│  H1  Pricing analysis in an hour, not six                             │
│  Lead  AI handles the analysis. The agent leads the decision.         │
│  [AI] [Mobile] [Beta]                                                  │
│  ┌ caseMeta ─────────────────────────────────────────────────────┐    │
│  │ Role        │ Team                 │ Timeline       │ Platform │    │
│  │ Product Des.│ PM, UXR, Eng, 2 PDs  │ Apr–Sep 2025 → │ RPR Mob. │    │
│  └───────────────────────────────────────────────────────────────┘    │
│  ┌ statRow (3–4 metrics) ───────────────────────────────────────┐    │
│  │  83% faster │ 5+ hrs saved/CMA │ 10K+ reports │ Top‑3 mobile │    │
│  └───────────────────────────────────────────────────────────────┘    │
│  ┌ deviceCollage (hero phones) ─────────────────────────────────┐    │
├─ 1 · THE PROBLEM ─────────────────────────────────────────────────────┤
│  H2 one-line problem   ·  3 problem cards (icon, title, 2 lines)      │
├─ 2 · USERS & RESEARCH (tint) ────────────────────────────────────────┤
│  Who (persona chips) · Methods (10+ usability sessions…) ·            │
│  3 insight quotes / findings (TODO placeholders until supplied)       │
├─ 3 · PROCESS (numbered 01–0n, alternating like the homepage) ────────┤
│  01 Map the workflow   text ⟷ figure                                  │
│  02 Prototype & test   figure ⟷ text                                  │
│  03 Iterate with eng   text ⟷ figure                                  │
├─ 4 · KEY DESIGN DECISIONS ───────────────────────────────────────────┤
│  Decision card × 2–3: "Show the why behind every comp"                │
│   [Before] ▯  →  [After] ▯   Rationale · Tradeoff                     │
├─ 5 · OUTCOME (tint) ─────────────────────────────────────────────────┤
│  statRow (full)  ·  1-paragraph impact narrative                      │
├─ 6 · REFLECTION ─────────────────────────────────────────────────────┤
│  What I'd do next · What I learned (2–3 bullets)                      │
├─ NEXT CASE STUDY ────────────────────────────────────────────────────┤
│  ← All work                         02 AI Property Insights →         │
├─ ctaBand + siteFooter ───────────────────────────────────────────────┤
```

Rules: one H1. Section H2s with numeric eyebrows. Section IDs feed an in-page "On this page" list (sticky at ≥1280, a `<details>` at the top on mobile). Phone images are max 360px wide at 1x with a srcset up to 1080. Long prose is capped at the 68ch measure.

**Mapping existing content into the template**

- **AI CMA:** Problem ← current Problem + 2 problem cards. Research ← "10+ user testing sessions with REALTORS®". Process ← PropDetails → AiOptions → SearchResults/ScoreLegend → PricingStrategy → SummaryResults/AiSummary. Key decisions ← **SimilarityScoring + ScoreLegend** ("show the why"), **EditPropertyFacts / AddKnownComp** ("agent can override"), **SelectedPricingStrategy / AiStrategyOpinion** ("AI suggests, agent picks"). Outcome ← 83% · 5+ hrs · 10K+ · Top‑3. Before images = legacy CMA flow `[NEED]`.
- **AI Property Insights:** Problem ← "Critical insights were buried". Process ← PropDetails → AIOptions → Tone/Audience → Generating → Output. Key decisions ← **Tone & Audience controls** (agent shapes the output), **Generating state** (latency design), **Listen/Save/Copy/Share** (reuse in conversation). Outcome ← 58% · 5.5% · <10s · 2×.
- **Kiosk:** no page for now (decision: keep "Coming soon"). The homepage card shows the 4 existing research bullets condensed and the thumbnail.

---

## 8. Asset list

### 8.1 What exists

| Folder                      | Contents                                                                                                         | Plan                                                                                                                                                                                                                                                                                   |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ai_cma_images/`            | 19 PNG phone renders (1920×1440 white canvas, phone ≈ 540 px wide) + `hero.jpeg` (3-phone composite). 10 unused. | **Keep files and names.** The build trims the whitespace (`sharp.trim()`), so each phone becomes ≈ 560×1140, then gets AVIF/WebP at 360/540/720/1080w. The unused screens feed the key-decision sections.                                                                              |
| `property_insights_images/` | 7 PNG phone renders + `hero.jpeg`. 2 unused (AIOptions, Generating).                                             | Same as above.                                                                                                                                                                                                                                                                         |
| `thumbnail_images/`         | `01_Property Insights.png`, `02_AICMA.png` (angled 2-phone on lavender), `03_POSkiosk.jpg` (3D kiosk on mint)    | Keep the files. The homepage uses **trimmed single phones on my own mockup panel** instead, because the lavender and mint canvases fight the accent. The thumbnails are reused as fallbacks and for social sharing on case pages. The file name with a space is URL-encoded in output. |
| `about/`                    | `portrait.jpg` (4000×4302, **unused**), `sanfrancisco.jpeg`, `kickball.jpeg`, `softball.png`, `dodgeball.png`    | Portrait becomes the About hero. Sports photos are resized (max 1200w) and served as AVIF/WebP, cutting ~2.8 MB to ≈ 250 KB.                                                                                                                                                           |

### 8.2 Missing (I'll create these)

- `TR` monogram SVG, favicon set (`favicon.svg`, `favicon.ico` 32, `apple-touch-icon.png` 180, `icon-192/512.png`), `site.webmanifest`.
- `og-image.png` 1200×630 (monogram, name, H1 and one phone), plus one per case study. Rendered from an SVG template with sharp and committed.
- Inter variable WOFF2 (official rsms/inter release, OFL; license file included).
- ~10 inline SVG icons drawn for this site (no Font Awesome, nothing from RentSpree).

### 8.3 What you need to supply

| Item                                                                                                                    | For                           | Priority |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------- | -------- |
| **Before screens**: the legacy CMA flow (desktop or old mobile) and the old property detail view                        | Before/after in key decisions | High     |
| **Research artifacts**: anonymized quotes, an affinity map, a journey map, a usability-findings summary (AI CMA and PI) | Users & research section      | High     |
| A Design Systems proof point (screens or description)                                                                   | Skills tab                    | Medium   |

Anything not supplied ships as a neutral gray placeholder with a visible **"TODO: replace"** label and an HTML comment `<!-- TODO: replace -->`. Nothing ships silently fake.

---

## 9. File and URL map

### 9.1 Proposed structure

```
/
├── netlify.toml                 NEW   build, headers, redirects
├── .nvmrc                       NEW   26
├── package.json                 REWRITTEN  scripts + deps (see 9.3)
├── package-lock.json            REWRITTEN
├── .prettierrc                  KEPT (unchanged)
├── .prettierignore              NEW   dist/, research/*.jpg
├── .gitignore                   UPDATED  + dist/, .cache/
├── README.md                    REWRITTEN
├── PLAN.md                      NEW
├── research/                    NEW   (audits + screenshots; NOT published, see Risks)
├── src/
│   ├── data/
│   │   ├── site.json            ← EDIT HERE: name, title, email, mailto subject, LinkedIn, résumé URL, nav, promo strip, stats, principles, skills tabs, FAQ
│   │   └── case-studies.json    ← EDIT HERE: per study: slug, order, kicker, title, summary, role, team, timeline, platform, tags, metrics[{value,label}], card + hero images, next/prev
│   ├── layouts/base.njk         <head>, SEO/OG, skip link, header, footer, scripts
│   ├── partials/                header.njk, footer.njk, contact-band.njk, analytics.njk
│   ├── components/              macros (button, chip, statRow, tabs, accordion, figure, …)
│   ├── pages/                   index.njk, about.njk, aicma.njk, propertyinsights.njk, 404.njk
│   ├── styles/
│   │   ├── input.css            @import "tailwindcss"; @theme {…}; @source …
│   │   └── tokens.css           CSS custom properties (both accent options, one active)
│   ├── js/main.js               menu, tabs, accordion, reveal, year
│   ├── js/analytics.js          GA (moved out of inline <script> for CSP)
│   ├── fonts/InterVariable.woff2 (+ OFL.txt)
│   └── static/                  favicon set, og images, robots.txt, site.webmanifest
├── scripts/
│   ├── build.mjs                Nunjucks render → dist/*.html, sitemap.xml, fingerprinting
│   ├── images.mjs               sharp: trim → AVIF/WebP/PNG srcsets → dist/img/…, manifest JSON
│   ├── og.mjs                   SVG → og-image PNGs (run manually, output committed)
│   └── dev.mjs                  watch src → rebuild; tailwind --watch; tiny static server (no deps)
├── ai_cma_images/ property_insights_images/ thumbnail_images/ about/   KEPT as image sources (same names)
├── css/style.css                REMOVED (rules move to input.css; nothing external links it)
├── js/main.js                   MOVED → src/js/main.js (output URL becomes /js/main.[hash].js)
├── index.html about.html aicma.html propertyinsights.html   REMOVED from root → generated in dist/ from src/pages
└── dist/                        BUILD OUTPUT (git-ignored) = Netlify publish dir
```

### 9.2 URL map

| URL                                                                                           | Today                 | After                                                              | Redirect needed                                                                         |
| --------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `/`                                                                                           | index.html            | dist/index.html                                                    | none                                                                                    |
| `/about`                                                                                      | about.html            | dist/about.html                                                    | none                                                                                    |
| `/aicma`                                                                                      | aicma.html            | dist/aicma.html                                                    | none (same file name, so the pretty URL keeps working)                                  |
| `/propertyinsights`                                                                           | propertyinsights.html | dist/propertyinsights.html                                         | none                                                                                    |
| `/about.html`, `/aicma.html`, `/propertyinsights.html`                                        | 200                   | still 200 (file exists) + `<link rel=canonical>` to the pretty URL | optional 301 `.html` → pretty (Netlify does this when Pretty URLs is on). Not required. |
| `/index.html`                                                                                 | 200                   | 301 → `/`                                                          | `[[redirects]]`                                                                         |
| `/resume`                                                                                     | 404                   | **302 → résumé on Google Drive**                                   | `[[redirects]]`. One place to update the résumé later.                                  |
| `/ai_cma_images/*.png`, `/property_insights_images/*`, `/thumbnail_images/*`, `/about/*.jpeg` | served                | **still served at the same paths** (originals copied to dist/)     | none                                                                                    |
| `/css/style.css`, `/js/main.js`                                                               | served                | removed / renamed with a hash                                      | none (internal only, never linked externally)                                           |
| `/404`                                                                                        | Netlify default       | dist/404.html (branded)                                            | automatic                                                                               |
| `/sitemap.xml`, `/robots.txt`, `/favicon.ico`                                                 | 404                   | new                                                                | none                                                                                    |

### 9.3 npm scripts and dependencies

```jsonc
"scripts": {
  "dev":        "node scripts/dev.mjs",                      // watch + serve dist on http://localhost:8080
  "build":      "npm run images && npm run build:html && npm run build:css",
  "build:html": "node scripts/build.mjs",
  "build:css":  "tailwindcss -i src/styles/input.css -o dist/css/site.css --minify",
  "images":     "node scripts/images.mjs",                   // cached in .cache/images, skips unchanged files
  "og":         "node scripts/og.mjs",
  "preview":    "node scripts/dev.mjs --no-watch",
  "format":     "prettier --write .",
  "format:check": "prettier --check ."
},
"devDependencies": {
  "tailwindcss": "^4", "@tailwindcss/cli": "^4",   // same major as today (v4)
  "nunjucks": "^3",                                // templating, build-time only
  "sharp": "^0.34",                                // image pipeline
  "prettier": "^3.6.2", "prettier-plugin-tailwindcss": "^0.6.14"  // existing
},
"engines": { "node": ">=26" }
```

**Shared markup decision: Nunjucks via a ~60-line `scripts/build.mjs`.** I picked this over a hand-rolled include script because the homepage needs **loops** (case-study cards, stats, FAQ), **conditionals** (active nav, "coming soon" card) and **macros** (components). A custom include script would end up reimplementing a template language. Nunjucks is one build-time dependency, ships zero runtime JS, keeps the output plain static HTML, and is the same syntax Eleventy uses if you ever want to graduate (see Risks). Fingerprinting: the build hashes `site.css` and `main.js` (`site.3f9a1c.css`) and rewrites references, so those can be cached immutably.

**Where to edit content:** card copy, metrics, roles and timelines live in **`src/data/case-studies.json`**. Contact links, the résumé URL, stats, FAQ and promo text live in **`src/data/site.json`**. Long-form case-study prose lives in **`src/pages/<slug>.njk`**. README will say exactly this.

### 9.4 Netlify config (draft)

```toml
[build]
  command = "npm run build"
  publish = "dist"
[build.environment]
  NODE_VERSION = "26"

[[redirects]]
  from = "/index.html"
  to = "/"
  status = 301
[[redirects]]
  from = "/resume"
  to = "https://drive.google.com/file/d/1sPmy5j2h36beEFSe7-n2jrq-X_ighn_J/view?usp=sharing"
  status = 302

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    X-Frame-Options = "DENY"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"
    Content-Security-Policy = "default-src 'self'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; img-src 'self' data: https://*.google-analytics.com https://www.googletagmanager.com; style-src 'self'; font-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests"
    Cache-Control = "public, max-age=0, must-revalidate"   # HTML default
[[headers]]
  for = "/css/*"      # fingerprinted
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
[[headers]]
  for = "/js/*"       # fingerprinted
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
[[headers]]
  for = "/fonts/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
[[headers]]
  for = "/img/*"      # generated, content-hashed names
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
[[headers]]
  for = "/ai_cma_images/*"   # original names (not hashed) → 1 week + SWR; same for the other 3 folders
  [headers.values]
    Cache-Control = "public, max-age=604800, stale-while-revalidate=86400"
```

> ## ⚠️ THE PUBLISH DIRECTORY CHANGES FROM THE REPO ROOT TO `dist/`, AND NETLIFY WILL RUN `npm run build`.
>
> `netlify.toml` overrides the UI's build command and publish directory, so this should "just work". **Before merging, open Netlify → Site configuration → Build & deploy and check that (1) "Base directory" is empty, (2) no conflicting "Publish directory" is locked in the UI, and (3) Deploy Previews are enabled for pull requests.** If the UI has a base directory set, `netlify.toml` must sit inside it.

**Phase 1 change: redirects are generated, not hand-written.** `scripts/build.mjs` writes `dist/_redirects` from `src/data/site.json` (`/index.html` → `/` 301, `/resume` → Drive 302) instead of `[[redirects]]` in `netlify.toml`, so the résumé URL is edited in one place. Netlify reads `_redirects` and `netlify.toml` together. Also, `Cache-Control` is set only on asset paths: Netlify already serves HTML with `max-age=0, must-revalidate`, and setting it on `/*` as well would merge the two values.

**Contact:** mailto link only (decided). No Netlify Forms, so the CSP uses `form-action 'none'`.

---

## 10. Build plan

Each phase is one commit on `redesign/rentspree-style`, Prettier runs on every touched file, and production changes only when you merge.

| #   | Phase                             | Work                                                                                                                                                                                                  | Acceptance criteria                                                                                                                                                                                                                                                                         | Commit                                                                                |
| --- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 0   | **Plan** (this commit)            | `research/`, `PLAN.md`                                                                                                                                                                                | You reply "approved"                                                                                                                                                                                                                                                                        | `docs: add redesign research and PLAN.md`                                             |
| 1   | **Pipeline + tokens**             | `netlify.toml`, `.nvmrc`, `package.json` scripts/deps, `scripts/build.mjs` + `dev.mjs`, `src/styles/input.css` with `@theme` tokens (chosen accent), `tokens.css`, Inter WOFF2, `.gitignore`          | `npm run build` produces `dist/` with the 4 current pages ported 1:1 into Nunjucks (no visual redesign yet, CDN script removed). `grep -r "cdn.jsdelivr\|cdnjs" dist` is empty. CSS < 30 KB minified. No hex or arbitrary values in templates (`grep '\-\[#\|\[[0-9]*px\]'` is empty).      | `build: add Tailwind v4 CLI pipeline, Nunjucks build, netlify.toml and design tokens` |
| 2   | **Shell + primitives**            | base layout, `<head>` SEO block, skip link, header, mobile menu, footer, contact band, button, chip, icon set, monogram, `main.js` (menu)                                                             | One header/footer source for all pages. Mobile menu: `aria-expanded`/`aria-controls`, focus trap, Esc, focus return, `inert` when closed. Works and is navigable with JS off. Axe: 0 violations on the shell.                                                                               | `feat: shared layout, header, footer and UI primitives`                               |
| 3   | **Homepage**                      | promo, hero + collage, stat row, 01–03 features, tabs (APG), audience split, principles, FAQ (APG), CTA band, reveals                                                                                 | All copy from `site.json` / `case-studies.json`. Tabs: arrows/Home/End, roving tabindex. Accordion: Enter/Space, `aria-expanded`. Reveals off under reduced motion and content visible with JS off. Matches the wireframe at 375/768/1024/1440.                                             | `feat: rebuild homepage in new design system`                                         |
| 4   | **Case-study template**           | template layout + macros (caseMeta, statRow, process steps, beforeAfter, decision card, nextCase, on-this-page)                                                                                       | Renders from one data entry plus a prose block. One H1. Headings in order. Placeholders labeled "TODO: replace".                                                                                                                                                                            | `feat: add case study page template`                                                  |
| 5   | **Case studies**                  | `aicma.njk`, `propertyinsights.njk` rebuilt with real content and images                                                                                                                              | `/aicma`, `/propertyinsights` render. Kiosk card says "Case study coming soon" with no link. All metrics match `case-studies.json`. Typos fixed. Every image has descriptive alt text. Correct RPR name everywhere (`grep -ri "resource property\|Realtor's" dist` is empty).               | `feat: rebuild AI CMA and Property Insights case studies`                             |
| 6   | **About + 404**                   | `about.njk` (portrait, timeline, outside of work), `404.njk` (monogram, links to work)                                                                                                                | One H1 on About. Netlify serves the branded 404 for unknown paths (`netlify dev` / Deploy Preview).                                                                                                                                                                                         | `feat: rebuild About page and add branded 404`                                        |
| 7   | **Images, SEO, a11y and perf QA** | `images.mjs` (trim, AVIF/WebP, srcset, width/height, lazy except hero), favicon set, OG images, sitemap.xml, robots.txt, canonical/OG/Twitter tags, analytics moved to `analytics.js`, README rewrite | Lighthouse (local, mobile + desktop) ≥ 95 on all 4 categories for every page. CLS 0. First-party JS < 15 KB. Hero LCP image preloaded. Total About page weight < 600 KB. Axe 0 violations. Contrast checked for every token pair. Screenshots at 375/768/1024/1440 saved to `research/qa/`. | `perf: image pipeline, SEO files and accessibility QA`                                |
| 8   | **Ship to preview**               | `npm run build` locally, serve `dist/`, final check of all pages at 4 widths, push branch, open PR into `master`                                                                                      | PR open with a summary + screenshots. **Netlify Deploy Preview green.** Lighthouse ≥ 95 on the preview URL (mobile + desktop). `/aicma`, `/about`, `/propertyinsights` return 200 on the preview. Not merged.                                                                               | (no new code; PR)                                                                     |

---

## 11. Decisions log and remaining items

Decided 2026‑12‑01:

| #   | Question         | Decision                                                                              | Effect on the plan                                                                                                                                                                                                                                             |
| --- | ---------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | RPR's name       | **Official form**: "Realtors Property Resource® (RPR)" on first mention, "RPR" after | Fixed everywhere. Build check: `grep -ri "resource property\|Realtor's" dist` returns nothing.                                                                                                                                                                 |
| 2   | Accent           | **B · Ember #C23F12**                                                                 | Small accent text on the hero gradient and on tints uses `accent-strong` #83290A; gradient at 10%.                                                                                                                                                             |
| 3   | Unverified facts | **Verified**                                                                          | Brief and site facts used as written (Senior title, metrics, screenshots, timelines). Values that appear nowhere in the source (NortonLifeLock dates, tool list, design-systems proof) are **left out or shown as labeled TODO placeholders**, never invented. |
| 4   | Availability     | **Leave as is**                                                                       | Promo strip uses the "New: AI CMA" variant. Mailto subject and body unchanged. FAQ and contact band reuse today's "contract and freelance… let's chat" wording.                                                                                                |
| 5   | POS kiosk        | **Keep "Coming soon"**                                                                | No `/pos-kiosk` page. The homepage 03 card shows the summary and the "Case study coming soon" label, with no link.                                                                                                                                             |
| 6   | Résumé           | **Self-hosted PDF** (updated 2026‑12‑01; it was "keep Google Drive")                  | `src/static/assets/Tomas-Ramirez-Resume.pdf` → served at `/assets/Tomas-Ramirez-Resume.pdf`, and `/resume` → 302 to it. The Drive links are no longer used.                                                                                                    |
| 7   | Contact          | **Email link only**                                                                   | No Netlify Forms. CSP `form-action 'none'`. **Google Analytics:** not specified, so **both IDs stay** (moved to `js/analytics.js`).                                                                                                                            |
| 8   | Tooling          | **Install Node LTS and gh**                                                           | Done: Node **26.14.0** (current LTS) + npm 11.21.3, gh **2.106.0**, checksums verified, installed in `~/.local`. **gh still needs a login** (`gh auth login`) before Phase 8.                                                                                  |

Remaining items (none block Phase 1):

- `TODO: tool list` for the FAQ and `TODO: design-systems proof point` for the skills tab. They ship as labeled placeholders in `src/data/site.json` until you fill them.
- AI Property Insights timeline: the site says "January 2025 – March 2025 (6 months)". The plan keeps the dates and drops the "(6 months)" label, since Jan–Mar is 3 months. Tell me if the dates should change instead.
- `research/rentspree/*.jpg` (third-party screenshots in a public repo): I still recommend deleting them before merge.

---

## 12. Risks and assumptions

**Deploy**

- **Publish directory changes from root to `dist/`** (see the box in §9.4). If the Netlify UI has a _base directory_ or a pinned publish path, the first build could publish the wrong folder. Mitigation: check the UI before merging, and verify on the Deploy Preview, which uses the same config as production.
- **First build on Netlify** installs sharp (prebuilt linux-x64 binaries, ~30 s) and processes ~35 images (cached in `.cache/`). Expect a 1–2 minute build instead of today's instant deploy.
- **Deploy Previews must be enabled** for PRs on this site. If they're off, the PR won't get a preview URL. Check under Site configuration → Build & deploy → Deploy Previews.
- **Node pin:** `NODE_VERSION=26` + `.nvmrc` (matches the local install, Node 26.14.0 LTS). If Netlify's build image can't install 26, fall back to 24 LTS.

**URLs**

- No public path is renamed: the 4 page URLs, the image folders and their file names stay the same, and `.html` variants still resolve with a canonical tag. `css/style.css` and `js/main.js` disappear, but they're internal only. The résumé link changes from a Drive URL to `/resume` inside the site. External links to the old Drive URL keep working because the Drive file isn't touched.

**Tailwind**

- No major-version change: the repo is already v4 (via CDN). Moving to the v4 **CLI** gives the same utilities and preflight, compiled at build time. Risk: classes generated dynamically in JS won't be detected, so I'll use full class names or `@source inline()`. The upgrade only _removes_ the runtime compiler.

**Content and IP**

- **RentSpree:** only layout patterns, a measured spacing and type rhythm, and interaction conventions are reused. No logo, wordmark, name, illustration, photography, copy, icon or asset file. Different hue, radius, type tracking, monogram and section order.
- **`research/rentspree/` screenshots in a public repo:** they're research-only and won't be published to the site (`dist/` only), but they are third-party screenshots on public GitHub. **Recommendation:** delete `research/rentspree/*.jpg` (keep the .md findings) in the PR before merging, or move them to a private location. Your call.
- **RPR screenshots and metrics** are already public on the current site and are verified as cleared (decision 3).
- **Employer names** appear as plain text, not logos, to avoid trademark and permission issues.

**Quality targets**

- **Lighthouse ≥ 95 with Google Analytics:** GA (~90 KB) can cost a few performance points on mobile and may trigger a "third-party cookies" Best Practices flag. Mitigation: load it `defer` after first interaction or `requestIdleCallback`. If it still drops below 95, I'll report it rather than hide it.
- **Pretty URLs:** I assume Netlify keeps serving `/aicma` from `aicma.html` (standard behavior). Templates will link to `/aicma` directly, so nothing depends on Netlify's link-rewriting post-processing.

**Approach**

- **Would a different stack be better?** Eleventy (11ty) is the natural "next step" for a static site with partials and data files: same Nunjucks syntax, built-in watch and serve, and an image plugin. It's arguably cleaner than my custom `build.mjs` plus `dev.mjs` (~150 lines total). I'm planning the plain static + Nunjucks script as you asked. If you'd prefer 11ty, the templates move over with almost no changes.
- **Local verification:** the build and QA in phases 1–8 use Node 26.14.0 + npm, installed in `~/.local/opt` with symlinks in `~/.local/bin` (no sudo, shell config untouched). Research used a throwaway Python + Playwright environment outside the repo.
