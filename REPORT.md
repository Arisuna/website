# Arisuna Studios site — report

## Source

- Absolute path: `/srv/web/arisuna-site` on the Pi (`/home/abran/mnt/pi/srv/web/arisuna-site` via SSHFS).
- Stack mirrors the Build the Pyramid wiki: Astro 7 (pinned `~7.2.9`, since newer 7.x needs Node >= 22.23.4 and the Pi has 22.23.2) + `@astrojs/react` + Tailwind 3 + Manrope + bun. Same dark tokens and star-field background.
- One page (`src/pages/index.astro`): Hero, Games (Build the Pyramid, with Roblox + wiki links), About / What we do, Contact.
- Contact: `mailto:contact@arisuna.dev` (confirmed).

## Commands (run on the Pi)

```sh
cd /srv/web/arisuna-site
export PATH=$HOME/.bun/bin:$PATH
bun install
bun run build        # -> dist/
bun run check        # astro check, 0 errors
bun run preview --host 127.0.0.1 --port 4390
bun run publish      # build + atomic swap dist/ -> live/
```

## Serving (mirrors the wiki — NOT applied)

- nginx: new `/etc/nginx/conf.d/arisuna.dev.conf` with `server_name arisuna.dev;` and `root /srv/web/arisuna-site/live;` (static only, no backend proxy needed), `try_files $uri $uri/ /index.html;`.
- Cloudflare DNS: `CNAME arisuna.dev → 1dbca0e8-c421-4841-ae72-5fdcf8147ab0.cfargotunnel.com`, proxied.
- Cloudflare tunnel `abran`: add ingress hostname `arisuna.dev` → `http://127.0.0.1:80`.

## Open questions

- Deploy go-ahead: DNS, tunnel, and nginx have not been touched yet.
