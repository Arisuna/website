# Arisuna Studios site — report

- Source: `/srv/web/arisuna-site` on the Pi (local mount `/home/abran/mnt/pi/srv/web/arisuna-site`).
- Stack: Astro 7.2 + @astrojs/react + Tailwind 3 + bun, same tokens/font (Manrope, `#09090b`) and starfield as the Build the Pyramid wiki.
- One page: Hero, Games (Build the Pyramid: Roblox + wiki links), About (build / acquire / grow), Contact.
- Contact: `mailto:contact@arisuna.dev` (confirmed).

## Commands (run on the Pi, `export PATH=$HOME/.bun/bin:$PATH`)

```sh
bun install
bun run build      # -> dist/
bun run check      # astro check, 0 errors
bun run preview    # http://localhost:4321
bun run publish    # build + atomic swap dist/ -> live/
```

Astro is pinned to `~7.2.9` because the Pi runs Node 22.23.2, and Astro 7.4 needs Node >= 22.23.4.

## Serving (mirrors the wiki — NOT applied)

Static only, no backend.

nginx (`/etc/nginx/conf.d/arisuna.dev.conf`):

```nginx
server {
    listen 80;
    server_name arisuna.dev;
    root /srv/web/arisuna-site/live;
    index index.html;
    location / { try_files $uri $uri/ $uri.html =404; }
}
```

Cloudflare:
- DNS: `CNAME arisuna.dev -> 1dbca0e8-c421-4841-ae72-5fdcf8147ab0.cfargotunnel.com` (proxied).
- Tunnel `abran`: add ingress hostname `arisuna.dev` -> `http://127.0.0.1:80`.

## Open questions

- Deploy go-ahead: DNS, tunnel, and nginx have not been touched, and `live/` has not been published.
