# tomasramirez.me

Portfolio of Tomas Ramirez, Senior Product Designer. Static HTML built from
[Nunjucks](https://mozilla.github.io/nunjucks/) templates, styled with
[Tailwind CSS v4](https://tailwindcss.com/) at build time, with about 6 KB of
vanilla JS and no framework. Deployed on Netlify.

The redesign plan, decisions and progress log are in [PLAN.md](PLAN.md).

## Run it locally

Requires Node 26 (see `.nvmrc`).

```sh
npm install
npm run dev       # build, watch for changes, serve at http://localhost:8080
npm run build     # production build into dist/
npm run preview   # build once and serve dist/
npm run format    # Prettier (with the Tailwind class-sorting plugin)
```

`DRAFTS=1 npm run dev` also builds draft pages (file names starting with `_`,
such as `src/pages/_case-study-example.html`, which shows every case-study block).

## Editing content

Most edits are JSON, not HTML:

| To change…                                                                        | Edit                                                                                   |
| --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Email, LinkedIn, résumé link, nav, header CTA, footer, analytics IDs              | `src/data/site.json`                                                                   |
| Homepage copy (hero, stats, skills tabs, audience cards, principles, FAQ)         | `src/data/site.json` → `home`                                                          |
| About page (bio, experience, photos) and the 404 page                             | `src/data/site.json` → `about`, `notFound`                                             |
| Case-study cards, and each case study's hero, meta, stats and "On this page" list | `src/data/case-studies.json`                                                           |
| Case-study body sections                                                          | `src/pages/aicma.html`, `src/pages/propertyinsights.html`                              |
| Colors, type scale, spacing, radius, shadows, motion                              | `src/styles/tokens.css`                                                                |
| Résumé PDF                                                                        | replace `src/static/assets/Tomas-Ramirez-Resume.pdf` (keep personal phone numbers out) |

Case-study pages use `src/layouts/case-study.html` and the macros in
`src/components/case-study.html` (sections, process steps, before/after
decisions, findings, affinity map, lists). Anything not supplied yet renders as
a dashed **"TODO: replace"** placeholder.

## Images

Put source images in `ai_cma_images/`, `property_insights_images/`,
`thumbnail_images/` or `about/` and reference them by their original path
(`/about/portrait.jpg`). `scripts/images.mjs` (run by `npm run build`) turns
them into responsive AVIF + WebP in `dist/img/`:

- Phone renders (transparent 1920×1440 PNGs) are trimmed to the device
  (554×1130) and output at 280, 420 and 554px wide.
- Photos are resized to 400/800/1200px (case-study covers to 640/1080/1600px),
  never upscaled.
- Results are cached in `.cache/img/` by content hash, so only new or changed
  images are processed.

Templates use `components/picture.html`, which writes `<picture>` with
`srcset`, `sizes`, intrinsic `width`/`height` and lazy loading (eager plus a
`<link rel="preload">` for each page's hero image). The originals are still
copied to their old URLs so existing links keep working.

**Sharing images and favicons** are generated, then committed:

```sh
npm run images && npm run og   # needs Google Chrome (set CHROME=… if it's not in /Applications)
```

`scripts/og.mjs` renders the 1200×630 OG images (`src/static/og/`) from the
homepage and case-study headlines, plus `favicon.svg`, `favicon.ico`,
`apple-touch-icon.png`, `icon-192/512.png` and `site.webmanifest`. Re-run it
after changing a headline, a hero phone or the accent color.

## How it's built

`npm run build` runs, in order:

| Step   | Script                                                                                                                                                                  | Output            |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Images | `scripts/images.mjs` (sharp)                                                                                                                                            | `.cache/img/`     |
| CSS    | Tailwind CLI compiles `src/styles/input.css` (tokens in `src/styles/tokens.css`)                                                                                        | `.cache/site.css` |
| HTML   | `scripts/build.mjs` renders `src/pages/*.html` with `src/data/*.json`, copies images and `src/static/`, fingerprints CSS/JS/font, writes `sitemap.xml` and `_redirects` | `dist/`           |

## Where things live

```
src/
  pages/        one template per page → /, /about, /aicma, /propertyinsights, 404
  layouts/      base.html (<head>, SEO/OG tags, header, footer), case-study.html
  partials/     header, footer, contact band
  components/   macros: button, chip, picture, phone, collage, stat row, tabs,
                accordion, case-study blocks, icons (Lucide, ISC)
  data/         site.json, case-studies.json
  styles/       tokens.css, input.css, nojs.css (no-JS fallbacks)
  js/           main.js (menu, tabs, accordion, reveals), analytics.js (GA config)
  static/       copied as-is: résumé PDF, favicons, OG images, robots.txt
scripts/        build.mjs, images.mjs, og.mjs, dev.mjs
research/       audits, plan research and QA results (not published)
```

## Quality checks

Phase 7 results are in `research/qa/`: screenshots of every page at 375, 768,
1024 and 1440px, `contrast.md` (every color token pair against WCAG AA) and
`lighthouse.md` (Lighthouse scores, mobile and desktop).

## Deploys

Netlify builds every push using `netlify.toml`: `npm run build`, publishing
**`dist/`**. `master` deploys to production at https://tomasramirez.me, and
pull requests get a Deploy Preview. Security, CSP and cache headers are in
`netlify.toml`. Redirects (for example `/resume`) are generated from
`src/data/site.json`. Unknown URLs get the branded `404.html`.
