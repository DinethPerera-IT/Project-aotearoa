# ADR 0007: Publish plain files, run no app server

Replaces the hosting parts of ADR 0001 and ADR 0004.

## Problem
Every page is known at build time, yet the site ran a full Node.js and React server in public.
That server had to be patched for every Next.js or React security release, and a flaw in it would
let someone run code inside the container.

## Options considered
1. Keep `output: "standalone"`, patched and locked down.
2. Static export, with a small web server handing out the files.
3. Move the site off the homelab.

## Decision
Option 2. Next.js 16 builds the pages into `out/`. The final image is `FROM scratch` with two things
in it: the Caddy program and those files.

## Why
- No Next.js or React code runs on the server, so flaws in their server parts have nothing to hit.
- The image has no shell, Node, package manager or download tool.
- It needs far less memory (limit 128 MB, was 512 MB).

## How the container is locked down
Not root, read-only, every special right dropped, no new rights, limits on memory, CPU and processes,
reachable only from the server itself on 127.0.0.1:3010, and no route out to the internet.
`scripts/check-container.sh` checks all of this against the running container.

## Photos
`next/image` can't resize photos without a server, so `scripts/images.mjs` makes each size during the
build. The copies carry no EXIF, so GPS and camera serials are never published.

## Trade-offs
- A new photo or text change needs a rebuild.
- There is no Docker healthcheck, because the image has nothing to run one with. `/api/health` still
  answers, so an outside monitor should watch it.
- Search, accounts or a chatbot would need a separate small service with its own limits.
