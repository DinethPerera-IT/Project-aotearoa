/**
 * Runs after `next build`.
 * - Removes the original photos from the output, so only the cleaned sizes are published.
 * - Adds a Content-Security-Policy to each page that allows only the inline
 *   scripts that were there at build time, by their hash.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const OUT = "out";
fs.rmSync(path.join(OUT, "photos"), { recursive: true, force: true });

let pages = 0;
for (const file of fs.readdirSync(OUT, { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const full = path.join(OUT, file);
  const html = fs.readFileSync(full, "utf8");
  const hashes = new Set();
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attributes) || !body) continue;
    hashes.add(`'sha256-${crypto.createHash("sha256").update(body).digest("base64")}'`);
  }
  const policy = `script-src 'self' ${[...hashes].join(" ")}`;
  const head = html.match(/<head[^>]*>/);
  if (!head) throw new Error(`No <head> in ${file}`);
  fs.writeFileSync(full, html.replace(head[0], `${head[0]}<meta http-equiv="Content-Security-Policy" content="${policy}"/>`));
  pages += 1;
}
console.log(`Pages: ${pages} locked to their own scripts`);
