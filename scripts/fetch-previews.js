/**
 * Fetch web screenshots for projects with useWebPreview: true.
 * Runs once at build time, saves PNGs to public/images/projects/.
 * Skips a project if its output file already exists (avoids re-fetching on every deploy).
 */

import { writeFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(__dirname, "../public/images/projects");

// Projects to screenshot — keep in sync with src/data/projects.js
const PREVIEWS = [
  { id: "bindala-bantuin", url: "https://bantuin.bindala.my.id" },
  { id: "bindala-undercover", url: "https://games.bindala.my.id" },
];

mkdirSync(OUTPUT_DIR, { recursive: true });

for (const { id, url } of PREVIEWS) {
  const outFile = join(OUTPUT_DIR, `${id}-preview.png`);

  if (existsSync(outFile)) {
    console.log(`[preview] skip ${id} — file already exists`);
    continue;
  }

  console.log(`[preview] fetching screenshot for ${id} (${url})...`);

  try {
    const apiRes = await fetch(
      `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&meta=false`
    );

    if (!apiRes.ok) {
      console.warn(`[preview] API error ${apiRes.status} for ${id}, skipping`);
      continue;
    }

    const json = await apiRes.json();
    const imgUrl = json?.data?.screenshot?.url;

    if (!imgUrl) {
      console.warn(`[preview] no screenshot URL in response for ${id}, skipping`);
      continue;
    }

    const imgRes = await fetch(imgUrl);
    if (!imgRes.ok) {
      console.warn(`[preview] failed to download image for ${id}, skipping`);
      continue;
    }

    const buffer = Buffer.from(await imgRes.arrayBuffer());
    writeFileSync(outFile, buffer);
    console.log(`[preview] saved ${id}-preview.png (${(buffer.length / 1024).toFixed(1)} kB)`);
  } catch (err) {
    console.warn(`[preview] error for ${id}: ${err.message}, skipping`);
  }
}
