// Client-side live Roblox stats, fetched through the same-origin proxies
// (/roblox-games, /roblox-thumbs) configured in astro.config.ts / nginx.

export type LiveGame = {
  readonly name: string;
  readonly visits: number;
  readonly favorites: number;
  readonly playing: number;
  readonly iconUrl: string | null;
};

type CachedGame = {
  readonly fetchedAt: number;
  readonly game: LiveGame;
};

const CACHE_MS = 10 * 60 * 1000;
const cacheKey = (universeId: string) => `arisuna-live-game-${universeId}`;

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : null;
}

function firstDataRow(json: unknown): Record<string, unknown> | null {
  const data = asRecord(json)?.data;
  return Array.isArray(data) ? asRecord(data[0]) : null;
}

export function readCachedGame(universeId: string): CachedGame | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(cacheKey(universeId));
    if (raw === null) return null;
    const record = asRecord(JSON.parse(raw));
    const game = asRecord(record?.game);
    if (record === null || game === null || typeof record.fetchedAt !== "number") return null;
    if (typeof game.name !== "string" || typeof game.visits !== "number") return null;
    return {
      fetchedAt: record.fetchedAt,
      game: {
        name: game.name,
        visits: game.visits,
        favorites: typeof game.favorites === "number" ? game.favorites : 0,
        playing: typeof game.playing === "number" ? game.playing : 0,
        iconUrl: typeof game.iconUrl === "string" ? game.iconUrl : null,
      },
    };
  } catch {
    return null;
  }
}

export function isFresh(cached: CachedGame): boolean {
  return Date.now() - cached.fetchedAt < CACHE_MS;
}

export async function fetchLiveGame(universeId: string, fallbackName: string): Promise<LiveGame | null> {
  const [gameRes, thumbRes] = await Promise.all([
    fetch(`/roblox-games/v1/games?universeIds=${universeId}`),
    fetch(`/roblox-thumbs/v1/games/icons?universeIds=${universeId}&size=512x512&format=Png&isCircular=false`),
  ]);
  if (!gameRes.ok) return null;
  const row = firstDataRow(await gameRes.json());
  if (row === null) return null;
  const thumb = thumbRes.ok ? firstDataRow(await thumbRes.json()) : null;
  const game: LiveGame = {
    name: typeof row.name === "string" ? row.name : fallbackName,
    visits: typeof row.visits === "number" ? row.visits : 0,
    favorites: typeof row.favoritedCount === "number" ? row.favoritedCount : 0,
    playing: typeof row.playing === "number" ? row.playing : 0,
    iconUrl: typeof thumb?.imageUrl === "string" ? thumb.imageUrl : null,
  };
  const cached: CachedGame = { fetchedAt: Date.now(), game };
  window.localStorage.setItem(cacheKey(universeId), JSON.stringify(cached));
  return game;
}

export function formatCount(value: number): string {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString("en-US");
}
