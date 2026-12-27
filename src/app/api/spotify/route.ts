import { NextRequest, NextResponse } from 'next/server';
import {
  getAccessToken,
  getNowPlaying,
  getRecentlyPlayed,
  getTopTracks,
  getTopArtists,
  getUserProfile,
  isSpotifyConfigured,
  missingSpotifyEnvVars,
  toTrackSummary,
} from '@/lib/spotify';

const TIME_RANGES = new Set(['short_term', 'medium_term', 'long_term']);

let warnedMissingEnv = false;

// Well-formed empty payloads returned when Spotify credentials are not set, so
// the music page shows clean empty states instead of failing with a 500.
function emptyResponseForType(type: string) {
  switch (type) {
    case 'top-tracks':
      return { tracks: [], configured: false };
    case 'top-artists':
      return { artists: [], configured: false };
    case 'profile':
      return {
        displayName: null,
        imageUrl: null,
        profileUrl: null,
        followers: null,
        country: null,
        configured: false,
      };
    case 'now-playing':
    default:
      return {
        isPlaying: false,
        title: null,
        artist: null,
        album: null,
        albumImageUrl: null,
        songUrl: null,
        recentlyPlayed: false,
        configured: false,
      };
  }
}

// Let the CDN reuse successful responses so visitors don't each spend quota.
function cachedJson(body: unknown, seconds: number) {
  return NextResponse.json(body, {
    headers: { 'Cache-Control': `public, s-maxage=${seconds}, stale-while-revalidate=${seconds}` },
  });
}

function topParams(searchParams: URLSearchParams) {
  const requestedRange = searchParams.get('time_range') ?? 'medium_term';
  const timeRange = TIME_RANGES.has(requestedRange) ? requestedRange : 'medium_term';
  const requestedLimit = Math.trunc(Number(searchParams.get('limit') ?? 10));
  const limit = requestedLimit >= 1 ? Math.min(requestedLimit, 50) : 10;
  return { timeRange, limit };
}

// GET /api/spotify?type=now-playing | top-tracks | top-artists | profile
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') ?? 'now-playing';

  // Without credentials every Spotify call would fail. Serve empty data so the
  // UI degrades gracefully; live data appears automatically once the
  // SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN env vars
  // are set.
  if (!isSpotifyConfigured) {
    if (!warnedMissingEnv) {
      warnedMissingEnv = true;
      console.warn(`Spotify is not configured. Missing: ${missingSpotifyEnvVars.join(', ')}`);
    }
    return NextResponse.json(emptyResponseForType(type));
  }

  try {
    switch (type) {
      // ── Currently playing / recently played ────────────────────────
      case 'now-playing': {
        // Surface credential failures once instead of retrying for each lookup.
        await getAccessToken();
        const nowPlaying = await getNowPlaying().catch((error) => {
          console.error('Error fetching Spotify now playing:', error);
          return null;
        });

        if (nowPlaying?.isPlaying) {
          return cachedJson({ ...nowPlaying, recentlyPlayed: false }, 15);
        }

        // Fall back to recently played
        const recent = await getRecentlyPlayed(1).catch((error) => {
          if (!nowPlaying) throw error;
          console.error('Error fetching Spotify recently played:', error);
          return null;
        });
        const track = recent?.items?.find((item) => item.track)?.track;
        if (track) {
          return cachedJson(
            { isPlaying: false, ...toTrackSummary(track), recentlyPlayed: true },
            15
          );
        }

        if (nowPlaying) {
          return cachedJson({ ...nowPlaying, recentlyPlayed: false }, 15);
        }

        return cachedJson(
          {
            isPlaying: false,
            title: null,
            artist: null,
            album: null,
            albumImageUrl: null,
            songUrl: null,
            recentlyPlayed: false,
          },
          15
        );
      }

      // ── Top tracks ─────────────────────────────────────────────────
      case 'top-tracks': {
        const { timeRange, limit } = topParams(searchParams);
        const data = await getTopTracks(timeRange, limit);
        const tracks = (data.items ?? []).map(toTrackSummary);

        return cachedJson({ tracks }, 600);
      }

      // ── Top artists ────────────────────────────────────────────────
      case 'top-artists': {
        const { timeRange, limit } = topParams(searchParams);
        const data = await getTopArtists(timeRange, limit);

        const artists = (data.items ?? []).map((artist) => ({
          name: artist.name,
          genres: artist.genres ?? [],
          imageUrl: artist.images?.[0]?.url ?? null,
          artistUrl: artist.external_urls?.spotify ?? null,
          followers: artist.followers?.total ?? null,
        }));

        return cachedJson({ artists }, 600);
      }

      // ── User profile ───────────────────────────────────────────────
      case 'profile': {
        const profile = await getUserProfile();

        return cachedJson(
          {
            displayName: profile.display_name || profile.id || null,
            imageUrl: profile.images?.[0]?.url ?? null,
            profileUrl: profile.external_urls?.spotify ?? null,
            followers: profile.followers?.total ?? null,
            country: profile.country ?? null,
          },
          3600
        );
      }

      default:
        return NextResponse.json(
          { error: `Unknown type: ${type}. Use now-playing, top-tracks, top-artists, or profile.` },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Error fetching Spotify data:', error);
    return NextResponse.json(
      { error: 'Error fetching Spotify data' },
      { status: 500 }
    );
  }
}
