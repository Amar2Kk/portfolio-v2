import { Tile } from "@/components/bento/tile";
import { SkyClock } from "@/components/bento/sky-clock";
import { getWeather } from "@/lib/live/weather";

export async function LocationTile() {
  const weather = await getWeather();
  return (
    <Tile size="wide" label="Local time and weather in 6th of October City">
      <SkyClock weather={weather} />
    </Tile>
  );
}

export function LocationTileSkeleton() {
  return (
    <Tile size="wide" label="Local time and weather in 6th of October City">
      <SkyClock weather={null} />
    </Tile>
  );
}
