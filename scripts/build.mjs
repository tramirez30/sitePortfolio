// Static site build: Nunjucks templates in src/pages → plain HTML in dist/.
//
// 1. Clean dist/.
// 2. Copy public files: image folders (same paths as before), the responsive
//    images from .cache/img (scripts/images.mjs) into dist/img/, src/static/.
// 3. Copy CSS (compiled by `npm run build:css` into .cache/), JS and the font
//    under content-hashed names so they can be cached immutably.
// 4. Render every src/pages/*.html with the shared data in src/data/*.json
//    (plus `assets`, `page` and the build `year`). Pages whose name starts
//    with "_" are drafts/fixtures (e.g. _case-study-example.html): they're
//    only built with DRAFTS=1 (`DRAFTS=1 npm run dev`), never for Netlify.
// 5. Write dist/sitemap.xml and dist/_redirects from site.json (résumé link etc.).
//
// Run with `npm run build` (CSS first, then this script).

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import nunjucks from "nunjucks";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "src");
const out = path.join(root, "dist");
const cache = path.join(root, ".cache");

// Public image folders keep their original URLs (/ai_cma_images/…, etc.).
const IMAGE_DIRS = [
  "ai_cma_images",
  "property_insights_images",
  "thumbnail_images",
  "about",
];
const FONT = path.join(
  root,
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
);

const exists = (p) =>
  fs.access(p).then(
    () => true,
    () => false,
  );

/** Copy a file into dist/<dir>/ as <base>.<hash><ext>; return its URL. */
async function fingerprint(file, dir, base, ext, buf) {
  const data = buf ?? (await fs.readFile(file));
  const hash = crypto
    .createHash("sha256")
    .update(data)
    .digest("hex")
    .slice(0, 10);
  const name = `${base}.${hash}${ext}`;
  await fs.mkdir(path.join(out, dir), { recursive: true });
  await fs.writeFile(path.join(out, dir, name), data);
  return { url: `/${dir}/${name}`, name };
}

async function loadData() {
  const data = {};
  for (const f of await fs.readdir(path.join(src, "data"))) {
    if (!f.endsWith(".json")) continue;
    const key = path
      .basename(f, ".json")
      .replace(/-(\w)/g, (_, c) => c.toUpperCase());
    data[key] = JSON.parse(
      await fs.readFile(path.join(src, "data", f), "utf8"),
    );
  }
  return data;
}

async function build() {
  const started = Date.now();
  const cssFile = path.join(cache, "site.css");
  if (!(await exists(cssFile))) {
    throw new Error(
      "Missing .cache/site.css. Run `npm run build:css` first (or `npm run build`).",
    );
  }

  await fs.rm(out, { recursive: true, force: true });
  await fs.mkdir(out, { recursive: true });

  // 2. Public files
  for (const dir of IMAGE_DIRS) {
    await fs.cp(path.join(root, dir), path.join(out, dir), { recursive: true });
  }
  // Responsive images from scripts/images.mjs (npm run images).
  const imgCache = path.join(cache, "img");
  const images = (await exists(path.join(imgCache, "manifest.json")))
    ? JSON.parse(
        await fs.readFile(path.join(imgCache, "manifest.json"), "utf8"),
      )
    : {};
  if (!Object.keys(images).length) {
    console.warn(
      "No image manifest: run `npm run images` for responsive images.",
    );
  }
  await fs
    .cp(imgCache, path.join(out, "img"), {
      recursive: true,
      filter: (f) => !f.endsWith("manifest.json"),
    })
    .catch(() => {});
  if (await exists(path.join(src, "static"))) {
    await fs.cp(path.join(src, "static"), out, { recursive: true });
  }

  // 3. Fingerprinted assets. The font goes first because the CSS references it.
  const font = await fingerprint(
    FONT,
    "fonts",
    "inter-latin-wght-normal",
    ".woff2",
  );
  const css = (await fs.readFile(cssFile, "utf8")).replaceAll(
    "/fonts/inter-latin-wght-normal.woff2",
    font.url,
  );
  const assets = {
    font: font.url,
    css: (await fingerprint(null, "css", "site", ".css", Buffer.from(css))).url,
    main: (await fingerprint(path.join(src, "js/main.js"), "js", "main", ".js"))
      .url,
    analytics: (
      await fingerprint(
        path.join(src, "js/analytics.js"),
        "js",
        "analytics",
        ".js",
      )
    ).url,
    // Linked only from <noscript>: shows the mobile menu links when JS is off.
    nojs: (
      await fingerprint(
        path.join(src, "styles/nojs.css"),
        "css",
        "nojs",
        ".css",
      )
    ).url,
  };

  // 4. Pages
  const data = await loadData();
  const env = new nunjucks.Environment(
    new nunjucks.FileSystemLoader(src, { noCache: true }),
    {
      autoescape: true,
      throwOnUndefined: false,
      trimBlocks: true,
      lstripBlocks: true,
    },
  );
  // img("/about/portrait.jpg") → { width, height, avif, webp } (components/picture.html).
  env.addGlobal("img", (src) => images[src]);
  // Case-study lookups for layouts/case-study.html.
  const withPage = (items) => items.filter((s) => s.href);
  env.addFilter("bySlug", (items, slug) => items.find((s) => s.slug === slug));
  env.addFilter("nextStudy", (items, slug) => {
    const list = withPage(items);
    const i = list.findIndex((s) => s.slug === slug);
    return list.length > 1 ? list[(i + 1) % list.length] : null;
  });

  const drafts = process.env.DRAFTS === "1";
  const pages = (await fs.readdir(path.join(src, "pages"))).filter(
    (f) => f.endsWith(".html") && (drafts || !f.startsWith("_")),
  );
  for (const page of pages) {
    const html = env.render(`pages/${page}`, {
      ...data,
      assets,
      page: path.basename(page, ".html"),
      year: new Date().getFullYear(),
    });
    await fs.writeFile(path.join(out, page), html);
  }

  // Sitemap: every built page except the 404 (and drafts, which never build here).
  const urls = pages
    .map((f) => path.basename(f, ".html"))
    .filter((p) => p !== "404" && !p.startsWith("_"))
    .map((p) => `${data.site.url}${p === "index" ? "/" : `/${p}`}`);
  await fs.writeFile(
    path.join(out, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${u}</loc></url>`)
      .join("\n")}\n</urlset>\n`,
  );

  // 5. Redirects (Netlify _redirects format), generated so the résumé URL lives only in site.json.
  const { site } = data;
  const redirects = [
    ...(site.redirects ?? []),
    { from: site.resume.path, to: site.resume.target, status: 302 },
  ];
  await fs.writeFile(
    path.join(out, "_redirects"),
    redirects.map((r) => `${r.from}  ${r.to}  ${r.status}`).join("\n") + "\n",
  );

  const kb = async (p) =>
    ((await fs.stat(path.join(out, p))).size / 1024).toFixed(1);
  console.log(
    `Built ${pages.length} pages in ${Date.now() - started} ms · css ${await kb(assets.css)} KB · main.js ${await kb(assets.main)} KB · font ${await kb(assets.font)} KB`,
  );
}

build().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
