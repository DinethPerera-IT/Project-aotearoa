# Project Aotearoa

A premium, cinematic landscape photography portfolio of New Zealand — self-hosted on my
homelab, publicly exposed via Cloudflare Tunnel. See `docs/adr/` for the reasoning behind
every major architecture decision, and `docs/TECHNICAL_DESIGN_DOCUMENT.md` for the full
original design brief.

Related repo: [homelab-infrastructure](https://github.com/DinethPerera-IT/homelab-infrastructure)
(the Caddy/Docker platform this app is deployed onto).

**Live:** https://projectaotearoa.com

## Stack

Next.js 16 (static export) · TypeScript · Tailwind CSS v4 · Framer Motion + Lenis · Zod ·
Caddy · Docker · Cloudflare Tunnel

## Content architecture

Photos are structured data, not flat files:

```
content/photos/<slug>/
├── metadata.json   # title, location, GPS, camera/EXIF, tags, collections, dates
└── story.mdx       # optional behind-the-shot writeup

public/photos/<slug>/
├── gallery/        # full-resolution AVIF/WebP, used on the photo detail page
└── thumbs/         # downsized AVIF/WebP, used on the homepage collage and grid cards
```

Every field a photo could have — GPS coordinates, camera/lens/aperture/ISO, season,
weather, tags, collections, print availability — is modeled up front in a Zod schema
(`src/types/photo.ts`), even though most of that isn't surfaced in the UI yet. This means
future features (an interactive map, EXIF-based filtering, search, a print store) can be
built directly against existing data rather than requiring a content migration first.

## Design system

Every color, spacing, radius, shadow, breakpoint, and animation timing traces back to a
single token file (`src/styles/tokens.css`) — see `docs/adr/0002` for why. The palette was
derived directly from a reference landscape photograph (frost, moss, mountain, mist).

## Running locally

```bash
cd app
pnpm install
pnpm dev
```

## Deploying

Put the photos in `app/public/photos/` first (see `app/README-content.md`). They aren't in this repo,
because originals can carry GPS. The build stops and lists any that are missing.

```bash
docker compose up -d --build
scripts/check-container.sh
```

The container only hands out files: no Node, no shell, no way out to the internet.
See `docs/adr/0007`.

See `caddy/Caddyfile.aotearoa` for the originally-planned reverse-proxy route, and
`docs/adr/0006` for how the actual production deployment differs from that plan.

## Real problems hit and fixed

Full detail in the relevant ADRs, summarized here:
- **Schema validation silently 404'd real pages** (`docs/adr/0003`) — `.optional()` doesn't
  accept explicit `null` values, which is how unknown EXIF fields get written in practice.
- **`public/` folder missing from the production Docker image** (`docs/adr/0004`) — broke
  static asset loading until the runner stage's `COPY` list was corrected.
- **Slow-connection npm install timeouts and pnpm build-script approval friction** during
  the Docker build (`docs/adr/0004`).
- **Deliberate deviation from the planned Cloudflare Tunnel → Caddy → app routing**
  (`docs/adr/0006`) — the live deployment routes `cloudflared` directly to the app
  container, documented rather than hidden.

## Status

Active. Content organization is ongoing (one location fully
built out with the full image pipeline so far, more in progress).
