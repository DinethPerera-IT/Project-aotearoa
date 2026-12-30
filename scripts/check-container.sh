#!/usr/bin/env bash
# Proves the running container is locked down and the site works. Changes nothing.
# Usage: scripts/check-container.sh [container] [address]
set -u
C="${1:-photo-site}"; U="${2:-http://127.0.0.1:3010}"; F=0
is() { if [ "$2" = "$3" ]; then echo "ok    $1"; else echo "FAIL  $1: got '$2', want '$3'"; F=1; fi; }
get() { docker inspect -f "$1" "$C" 2>/dev/null; }
code() { curl -s -o /dev/null -m 10 -w '%{http_code}' "$@"; }

is "running" "$(get '{{.State.Running}}')" true
is "not root" "$(get '{{.Config.User}}')" 65532:65532
is "read-only" "$(get '{{.HostConfig.ReadonlyRootfs}}')" true
is "not privileged" "$(get '{{.HostConfig.Privileged}}')" false
is "all special rights dropped" "$(get '{{.HostConfig.CapDrop}}')" "[ALL]"
is "can't gain new rights" "$(get '{{.HostConfig.SecurityOpt}}')" "[no-new-privileges:true]"
is "memory limit" "$(get '{{.HostConfig.Memory}}')" 134217728
is "process limit" "$(get '{{.HostConfig.PidsLimit}}')" 64
is "no folders from the server" "$(get '{{len .Mounts}}')" 0
is "only this server can reach it" "$(docker port "$C")" "3000/tcp -> 127.0.0.1:3010"
docker exec "$C" sh -c true >/dev/null 2>&1 && { echo "FAIL  there is a shell inside"; F=1; } || echo "ok    no shell inside"
is "one program running" "$(docker top "$C" -eo pid | tail -n +2 | wc -l | tr -d ' ')" 1

for p in / /about /journal /collections /locations /locations/north-island /photo/wirinaki /api/health; do is "page $p" "$(code "$U$p")" 200; done
is "unknown page" "$(code "$U/nope")" 404
is "sending data refused" "$(code -X POST -H 'Next-Action: x' -d x "$U/")" 405
is "original photos not published" "$(code "$U/photos/wirinaki/gallery/cover.webp")" 404
is "no climbing out of the folder" "$(code --path-as-is "$U/../etc/caddy/Caddyfile")" 404
H="$(curl -sI -m 10 "$U/")"
for h in content-security-policy strict-transport-security x-frame-options x-content-type-options; do grep -qi "^$h:" <<<"$H" && echo "ok    header $h" || { echo "FAIL  header $h missing"; F=1; }; done
grep -qi '^server:' <<<"$H" && { echo "FAIL  it says which server it runs"; F=1; } || echo "ok    server name hidden"
exit $F
