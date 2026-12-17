import { connection } from "next/server";
import { getSpotifyNow } from "@/lib/live/spotify";
import { getSteamStatus } from "@/lib/live/steam";

async function loadNow() {
  const [spotify, steam] = await Promise.all([
    getSpotifyNow(),
    getSteamStatus(),
  ]);
  return { spotify, steam };
}

let cached: { expires: number; result: ReturnType<typeof loadNow> } | undefined;

export async function GET() {
  await connection();
  if (!cached || Date.now() >= cached.expires) {
    cached = { expires: Date.now() + 20000, result: loadNow() };
  }
  return Response.json(await cached.result, {
    headers: { "Cache-Control": "no-store" },
  });
}
