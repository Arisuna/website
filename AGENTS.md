# Arisuna website

The site for arisuna.dev. Plain files, written in Blood with `abran.ui` and its `lunar` theme, served by Caddy. Where it runs and how to put a change online is in `../AGENTS.md`, outside this repo.

| To change | Edit |
| --- | --- |
| Slogan, games, projects, team, email, Discord | `src/content.blood` |
| A page | `src/routes/` |
| The team's character pictures | `public/media/team/` and `src/media.blood`, generated together as below |
| Project icons | `public/media/projects/` and `src/media.blood`, generated with `--widths 160,320,480` |
| A game's panel, and the totals above the games | `src/game.blood` |
| How its numbers change while the page is open | `src/numbers.blood` |
| How numbers and pictures get on the page | `src/roblox.blood` |
| What is asked from Roblox, and how often | `script/update.sh` |
| The look of this site | `src/style/index.css` |
| Stars, menu, footer, buttons, colours | `abran.ui`, not here |
| Browser caching, and `www` | `Caddyfile` |
| Visitor statistics | `ANALYTICS_ID` in `src/main.blood`. The dashboard is https://analytics.arisuna.dev |

This repo is public. Keep server paths, hostnames and other private details out of it.

## Page images

Use the media command from the site's pinned `abran.ui`. Its README covers the options. Set `art` to the folder in `../AGENTS.md`, then run the line for the picture that changed:

```sh
tool="$(blood pkg info abran.ui --json | jq -er '.cache_path')/script/media.blood"
blood run "$tool" -- team/suna "$art/raw/suna-final-2.png" --trim
blood run "$tool" -- team/ariex "$art/raw/ariex.png" --trim
blood run "$tool" -- --check
```

Commit the generated pictures and list together. Use `abran.ui.image` with a description in the page. Keep favicons and `og.png` at fixed URLs and let `script/update.sh` handle live Roblox pictures.

## How it runs

Visitors' browsers never ask Roblox for anything, so nothing on a page loads in late or blinks on a refresh. Keep it that way.

- `website-pages` asks Roblox once a minute, saves the answers in `../data/live` and writes the pages with them. When Roblox doesn't answer, the last saved ones stay.
- An open Games page asks this site for `/live/<universe>.txt` every 30 seconds, and numbers that changed morph. Those files are written with the pages.
- Peak CCU is `peak` in `src/content.blood`, or the highest count `website-pages` has seen in `../data/live` once that beats it. For all games together it is `PEAK_TOGETHER`, or what `game-all.json` there has: players at one moment, not the games' peaks added up.
- `website-web` is Caddy. It serves `../data/current`.

`script/build.sh` makes `target/`, which the containers copy.
