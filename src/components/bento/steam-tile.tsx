import { SteamTile } from "@/components/bento/now-tiles";
import { getSteamRecent } from "@/lib/live/steam";

/** Server wrapper: seeds the live Steam tile with the most recent game. */
export async function SteamNowTile() {
  const recent = await getSteamRecent();
  const top = recent?.[0];
  return (
    <SteamTile
      fallback={
        top
          ? { name: top.name, image: top.image, hoursTwoWeeks: top.hoursTwoWeeks }
          : null
      }
    />
  );
}
