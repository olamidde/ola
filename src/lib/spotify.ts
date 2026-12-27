// Spotify API: Authorization Code Flow with Refresh Token
// Credentials are read from environment variables (.env.local locally, or the
// hosting provider's environment variables in production).

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID?.trim() ?? '';
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET?.trim() ?? '';
const REFRESH_TOKEN = process.env.SPOTIFY_REFRESH_TOKEN?.trim() ?? '';

export const missingSpotifyEnvVars = Object.entries({
  SPOTIFY_CLIENT_ID: CLIENT_ID,
  SPOTIFY_CLIENT_SECRET: CLIENT_SECRET,
  SPOTIFY_REFRESH_TOKEN: REFRESH_TOKEN,
})
  .filter(([, value]) => !value)
  .map(([name]) => name);

// True only when all three Spotify credentials are present. When false, the API
// route serves empty (but well-formed) responses instead of throwing, so the
// music page renders clean empty states rather than 500 errors.
export const isSpotifyConfigured = missingSpotifyEnvVars.length === 0;

const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');
const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';
const REQUEST_TIMEOUT_MS = 8000;

// ── Spotify API endpoints ──────────────────────────────────────────────
const NOW_PLAYING_ENDPOINT = 'https://api.spotify.com/v1/me/player/currently-playing';
const RECENTLY_PLAYED_ENDPOINT = 'https://api.spotify.com/v1/me/player/recently-played';
const TOP_TRACKS_ENDPOINT = 'https://api.spotify.com/v1/me/top/tracks';
const TOP_ARTISTS_ENDPOINT = 'https://api.spotify.com/v1/me/top/artists';
const USER_PROFILE_ENDPOINT = 'https://api.spotify.com/v1/me';

// ── Response shapes (Personal tier omits followers, genres, email, country) ──
type SpotifyImage = { url: string };

export type SpotifyTrack = {
  name: string;
  type?: string;
  artists?: { name: string }[];
  album?: { name: string; images?: SpotifyImage[] };
  external_urls?: { spotify?: string };
};

export type SpotifyArtist = {
  name: string;
  genres?: string[];
  images?: SpotifyImage[];
  external_urls?: { spotify?: string };
  followers?: { total?: number };
};

export type SpotifyUser = {
  id?: string;
  display_name?: string | null;
  images?: SpotifyImage[];
  external_urls?: { spotify?: string };
  followers?: { total?: number };
  country?: string;
};

export function toTrackSummary(track: SpotifyTrack) {
  return {
    title: track.name,
    artist: (track.artists ?? []).map((a) => a.name).join(', '),
    album: track.album?.name ?? null,
    albumImageUrl: track.album?.images?.[0]?.url ?? null,
    songUrl: track.external_urls?.spotify ?? null,
  };
}

// ── Access token (refresh-token grant) ─────────────────────────────────
let refreshToken = REFRESH_TOKEN;
let cachedToken: { value: string; expiresAt: number } | null = null;
let pendingToken: Promise<string> | null = null;

async function requestAccessToken(): Promise<string> {
  const response = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    }).toString(),
    cache: 'no-store',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.access_token) {
    const reason = data.error_description || data.error || `HTTP ${response.status}`;
    const hint =
      data.error === 'invalid_grant'
        ? ' (SPOTIFY_REFRESH_TOKEN is expired or revoked; run scripts/get-spotify-token.mjs to get a new one)'
        : data.error === 'invalid_client'
          ? ' (check SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET)'
          : '';
    throw new Error(`Failed to get access token: ${reason}${hint}`);
  }

  if (data.refresh_token && data.refresh_token !== refreshToken) {
    refreshToken = data.refresh_token;
    console.warn(
      'Spotify issued a replacement refresh token. It is only kept in memory; regenerate SPOTIFY_REFRESH_TOKEN with scripts/get-spotify-token.mjs if Spotify data stops loading.'
    );
  }

  const lifetimeMs = (Number(data.expires_in) || 3600) * 1000;
  cachedToken = { value: data.access_token, expiresAt: Date.now() + lifetimeMs - 60_000 };
  return data.access_token;
}

export async function getAccessToken(): Promise<{ access_token: string }> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return { access_token: cachedToken.value };
  }

  // Share one refresh between concurrent requests.
  pendingToken ??= requestAccessToken().finally(() => {
    pendingToken = null;
  });
  return { access_token: await pendingToken };
}

// ── Helper: authenticated fetch ────────────────────────────────────────
async function spotifyFetch(url: string): Promise<Response> {
  const send = async () => {
    const { access_token } = await getAccessToken();
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    return { response, access_token };
  };

  const { response, access_token } = await send();
  if (response.status !== 401) return response;

  if (cachedToken?.value === access_token) cachedToken = null;
  return (await send()).response;
}

async function spotifyError(label: string, response: Response) {
  const body = await response.text().catch(() => '');
  let detail = body.slice(0, 200);
  try {
    const parsed = JSON.parse(body);
    detail = [parsed.error?.message, parsed.error?.reason].filter(Boolean).join(' ') || detail;
  } catch {
    // Some Spotify errors (e.g. an unregistered user) are plain text.
  }
  return new Error(`Failed to get ${label}: HTTP ${response.status}${detail ? ` ${detail}` : ''}`);
}

// ── Short-lived response cache to stay within Spotify's quota ──────────
const responseCache = new Map<string, { expiresAt: number; value: Promise<unknown> }>();

function cached<T>(key: string, ttlSeconds: number, load: () => Promise<T>): Promise<T> {
  const hit = responseCache.get(key);
  if (hit && hit.expiresAt > Date.now()) return hit.value as Promise<T>;

  const value = load();
  responseCache.set(key, { expiresAt: Date.now() + ttlSeconds * 1000, value });
  value.catch(() => {
    if (responseCache.get(key)?.value === value) responseCache.delete(key);
  });
  return value;
}

async function spotifyJson<T>(label: string, url: string, ttlSeconds: number): Promise<T> {
  return cached(url, ttlSeconds, async () => {
    const response = await spotifyFetch(url);
    if (!response.ok) throw await spotifyError(label, response);
    return (await response.json()) as T;
  });
}

// ── Now Playing ────────────────────────────────────────────────────────
export function getNowPlaying() {
  return cached(NOW_PLAYING_ENDPOINT, 15, async () => {
    const response = await spotifyFetch(NOW_PLAYING_ENDPOINT);

    // 204 = nothing playing right now
    if (response.status === 204) return null;

    if (!response.ok) throw await spotifyError('now playing', response);

    const data = (await response.json()) as { is_playing?: boolean; item?: SpotifyTrack | null };
    const item = data.item;

    // Podcasts, ads and other non-track items have no artists or album.
    if (!item || (item.type && item.type !== 'track') || !item.artists) return null;

    return {
      isPlaying: Boolean(data.is_playing),
      ...toTrackSummary(item),
    };
  });
}

// ── Recently Played ────────────────────────────────────────────────────
export function getRecentlyPlayed(limit = 1) {
  return spotifyJson<{ items?: { track?: SpotifyTrack | null }[] }>(
    'recently played',
    `${RECENTLY_PLAYED_ENDPOINT}?limit=${limit}`,
    60
  );
}

// ── Top Tracks ─────────────────────────────────────────────────────────
export function getTopTracks(timeRange = 'medium_term', limit = 10) {
  return spotifyJson<{ items?: SpotifyTrack[] }>(
    'top tracks',
    `${TOP_TRACKS_ENDPOINT}?time_range=${timeRange}&limit=${limit}`,
    600
  );
}

// ── Top Artists ────────────────────────────────────────────────────────
export function getTopArtists(timeRange = 'medium_term', limit = 10) {
  return spotifyJson<{ items?: SpotifyArtist[] }>(
    'top artists',
    `${TOP_ARTISTS_ENDPOINT}?time_range=${timeRange}&limit=${limit}`,
    600
  );
}

// ── User Profile ───────────────────────────────────────────────────────
export function getUserProfile() {
  return spotifyJson<SpotifyUser>('user profile', USER_PROFILE_ENDPOINT, 3600);
}
