"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Tile, TileLabel } from "@/components/bento/tile";
import { SpotifyMark, SteamMark } from "@/components/brand-marks";
import { steamProfile } from "@/content/personal";
import type { SpotifyNow } from "@/lib/live/spotify";
import type { SteamStatus } from "@/lib/live/steam";
import { cn } from "@/lib/utils";

type Now = { spotify: SpotifyNow | null; steam: SteamStatus | null };

// One poller for /api/now, shared by both tiles, paused while the tab is hidden.
let snapshot: Now | undefined;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

async function load() {
  if (document.hidden) return;
  try {
    const res = await fetch("/api/now", { cache: "no-store" });
    if (!res.ok) return;
    snapshot = (await res.json()) as Now;
    listeners.forEach((l) => l());
  } catch {
    // keep the last good snapshot
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (listeners.size === 1) {
    void load();
    timer = setInterval(load, 30_000);
    document.addEventListener("visibilitychange", load);
  }
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0) {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    }
  };
}

const useNow = () =>
  useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => undefined,
  );

function timeAgo(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60_000);
  if (mins < 60) return `${Math.max(mins, 1)} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs > 1 ? "s" : ""} ago`;
  const days = Math.round(hrs / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

function Equalizer() {
  return (
    <span aria-hidden className="flex h-3 items-end gap-[2px]">
      {[0, 0.2, 0.4].map((d) => (
        <span
          key={d}
          className="w-[3px] origin-bottom animate-[eq_0.9s_ease-in-out_infinite] rounded-full bg-current motion-reduce:animate-none"
          style={{ animationDelay: `${d}s`, height: "100%" }}
        />
      ))}
    </span>
  );
}

/* ---------- Spotify ---------- */

export function SpotifyTile() {
  const now = useNow();
  const s = now?.spotify;

  return (
    <Tile
      size="wide"
      tint="green"
      href={s?.track.url ?? "https://open.spotify.com"}
      label="Spotify"
    >
      <TileLabel icon={<SpotifyMark />}>
        {s?.playing ? (
          <>
            Listening now <Equalizer />
          </>
        ) : (
          "Last played on Spotify"
        )}
      </TileLabel>
      <div className="mt-auto flex items-center gap-4 pt-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-foreground/8 shadow-md md:size-24">
          {s?.track.image && (
            <Image
              src={s.track.image}
              alt=""
              fill
              sizes="96px"
              className={cn(
                "object-cover",
                s.playing && "motion-safe:animate-[spin_12s_linear_infinite] rounded-full",
              )}
            />
          )}
        </div>
        <div className="min-w-0">
          {s ? (
            <>
              <p className="truncate text-lg font-semibold tracking-tight">
                {s.track.title}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                {s.track.artist}
              </p>
              {!s.playing && s.playedAt && (
                <p className="mt-1 text-xs text-(--tile-ink)">
                  {timeAgo(s.playedAt)}
                </p>
              )}
            </>
          ) : (
            <div className="space-y-2">
              <div className="h-4 w-36 animate-pulse rounded bg-foreground/10" />
              <div className="h-3 w-24 animate-pulse rounded bg-foreground/10" />
            </div>
          )}
        </div>
      </div>
    </Tile>
  );
}

/* ---------- Steam ---------- */

export function SteamTile({
  fallback,
}: {
  /** Most recent game from the cached recent-games list. */
  fallback: { name: string; image: string; hoursTwoWeeks: number } | null;
}) {
  const now = useNow();
  const st = now?.steam;
  const playing = st?.state === "playing" && st.game;
  const game = playing ? st.game : fallback;

  return (
    <Tile
      size="wide"
      tint="violet"
      href={st?.profileUrl ?? steamProfile.url}
      label="Steam"
      className="p-0"
    >
      {game && (
        <Image
          src={game.image}
          alt=""
          fill
          sizes="(min-width: 768px) 420px, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10" />
      <div className="relative flex flex-1 flex-col p-5 text-white">
        <p className="flex items-center gap-1.5 self-start rounded-full bg-black/45 px-2.5 py-1 text-xs font-medium backdrop-blur [&_svg]:size-3.5">
          <SteamMark />
          {playing ? (
            <>
              <span className="size-1.5 rounded-full bg-[#a3e635]" />
              Playing now
            </>
          ) : st?.state === "online" ? (
            "Online on Steam"
          ) : (
            "Recently on Steam"
          )}
        </p>
        <div className="mt-auto">
          <p className="truncate text-xl font-semibold tracking-tight">
            {game?.name ?? "Taking a break"}
          </p>
          <p className="text-sm text-white/70">
            {playing
              ? `as ${steamProfile.name}`
              : fallback
                ? `${Math.round(fallback.hoursTwoWeeks)} hrs in the last two weeks`
                : steamProfile.name}
          </p>
        </div>
      </div>
    </Tile>
  );
}
