/**
 * Makes every photo in the sizes the site uses, before the build.
 * - Stops the build if a photo named in a metadata.json is missing.
 * - The copies carry no EXIF, so camera serials and GPS never reach the web.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [320, 640, 960, 1280, 1920, 2560];
const CONTENT = "content/photos";
const SOURCE = "public/photos";
const TARGET = "public/_img/photos";

const missing = [];
const wanted = new Set();
for (const entry of fs.readdirSync(CONTENT, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const meta = JSON.parse(fs.readFileSync(path.join(CONTENT, entry.name, "metadata.json"), "utf8"));
  wanted.add(`${meta.slug}/gallery/${meta.cover}`);
  wanted.add(`${meta.slug}/thumbs/${meta.cover}`);
}
for (const file of wanted) if (!fs.existsSync(path.join(SOURCE, file))) missing.push(path.join(SOURCE, file));
if (missing.length) {
  console.error(`Missing photos:\n  ${missing.join("\n  ")}\nSee README-content.md for where photos go.`);
  process.exit(1);
}

let made = 0;
for (const file of wanted) {
  const input = path.join(SOURCE, file);
  const base = path.join(TARGET, file.replace(/\.[a-z]+$/i, ""));
  fs.mkdirSync(path.dirname(base), { recursive: true });
  for (const width of WIDTHS) {
    const output = `${base}-${width}.webp`;
    if (fs.existsSync(output) && fs.statSync(output).mtimeMs > fs.statSync(input).mtimeMs) continue;
    await sharp(input).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toFile(output);
    made += 1;
  }
}
console.log(`Photos: ${wanted.size} checked, ${made} sizes made`);
