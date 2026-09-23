# ADR 0003: Content Architecture

## Problem
Photographs need structured, queryable metadata (EXIF, location, tags) to support current
gallery pages and future features (map, EXIF filtering, search, collections) — flat files
in `public/images` cannot support any of this.

## Options Considered
1. Filesystem: one folder per photo, `metadata.json` + assets, read via a typed content layer
2. Headless CMS (Sanity, Contentful, etc.)
3. Database (Postgres) from day one

## Decision
Filesystem-based content (`content/photos/<slug>/{metadata.json, story.mdx}`), accessed
exclusively through `src/lib/content.ts`, validated against a Zod schema
(`src/types/photo.ts`).

## Why
Solo photographer, infrequent updates — git-versioned content is simpler and free. The
Zod schema + single content-access module means the storage layer can be swapped later
without touching any page or component — they only ever call `getAllPhotos()`,
`getPhotoBySlug()`, etc.

## Trade-offs
No non-technical editing UI today.

## Future Implications
Search/AI image search can index the same JSON metadata into a search service without
changing the source-of-truth format. An admin dashboard would write to these same JSON
files (or migrate storage to a database while keeping the same TypeScript interface).
`printAvailable` boolean is already reserved on the schema.

## Real issue hit and fixed
The schema initially used `.optional()` on fields like `dateTaken` and camera details.
Placeholder `metadata.json` files commonly write unknown fields as explicit `null` rather
than omitting them — `.optional()` only accepts an *absent* field, not an explicit `null`,
so this caused real validation failures during content entry (`Expected string, received
null`) and, worse, made pages silently render as 404s (since a validation failure returns
`null` from `getPhotoBySlug`, which the page then treats as "not found"). Fixed by
switching to `.nullish()`, which accepts both.
