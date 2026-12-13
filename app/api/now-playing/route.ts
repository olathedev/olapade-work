import { connection } from "next/server";
import { getNowPlaying, type NowPlaying } from "../../lib/spotify";

let warnedMissingSetup = false;

export async function GET() {
  await connection(); // always answer at request time, never at build

  let body: NowPlaying = { playing: false };
  try {
    const result = await getNowPlaying();
    if (result) body = result;
    else if (!warnedMissingSetup) {
      warnedMissingSetup = true;
      console.warn("Spotify isn't set up yet: see scripts/spotify-auth.mjs.");
    }
  } catch (error) {
    console.error(error);
  }

  // Let a CDN answer repeat visitors for a few seconds so Spotify isn't hit on every poll.
  return Response.json(body, {
    headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30" },
  });
}
