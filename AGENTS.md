# Arisuna website

The site for arisuna.dev. Plain files, written in Blood with [`abran.ui`](https://github.com/abran-labs/packages/tree/main/ui) and its `lunar` theme, served by Caddy.

| To change | Edit |
| --- | --- |
| Slogan, games, team, email, Discord | `src/content.blood` |
| A page | `src/routes/` |
| The team's character pictures | `public/media/team/` and `src/media.blood`, generated together as below |
| A game's panel | `src/game.blood` |
| How numbers and pictures get on the page | `src/roblox.blood` |
| What is asked from Roblox, and how often | `script/update.sh` |
| The look of this site | `src/style/index.css` |
| Stars, menu, footer, buttons, colours | `abran.ui`, not here |
| Browser caching | `Caddyfile` |

## Page images

Use the media command from the site's pinned `abran.ui` on Abran's PC. Its README covers the options. The Blender scenes are `suna-final-2.blend` and `team.blend` (Ariex) in the art folder below. Run the line for the picture that changed:

```sh
art=~/Dev/Thumbnails/web/arisuna-team/2026-12-31
tool="$(blood pkg info abran.ui --json | jq -er '.cache_path')/script/media.blood"
blood run "$tool" -- team/suna "$art/raw/suna-final-2.png" --trim
blood run "$tool" -- team/ariex "$art/raw/ariex.png" --trim
blood run "$tool" -- --check
```

Commit the generated pictures and list together. Use `abran.ui.image` with a description in the page. Keep favicons and `og.png` at fixed URLs and let `script/update.sh` handle live Roblox pictures.

## How it runs

Visitors' browsers never ask Roblox for anything, so nothing on a page loads in late or blinks on a refresh. Keep it that way.

- `website-pages` asks Roblox once a minute, saves the answers in `../data/live` and writes the pages with them. When Roblox doesn't answer, the last saved ones stay.
- An open Games page asks this site for `/live/<universe>.txt` every 30 seconds, and digits that changed roll. Those files are written with the pages.
- `website-web` is Caddy. It serves `../data/current`, on `127.0.0.1:8800` on the server.

## Put a change on the server

The code lives on the Arisuna server in `/srv/arisuna/website/repo`, which is `~/Dev/Servers/Arisuna/website/repo` on Abran's PC.

1. On the PC, run `script/build.sh`. The server can't do this, because `abran.ui` is in a private repo.
2. Put it in the containers:

```sh
ssh arisuna 'cd /srv/arisuna/website/repo && ~/.local/bin/sx docker compose up -d --build'
```
