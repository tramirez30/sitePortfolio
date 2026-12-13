// Social-sharing images and the favicon set → src/static/ (output is committed).
//
// Run by hand after changing a headline, a hero phone or the accent color:
//   npm run images && npm run og
//
// Each image is a small HTML page (Inter from node_modules, colors from
// tokens.css) screenshotted by headless Chrome at an exact size, so the text
// uses the site's real font. sharp then makes the smaller icon sizes and the
// .ico. Set CHROME=/path/to/chrome if Chrome isn't in the default macOS spot.
//
// Writes:
//   og/og-home.png, og/og-aicma.png, og/og-propertyinsights.png   1200×630
//   favicon.svg, favicon.ico (16 + 32), apple-touch-icon.png (180),
//   icon-192.png, icon-512.png, site.webmanifest

import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "src/static");
const CHROME =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const font = pathToFileURL(
  path.join(
    root,
    "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  ),
).href;

const tokens = await fs.readFile(
  path.join(root, "src/styles/tokens.css"),
  "utf8",
);
const color = (name) =>
  tokens.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, "i"))[1];
const C = {
  accent: color("accent"),
  strong: color("accent-strong"),
  tint: color("accent-tint"),
  ink: color("ink"),
  body: color("body"),
  line: color("line"),
};

const site = JSON.parse(
  await fs.readFile(path.join(root, "src/data/site.json"), "utf8"),
);
const studies = JSON.parse(
  await fs.readFile(path.join(root, "src/data/case-studies.json"), "utf8"),
).items;
const manifest = JSON.parse(
  await fs
    .readFile(path.join(root, ".cache/img/manifest.json"), "utf8")
    .catch(() => {
      throw new Error(
        "Run `npm run images` first: the OG images use the trimmed phones.",
      );
    }),
);
const phoneUrl = (src) =>
  pathToFileURL(path.join(root, ".cache", manifest[src].webp.at(-1)[0])).href;

const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "og-"));
async function shoot(html, width, height) {
  const file = path.join(tmp, "page.html");
  const png = path.join(tmp, "shot.png");
  await fs.writeFile(file, html);
  execFileSync(
    CHROME,
    [
      "--headless",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--allow-file-access-from-files",
      "--virtual-time-budget=3000",
      `--window-size=${width},${height}`,
      `--screenshot=${png}`,
      pathToFileURL(file).href,
    ],
    { stdio: "ignore" },
  );
  return fs.readFile(png);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const base = (
  w,
  h,
  body,
) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url("${font}") format("woff2"); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
html, body { width: ${w}px; height: ${h}px; overflow: hidden; }
body { font-family: Inter, sans-serif; color: ${C.ink}; -webkit-font-smoothing: antialiased; }
.mono { display: inline-flex; align-items: center; justify-content: center; background: ${C.accent};
  color: #fff; font-weight: 700; letter-spacing: -0.025em; }
</style></head><body>${body}</body></html>`;

// ---------- OG images ----------
function ogHtml({ eyebrow, title, phones }) {
  const [a, b] = phones;
  return base(
    1200,
    630,
    `<div style="position:relative;width:1200px;height:630px;background:linear-gradient(180deg, ${C.tint} 0%, #fff 70%);">
  <div style="position:absolute;left:72px;top:64px;display:flex;align-items:center;gap:16px;">
    <span class="mono" style="width:56px;height:56px;border-radius:12px;font-size:24px;">TR</span>
    <span style="font-size:28px;font-weight:600;">${esc(site.name)}</span>
  </div>
  <div style="position:absolute;left:72px;top:196px;width:640px;">
    <p style="font-size:24px;font-weight:600;color:${C.strong};">${esc(eyebrow)}</p>
    <h1 style="margin-top:18px;font-size:58px;line-height:1.08;font-weight:700;letter-spacing:-0.02em;">${esc(title)}</h1>
  </div>
  <p style="position:absolute;left:72px;bottom:56px;font-size:22px;color:${C.body};">tomasramirez.me</p>
  <img src="${phoneUrl(a)}" style="position:absolute;left:770px;top:120px;width:220px;filter:drop-shadow(0 20px 30px rgba(28,32,36,.18));">
  <img src="${phoneUrl(b)}" style="position:absolute;left:940px;top:70px;width:250px;filter:drop-shadow(0 20px 30px rgba(28,32,36,.22));">
</div>`,
  );
}

const og = [
  {
    name: "og-home",
    eyebrow: site.home.hero.eyebrow,
    title: site.home.hero.title,
    phones: [site.home.hero.collage[0].src, site.home.hero.collage[1].src],
  },
  ...studies
    .filter((s) => s.page)
    .map((s) => ({
      name: `og-${s.slug}`,
      eyebrow: `Case study · ${s.kicker}`,
      title: s.page.h1,
      phones: [s.page.hero[0].src, s.page.hero[1].src],
    })),
];
await fs.mkdir(path.join(outDir, "og"), { recursive: true });
for (const o of og) {
  const png = await shoot(ogHtml(o), 1200, 630);
  await sharp(png)
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(path.join(outDir, "og", `${o.name}.png`));
}

// ---------- Favicon set ----------
// Rounded monogram (favicon, PWA icons) and a full-bleed one for iOS, which rounds it itself.
const icon512 = await shoot(
  base(
    512,
    512,
    `<span class="mono" style="width:512px;height:512px;border-radius:112px;font-size:232px;">TR</span>`,
  ),
  512,
  512,
);
const transparentCorners = await sharp(icon512)
  .composite([
    {
      input: Buffer.from(
        `<svg width="512" height="512"><rect width="512" height="512" rx="112" fill="#fff"/></svg>`,
      ),
      blend: "dest-in",
    },
  ])
  .png()
  .toBuffer();
const appleSrc = await shoot(
  base(
    180,
    180,
    `<span class="mono" style="width:180px;height:180px;font-size:80px;">TR</span>`,
  ),
  180,
  180,
);
await sharp(transparentCorners).png().toFile(path.join(outDir, "icon-512.png"));
await sharp(transparentCorners)
  .resize(192)
  .png()
  .toFile(path.join(outDir, "icon-192.png"));
await sharp(appleSrc).png().toFile(path.join(outDir, "apple-touch-icon.png"));

// favicon.ico: PNG-compressed entries (supported by every browser that reads .ico).
const icoSizes = [16, 32];
const pngs = await Promise.all(
  icoSizes.map((s) => sharp(transparentCorners).resize(s).png().toBuffer()),
);
const header = Buffer.alloc(6 + 16 * pngs.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
let offset = header.length;
pngs.forEach((buf, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(icoSizes[i], e);
  header.writeUInt8(icoSizes[i], e + 1);
  header.writeUInt16LE(1, e + 4); // color planes
  header.writeUInt16LE(32, e + 6); // bits per pixel
  header.writeUInt32LE(buf.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += buf.length;
});
await fs.writeFile(
  path.join(outDir, "favicon.ico"),
  Buffer.concat([header, ...pngs]),
);

// favicon.svg: browsers render SVG favicons without web fonts, so the
// letters are a system bold sans; at 16–32px it reads the same as Inter.
await fs.writeFile(
  path.join(outDir, "favicon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${C.accent}"/><text x="16" y="21.5" text-anchor="middle" font-family="Inter, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="-0.4" fill="#fff">TR</text></svg>\n`,
);

await fs.writeFile(
  path.join(outDir, "site.webmanifest"),
  JSON.stringify(
    {
      name: `${site.name}, Product Designer`,
      short_name: site.name,
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      start_url: "/",
      display: "browser",
      theme_color: "#ffffff",
      background_color: "#ffffff",
    },
    null,
    2,
  ) + "\n",
);

await fs.rm(tmp, { recursive: true, force: true });
console.log(`Wrote ${og.length} OG images and the favicon set to src/static/`);
