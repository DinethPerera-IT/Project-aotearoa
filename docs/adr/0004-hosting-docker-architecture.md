# ADR 0004: Hosting & Docker Architecture

> Update: ADR 0007 replaces the Node runtime image with plain files.

## Problem
Site must run reliably in the existing homelab, alongside other services, without becoming
a new risk to those services or the network.

## Decision
Multi-stage Docker build → minimal Alpine runtime image, non-root user, isolated
`aotearoa_net` bridge network, resource limits (`mem_limit`, `cpus`), `restart:
unless-stopped`, healthcheck hitting `/api/health`.

## Why
Consistent with the rest of the lab's Docker-based services — one operational pattern to
maintain. Network isolation means a compromised or misbehaving container has no direct
path to other services. Resource limits prevent a traffic spike or bug in this app from
starving the OptiPlex's other services.

## Real issues hit and fixed while building the image
- **Slow-connection npm install timeouts**, both on the host and inside `docker build`.
  Fixed with `pnpm config set fetch-timeout 300000` (5 min) plus retries/concurrency
  tuning, applied both in the shell and inside the Dockerfile's deps stage.
- **pnpm build-script approval friction** — newer pnpm blocks native build scripts
  (`sharp`, `unrs-resolver`) from running unless explicitly trusted. The `package.json`
  `"pnpm"` field method is deprecated in newer pnpm; the working fix was an `.npmrc` entry
  using array syntax: `only-built-dependencies[]=sharp`.
- **`public/` folder was missing from the final image** — an early version of the
  `runner` stage copied `.next/standalone` and `content/` but not `public/`, silently
  breaking font/static asset loading. Fixed by adding `COPY --from=builder /app/public
  ./public` before the standalone output copy.

## Trade-offs
Slightly more upfront complexity than a bare systemd process — judged worthwhile for
isolation and consistency benefits.
