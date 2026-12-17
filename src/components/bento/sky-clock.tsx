"use client";

import { useSyncExternalStore } from "react";
import { MapPinIcon } from "lucide-react";
import type { Weather } from "@/lib/live/weather";
import { cn } from "@/lib/utils";

const TZ = "Africa/Cairo";

// A minute-ticking clock shared by every subscriber.
function subscribe(cb: () => void) {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
}
const getMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => null;

/** Minutes since midnight in Cairo, for a timestamp or a "YYYY-MM-DDTHH:mm" local string. */
function cairoMinutes(date: Date) {
  const [h, m] = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .format(date)
    .split(":")
    .map(Number);
  return h * 60 + m;
}
function localMinutes(iso: string | undefined, fallback: number) {
  const match = iso?.match(/T(\d{2}):(\d{2})/);
  return match ? Number(match[1]) * 60 + Number(match[2]) : fallback;
}

type Phase = "night" | "dawn" | "day" | "dusk";

function phaseFor(now: number, sunrise: number, sunset: number): Phase {
  if (Math.abs(now - sunrise) <= 45) return "dawn";
  if (Math.abs(now - sunset) <= 45) return "dusk";
  return now > sunrise && now < sunset ? "day" : "night";
}

const skies: Record<Phase, { bg: string; dark: boolean; note: string }> = {
  dawn: {
    bg: "bg-linear-to-br from-[#ffd3a5] via-[#fd9fa4] to-[#a18cd1]",
    dark: false,
    note: "Sun's coming up",
  },
  day: {
    bg: "bg-linear-to-br from-[#8fd3ff] via-[#b8e4ff] to-[#e6f6ff]",
    dark: false,
    note: "Probably at the desk",
  },
  dusk: {
    bg: "bg-linear-to-br from-[#2b2d6e] via-[#c0577a] to-[#ffb86b]",
    dark: true,
    note: "Golden hour",
  },
  night: {
    bg: "bg-linear-to-br from-[#070b1f] via-[#141a3d] to-[#2a2560]",
    dark: true,
    note: "Probably gaming",
  },
};

export function SkyClock({ weather }: { weather: Weather | null }) {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);
  const now = minute === null ? null : new Date(minute * 60_000);

  const nowMin = now ? cairoMinutes(now) : 12 * 60;
  const phase = phaseFor(
    nowMin,
    localMinutes(weather?.sunrise, 6 * 60 + 30),
    localMinutes(weather?.sunset, 17 * 60),
  );
  const sky = skies[phase];

  const time = now
    ? new Intl.DateTimeFormat("en-US", {
        timeZone: TZ,
        hour: "numeric",
        minute: "2-digit",
      }).format(now)
    : "--:--";

  return (
    <div
      className={cn(
        "absolute inset-0 flex flex-col p-5 transition-colors duration-700",
        sky.bg,
        sky.dark ? "text-white" : "text-slate-900",
      )}
    >
      {phase === "night" && <Stars />}
      <p
        className={cn(
          "relative flex items-center gap-1.5 text-xs font-medium [&_svg]:size-3.5",
          sky.dark ? "text-white/75" : "text-slate-700",
        )}
      >
        <MapPinIcon />
        6th of October City, Egypt
      </p>
      <div className="relative mt-auto flex items-end justify-between gap-3">
        <div>
          <p
            suppressHydrationWarning
            className="text-4xl font-semibold tracking-tighter tabular-nums md:text-5xl"
          >
            {time}
          </p>
          <p className={cn("text-sm", sky.dark ? "text-white/75" : "text-slate-700")}>
            {now ? sky.note : "Local time"}
          </p>
        </div>
        {weather && (
          <div className="text-right">
            <p className="text-2xl font-semibold tracking-tight tabular-nums">
              {Math.round(weather.tempC)}°
            </p>
            <p className={cn("text-sm", sky.dark ? "text-white/75" : "text-slate-700")}>
              {weather.label}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const stars = [
  [12, 18], [28, 40], [44, 12], [62, 30], [78, 16], [90, 42], [55, 52], [20, 60], [70, 8], [36, 26],
];

function Stars() {
  return (
    <div aria-hidden className="absolute inset-0">
      {stars.map(([x, y], i) => (
        <span
          key={i}
          className="absolute size-0.5 animate-pulse rounded-full bg-white motion-reduce:animate-none"
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.37}s` }}
        />
      ))}
    </div>
  );
}
