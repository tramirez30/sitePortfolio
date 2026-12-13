// Image pipeline: source images → responsive AVIF + WebP in .cache/img/.
//
// - Phone renders (transparent PNGs in the phone folders) are trimmed to the
//   device (every render sits on the same 1920×1440 transparent canvas, so each
//   becomes 554×1130), then resized.
// - Photos and covers keep their framing and are resized (never upscaled).
// - Output: .cache/img/<folder>/<name>-<width>.<avif|webp> plus
//   .cache/img/manifest.json, keyed by the original URL ("/about/portrait.jpg"):
//   { width, height, avif: [[url, w]…], webp: [[url, w]…] }
//   build.mjs copies the files to dist/img/ and templates look images up with
//   the `img()` global (components/picture.html).
// - Cached: a source whose content hash and settings are unchanged is skipped,
//   so rebuilds take well under a second. Delete .cache/img to start over.
// - Palette (dithered) PNG photos get a light 0.6px blur before encoding.
//
// Run with `npm run images` (`npm run build` runs it first).

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, ".cache/img");
const manifestFile = path.join(out, "manifest.json");

// Folder → how its images are processed. Widths are capped at the source width.
const SOURCES = {
  ai_cma_images: { phone: [280, 420, 554], photo: [640, 1080, 1600] },
  property_insights_images: {
    phone: [280, 420, 554],
    photo: [640, 1080, 1600],
  },
  thumbnail_images: { phone: [280, 420, 554], photo: [640, 1080, 1600] },
  about: { photo: [400, 800, 1200] },
};
const EXT = /\.(png|jpe?g)$/i;
// Bump to invalidate the cache when the settings below change.
const SETTINGS = "v2:avif55e4:webp78:paletteblur0.6";

const slug = (name) =>
  name
    .replace(EXT, "")
    .replace(/[^A-Za-z0-9_-]+/g, "-")
    .replace(/^-|-$/g, "");

async function readManifest() {
  try {
    return JSON.parse(await fs.readFile(manifestFile, "utf8"));
  } catch {
    return {};
  }
}

async function processImage(dir, file, kinds) {
  const srcPath = path.join(root, dir, file);
  const input = await fs.readFile(srcPath);
  let image = sharp(input).rotate(); // honor EXIF orientation
  const meta = await image.metadata();

  // A phone render has transparent pixels around the device: trim them off.
  const isPhone = Boolean(kinds.phone) && meta.hasAlpha && /\.png$/i.test(file);
  if (isPhone) {
    const { data, info } = await image
      .trim()
      .toBuffer({ resolveWithObject: true });
    image = sharp(data);
    meta.width = info.width;
    meta.height = info.height;
  }
  // Palette PNG photos (softball, dodgeball) are dithered: the noise more than
  // doubles AVIF size, so smooth it slightly first.
  const denoise = !isPhone && (meta.isPalette || meta.paletteBitDepth);
  const widths = [
    ...new Set(
      (isPhone ? kinds.phone : kinds.photo).map((w) => Math.min(w, meta.width)),
    ),
  ];

  const entry = { width: meta.width, height: meta.height, avif: [], webp: [] };
  const name = slug(file);
  await fs.mkdir(path.join(out, dir), { recursive: true });
  for (const w of widths) {
    let resized = image.clone().resize({ width: w, withoutEnlargement: true });
    if (denoise) resized = resized.blur(0.6);
    for (const [fmt, opts] of [
      ["avif", { quality: 55, effort: 4 }],
      ["webp", { quality: 78, effort: 5 }],
    ]) {
      const rel = `${dir}/${name}-${w}.${fmt}`;
      await resized.clone()[fmt](opts).toFile(path.join(out, rel));
      entry[fmt].push([`/img/${rel}`, w]);
    }
  }
  return entry;
}

async function main() {
  const started = Date.now();
  const old = await readManifest();
  const manifest = {};
  let built = 0;
  let skipped = 0;
  for (const [dir, kinds] of Object.entries(SOURCES)) {
    for (const file of (await fs.readdir(path.join(root, dir))).sort()) {
      if (!EXT.test(file)) continue;
      const key = `/${dir}/${file}`;
      const hash = crypto
        .createHash("sha256")
        .update(SETTINGS)
        .update(await fs.readFile(path.join(root, dir, file)))
        .digest("hex")
        .slice(0, 16);
      const prev = old[key];
      const cached =
        prev?.hash === hash &&
        (
          await Promise.all(
            [...prev.avif, ...prev.webp].map(([url]) =>
              fs.access(path.join(out, url.replace(/^\/img\//, ""))).then(
                () => true,
                () => false,
              ),
            ),
          )
        ).every(Boolean);
      if (cached) {
        manifest[key] = prev;
        skipped++;
        continue;
      }
      manifest[key] = { hash, ...(await processImage(dir, file, kinds)) };
      built++;
    }
  }
  await fs.mkdir(out, { recursive: true });
  await fs.writeFile(manifestFile, JSON.stringify(manifest, null, 2));
  console.log(
    `Images: ${built} processed, ${skipped} cached, in ${((Date.now() - started) / 1000).toFixed(1)} s`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
