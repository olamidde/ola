"use client";

import { useEffect, useState } from "react";
import { Music } from "lucide-react";
import { Artwork, MusicNote, MusicSkeleton, SpotifyLink } from "./MusicUi";

interface SpotifyData {
  isPlaying: boolean;
  title: string | null;
  artist: string | null;
  album: string | null;
  albumImageUrl: string | null;
  songUrl: string | null;
  recentlyPlayed: boolean;
}

export function NowPlaying() {
  const [data, setData] = useState<SpotifyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let hasData = false;

    const fetchData = async () => {
      try {
        const res = await fetch("/api/spotify?type=now-playing");

        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }

        const spotifyData = await res.json();
        hasData = true;
        setData(spotifyData);
        setError(null);
      } catch (err) {
        console.error("Error fetching Spotify data:", err);
        // Keep showing the last track if a background refresh fails.
        if (!hasData) setError("Couldn't load Spotify data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Refresh data every 30 seconds
    const intervalId = setInterval(() => {
      if (!document.hidden) fetchData();
    }, 30000);

    return () => clearInterval(intervalId);
  }, []);

  if (loading) return <MusicSkeleton />;

  if (error || !data || (!data.title && !data.artist)) {
    return (
      <MusicNote
        title="no track data available"
        detail="check back later to see what i'm listening to"
      />
    );
  }

  const status = data.isPlaying
    ? "now playing"
    : data.recentlyPlayed
      ? "recently played"
      : "not playing";

  return (
    <SpotifyLink
      href={data.songUrl}
      label="listen on spotify"
      className="gap-4 border border-border/60 p-4 hover:border-foreground/25"
    >
      <Artwork src={data.albumImageUrl} alt={data.album || "Album cover"} size={64} Fallback={Music} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          {data.isPlaying && (
            <span className="flex h-3 items-end gap-0.5" aria-hidden>
              {[0, 0.2, 0.4].map((delay) => (
                <span
                  key={delay}
                  className="eq-bar w-0.5 rounded-full bg-foreground/70"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </span>
          )}
          {status}
        </span>
        <span className="mt-1 block truncate font-medium text-foreground">{data.title}</span>
        <span className="block truncate text-sm text-muted-foreground">{data.artist}</span>
      </span>
    </SpotifyLink>
  );
}
