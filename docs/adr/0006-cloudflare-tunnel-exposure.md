# ADR 0006: Public Exposure via Cloudflare Tunnel

## Problem
Site must be publicly reachable without exposing any port on the home router, consistent
with how the rest of the lab avoids inbound exposure.

## Decision
Cloudflare Tunnel, `cloudflared` connecting outbound to Cloudflare's edge. DNS proxied
(orange-cloud) through Cloudflare. TLS terminates at Cloudflare's edge.

## Why
No inbound port ever opened on the home router. Cloudflare's free tier includes a managed
WAF and DDoS protection. Caching and Brotli compression at the edge reduce load on the
homelab's residential connection.

## Actual deployment vs. this plan — documented deviation
The original design here called for Cloudflare Tunnel → Caddy (reverse proxy) → the app
container, matching the `.internal` service pattern used elsewhere in the lab (see
[homelab-infrastructure](https://github.com/DinethPerera-IT/homelab-infrastructure)). In
practice, the site was deployed with `cloudflared` running as a **host-level systemd
service**, routing directly to the app container's published port — bypassing Caddy
entirely for this one service. It works and is live, but Aotearoa's public exposure
doesn't currently go through the same reverse-proxy front door as the internal dashboard
hostnames. Documented here as a known, deliberate deviation rather than silently treated
as "per the original plan" — worth revisiting later for consistency (route it through
Caddy too, or explicitly decide direct-to-container is acceptable for public-only
services long-term).

## Trade-offs
TLS between Cloudflare and origin is not end-to-end encrypted unless Full (Strict) mode
with a real origin cert is configured.

## Future Implications
If an admin dashboard needs to stay private-only, it can sit behind a separate Cloudflare
Zero Trust Access policy on the same tunnel.
