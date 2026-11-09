# Arisuna Studios site — report

## Source

- Absolute path: `/srv/web/arisuna-site` on the Pi.
- Firefox perf: no backdrop-filter/blur, no scroll listeners; the starfield canvas pauses while the tab is hidden and respects `prefers-reduced-motion`.
- Stack mirrors the Build the Pyramid wiki: Astro 7 (pinned `~7.2.9`; newer 7.x needs Node >= 22.23.4, Pi has 22.23.2) + `@astrojs/react` + Tailwind 3 + Manrope + bun.
- Pages (near-zero copy, big type): `/` (Arisuna + game cards), `/games` (game cards), `/team` (Suna · Programmer, Ariex · Artist, live avatars), `/contact` (two-column: title + Email / Discord / Roblox group rows).
- Games live in `src/lib/games.ts`, team in `src/lib/team.ts`. Game cards show live Visits / Favorites / Playing; clicking a card opens the game's site.
- Team (verified via Roblox group 63824314 owners and the BTP credits): Suna, Programmer, Roblox user 2373175020; Ariex, Artist, Roblox user 606851308.
- Live data goes through same-origin proxies (`/roblox-games`, `/roblox-thumbs`, `/roblox-icon`, `/roblox-avatar`).
- Footer: `© 2026 Arisuna`.
- Contact: `mailto:contact@arisuna.dev` (confirmed).
- Footer socials: Roblox community 63824314, Discord `discord.gg/9sksDM6r8M`, X + GitHub as icon-only placeholders ("Coming soon"). No YouTube.

## Commands (run on the Pi)

```sh
cd /srv/web/arisuna-site
export PATH=$HOME/.bun/bin:$PATH
bun install
bun run dev -- --host 127.0.0.1 --port 4330   # live preview at http://127.0.0.1:4330/ (polling watch + ws HMR)
bun run build                                 # -> dist/
bun run check                                 # astro check, 0 errors
bun run publish                               # build + atomic swap dist/ -> live/
```

## Serving (mirrors the wiki — NOT applied)

- nginx: new `/etc/nginx/conf.d/arisuna.dev.conf`, `server_name arisuna.dev;`, `root /srv/web/arisuna-site/live;`, `try_files $uri $uri/ /index.html;`, plus the same `/roblox-games/`, `/roblox-thumbs/`, `/roblox-icon/` proxy locations as the BTP config, and `/roblox-avatar/` → `https://thumbnails.roblox.com/` (live stats and team avatars need them).
- Cloudflare DNS: `CNAME arisuna.dev → 1dbca0e8-c421-4841-ae72-5fdcf8147ab0.cfargotunnel.com`, proxied.
- Cloudflare tunnel `abran`: add ingress hostname `arisuna.dev` → `http://127.0.0.1:80`.

## Open questions

- Deploy go-ahead: DNS, tunnel, and nginx have not been touched yet.
- X and GitHub URLs for the footer once they exist.
