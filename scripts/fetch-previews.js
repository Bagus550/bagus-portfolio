/**
 * Fetch web screenshots for projects with useWebPreview: true.
 * Runs once at build time, saves PNGs to public/images/projects/.
 * Falls back gracefully — if the API is rate-limited, the SVG placeholder
 * in projects.js stays in place until the next successful fetch.
 */

import { writeFileSync, existsSync, mkdirSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(__dirname, "../public/images/projects");
const PROJECTS_DATA = join(__dirname, "../src/data/projects.js");

// Projects to screenshot — keep in sync with src/data/projects.js
const PREVIEWS = [
  { id: "bindala-bantuin", url: "https://bantuin.bindala.my.id" },
  { id: "bindala-undercover", url: "https://games.bindala.my.id" },
];

mkdirSync(OUTPUT_DIR, { recursive: true });

for (const { id, url } of PREVIEWS) {
  const outFile = join(OUTPUT_DIR, `${id}-preview.png`);

  if (existsSync(outFile)) {
    console.log(`[preview] skip ${id} — PNG already exists`);
    // Make sure projects.js points to the PNG, not the SVG placeholder
    swapImagePath(id, "svg", "png");
    continue;
  }

  console.log(`[preview] fetching screenshot for ${id} (${url})...`);

  try {
    const apiRes = await fetch(
      `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&meta=false&viewport.width=1280&viewport.height=800`
    );

    if (!apiRes.ok) {
      console.warn(`[preview] API error ${apiRes.status} for ${id} — keeping SVG placeholder`);
      continue;
    }

    const json = await apiRes.json();
    const imgUrl = json?.data?.screenshot?.url;

    if (!imgUrl) {
      console.warn(`[preview] no screenshot URL for ${id} — keeping SVG placeholder`);
      continue;
    }

    const imgRes = await fetch(imgUrl);
    if (!imgRes.ok) {
      console.warn(`[preview] failed to download image for ${id} — keeping SVG placeholder`);
      continue;
    }

    const buffer = Buffer.from(await imgRes.arrayBuffer());
    writeFileSync(outFile, buffer);
    console.log(`[preview] saved ${id}-preview.png (${(buffer.length / 1024).toFixed(1)} kB)`);

    // Update projects.js to point at the real PNG
    swapImagePath(id, "svg", "png");
  } catch (err) {
    console.warn(`[preview] error for ${id}: ${err.message} — keeping SVG placeholder`);
  }
}

function swapImagePath(id, fromExt, toExt) {
  const from = `${id}-preview.${fromExt}`;
  const to = `${id}-preview.${toExt}`;
  let src = readFileSync(PROJECTS_DATA, "utf8");
  if (src.includes(from)) {
    src = src.replace(new RegExp(from, "g"), to);
    writeFileSync(PROJECTS_DATA, src);
    console.log(`[preview] updated projects.js: ${from} → ${to}`);
  }
}
