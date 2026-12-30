# ---- build: turn the site into plain files ----
FROM node:24-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm install -g pnpm@12.31.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --fetch-timeout=300000 --fetch-retries=5 --network-concurrency=4
COPY . .
RUN pnpm build

# ---- web server binary ----
FROM caddy:2.11.9-alpine AS caddy
# A plain copy drops the "open low ports" permission, which this site doesn't need.
RUN cat /usr/bin/caddy > /caddy && chmod 755 /caddy

# ---- final image: one program and the files. No shell, no Node, no package manager. ----
FROM scratch
COPY --from=caddy /caddy /caddy
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/out /srv
USER 65532:65532
EXPOSE 3000
ENTRYPOINT ["/caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
