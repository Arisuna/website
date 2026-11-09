# Arisuna Studios

Studio site for arisuna.dev: a grid of our Roblox games with live stats. Astro + React + Tailwind, built with bun.

```sh
bun install
bun run dev       # local dev
bun run build     # static output in dist/
bun run publish   # build and swap dist/ into live/
```

Add a game by appending to `GAMES` in `src/lib/games.ts`.
