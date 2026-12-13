// Local dev server, no extra dependencies.
//
//   npm run dev       build, watch src/ and the image folders, rebuild on change, serve dist/
//   npm run preview   build once and serve dist/ (no watching)
//
// It mimics Netlify enough for checking pages: pretty URLs (/about → about.html),
// dist/_redirects, and dist/404.html for unknown paths. Refresh the browser after a rebuild.

import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const watch = !process.argv.includes("--no-watch");
const port = Number(process.env.PORT) || 8080;
const bin = (name) => path.join(root, "node_modules/.bin", name);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".pdf": "application/pdf",
  ".webmanifest": "application/manifest+json",
};

const run = (cmd, args) =>
  spawnSync(cmd, args, { cwd: root, stdio: "inherit" }).status === 0;

// Initial full build (images are cached, so this is quick after the first run)
if (
  !run(process.execPath, ["scripts/images.mjs"]) ||
  !run(bin("tailwindcss"), [
    "-i",
    "src/styles/input.css",
    "-o",
    ".cache/site.css",
    "--minify",
  ]) ||
  !run(process.execPath, ["scripts/build.mjs"])
) {
  process.exit(1);
}

if (watch) {
  // Tailwind rebuilds .cache/site.css on template/CSS changes; we rebuild HTML on any change.
  spawn(
    bin("tailwindcss"),
    ["-i", "src/styles/input.css", "-o", ".cache/site.css", "--watch"],
    {
      cwd: root,
      stdio: ["ignore", "ignore", "inherit"],
    },
  );
  let timer;
  let images = false;
  const rebuild = (withImages) => {
    images ||= withImages;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (images) run(process.execPath, ["scripts/images.mjs"]);
      images = false;
      run(process.execPath, ["scripts/build.mjs"]);
    }, 150);
  };
  fs.watch(path.join(root, "src"), { recursive: true }, () => rebuild(false));
  fs.watch(
    path.join(root, ".cache"),
    (_, f) => f === "site.css" && rebuild(false),
  );
  for (const dir of [
    "ai_cma_images",
    "property_insights_images",
    "thumbnail_images",
    "about",
  ]) {
    fs.watch(path.join(root, dir), { recursive: true }, () => rebuild(true));
  }
}

function readRedirects() {
  try {
    return fs
      .readFileSync(path.join(dist, "_redirects"), "utf8")
      .split("\n")
      .map((l) => l.trim().split(/\s+/))
      .filter((p) => p.length >= 2 && !p[0].startsWith("#"));
  } catch {
    return [];
  }
}

function resolveFile(urlPath) {
  const clean = path
    .normalize(decodeURIComponent(urlPath))
    .replace(/^(\.\.[/\\])+/, "");
  const base = path.join(dist, clean);
  if (!base.startsWith(dist)) return null;
  for (const candidate of [
    base,
    `${base}.html`,
    path.join(base, "index.html"),
  ]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile())
      return candidate;
  }
  return null;
}

http
  .createServer((req, res) => {
    const { pathname } = new URL(req.url, "http://localhost");
    const hit = readRedirects().find(([from]) => from === pathname);
    if (hit) {
      res.writeHead(Number(hit[2] || 301), { Location: hit[1] });
      return res.end();
    }
    const file = resolveFile(pathname);
    const status = file ? 200 : 404;
    const target = file ?? path.join(dist, "404.html");
    if (!fs.existsSync(target)) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("Not found");
    }
    res.writeHead(status, {
      "Content-Type": TYPES[path.extname(target)] ?? "application/octet-stream",
    });
    fs.createReadStream(target).pipe(res);
  })
  .listen(port, () =>
    console.log(
      `Serving dist/ at http://localhost:${port}${watch ? " (watching for changes)" : ""}`,
    ),
  );
