# Adding a photograph

1. Create `content/photos/<slug>/`
2. Add real images to `public/photos/<slug>/{gallery,thumbs}/` — see the three-tier image
   pipeline described in the main README (originals kept locally, `gallery/` at full
   resolution for the detail page, `thumbs/` downsized for grid/homepage use).
3. Copy `content/photos/wirinaki/metadata.json` as a template and fill in real values.
   Leave a field `null` if unknown — the schema treats it as optional.
4. Run `pnpm build`. It makes every size the site needs, without EXIF, and stops if a cover is missing.
5. Optionally add `story.mdx` for a behind-the-shot writeup.
