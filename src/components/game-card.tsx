import { useEffect, useState } from "react";

import type { StudioGame } from "@/lib/games";
import type { LiveGame } from "@/lib/live-game";
import { fetchLiveGame, formatCount, isFresh, readCachedGame } from "@/lib/live-game";

type GameCardProps = {
  readonly game: StudioGame;
};

export function GameCard({ game }: GameCardProps) {
  const [live, setLive] = useState<LiveGame | null>(null);

  useEffect(() => {
    const cached = readCachedGame(game.universeId);
    if (cached !== null) setLive(cached.game);
    if (cached !== null && isFresh(cached)) return;
    void fetchLiveGame(game.universeId, game.name)
      .then((next) => {
        if (next !== null) setLive(next);
      })
      .catch(() => undefined);
  }, [game.universeId, game.name]);

  const title = live?.name ?? game.name;
  const icon = live?.iconUrl ?? game.fallbackIcon;

  return (
    <article className="group relative flex flex-col items-center gap-8 rounded-2xl border border-transparent px-6 py-10 text-center transition-colors duration-200 hover:border-border hover:bg-surface-low/60">
      <img alt="" className="h-32 w-32 rounded-2xl object-cover" height={128} src={icon} width={128} />
      <h2 className="text-3xl font-semibold tracking-[-0.02em] text-foreground md:text-4xl">
        <a
          className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-ring/70"
          href={game.siteUrl}
        >
          {title}
        </a>
      </h2>
      <div className="flex flex-wrap justify-center gap-3">
        <Stat label="Visits" value={live === null ? "—" : formatCount(live.visits)} />
        <Stat label="Favorites" value={live === null ? "—" : formatCount(live.favorites)} />
        <Stat label="Playing" value={live === null ? "—" : formatCount(live.playing)} />
      </div>
      <a
        className="relative z-[1] text-sm text-foreground no-underline underline-offset-4 transition-colors hover:underline"
        href={game.placeUrl}
        rel="noreferrer"
        target="_blank"
      >
        Play on Roblox →
      </a>
    </article>
  );
}

function Stat({ label, value }: { readonly label: string; readonly value: string }) {
  return (
    <div className="flex min-w-28 flex-col items-center gap-1 rounded-md border border-border bg-surface-lowest px-5 py-4">
      <span className="text-2xl font-semibold text-foreground">{value}</span>
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}
