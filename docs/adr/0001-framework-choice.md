# ADR 0001: Web Framework

> Update: ADR 0007 replaces the `standalone` server with plain files.

## Problem
Need a framework for a media-heavy, SEO-critical, content-driven site that must scale
toward a map, blog, search, collections, and eventually a print store and admin dashboard
— without a rewrite.

## Options Considered
1. Next.js (App Router) 2. Astro 3. Remix 4. Plain Vite + React SPA

## Decision
Next.js 15, App Router, `output: "standalone"` for Docker.

## Why
- Best-in-class image pipeline (`next/image`) — directly matters for a photography site's
  performance and Core Web Vitals/SEO.
- Server Components let most of the site ship near-zero client JS by default, with
  interactivity opted into per-component.
- File-based routing + `generateStaticParams` map cleanly onto the content architecture
  (locations, photos, journal) without extra tooling.
- Astro is lighter for pure static content but weaker once accounts/admin/dynamic search
  enter scope — would likely require a second framework/backend eventually.

## Trade-offs
Larger framework surface than Astro for a currently-static-leaning site; requires a Node
runtime in production (handled via the standalone Docker output).

## Future Implications
Search, user accounts, admin dashboard, and print store can all be added as Next.js API
routes / Server Actions without introducing a second backend framework.
