# script/build.sh makes target/ first, on a computer that can read the private abran.ui.
FROM debian:trixie-slim AS pages
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl jq && rm -rf /var/lib/apt/lists/*
WORKDIR /site
COPY script/update.sh script/
COPY public public
COPY src/style src/style
COPY target/pages target/site.wasm target/
CMD ["script/update.sh"]

FROM caddy:2-alpine AS web
COPY Caddyfile /etc/caddy/Caddyfile
