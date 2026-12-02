# Repo audit: tomasramirez.me (`tramirez30/sitePortfolio`)

Audited 2026-12-01 on `master` @ `67b0bd0` (working tree clean). I changed no existing file during the audit.

## 1. Git state

- Branch: `master`, tracking `origin/master`. Remote: `https://github.com/tramirez30/sitePortfolio.git` (public).
- `git status`: clean.
- Last 20 commits are all small `Fix:` commits (image sizes, padding, resume link, GA tags). Most recent:
  `67b0bd0 Added Google Tag to track analytics` · `4f47d8b fix: Updated resume and added new link` (2026‑04‑21) · `f1a33e7 Fix: Added SEO google tag…`
- History of note:
  - `ab79482` (2025‑06‑12) installed the Tailwind CLI. `e9a71d8`, `8c7c18f` added an input/watch script.
  - `fd35aad` (2025‑08‑13) **"Refactoring to CDN"** deleted `assets/input.css` and `assets/output.css` (673 lines) and switched to the browser CDN build. The repo has used runtime Tailwind ever since.
  - `5a7876d` added the Font Awesome CDN.

## 2. Tooling

| Item                        | Finding                                                                                                                                                                                                                                             |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`              | Name `portfoliosite`. **No build, dev or format scripts.** Only `"test": "echo Error…"`. devDependencies: `prettier ^3.6.2`, `prettier-plugin-tailwindcss ^0.6.14`. No Tailwind dependency.                                                         |
| `package-lock.json`         | Present (3.5 KB). Locks Prettier only.                                                                                                                                                                                                              |
| `.prettierrc`               | `{ "plugins": ["prettier-plugin-tailwindcss"] }`. Otherwise Prettier defaults (double quotes, 80 cols, trailing commas `all`).                                                                                                                      |
| `.gitignore`                | `node_modules` only (no trailing newline).                                                                                                                                                                                                          |
| Tailwind config             | **None.** No `tailwind.config.*`, no `@theme`, no input CSS.                                                                                                                                                                                        |
| Tailwind version            | **v4**, loaded at runtime from `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4` on every page. That script compiles CSS in the visitor's browser on each page load. Tailwind's docs say it is not for production.                              |
| Other CSS                   | `css/style.css` (17 lines, hamburger-to-X animation). **Only `index.html` and `about.html` link it.** `aicma.html` and `propertyinsights.html` don't, so the hamburger icon never animates to an X there.                                           |
| JS                          | `js/main.js` (63 lines, 1.6 KB): smooth scroll, mobile menu toggle, click-outside, Escape, footer year. Loaded with a plain `<script>` _after_ `</body>`, so no `defer` and the placement is invalid.                                               |
| Icons                       | Font Awesome 7.0.1 full CSS from cdnjs (~100 KB CSS + webfonts) for 6 icons.                                                                                                                                                                        |
| Analytics                   | Two GA4 IDs: `G-ZFYXWQ6TWK` (loader + config) and `G-CYFLK4X33W` (config only, sharing the first loader). `function gtag(){}` is declared twice. The scripts sit between `</head>` and `<body>`, which is invalid placement that browsers tolerate. |
| Local toolchain on this Mac | **Node, npm and `gh` are not installed.** `curl`, `python3` and Google Chrome are present. (For the research I used Playwright in a throwaway Python venv outside the repo.)                                                                        |
| Node version                | Not pinned anywhere (`.nvmrc`, `engines`, `NODE_VERSION`).                                                                                                                                                                                          |

## 3. Netlify: how it builds and deploys today

- **No `netlify.toml`, no `_redirects`, no `_headers`** in the repo.
- With no build script, Netlify must be set to **no build command, publish directory = repo root** in the UI. Everything committed is served publicly (including `README.md`, `package.json` and any future `/research` folder).
- **Pretty URLs are on**: the live HTML has `href="/about"` while the source has `href="about.html"`, so Netlify rewrites links on deploy.
- Live checks (2026‑12‑01, `curl`):

| URL                                           | Status | Note                                                                       |
| --------------------------------------------- | ------ | -------------------------------------------------------------------------- |
| `/`, `/about`, `/aicma`, `/propertyinsights`  | 200    |                                                                            |
| `/aicma.html`, `/about.html`                  | 200    | **Both forms serve 200, with no canonical tag.** That's duplicate content. |
| `/does-not-exist`                             | 404    | Netlify's default 404 page, not branded.                                   |
| `/sitemap.xml`, `/robots.txt`, `/favicon.ico` | 404    | None exist.                                                                |

- Response headers: `cache-control: public,max-age=0,must-revalidate` on HTML **and on images**. Images are never cached long-term. HSTS is present (Netlify default). No CSP, `X-Content-Type-Options`, `Referrer-Policy` or `X-Frame-Options`.

## 4. Pages and shared markup

| File                    | URL                 | `<title>`                         | Meta description | H1 count                              | Loads `css/style.css` | Notes                                                                                                                                                                             |
| ----------------------- | ------------------- | --------------------------------- | ---------------- | ------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`            | `/`                 | Tomas Ramirez \| Product Designer | ✅               | 1                                     | ✅                    | "Home" link has no `href`. Hero says **"Realtor's Resource Property"** (wrong).                                                                                                   |
| `about.html`            | `/about`            | About                             | ❌               | **2** ("About Me", "Outside of Work") | ✅                    | Says **"Realtor's Property Resource"** (also wrong).                                                                                                                              |
| `aicma.html`            | `/aicma`            | A.I CMA                           | ❌               | 1                                     | ❌                    | H1 typo **"Compartive"**. Section labels say "Responsiblity". Uses `<h4>` with no h2/h3.                                                                                          |
| `propertyinsights.html` | `/propertyinsights` | Property Insights                 | ❌               | 1                                     | ❌                    | **Stale résumé link** (`1liuOU8…`). The other 3 pages use the newer `1sPmy5j…` from commit `4f47d8b`. Timeline says "January 2025 – March 2025 (6 months)", which doesn't add up. |

**Shared markup duplicated across all 4 pages** (copy-pasted, already drifting):

- `<head>`: Tailwind CDN, Font Awesome CDN, two GA blocks (~35 lines × 4).
- Header/nav: ~55 lines × 4. The active state is hand-edited per page (underline on the current item).
- Footer: ~25 lines × 4. © year via JS, mailto icon, LinkedIn icon. **Icon links have no accessible name.**
- Mailto URL (with subject and body) appears **7 times**. The résumé URL appears **4 times** and is already out of sync on one page.

## 5. Image inventory

Sizes come from `sips`, file size from `stat`, and usage from grepping the full path in the HTML. **Bold** = over 300 KB.

| Path                                      | Format | Pixels    | KB       | Used by          | Current alt text            |
| ----------------------------------------- | ------ | --------- | -------- | ---------------- | --------------------------- |
| about/dodgeball.png                       | PNG    | 600×1098  | 197      | about            | "dodgeball picture"         |
| **about/kickball.jpeg**                   | JPEG   | 5120×3840 | **1093** | about            | "kickball team picture"     |
| **about/portrait.jpg**                    | JPEG   | 4000×4302 | **679**  | _unused_         | n/a                         |
| **about/sanfrancisco.jpeg**               | JPEG   | 3024×4032 | **698**  | about            | "san francisco picture"     |
| **about/softball.png**                    | PNG    | 1030×1368 | **868**  | about            | "softball team picture"     |
| ai_cma_images/AddKnownComp.png            | PNG    | 1920×1440 | 63       | _unused_         | n/a                         |
| ai_cma_images/AiOptions.png               | PNG    | 1920×1440 | 122      | aicma            | "A.I Options Bottom Sheet"  |
| ai_cma_images/AiStrategyOpinion.png       | PNG    | 1920×1440 | 95       | _unused_         | n/a                         |
| ai_cma_images/AiSummary.png               | PNG    | 1920×1440 | 99       | aicma            | "AI Summary"                |
| ai_cma_images/BuyerPsychology.png         | PNG    | 1920×1440 | 100      | _unused_         | n/a                         |
| ai_cma_images/CompsSummary.png            | PNG    | 1920×1440 | 85       | _unused_         | n/a                         |
| ai_cma_images/EditPropertyFacts.png       | PNG    | 1920×1440 | 61       | _unused_         | n/a                         |
| ai_cma_images/MapLegend.png               | PNG    | 1920×1440 | 72       | _unused_         | n/a                         |
| ai_cma_images/PotentialOutcome.png        | PNG    | 1920×1440 | 95       | _unused_         | n/a                         |
| ai_cma_images/PricingStrategy.png         | PNG    | 1920×1440 | 75       | aicma            | "Pricing Strategy"          |
| ai_cma_images/PropComparison.png          | PNG    | 1920×1440 | 95       | _unused_         | n/a                         |
| ai_cma_images/PropDetails.png             | PNG    | 1920×1440 | 140      | aicma            | "Property Details"          |
| ai_cma_images/ScoreLegend.png             | PNG    | 1920×1440 | 78       | aicma            | "Score Legend"              |
| ai_cma_images/SearchResults.png           | PNG    | 1920×1440 | 85       | aicma            | "Search Results"            |
| ai_cma_images/SearchResultsDetails.png    | PNG    | 1920×1440 | 85       | aicma            | "Score Details"             |
| ai_cma_images/SelectedPricingStrategy.png | PNG    | 1920×1440 | 93       | _unused_         | n/a                         |
| ai_cma_images/SimilarityScoring.png       | PNG    | 1920×1440 | 60       | _unused_         | n/a                         |
| ai_cma_images/SummaryResults.png          | PNG    | 1920×1440 | 76       | aicma            | "Summary Results"           |
| ai_cma_images/hero.jpeg                   | JPEG   | 1920×1440 | 151      | aicma            | "hero image"                |
| property_insights_images/AIOptions.png    | PNG    | 1920×1440 | 145      | _unused_         | n/a                         |
| property_insights_images/Audience.png     | PNG    | 1920×1440 | 58       | propertyinsights | "Audience Options"          |
| property_insights_images/Generating.png   | PNG    | 1920×1440 | 39       | _unused_         | n/a                         |
| property_insights_images/Output.png       | PNG    | 1920×1440 | 96       | propertyinsights | "Property Insight Summary"  |
| property_insights_images/PropDetails.png  | PNG    | 1920×1440 | 157      | propertyinsights | "Property Details"          |
| property_insights_images/PropInsights.png | PNG    | 1920×1440 | 65       | propertyinsights | "Property Insights"         |
| property_insights_images/Tone.png         | PNG    | 1920×1440 | 52       | propertyinsights | "Tone Options"              |
| property_insights_images/hero.jpeg        | JPEG   | 1920×1440 | 170      | propertyinsights | "hero image"                |
| thumbnail_images/01_Property Insights.png | PNG    | 1920×1440 | 206      | index            | "property-insights-project" |
| thumbnail_images/02_AICMA.png             | PNG    | 1920×1440 | 251      | index            | "ai-cma-project"            |
| thumbnail_images/03_POSkiosk.jpg          | JPEG   | 1350×1080 | 35       | index            | "Point of Sale Kiosk"       |

**Totals:** 35 images, ~6.5 MB on disk (about/ 3.5 MB, ai_cma_images/ 1.7 MB, property_insights_images/ 0.8 MB, thumbnail_images/ 0.5 MB). 14 are unused.
**Image weight per page today:** index ≈ 0.49 MB · about ≈ **2.86 MB** · aicma ≈ 0.91 MB · propertyinsights ≈ 0.60 MB. Everything is served at full resolution with no `srcset`, no `width`/`height` (which causes layout shift), no `loading="lazy"`, and no AVIF/WebP.

**Alt text:** every `<img>` has an `alt`, but none of them are useful. They're slug-like ("ai-cma-project") or generic ("hero image"), and none describe what the screen shows.

**What the images are:** every file in `ai_cma_images/` and `property_insights_images/` is a 1920×1440 **white canvas with a pre-rendered iPhone mockup in the middle**. The phone covers only about 28% of the width. That's why screens look tiny on the case-study pages. `sharp().trim()` can crop each one to the device automatically (see PLAN §8). The thumbnails are angled two-phone compositions on a lavender canvas (CMA, PI) or a 3D kiosk render on mint (POS).

## 6. Accessibility and quality debt (code-level)

- Mobile menu: hidden with `-translate-y-full` but still in the tab order, so focus goes to invisible links. No focus trap. `aria-expanded` is set but `aria-controls` is missing.
- No skip link. No `<main>` landmark wrapping the content on index (the `<main>` wraps the header too). about.html has two H1s.
- Contrast failures (computed from the Tailwind v4 oklch values in the live render):
  - `text-slate-400` (#90a1b9) eyebrows and labels such as "CONTEXT" and "My Role" at 12px: **2.63:1** ❌
  - `text-blue-500` (#2b7fff) italic footnotes and the "Realtor's…" hero link at 14px: **3.76:1** ❌
  - about.html employer names in `amber-500` (2.15:1), `orange-500` (2.89:1) and `sky-500` (2.71:1) ❌
- Smooth scroll ignores `prefers-reduced-motion`. The bounce arrow animates forever.
- `target="_blank"` on the LinkedIn links has no `rel="noopener"`. The footer icon links have no text.
- On the case-study pages, figcaptions are absolutely positioned over the images (`-bottom-2`) and overlap at some widths.
- No Open Graph or Twitter tags, canonical, favicon, sitemap or robots.
- `overflow-x-hidden` on `<body>` hides a layout overflow instead of fixing it.

## 7. Technical debt summary

1. Runtime Tailwind compiler (CDN) + Font Awesome CDN + 2× GA means about 4 third-party requests that block or slow rendering on every page.
2. No build, so there's no minification, no image pipeline and no shared partials.
3. Header, footer and contact block are copy-pasted 4× and already drifting (stale résumé link, missing stylesheet on 2 pages).
4. 2.9 MB of photos on /about. Images are not cached.
5. Brand-name error in 2 places, plus typos.
6. No Node pin and no `netlify.toml`, so the deploy configuration lives only in the Netlify UI.
