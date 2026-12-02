# tomasramirez.me

Portfolio of Tomas Ramirez, Senior Product Designer. Static HTML built from
[Nunjucks](https://mozilla.github.io/nunjucks/) templates and styled with
[Tailwind CSS v4](https://tailwindcss.com/), compiled at build time. A little
vanilla JS, no framework.

> A full README rewrite (structure, content-editing guide, image pipeline) lands
> in the final phase of the redesign. See [PLAN.md](PLAN.md).

## Run it locally

Requires Node 26 (see `.nvmrc`).

```sh
npm install
npm run dev       # build, watch for changes, serve at http://localhost:8080
npm run build     # production build into dist/
npm run preview   # build once and serve dist/
npm run format    # Prettier (with the Tailwind class-sorting plugin)
```

## How it's built

| Step | Command                                                                                                                                                                    | Output            |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| CSS  | `npm run build:css`: Tailwind CLI compiles `src/styles/input.css` (tokens in `src/styles/tokens.css`)                                                                      | `.cache/site.css` |
| HTML | `npm run build:html`: `scripts/build.mjs` renders `src/pages/*.html` with `src/data/*.json`, copies images and static files, fingerprints CSS/JS/font, writes `_redirects` | `dist/`           |

## Where things live

- `src/pages/`: one template per page (`index`, `about`, `aicma`, `propertyinsights`), so URLs stay `/`, `/about`, `/aicma`, `/propertyinsights`.
- `src/layouts/`, `src/partials/`, `src/components/`: shared `<head>`, header, footer and macros (icons from [Lucide](https://lucide.dev), ISC).
- `src/data/site.json`: **edit contact links, résumé URL, nav and analytics IDs here.**
- `src/styles/tokens.css`: design tokens (colors, type scale, spacing, radius, shadow, motion).
- `ai_cma_images/`, `property_insights_images/`, `thumbnail_images/`, `about/`: images, served at the same paths.

## Deploys

Netlify builds every push using `netlify.toml`: `npm run build`, publishing **`dist/`**.
`master` deploys to production at https://tomasramirez.me, and pull requests get a Deploy Preview.
Security and cache headers are in `netlify.toml`. Redirects (for example `/resume`) are generated from `src/data/site.json`.
