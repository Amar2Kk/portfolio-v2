export type SpotifyTrack = {
  title: string;
  artist: string;
  album: string;
  image: string | null;
  url: string;
};
export type SpotifyNow = {
  playing: boolean;
  track: SpotifyTrack;
  progressMs: number | null;
  durationMs: number | null;
  playedAt: string | null;
};

let token: { value: string; expires: number } | undefined;

async function accessToken() {
  if (token && Date.now() < token.expires) return token.value;
  const {
    SPOTIFY_CLIENT_ID: id,
    SPOTIFY_CLIENT_SECRET: secret,
    SPOTIFY_REFRESH_TOKEN: refresh,
  } = process.env;
  if (!id || !secret || !refresh) throw new Error();
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization:
        "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refresh,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error();
  const { access_token, expires_in } = await response.json();
  if (!access_token || !Number.isFinite(expires_in)) throw new Error();
  token = {
    value: access_token,
    expires: Date.now() + (expires_in - 60) * 1000,
  };
  return token.value;
}

async function player(path: string) {
  const response = await fetch("https://api.spotify.com/v1/me/player/" + path, {
    headers: { Authorization: `Bearer ${await accessToken()}` },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (response.status === 401) token = undefined;
  if (!response.ok) throw new Error();
  return response.status === 204 ? null : response.json();
}

export async function getSpotifyNow(): Promise<SpotifyNow | null> {
  try {
    const current = await player("currently-playing");
    const live =
      current?.item?.type === "track" &&
      (!current.currently_playing_type ||
        current.currently_playing_type === "track");
    const recent = live
      ? null
      : (await player("recently-played?limit=1"))?.items?.[0];
    const item = live ? current.item : recent?.track;
    if (!item) return null;
    const track = {
      title: item.name,
      artist: item.artists.map((a: { name: string }) => a.name).join(", "),
      album: item.album.name,
      image: item.album.images?.[0]?.url ?? null,
      url: item.external_urls.spotify,
    };
    if (!track.title || !track.artist || !track.album || !track.url)
      throw new Error();
    return {
      track,
      playing: live && current.is_playing === true,
      progressMs: live ? (current.progress_ms ?? null) : null,
      durationMs: item.duration_ms ?? null,
      playedAt: recent?.played_at ?? null,
    };
  } catch {
    console.warn("Spotify playback unavailable");
    return null;
  }
}
