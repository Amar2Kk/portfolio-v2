import { cacheLife } from "next/cache";

export type SteamGame = {
  appId: number;
  name: string;
  hoursTwoWeeks: number;
  hoursTotal: number;
  image: string;
};
export type SteamStatus = {
  state: "playing" | "online" | "offline";
  game: { appId: number; name: string; image: string } | null;
  profileUrl: string;
};

/**
 * Store header image. Newer games keep it under a hashed path, so ask the
 * store API for the real URL and fall back to the classic CDN path.
 */
async function headerImage(appId: number): Promise<string> {
  "use cache";
  cacheLife("days");
  const fallback = `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg`;
  try {
    const res = await fetch(
      `https://store.steampowered.com/api/appdetails?appids=${appId}&filters=basic`,
      { signal: AbortSignal.timeout(6000) },
    );
    if (!res.ok) return fallback;
    const url: unknown = (await res.json())?.[appId]?.data?.header_image;
    return typeof url === "string" && url.startsWith("https://") ? url : fallback;
  } catch {
    return fallback;
  }
}

async function gameInfo(appId: number, name: string) {
  if (!Number.isSafeInteger(appId) || !name) throw new Error();
  return { appId, name, image: await headerImage(appId) };
}

async function steam(endpoint: string, param: "steamid" | "steamids") {
  const key = process.env.STEAM_API_KEY;
  const id = process.env.STEAM_ID;
  if (!key || !id) throw new Error();
  const url = new URL(endpoint, "https://api.steampowered.com/");
  url.searchParams.set(param, id);
  const response = await fetch(url, {
    headers: { "x-webapi-key": key },
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error();
  return (await response.json()).response;
}

export async function getSteamRecent(): Promise<SteamGame[] | null> {
  "use cache";
  cacheLife("hours");
  try {
    const { games, total_count } = await steam(
      "IPlayerService/GetRecentlyPlayedGames/v1/",
      "steamid",
    );
    if (total_count === 0) return [];
    return await Promise.all(games.map(
      async (game: {
        appid: number;
        name: string;
        playtime_2weeks: number;
        playtime_forever: number;
      }) => ({
        ...(await gameInfo(game.appid, game.name)),
        hoursTwoWeeks: game.playtime_2weeks / 60,
        hoursTotal: game.playtime_forever / 60,
      }),
    ));
  } catch {
    console.warn("Steam recent games unavailable");
    return null;
  }
}

export async function getSteamStatus(): Promise<SteamStatus | null> {
  try {
    const { players } = await steam(
      "ISteamUser/GetPlayerSummaries/v2/",
      "steamids",
    );
    const { gameid, gameextrainfo, personastate, profileurl } = players[0];
    if (!profileurl || typeof personastate !== "number") throw new Error();
    const game =
      gameid && gameextrainfo
        ? await gameInfo(Number(gameid), gameextrainfo)
        : null;
    return {
      state: game ? "playing" : personastate === 0 ? "offline" : "online",
      game,
      profileUrl: profileurl,
    };
  } catch {
    console.warn("Steam status unavailable");
    return null;
  }
}
