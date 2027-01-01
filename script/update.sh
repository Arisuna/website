#!/bin/bash
# Runs on the server in website-pages. Once a minute it saves what Roblox says and writes the pages with it.
# When Roblox doesn't answer, the last saved numbers and pictures stay.
set -uo pipefail
cd "$(dirname "$0")/.."
data=${DATA:-/data}
live=$data/live
mkdir -p "$live"

ask() { curl -fsS --max-time 15 --retry 2 "$@"; }

# Roblox only says how many people play right now, so the highest count so far is kept here. `game-all` is every game
# together at one moment, saved only when Roblox answers for all of them.
save_counts() {
  local row file peak
  ask "https://games.roblox.com/v1/games?universeIds=$1" |
    jq -c --arg ids "$1" '[.data[] | select([.visits, .favoritedCount, .playing] | all(type == "number")) | {id, visits, favoritedCount, playing}] |
      .[], (select(length == ($ids | split(",") | length)) | {id: "all", visits: (map(.visits) | add), favoritedCount: (map(.favoritedCount) | add), playing: (map(.playing) | add)})' |
    while read -r row; do
      file=$live/game-$(jq -r .id <<<"$row").json
      peak=$(jq '.peak // 0' "$file" 2>/dev/null)
      jq -c --argjson peak "${peak:-0}" '{visits, favoritedCount, peak: ([.playing, $peak] | max)}' <<<"$row" >"$file.new" && mv "$file.new" "$file"
    done
}

# Display names and badges. Only Roblox's own profile page API says who is an admin.
save_profiles() {
  local user file
  for user in "$@"; do
    file=$live/user-$user.json
    ask https://apis.roblox.com/profile-platform-api/v1/profiles/get --json "{\"profileId\":\"$user\",\"profileType\":\"User\",\"components\":[{\"component\":\"UserProfileHeader\"}]}" |
      jq -ce '.components.UserProfileHeader | {displayName: .names.displayName, isVerified, isRobloxAdmin} |
        select((.displayName | type == "string" and . != "") and ([.isVerified, .isRobloxAdmin] | all(type == "boolean")))' >"$file.new" &&
      mv "$file.new" "$file"
  done
}

# Downloads a picture only when its address at Roblox has changed.
save_pictures() {
  ask "https://thumbnails.roblox.com/v1/$2&size=420x420&format=Webp&isCircular=false" |
    jq -r '.data[] | select(.state == "Completed") | "\(.targetId) \(.imageUrl)"' |
    while read -r id url; do
      file=$live/$1-$id
      [ -s "$file.webp" ] && [ "$(cat "$file.url" 2>/dev/null)" = "$url" ] && continue
      ask "$url" >"$file.new" && [ "$(head -c 4 "$file.new")" = RIFF ] && mv "$file.new" "$file.webp" && echo "$url" >"$file.url"
    done
}

# Visitors get either the old pages or the new ones, never half of each.
write_pages() {
  local now old
  now=pages-$(date +%s%N)
  old=$(readlink "$data/current")
  if ! target/pages "$data/$now" "$live" >/dev/null; then rm -rf "${data:?}/$now"; return 1; fi
  if [ -n "$old" ] && diff -rq "$data/$old" "$data/$now" >/dev/null; then rm -rf "${data:?}/$now"; return; fi
  ln -sfn "$now" "$data/current.new" && mv -T "$data/current.new" "$data/current"
  find "$data" -maxdepth 1 -name 'pages-*' ! -name "$now" ! -name "${old:-none}" -exec rm -rf {} +
}

{ read -r _ games; read -r _ users; } < <(target/pages ids)
trap exit TERM INT
while true; do
  save_counts "$games"
  save_profiles $users
  save_pictures game "games/icons?universeIds=$games"
  write_pages
  sleep 60 & wait $!
done
