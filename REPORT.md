# Arisuna Studios site — report

## Source

- Absolute path: `/srv/web/arisuna-site` on the Pi.
- Firefox perf: no backdrop-filter/blur, no scroll listeners; the starfield canvas pauses while the tab is hidden and respects `prefers-reduced-motion`.
- Stack mirrors the Build the Pyramid wiki: Astro 7 (pinned `~7.2.9`; newer 7.x needs Node >= 22.23.4, Pi has 22.23.2) + `@astrojs/react` + Tailwind 3 + Manrope + bun.
- Homepage: real Arisuna logo + centered MarketingNav (Games / Contact), starfield, a grid of game cards in the BTP hero style (icon, title, live Visits / Favorites / Playing), a contact strip, and a footer.
- Games live in `src/lib/games.ts` (one entry: Build the Pyramid). Clicking a card opens the game's site.
- Live stats come from the Roblox APIs through same-origin proxies (`/roblox-games`, `/roblox-thumbs`, `/roblox-icon`), cached 10 min in localStorage.
- Contact: `mailto:contact@arisuna.dev` (confirmed).
- Footer socials: Roblox community 63824314, Discord `discord.gg/9sksDM6r8M`, X + GitHub as icon-only placeholders ("Coming soon"). No YouTube.

## Commands (run on the Pi)

```sh
cd /srv/web/arisuna-site
export PATH=$HOME/.bun/bin:$PATH
bun install
bun run dev -- --host 127.0.0.1 --port 4330   # live preview (Vite proxies Roblox APIs)
bun run build                                 # -> dist/
bun run check                                 # astro check, 0 errors
bun run publish                               # build + atomic swap dist/ -> live/
```

## Serving (mirrors the wiki — NOT applied)

- nginx: new `/etc/nginx/conf.d/arisuna.dev.conf`, `server_name arisuna.dev;`, `root /srv/web/arisuna-site/live;`, `try_files $uri $uri/ /index.html;`, plus the same `/roblox-games/`, `/roblox-thumbs/`, `/roblox-icon/` proxy locations as `build-the-pyramid.abran.dev.conf` (live stats need them).
- Cloudflare DNS: `CNAME arisuna.dev → 1dbca0e8-c421-4841-ae72-5fdcf8147ab0.cfargotunnel.com`, proxied.
- Cloudflare tunnel `abran`: add ingress hostname `arisuna.dev` → `http://127.0.0.1:80`.

## Open questions

- Deploy go-ahead: DNS, tunnel, and nginx have not been touched yet.
- X and GitHub URLs for the footer once they exist.
