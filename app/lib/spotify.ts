// Server only: talks to Spotify with the credentials in .env.local.
// Setup: see scripts/spotify-auth.mjs.

export type NowPlaying =
  | { playing: false }
  | { playing: true; title: string; artist: string; url: string };

type SpotifyItem =
  | { type: "track"; name: string; artists: { name: string }[]; external_urls: { spotify: string } }
  | { type: "episode"; name: string; show: { name: string }; external_urls: { spotify: string } };

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_URL =
  "https://api.spotify.com/v1/me/player/currently-playing?additional_types=track,episode";

// Access tokens last an hour; reuse one until shortly before it expires.
let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string | null> {
  const {
    SPOTIFY_CLIENT_ID: id,
    SPOTIFY_CLIENT_SECRET: secret,
    SPOTIFY_REFRESH_TOKEN: refreshToken,
  } = process.env;
  if (!id || !secret || !refreshToken) return null;

  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Spotify token request failed (${res.status})`);

  const data = (await res.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return cachedToken.value;
}

/** What's playing right now, or null when Spotify isn't set up. */
export async function getNowPlaying(): Promise<NowPlaying | null> {
  const token = await getAccessToken();
  if (!token) return null;

  const res = await fetch(NOW_PLAYING_URL, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (res.status === 204) return { playing: false }; // nothing playing
  if (res.status === 401) cachedToken = null; // revoked or expired early: refresh next time
  if (!res.ok) throw new Error(`Spotify now-playing request failed (${res.status})`);

  const data = (await res.json()) as { is_playing: boolean; item: SpotifyItem | null };
  const item = data.item;
  if (!data.is_playing || !item) return { playing: false };

  return {
    playing: true,
    title: item.name,
    artist: item.type === "episode" ? item.show.name : item.artists.map((a) => a.name).join(", "),
    url: item.external_urls.spotify,
  };
}
