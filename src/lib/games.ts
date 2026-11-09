export type StudioGame = {
  readonly id: string;
  /** Fallback name until live data loads. */
  readonly name: string;
  /** Roblox universe id used for live stats. */
  readonly universeId: string;
  readonly placeUrl: string;
  /** Where the card links to. */
  readonly siteUrl: string;
  /** Local fallback icon until the live thumbnail loads. */
  readonly fallbackIcon: string;
  readonly discordUrl?: string;
};

export const GAMES: readonly StudioGame[] = [
  {
    id: "build-the-pyramid",
    name: "Build the Pyramid",
    universeId: "10765012427",
    placeUrl: "https://www.roblox.com/games/123720558354386/Build-the-Pyramid",
    siteUrl: "https://build-the-pyramid.abran.dev/",
    fallbackIcon: "/games/build-the-pyramid.png",
    discordUrl: "https://discord.gg/9sksDM6r8M",
  },
];
